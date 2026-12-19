# ストリーミングとエラー対処

[한국어](../ko/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [English](../en/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · **日本語** · [简体中文](../zh/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Français](../fr/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Deutsch](../de/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Español](../es/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

## WebSocket · v2

```text
ws://127.0.0.1:8080/ws/sign?locale=en-US&sign_language=asl&model_profile=sign-gemma&protocol_version=signbridge-model-v1&stream_protocol_version=signbridge-stream-v2
```

`protocol_version` はモデル契約、`stream_protocol_version` は転送契約です。セッションごとにバイナリProtobufを送り、JSONイベントを受け取ります。共通スキーマは次のとおりです。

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

## 区間と受信確認

接続ごとに連番を1から始め、チャンクIDは毎回変えます。区間内ではsegment_idを固定します。空のframesとend_of_segment=trueを送ると残りをすぐ処理します。再接続時の途中再開には未対応です。

```json
{"session_id":"sample-en","event_type":"ack","ack_sequence":1,"segment_id":"s1","chunk_id":"c1","accepted_frames":8,"dropped_frames":0,"retry_after_ms":0}
```

```json
{"session_id":"sample-en","event_type":"result","segment_id":"s1","text":"Hello","result_text":"Hello","is_final":true,"engine_mode":"real","confidence":0.91,"model_version":"example-v1"}
```

ackは受信確認です。statusとerrorは入力しません。現在のセッションで確定したreal結果のうち信頼度0.6～1の文章だけを候補にします。重複した区間はスキップできます。

## 制限と復旧

| error_code | 対処 |
| --- | --- |
| invalid-v2-envelope | `schema_version = mj.sign.ClientStreamChunk/v2` |
| sequence-gap · segment-mismatch | 連番と区間を確認 |
| payload-too-large · too-many-frames · too-many-landmarks | ≤ 1 MiB · ≤ 24 frames · ≤ 512 / group |
| invalid-coordinate · coordinate-out-of-range | −10 ≤ x, y, z ≤ 10 |
| timestamp-regression | timestamp_ms[n] ≥ timestamp_ms[n−1] |
| session-in-use · session-mismatch | 新規セッションで接続 |
| rate-limit | ≤ 60 msg/s · backoff |

[SignWebSocketHandler.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java) · [SessionBufferService.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SessionBufferService.java)

[モデルサーバー通信仕様](MODEL_PROTOCOL.md) · [運用と検証](OPERATIONS.md) · [実装レビューと改善の優先順位](REVIEW_AND_ENHANCEMENT_PLAN.md)

---

**原文**
[docs/backend/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL_KO.md](../../../docs/backend/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL_KO.md)
