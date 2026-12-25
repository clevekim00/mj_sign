# SignBridge

[한국어](README_ko.md) · [English](README_en.md) · [日本語](README_ja.md) · [简体中文](README_zh.md) · [Français](README_fr.md) · [Deutsch](README_de.md) · **Español**

**[Guía de uso y desarrollo](docs/i18n/es/README.md)**

SignBridge ofrece modelos de reconocimiento de lengua de signos mediante una API. Las aplicaciones envían vídeos o coordenadas de puntos clave y reciben texto para que lo revise el usuario.

[Servicio de modelos de reconocimiento de signos](sample/backend/model_server/sign_video/README.md) · [FastAPI](sample/backend/model_server/main.py)

**A medida que se extiende el uso de los comandos de voz, las personas sordas y las demás personas que signan deberían poder realizar las mismas tareas en su propia lengua.** Si basta una frase para poner un temporizador con la voz, pero quien signa tiene que recorrer varios menús, la misma función exige más esfuerzo. Empecé SignBridge para reducir esa diferencia.

[Idea central](docs/i18n/es/CORE_IDEA.md) · [Arquitectura](docs/i18n/es/PROJECT_ARCHITECTURE.md) · [Ejemplos](docs/i18n/es/SAMPLES.md) · [Glosario](docs/i18n/es/GLOSSARY.md)

LinguaSign añade al campo de mensajes dos botones para signar o dictar. Revisa la palabra sugerida, edita el mensaje y decide si quieres que el dispositivo lo lea en voz alta.

El vocabulario personal de la web compara movimientos con signos aislados de la lengua de signos coreana que tú registras. Los siete perfiles del servidor devuelven respuestas simuladas por defecto. El proyecto no incluye modelos entrenados para traducir conversaciones continuas.

Ambos ejemplos ofrecen siete idiomas de interfaz. Cambiar el idioma de la pantalla mantiene la lengua de signos, la voz y el perfil de servidor elegidos. Los idiomas de dictado y lectura en voz alta dependen del navegador y del dispositivo.

[guía de entrada](docs/i18n/es/SIGN_INPUT_GUIDE.md)

## Inicio rápido

Ejecuta cada bloque en una terminal independiente desde la raíz del repositorio.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Abre la dirección local del terminal, permite el acceso a la cámara y registra un signo en tu vocabulario. Este ejercicio funciona sin servidor de modelos.

## Descripción del proyecto

El cliente web extrae coordenadas de las manos de la cámara o un archivo. El vocabulario personal compara en el navegador. El modo servidor envía lotes de coordenadas. La aplicación Flutter elige el extractor y el motor.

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

El puente valida la sesión y el idioma y acumula fotogramas. HTTP llama al modelo directamente. Los procesos de cola realizan la llamada HTTP y asocian las respuestas por ID de solicitud. gRPC es un punto de extensión. El LLM opcional recibe solo el texto reconocido.

## Ubicación del código

[sample/backend/web_app/src/App.tsx](sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](sign/backend/bridge/src/main/resources/application.yml)

[Transmisión y recuperación de errores](docs/i18n/es/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Alternar entre reconocimiento local y remoto](docs/i18n/es/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Generar movimientos de signos a partir de texto o voz](docs/i18n/es/SIGN_SYNTHESIS_DESIGN.md) · [Operación y verificación](docs/i18n/es/OPERATIONS.md)

## Ejecución y pruebas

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

[mock_profiles.json](docs/i18n/mock_profiles.json)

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

[Protocolo del servidor de modelos](docs/i18n/es/MODEL_PROTOCOL.md) · [Integración del campo y referencia de API y SPI](docs/i18n/es/API_SPI_REFERENCE.md) · [Ejecutar los ejemplos web y móviles](docs/i18n/es/SAMPLES.md) · [Operación y verificación](docs/i18n/es/OPERATIONS.md)

## Entrada y ejemplos

- [Escribir mensajes con signos o dictado](docs/i18n/es/SIGN_INPUT_GUIDE.md)
- [Ejecutar los ejemplos web y móviles](docs/i18n/es/SAMPLES.md)
- [Alternar entre reconocimiento local y remoto](docs/i18n/es/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [Demostración del servidor y la aplicación](docs/i18n/es/SIGN_GEMMA_APP_DEMO.md)

## Integración y protocolos

- [Arquitectura del sistema](docs/i18n/es/PROJECT_ARCHITECTURE.md)
- [Integración del campo y referencia de API y SPI](docs/i18n/es/API_SPI_REFERENCE.md)
- [Transmisión y recuperación de errores](docs/i18n/es/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [Protocolo del servidor de modelos](docs/i18n/es/MODEL_PROTOCOL.md)

## Idiomas, modelos y operación

- [Añadir un idioma y un modelo](docs/i18n/es/LANGUAGE_MODEL_GUIDE.md)
- [Revisión del texto con MJ Hub](docs/i18n/es/LLM.md)
- [Generar movimientos de signos a partir de texto o voz](docs/i18n/es/SIGN_SYNTHESIS_DESIGN.md)
- [Operación y verificación](docs/i18n/es/OPERATIONS.md)

## Evaluación e historial de diseño

- [Revisión y prioridades de mejora](docs/i18n/es/REVIEW_AND_ENHANCEMENT_PLAN.md)
- [Accesibilidad y evaluación](docs/i18n/es/SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [Notas de investigación sobre SignGemma](docs/i18n/es/SIGN_GEMMA_RESEARCH.md)
- [Propuesta inicial para Gemma 2](docs/i18n/es/PROMPT_LLM_INTEGRATION.md)

## Presentación y difusión

- [Presentación de LinguaSign](docs/i18n/es/PROJECT_PROMOTION.md)
- [Borradores para redes sociales](docs/i18n/es/SOCIAL_POSTS.md)
