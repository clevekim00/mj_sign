# SignBridge

[한국어](README_ko.md) · [English](README_en.md) · [日本語](README_ja.md) · [简体中文](README_zh.md) · [Français](README_fr.md) · **Deutsch** · [Español](README_es.md)

**[Handbuch für Anwender und Entwickler](docs/i18n/de/README.md)**

SignBridge stellt Modelle zur Gebärdenspracherkennung über eine API bereit. Apps senden Videos oder Koordinaten von Bewegungspunkten und erhalten Textvorschläge zur Prüfung.

[Modelle zur Gebärdenspracherkennung bereitstellen](sample/backend/model_server/sign_video/README.md) · [FastAPI](sample/backend/model_server/main.py)

**Je mehr sich per Sprachbefehl erledigen lässt, desto wichtiger ist es, dass gehörlose Menschen und alle anderen, die gebärden, dieselben Aufgaben in ihrer eigenen Sprache erledigen können.** Ein kurzer Satz genügt, um einen Timer zu stellen. Wer dafür mehrere Menüs öffnen muss, hat trotz gleicher Funktion mehr Aufwand. Ich habe SignBridge gestartet, um diesen Unterschied zu verringern.

[Grundidee](docs/i18n/de/CORE_IDEA.md) · [Architektur](docs/i18n/de/PROJECT_ARCHITECTURE.md) · [Beispiele](docs/i18n/de/SAMPLES.md) · [Glossar](docs/i18n/de/GLOSSARY.md)

LinguaSign ergänzt das Nachrichtenfeld um Tasten für Gebärden und Spracheingabe. Prüfen Sie den Wortvorschlag, bearbeiten Sie den Text und lassen Sie ihn bei Bedarf vorlesen.

Das persönliche Wörterbuch im Web vergleicht Handbewegungen mit selbst erfassten Einzelgebärden der Koreanischen Gebärdensprache. Die sieben Serverprofile liefern standardmäßig simulierte Antworten. Trainierte Modelle für fortlaufendes Gebärden sind nicht enthalten.

Beide Beispiele bieten sieben Anzeigesprachen. Beim Wechsel bleiben Gebärdensprache, Stimme und Serverprofil erhalten. Verfügbare Sprachen für Diktat und Vorlesen hängen von Browser und Gerät ab.

[Eingabehilfe](docs/i18n/de/SIGN_INPUT_GUIDE.md)

## Schnellstart

Führen Sie jeden Block in einem eigenen Terminal im Stammverzeichnis des Repositorys aus.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Öffnen Sie die lokale Adresse aus dem Terminal, erlauben Sie die Kamera und nehmen Sie eine Gebärde ins persönliche Wörterbuch auf. Dafür ist kein Modellserver erforderlich.

## Projektübersicht

Der Webclient ermittelt Handkoordinaten aus Kamera oder Datei. Das Wörterbuch vergleicht sie im Browser. Der Servermodus übermittelt sie in Stapeln. Die Flutter-App wählt Extraktor und Laufzeitumgebung.

```mermaid
flowchart TD
    A[React] --> B[MediaPipe]
    B --> C[DTW]
    B --> D[WebSocket]
    E[SignInputKit] --> D
    E --> F[EmbeddedSignRecognitionEngine]
    D --> G[SignBridge]
    G --> H[HTTP]
    G --> I[Kafka / RabbitMQ]
    I --> J[QueueWorkerBackend]
    J --> K[FastAPI]
    H --> K
    K --> L[TranslationResult]
    L --> M[MJ Hub / Ollama]
```

Die Bridge prüft Sitzung und Sprache und puffert Frames. HTTP ruft das Modell direkt auf. Worker nutzen HTTP und ordnen Antworten über die Anfrage-ID zu. gRPC ist als Erweiterung vorgesehen. Das optionale Sprachmodell erhält nur den erkannten Text.

## Quellverzeichnisse

[sample/backend/web_app/src/App.tsx](sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](sign/backend/bridge/src/main/resources/application.yml)

[Streaming und Fehlerbehebung](docs/i18n/de/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Zwischen lokaler Erkennung und Server wechseln](docs/i18n/de/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Gebärden aus Text oder Sprache erzeugen](docs/i18n/de/SIGN_SYNTHESIS_DESIGN.md) · [Betrieb und Prüfung](docs/i18n/de/OPERATIONS.md)

## Start und Prüfung

## 1. FastAPI · 8000

```sh
./scripts/setup_mock_venv.sh
cd sample/backend/model_server
.venv/bin/python main.py
```

