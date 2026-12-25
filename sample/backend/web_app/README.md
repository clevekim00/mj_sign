# LinguaSign Web App

[한국어](../../../docs/i18n/ko/SAMPLES.md) · [English](../../../docs/i18n/en/SAMPLES.md) · [日本語](../../../docs/i18n/ja/SAMPLES.md) · [简体中文](../../../docs/i18n/zh/SAMPLES.md) · [Français](../../../docs/i18n/fr/SAMPLES.md) · [Deutsch](../../../docs/i18n/de/SAMPLES.md) · [Español](../../../docs/i18n/es/SAMPLES.md)

The default personal vocabulary mode captures hand landmarks locally. Register a Korean Sign Language word with the camera or a short video clip (8–32 tracked frames), repeat it and review the suggestion before inserting it. Examples are held in memory until the mode changes or the page reloads. The first run downloads MediaPipe assets. This mode covers isolated examples only.

Server mode accepts a camera or a playable local video file and sends hand coordinates over WebSocket. Seven profiles are available. Mock responses stay in the preview. A real recognition model is required for server candidates.

[SignInputTools](src/components/SignInputTools.tsx) connects an existing controlled input or textarea to sign capture, browser dictation and text-to-speech. Microphone support varies by WebView. Speech services may process text or audio remotely. The separate Text-to-Sign preview sends text to the bridge only on request.

## Web input sample

Run `npm run dev` from this directory and open `/input.html` on the local Vite address. The studio links to the same page. [InputComposer.tsx](src/InputComposer.tsx) connects the shared [SignInputTools](src/components/SignInputTools.tsx) controls to a 500-character field. Try inserting a phrase, selecting a word to replace, copying the message and reading it aloud. The studio and composer support `?lang=ko`, `en`, `ja`, `zh`, `fr`, `de` and `es` (for example, [Spanish input](http://localhost:5173/input.html?lang=es)). The first supported language wins, starting with the URL, then the saved display language and then the browser’s preferred languages. If none match, the interface defaults to English. The composer starts with matching phrases and voice settings. Use the separate voice and server selector to change them. Switching the display language keeps drafts and the current input profile intact.

Run `npm run build:input` to create `dist/LinguaSign.html` for direct opening. The first use of hand tracking requires an internet connection. Use localhost or HTTPS if file permissions prevent media access. The personal vocabulary works without a backend. Server mode needs the configured bridge and an actual model for insertable results.

## Project Architecture

The shared runtime architecture and SignGemma-compatible demo flow are documented in [PROJECT_ARCHITECTURE.md](../../../docs/backend/PROJECT_ARCHITECTURE.md). The Spring Boot + cross-platform app demo guide is [SIGN_GEMMA_APP_DEMO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO.md). Korean versions are available in [PROJECT_ARCHITECTURE_KO.md](../../../docs/backend/PROJECT_ARCHITECTURE_KO.md) and [SIGN_GEMMA_APP_DEMO_KO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO_KO.md).

## Run

```bash
npm ci
npm run dev
```

The default local backend endpoint is `ws://127.0.0.1:8080/ws/sign`.
The default synthesis HTTP endpoint is `http://127.0.0.1:8080`.

Use Node 24 for `node --test tests/*.mjs`. Run `npm run build && npx cap copy` before opening the Android or iOS shell. For a physical device, set `VITE_SIGN_BRIDGE_HOST` to a reachable host and port and configure WSS and the allowed origin. See the [integration guide](../../../docs/SIGN_INPUT_GUIDE.md).

## Branding

- Product: LinguaSign
- Platform/backend: SignBridge
- SDK concept: SignInputKit
- Current protobuf namespace: `mj.sign` until the planned breaking namespace
  migration.
