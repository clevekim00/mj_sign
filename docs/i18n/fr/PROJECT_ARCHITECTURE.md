# Architecture du système

[한국어](../ko/PROJECT_ARCHITECTURE.md) · [English](../en/PROJECT_ARCHITECTURE.md) · [日本語](../ja/PROJECT_ARCHITECTURE.md) · [简体中文](../zh/PROJECT_ARCHITECTURE.md) · **Français** · [Deutsch](../de/PROJECT_ARCHITECTURE.md) · [Español](../es/PROJECT_ARCHITECTURE.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

[Idée centrale](CORE_IDEA.md) · [Exemples](SAMPLES.md) · [Glossaire](GLOSSARY.md)

SignBridge expose des modèles de reconnaissance des langues des signes via une API. Les applications envoient une vidéo ou les coordonnées de points clés et reçoivent un texte à vérifier.

[Service de reconnaissance des signes](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

Le client web extrait les coordonnées des mains depuis la caméra ou un fichier. Le lexique personnel effectue la comparaison dans le navigateur. Le mode serveur envoie les coordonnées par lots. L’application Flutter choisit l’extracteur et le moteur.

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

La passerelle valide la session et la langue puis regroupe les images. HTTP appelle directement le modèle. Les workers interrogent le modèle par HTTP et associent les réponses par identifiant. gRPC est un point d’extension. Seul le texte reconnu passe au LLM facultatif.

## Organisation du code

[sample/backend/web_app/src/App.tsx](../../../sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](../../../sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](../../../sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](../../../sign/backend/bridge/src/main/resources/application.yml)

[Flux en temps réel et reprise sur erreur](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Passer du traitement local au serveur](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Générer des gestes à partir de texte ou de parole](SIGN_SYNTHESIS_DESIGN.md) · [Exploitation et vérification](OPERATIONS.md)

---

**Documents sources**
[docs/backend/PROJECT_ARCHITECTURE.md](../../../docs/backend/PROJECT_ARCHITECTURE.md) · [docs/backend/PROJECT_ARCHITECTURE_KO.md](../../../docs/backend/PROJECT_ARCHITECTURE_KO.md) · [sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md)
