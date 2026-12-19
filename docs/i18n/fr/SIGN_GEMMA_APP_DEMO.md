# Démonstration du serveur et de l’application

[한국어](../ko/SIGN_GEMMA_APP_DEMO.md) · [English](../en/SIGN_GEMMA_APP_DEMO.md) · [日本語](../ja/SIGN_GEMMA_APP_DEMO.md) · [简体中文](../zh/SIGN_GEMMA_APP_DEMO.md) · **Français** · [Deutsch](../de/SIGN_GEMMA_APP_DEMO.md) · [Español](../es/SIGN_GEMMA_APP_DEMO.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

Le lexique personnel de la version web compare les mouvements des mains à des signes isolés de la langue des signes coréenne que vous enregistrez. Les sept profils du serveur renvoient des réponses simulées par défaut. Aucun modèle entraîné pour la traduction en continu n’est fourni.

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

[mock_profiles.json](../mock_profiles.json)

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

[Protocole du serveur de modèles](MODEL_PROTOCOL.md) · [Intégration du champ et référence API/SPI](API_SPI_REFERENCE.md) · [Exécuter les exemples web et mobiles](SAMPLES.md) · [Exploitation et vérification](OPERATIONS.md)

---

**Documents sources**
[docs/backend/SIGN_GEMMA_APP_DEMO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO.md) · [docs/backend/SIGN_GEMMA_APP_DEMO_KO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO_KO.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
