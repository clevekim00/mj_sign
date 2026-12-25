# SignBridge handbook

[한국어](../ko/README.md) · **English** · [日本語](../ja/README.md) · [简体中文](../zh/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Español](../es/README.md)

[SignBridge](../../../README_en.md)

**As voice commands become more common, Deaf people and other signers should have an equal chance to get things done in their own language.**

[Core idea](CORE_IDEA.md) · [Architecture](PROJECT_ARCHITECTURE.md) · [Samples](SAMPLES.md) · [Glossary](GLOSSARY.md)

LinguaSign puts sign and voice input beside the message field. Review a suggested word, edit your message and choose whether to read it aloud.

The web vocabulary tool matches hand movements to isolated Korean Sign Language examples you register. The seven server routes return simulated responses by default. Trained models for continuous signing are not included.

Both samples offer seven interface languages. Changing the display language keeps your selected sign language, voice and server settings. Dictation and voice availability depend on your browser and device.

[input guide](SIGN_INPUT_GUIDE.md) · [Run samples](SAMPLES.md)

## Quick start

Start each command block in a separate terminal at the repository root.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Open the local address printed in the terminal. Allow camera access and record one sign in your personal vocabulary. This web exercise works without a model server.

## Input and samples

- [Write a message by signing or dictating](SIGN_INPUT_GUIDE.md)
- [Run the web and app samples](SAMPLES.md)
- [Switch between on-device and server recognition](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [Run the server and app demo](SIGN_GEMMA_APP_DEMO.md)

## Integration and protocols

- [System architecture](PROJECT_ARCHITECTURE.md)
- [Input integration and API/SPI reference](API_SPI_REFERENCE.md)
- [Streaming and error recovery](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [Model server protocol](MODEL_PROTOCOL.md)

## Languages, models and operations

- [Add a language and model](LANGUAGE_MODEL_GUIDE.md)
- [Text refinement with MJ Hub](LLM.md)
- [Generate signing motion from text or speech](SIGN_SYNTHESIS_DESIGN.md)
- [Operations and verification](OPERATIONS.md)

## Evaluation and design history

- [Implementation review and priorities](REVIEW_AND_ENHANCEMENT_PLAN.md)
- [Accessibility design and evaluation](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [SignGemma research notes](SIGN_GEMMA_RESEARCH.md)
- [Original Gemma 2 integration brief](PROMPT_LLM_INTEGRATION.md)

## Project and outreach

- [Introducing LinguaSign](PROJECT_PROMOTION.md)
- [Social media drafts](SOCIAL_POSTS.md)

---

**Source documents**
[docs/README.md](../../../docs/README.md) · [docs/backend/README.md](../../../docs/backend/README.md) · [docs/embedded/README.md](../../../docs/embedded/README.md)