## 2. SignBridge · 8080 · JDK 21

```sh
cd sign/backend/bridge
./gradlew bootRun
```

## 3. Flutter

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -d chrome
```

Ersetzen Sie chrome für andere Geräte durch die ID aus `flutter devices`. Wählen Sie Plattform und Model profile und starten Sie die Eingabe. Demodaten erscheinen nur in der Vorschau.

| Ziel | WebSocket |
| --- | --- |
| Android Emulator | ws://10.0.2.2:8080/ws/sign |
| iOS Simulator · Web · macOS · Linux · Windows | ws://127.0.0.1:8080/ws/sign |
| Android · iPhone · iPad | `wss://<host>/ws/sign` |

## Verbindung prüfen und Fehler beheben

```sh
curl -fsS http://127.0.0.1:8000/ready
curl -fsS http://127.0.0.1:8080/internal/readyz
curl -fsS http://127.0.0.1:8080/api/v2/model-profiles
```

Der erste Befehl prüft die Beispiele offline. Der zweite testet alle sieben Routen und Antworten am laufenden Testserver. Beide sollten `passed=7 failed=0` ausgeben. Die Erkennungsgenauigkeit muss mit echten Gebärdensprachvideos bewertet werden.

[mock_profiles.json](docs/i18n/mock_profiles.json)

```sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
sample/backend/model_server/.venv/bin/python scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json --model-url http://127.0.0.1:8000/api/v2/recognize
```

Erstellen Sie bei Protobuf-Versionsfehlern die virtuelle Umgebung neu. Ist Port 8000 belegt, starten Sie beide Server wie unten neu. Verwenden Sie auf echten Geräten einen erreichbaren Host und prüfen Sie die zugelassenen Ursprünge.

```sh
cd sample/backend/model_server
PORT=8001 .venv/bin/python main.py
```

```sh
cd sign/backend/bridge
./gradlew bootRun --args='--spring.profiles.active=signgemma-demo --sign.gpu.base-url=http://127.0.0.1:8001'
```

[Protokoll des Modellservers](docs/i18n/de/MODEL_PROTOCOL.md) · [Eingabefeld und API/SPI-Referenz](docs/i18n/de/API_SPI_REFERENCE.md) · [Web- und App-Beispiele ausführen](docs/i18n/de/SAMPLES.md) · [Betrieb und Prüfung](docs/i18n/de/OPERATIONS.md)

## Eingabe und Beispiele

- [Nachrichten mit Gebärden oder Diktat schreiben](docs/i18n/de/SIGN_INPUT_GUIDE.md)
- [Web- und App-Beispiele ausführen](docs/i18n/de/SAMPLES.md)
- [Zwischen lokaler Erkennung und Server wechseln](docs/i18n/de/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [Server und App ausprobieren](docs/i18n/de/SIGN_GEMMA_APP_DEMO.md)

## Integration und Protokolle

- [Systemarchitektur](docs/i18n/de/PROJECT_ARCHITECTURE.md)
- [Eingabefeld und API/SPI-Referenz](docs/i18n/de/API_SPI_REFERENCE.md)
- [Streaming und Fehlerbehebung](docs/i18n/de/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [Protokoll des Modellservers](docs/i18n/de/MODEL_PROTOCOL.md)

## Sprachen, Modelle und Betrieb

- [Sprache und Modell hinzufügen](docs/i18n/de/LANGUAGE_MODEL_GUIDE.md)
- [Textkorrektur mit MJ Hub](docs/i18n/de/LLM.md)
- [Gebärden aus Text oder Sprache erzeugen](docs/i18n/de/SIGN_SYNTHESIS_DESIGN.md)
- [Betrieb und Prüfung](docs/i18n/de/OPERATIONS.md)

## Evaluation und Entwürfe

- [Technische Prüfung und Prioritäten](docs/i18n/de/REVIEW_AND_ENHANCEMENT_PLAN.md)
- [Barrierefreiheit und Evaluation](docs/i18n/de/SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [Recherche zu SignGemma](docs/i18n/de/SIGN_GEMMA_RESEARCH.md)
- [Ursprünglicher Gemma-2-Auftrag](docs/i18n/de/PROMPT_LLM_INTEGRATION.md)

## Projekt und Öffentlichkeitsarbeit

- [LinguaSign kennenlernen](docs/i18n/de/PROJECT_PROMOTION.md)
- [Entwürfe für soziale Medien](docs/i18n/de/SOCIAL_POSTS.md)
