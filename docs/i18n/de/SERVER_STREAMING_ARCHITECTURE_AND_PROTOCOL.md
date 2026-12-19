# Streaming und Fehlerbehebung

[한국어](../ko/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [English](../en/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [日本語](../ja/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [简体中文](../zh/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Français](../fr/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · **Deutsch** · [Español](../es/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

## WebSocket · v2

```text
ws://127.0.0.1:8080/ws/sign?locale=en-US&sign_language=asl&model_profile=sign-gemma&protocol_version=signbridge-model-v1&stream_protocol_version=signbridge-stream-v2
```

`protocol_version` bestimmt das Modellprotokoll, `stream_protocol_version` das Streamprotokoll. Senden Sie je Sitzung binäre Protobuf-Daten und empfangen Sie JSON-Ereignisse. Es gilt folgendes Schema.

```protobuf
syntax = "proto3";

package mj.sign;

option java_package = "com.mj.sign.protos";
option java_outer_classname = "LandmarkProto";

message Point3D {
  float x = 1;
  float y = 2;
  float z = 3;
}

message LandmarkFrame {
  int64 timestamp_ms = 1;

  repeated Point3D left_hand = 2;
  repeated Point3D right_hand = 3;

  repeated Point3D pose = 4;

  repeated Point3D face_contour = 5;
}

message ClientStreamChunk {
  string session_id = 1;
  repeated LandmarkFrame frames = 2;
  uint64 chunk_sequence = 3;
  string chunk_id = 4;
  string segment_id = 5;
  bool end_of_segment = 6;
  int64 sent_at_ms = 7;
  string schema_version = 8;
}

message TranslationResult {
  string session_id = 1;
  string text = 2;
  bool is_final = 3;
  float confidence = 4;
  string engine_mode = 5;
  string model_version = 6;
  string segment_id = 7;
}
```

[landmark.proto](../../../sign/common/schema/landmark.proto)

## Segmente und Empfangsbestätigung

Beginnen Sie je Verbindung mit 1 und zählen Sie lückenlos hoch. Verwenden Sie pro Block eine neue ID und pro Segment dieselbe segment_id. Leere frames mit end_of_segment=true leeren den Puffer sofort. Nach erneutem Verbinden ist keine Fortsetzung möglich.

```json
{"session_id":"sample-en","event_type":"ack","ack_sequence":1,"segment_id":"s1","chunk_id":"c1","accepted_frames":8,"dropped_frames":0,"retry_after_ms":0}
```

```json
{"session_id":"sample-en","event_type":"result","segment_id":"s1","text":"Hello","result_text":"Hello","is_final":true,"engine_mode":"real","confidence":0.91,"model_version":"example-v1"}
```

ack bestätigt den Empfang. status und error gehören nicht ins Textfeld. Nur endgültige real-Texte der aktuellen Sitzung mit einem Wert von 0,6 bis 1 erscheinen als Vorschlag. Wiederholungen lassen sich überspringen.

## Grenzen und Abhilfe

| error_code | Maßnahme |
| --- | --- |
| invalid-v2-envelope | `schema_version = mj.sign.ClientStreamChunk/v2` |
| sequence-gap · segment-mismatch | Sequenz und Segment prüfen |
| payload-too-large · too-many-frames · too-many-landmarks | ≤ 1 MiB · ≤ 24 frames · ≤ 512 / group |
| invalid-coordinate · coordinate-out-of-range | −10 ≤ x, y, z ≤ 10 |
| timestamp-regression | timestamp_ms[n] ≥ timestamp_ms[n−1] |
| session-in-use · session-mismatch | Neue Sitzung öffnen |
| rate-limit | ≤ 60 msg/s · backoff |

[SignWebSocketHandler.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java) · [SessionBufferService.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SessionBufferService.java)

[Protokoll des Modellservers](MODEL_PROTOCOL.md) · [Betrieb und Prüfung](OPERATIONS.md) · [Technische Prüfung und Prioritäten](REVIEW_AND_ENHANCEMENT_PLAN.md)

---

**Originaldokumente**
[docs/backend/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL_KO.md](../../../docs/backend/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL_KO.md)
