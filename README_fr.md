# SignBridge

[한국어](README_ko.md) · [English](README_en.md) · [日本語](README_ja.md) · [简体中文](README_zh.md) · **Français** · [Deutsch](README_de.md) · [Español](README_es.md)

**[Guide utilisateur et développeur](docs/i18n/fr/README.md)**

SignBridge expose des modèles de reconnaissance des langues des signes via une API. Les applications envoient une vidéo ou les coordonnées de points clés et reçoivent un texte à vérifier.

[Service de reconnaissance des signes](sample/backend/model_server/sign_video/README.md) · [FastAPI](sample/backend/model_server/main.py)

**À mesure que les commandes vocales se généralisent, les personnes sourdes et les autres personnes qui signent doivent pouvoir accomplir les mêmes tâches dans leur langue.** Quelques mots suffisent pour régler un minuteur à la voix. Si une personne qui signe doit parcourir plusieurs menus, le même geste du quotidien lui demande plus d’efforts. J’ai lancé SignBridge pour réduire cet écart.

[Idée centrale](docs/i18n/fr/CORE_IDEA.md) · [Architecture](docs/i18n/fr/PROJECT_ARCHITECTURE.md) · [Exemples](docs/i18n/fr/SAMPLES.md) · [Glossaire](docs/i18n/fr/GLOSSARY.md)

LinguaSign ajoute deux boutons au champ de saisie pour signer ou dicter. Vérifiez le mot proposé, modifiez votre message et choisissez de le faire lire à voix haute si vous le souhaitez.

Le lexique personnel de la version web compare les mouvements des mains à des signes isolés de la langue des signes coréenne que vous enregistrez. Les sept profils du serveur renvoient des réponses simulées par défaut. Aucun modèle entraîné pour la traduction en continu n’est fourni.

Les deux exemples proposent sept langues d’affichage. Changer de langue d’affichage conserve la langue des signes, la voix et le profil serveur choisis. Les langues de dictée et de lecture vocale dépendent du navigateur et de l’appareil.

[guide de saisie](docs/i18n/fr/SIGN_INPUT_GUIDE.md)

## Démarrage rapide

Exécutez chaque bloc dans un terminal distinct à la racine du dépôt.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Ouvrez l’adresse locale affichée dans le terminal, autorisez la caméra et enregistrez un signe dans votre lexique. Cet exercice fonctionne sans serveur de modèles.

## Présentation du projet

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

[sample/backend/web_app/src/App.tsx](sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](sign/backend/bridge/src/main/resources/application.yml)

[Flux en temps réel et reprise sur erreur](docs/i18n/fr/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Passer du traitement local au serveur](docs/i18n/fr/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Générer des gestes à partir de texte ou de parole](docs/i18n/fr/SIGN_SYNTHESIS_DESIGN.md) · [Exploitation et vérification](docs/i18n/fr/OPERATIONS.md)

## Exécution et vérification

Exécutez chaque bloc dans un terminal distinct à la racine du dépôt.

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

Pour une autre cible, remplacez chrome par l’identifiant indiqué par `flutter devices`. Choisissez la plateforme et le profil dans Model profile, puis démarrez la saisie. Les coordonnées de démonstration servent à l’aperçu.

| Cible | WebSocket |
| --- | --- |
| Android Emulator | ws://10.0.2.2:8080/ws/sign |
| iOS Simulator · Web · macOS · Linux · Windows | ws://127.0.0.1:8080/ws/sign |
| Android · iPhone · iPad | `wss://<host>/ws/sign` |

## Contrôles et dépannage

```sh
curl -fsS http://127.0.0.1:8000/ready
curl -fsS http://127.0.0.1:8080/internal/readyz
curl -fsS http://127.0.0.1:8080/api/v2/model-profiles
```

La première commande valide les exemples hors ligne. La seconde vérifie les sept routes et les réponses du serveur simulé en cours d’exécution. Les deux doivent afficher `passed=7 failed=0`. La précision se mesure séparément avec de vraies vidéos signées.

[mock_profiles.json](docs/i18n/mock_profiles.json)

```sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
sample/backend/model_server/.venv/bin/python scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json --model-url http://127.0.0.1:8000/api/v2/recognize
```

En cas d’erreur de version de Protobuf, recréez l’environnement virtuel. Si le port 8000 est occupé, relancez les deux serveurs comme indiqué ci-dessous. Sur appareil physique, utilisez une adresse accessible et vérifiez les origines autorisées.

```sh
cd sample/backend/model_server
PORT=8001 .venv/bin/python main.py
```

```sh
cd sign/backend/bridge
./gradlew bootRun --args='--spring.profiles.active=signgemma-demo --sign.gpu.base-url=http://127.0.0.1:8001'
```

[Protocole du serveur de modèles](docs/i18n/fr/MODEL_PROTOCOL.md) · [Intégration du champ et référence API/SPI](docs/i18n/fr/API_SPI_REFERENCE.md) · [Exécuter les exemples web et mobiles](docs/i18n/fr/SAMPLES.md) · [Exploitation et vérification](docs/i18n/fr/OPERATIONS.md)

## Saisie et exemples

- [Écrire un message en signant ou en dictant](docs/i18n/fr/SIGN_INPUT_GUIDE.md)
- [Exécuter les exemples web et mobiles](docs/i18n/fr/SAMPLES.md)
- [Passer du traitement local au serveur](docs/i18n/fr/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [Démonstration du serveur et de l’application](docs/i18n/fr/SIGN_GEMMA_APP_DEMO.md)

## Intégration et protocoles

- [Architecture du système](docs/i18n/fr/PROJECT_ARCHITECTURE.md)
- [Intégration du champ et référence API/SPI](docs/i18n/fr/API_SPI_REFERENCE.md)
- [Flux en temps réel et reprise sur erreur](docs/i18n/fr/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [Protocole du serveur de modèles](docs/i18n/fr/MODEL_PROTOCOL.md)

## Langues, modèles et exploitation

- [Ajouter une langue et un modèle](docs/i18n/fr/LANGUAGE_MODEL_GUIDE.md)
- [Reformulation avec MJ Hub](docs/i18n/fr/LLM.md)
- [Générer des gestes à partir de texte ou de parole](docs/i18n/fr/SIGN_SYNTHESIS_DESIGN.md)
- [Exploitation et vérification](docs/i18n/fr/OPERATIONS.md)

## Évaluation et historique

- [Revue technique et priorités](docs/i18n/fr/REVIEW_AND_ENHANCEMENT_PLAN.md)
- [Accessibilité et évaluation](docs/i18n/fr/SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [Notes de recherche sur SignGemma](docs/i18n/fr/SIGN_GEMMA_RESEARCH.md)
- [Cahier des charges initial de Gemma 2](docs/i18n/fr/PROMPT_LLM_INTEGRATION.md)

## Présentation et communication

- [Découvrir LinguaSign](docs/i18n/fr/PROJECT_PROMOTION.md)
- [Propositions de publications](docs/i18n/fr/SOCIAL_POSTS.md)
