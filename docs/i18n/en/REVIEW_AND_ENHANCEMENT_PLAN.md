# Implementation review and priorities

[한국어](../ko/REVIEW_AND_ENHANCEMENT_PLAN.md) · **English** · [日本語](../ja/REVIEW_AND_ENHANCEMENT_PLAN.md) · [简体中文](../zh/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Français](../fr/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Deutsch](../de/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Español](../es/REVIEW_AND_ENHANCEMENT_PLAN.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

The web vocabulary tool matches hand movements to isolated Korean Sign Language examples you register. The seven server routes return simulated responses by default. Trained models for continuous signing are not included.

## P1 · WebSocket · LLM

Separate connection status, errors and recognition results. Test that neither status messages nor mock output enter the field. Restrict automatic rewriting to real final results meeting the confidence threshold. Preserve the original on failure.

## P2 · Flutter · MediaPipe

Connect the extractor on a physical device. Test denied permissions, camera switching, dropped frames and session cleanup.

## P3 · Kafka · RabbitMQ

Monitor broker and inference service separately. Check publication through result consumption and look for duplicates after recovery.

[Run the web and app samples](SAMPLES.md) · [Operations and verification](OPERATIONS.md) · [Accessibility design and evaluation](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

---

**Source documents**
[docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md](../../../docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md)
