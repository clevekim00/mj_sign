# 실시간 전송과 오류 복구

**한국어** · [English](../en/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [日本語](../ja/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [简体中文](../zh/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Français](../fr/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Deutsch](../de/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Español](../es/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

## WebSocket · v2

```text
ws://127.0.0.1:8080/ws/sign?locale=en-US&sign_language=asl&model_profile=sign-gemma&protocol_version=signbridge-model-v1&stream_protocol_version=signbridge-stream-v2
```

`protocol_version`은 모델 계약, `stream_protocol_version`은 전송 계약입니다. 세션별로 이진 Protobuf를 보내고 JSON 이벤트를 받습니다. 아래는 공통 스키마입니다.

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

## 구간과 수신 확인

연결마다 순번은 1부터 연속 증가시킵니다. 청크마다 새 ID를 쓰고 구간 안에서는 같은 segment_id를 유지합니다. 발화 끝에 빈 frames와 end_of_segment=true를 보내면 남은 프레임을 즉시 처리합니다. 재연결 시 이어받기는 지원하지 않습니다.

```json
{"session_id":"sample-en","event_type":"ack","ack_sequence":1,"segment_id":"s1","chunk_id":"c1","accepted_frames":8,"dropped_frames":0,"retry_after_ms":0}
```

```json
{"session_id":"sample-en","event_type":"result","segment_id":"s1","text":"Hello","result_text":"Hello","is_final":true,"engine_mode":"real","confidence":0.91,"model_version":"example-v1"}
```

ack는 수신 확인입니다. status와 error는 사용자 메시지에서 제외합니다. 현재 세션의 최종 real 결과 중 신뢰도 0.6`1인 텍스트만 후보로 표시합니다. 구간이 반복되면 사용자가 건너뛸 수 있습니다.

## 제한과 복구

| error_code | 조치 |
| --- | --- |
| invalid-v2-envelope | `schema_version = mj.sign.ClientStreamChunk/v2` |
| sequence-gap · segment-mismatch | 순번과 구간 확인 |
| payload-too-large · too-many-frames · too-many-landmarks | ≤ 1 MiB · ≤ 24 frames · ≤ 512 / group |
| invalid-coordinate · coordinate-out-of-range | −10 ≤ x, y, z ≤ 10 |
| timestamp-regression | timestamp_ms[n] ≥ timestamp_ms[n−1] |
| session-in-use · session-mismatch | 새 세션으로 연결 |
| rate-limit | ≤ 60 msg/s · backoff |

[SignWebSocketHandler.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java) · [SessionBufferService.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SessionBufferService.java)

[모델 서버 통신 규약](MODEL_PROTOCOL.md) · [운영과 검증](OPERATIONS.md) · [구현 점검과 개선 순서](REVIEW_AND_ENHANCEMENT_PLAN.md)

---

**관련 원문**
[docs/backend/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL_KO.md](../../../docs/backend/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL_KO.md)
