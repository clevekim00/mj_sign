# 流式传输与错误恢复

[한국어](../ko/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [English](../en/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [日本語](../ja/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · **简体中文** · [Français](../fr/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Deutsch](../de/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Español](../es/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

## WebSocket · v2

```text
ws://127.0.0.1:8080/ws/sign?locale=en-US&sign_language=asl&model_profile=sign-gemma&protocol_version=signbridge-model-v1&stream_protocol_version=signbridge-stream-v2
```

`protocol_version` 指定模型协议，`stream_protocol_version` 指定流协议。按会话发送二进制 Protobuf，接收 JSON 事件。共用结构如下。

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

## 分段与确认

每个连接的序号从 1 连续递增，每块使用新 ID，同一段保持相同的 segment_id。发送空 frames 和 end_of_segment=true 可立即处理剩余帧。重连不能断点续传。

```json
{"session_id":"sample-en","event_type":"ack","ack_sequence":1,"segment_id":"s1","chunk_id":"c1","accepted_frames":8,"dropped_frames":0,"retry_after_ms":0}
```

```json
{"session_id":"sample-en","event_type":"result","segment_id":"s1","text":"Hello","result_text":"Hello","is_final":true,"engine_mode":"real","confidence":0.91,"model_version":"example-v1"}
```

ack 只确认接收。status 和 error 不写入消息。仅当前会话中置信度为 0.6～1 的最终 real 文本可供确认。重复片段可跳过。

## 限制和恢复

| error_code | 处理 |
| --- | --- |
| invalid-v2-envelope | `schema_version = mj.sign.ClientStreamChunk/v2` |
| sequence-gap · segment-mismatch | 检查序号和分段 |
| payload-too-large · too-many-frames · too-many-landmarks | ≤ 1 MiB · ≤ 24 frames · ≤ 512 / group |
| invalid-coordinate · coordinate-out-of-range | −10 ≤ x, y, z ≤ 10 |
| timestamp-regression | timestamp_ms[n] ≥ timestamp_ms[n−1] |
| session-in-use · session-mismatch | 新建会话 |
| rate-limit | ≤ 60 msg/s · backoff |

[SignWebSocketHandler.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java) · [SessionBufferService.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SessionBufferService.java)

[模型服务协议](MODEL_PROTOCOL.md) · [运维和验证](OPERATIONS.md) · [实现审查与改进顺序](REVIEW_AND_ENHANCEMENT_PLAN.md)

---

**原始文档**
[docs/backend/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL_KO.md](../../../docs/backend/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL_KO.md)
