# Server und App ausprobieren

[한국어](../ko/SIGN_GEMMA_APP_DEMO.md) · [English](../en/SIGN_GEMMA_APP_DEMO.md) · [日本語](../ja/SIGN_GEMMA_APP_DEMO.md) · [简体中文](../zh/SIGN_GEMMA_APP_DEMO.md) · [Français](../fr/SIGN_GEMMA_APP_DEMO.md) · **Deutsch** · [Español](../es/SIGN_GEMMA_APP_DEMO.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

Das persönliche Wörterbuch im Web vergleicht Handbewegungen mit selbst erfassten Einzelgebärden der Koreanischen Gebärdensprache. Die sieben Serverprofile liefern standardmäßig simulierte Antworten. Trainierte Modelle für fortlaufendes Gebärden sind nicht enthalten.

Führen Sie jeden Block in einem eigenen Terminal im Stammverzeichnis des Repositorys aus.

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

[mock_profiles.json](../mock_profiles.json)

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

[Protokoll des Modellservers](MODEL_PROTOCOL.md) · [Eingabefeld und API/SPI-Referenz](API_SPI_REFERENCE.md) · [Web- und App-Beispiele ausführen](SAMPLES.md) · [Betrieb und Prüfung](OPERATIONS.md)

---

**Originaldokumente**
[docs/backend/SIGN_GEMMA_APP_DEMO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO.md) · [docs/backend/SIGN_GEMMA_APP_DEMO_KO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO_KO.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
