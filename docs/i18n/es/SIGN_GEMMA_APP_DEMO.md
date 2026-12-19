# Demostración del servidor y la aplicación

[한국어](../ko/SIGN_GEMMA_APP_DEMO.md) · [English](../en/SIGN_GEMMA_APP_DEMO.md) · [日本語](../ja/SIGN_GEMMA_APP_DEMO.md) · [简体中文](../zh/SIGN_GEMMA_APP_DEMO.md) · [Français](../fr/SIGN_GEMMA_APP_DEMO.md) · [Deutsch](../de/SIGN_GEMMA_APP_DEMO.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

El vocabulario personal de la web compara movimientos con signos aislados de la lengua de signos coreana que tú registras. Los siete perfiles del servidor devuelven respuestas simuladas por defecto. El proyecto no incluye modelos entrenados para traducir conversaciones continuas.

Ejecuta cada bloque en una terminal independiente desde la raíz del repositorio.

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

Para otro dispositivo, sustituye chrome por el ID que muestra `flutter devices`. Elige la plataforma y el perfil en Model profile e inicia la entrada de signos. Las coordenadas de demostración solo generan una vista previa.

| Destino | WebSocket |
| --- | --- |
| Android Emulator | ws://10.0.2.2:8080/ws/sign |
| iOS Simulator · Web · macOS · Linux · Windows | ws://127.0.0.1:8080/ws/sign |
| Android · iPhone · iPad | `wss://<host>/ws/sign` |

## Comprobación y diagnóstico

```sh
curl -fsS http://127.0.0.1:8000/ready
curl -fsS http://127.0.0.1:8080/internal/readyz
curl -fsS http://127.0.0.1:8080/api/v2/model-profiles
```

El primer comando valida los ejemplos sin conexión. El segundo comprueba las siete rutas y respuestas del servidor simulado en ejecución. Ambos deben mostrar `passed=7 failed=0`. La precisión se evalúa aparte con vídeos reales de lengua de signos.

[mock_profiles.json](../mock_profiles.json)

```sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
sample/backend/model_server/.venv/bin/python scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json --model-url http://127.0.0.1:8000/api/v2/recognize
```

Si hay errores de versión de Protobuf, vuelve a crear el entorno virtual. Si el puerto 8000 está ocupado, reinicia ambos servidores como se indica abajo. En dispositivos físicos usa una dirección accesible y revisa los orígenes permitidos.

```sh
cd sample/backend/model_server
PORT=8001 .venv/bin/python main.py
```

```sh
cd sign/backend/bridge
./gradlew bootRun --args='--spring.profiles.active=signgemma-demo --sign.gpu.base-url=http://127.0.0.1:8001'
```

[Protocolo del servidor de modelos](MODEL_PROTOCOL.md) · [Integración del campo y referencia de API y SPI](API_SPI_REFERENCE.md) · [Ejecutar los ejemplos web y móviles](SAMPLES.md) · [Operación y verificación](OPERATIONS.md)

---

**Documentos originales**
[docs/backend/SIGN_GEMMA_APP_DEMO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO.md) · [docs/backend/SIGN_GEMMA_APP_DEMO_KO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO_KO.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
