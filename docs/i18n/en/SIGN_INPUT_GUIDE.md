# Write a message by signing or dictating

[한국어](../ko/SIGN_INPUT_GUIDE.md) · **English** · [日本語](../ja/SIGN_INPUT_GUIDE.md) · [简体中文](../zh/SIGN_INPUT_GUIDE.md) · [Français](../fr/SIGN_INPUT_GUIDE.md) · [Deutsch](../de/SIGN_INPUT_GUIDE.md) · [Español](../es/SIGN_INPUT_GUIDE.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

**As voice commands become more common, Deaf people and other signers should have an equal chance to get things done in their own language.**

[Core idea](CORE_IDEA.md) · [Architecture](PROJECT_ARCHITECTURE.md) · [Samples](SAMPLES.md) · [Glossary](GLOSSARY.md)

LinguaSign puts sign and voice input beside the message field. Review a suggested word, edit your message and choose whether to read it aloud.

The web vocabulary tool matches hand movements to isolated Korean Sign Language examples you register. The seven server routes return simulated responses by default. Trained models for continuous signing are not included.

## Quick start

Start each command block in a separate terminal at the repository root.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[Web input](http://localhost:5173/input.html?lang=en) · [Studio](http://localhost:5173/?lang=en) · [Vite](../../../sample/backend/web_app/README.md)

Both samples offer seven interface languages. Changing the display language keeps your selected sign language, voice and server settings.

Use Node 24. Open the localhost address Vite prints. Use HTTPS for camera access on another device. The first run downloads the MediaPipe model and WASM files.

## Record a single sign

1. In personal vocabulary mode, select sign input and allow camera access. Keep both hands in view.
2. Type a label such as “thank you” and select record. After a one-second countdown, sign for two seconds. You can record several examples for the same label.
3. Choose recognition and repeat the sign. Accepting a suggestion inserts it at the cursor or replaces the selection. Skip incorrect matches.
4. Stop the camera and tap the mic to dictate once. Check the message, tap the speaker to read it aloud and tap again to stop.

## Use a video file

Register a clip of one sign lasting about two seconds, then test a different recording. The matcher uses 8–32 tracked frames and stops at 32. Dynamic time warping compares hand shape and wrist paths. Record again if hands are occluded or matches are ambiguous.

## 한국어 ↔ English

| 한국어 | English |
| --- | --- |
| 내 한국수어 단어장 | My KSL vocabulary |
| 수어 입력 | Sign |
| 동작 등록 | Save sign |
| 단어 인식 | Recognize word |
| 영상으로 등록 | Save from video |
| 영상에서 인식 | Recognize from video |
| 후보 넣기 | Insert |
| 음성 입력 | Dictate |
| 읽어주기 | Read aloud |
| 서버 인식 | Server recognition |
| 영상 열기 | Open video |

## Data and permissions

Up to 60 personal examples stay in memory. Tap a word to delete its examples. Refreshing or switching modes clears them all. In server mode, select the language and open a camera or file. Wait for the last response before closing. A new capture clears pending suggestions.

Personal mode processes coordinates on the device. Server recognition sends hand coordinates, session and language information, keeping video and audio on the device. The separate sign synthesis button submits text to the server. Dictation and speech playback may use external services depending on the device or browser.

[Run the server and app demo](SIGN_GEMMA_APP_DEMO.md) · [Input integration and API/SPI reference](API_SPI_REFERENCE.md) · [Text refinement with MJ Hub](LLM.md) · [Generate signing motion from text or speech](SIGN_SYNTHESIS_DESIGN.md)

---

**Source documents**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
