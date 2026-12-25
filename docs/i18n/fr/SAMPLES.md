# Exécuter les exemples web et mobiles

[한국어](../ko/SAMPLES.md) · [English](../en/SAMPLES.md) · [日本語](../ja/SAMPLES.md) · [简体中文](../zh/SAMPLES.md) · **Français** · [Deutsch](../de/SAMPLES.md) · [Español](../es/SAMPLES.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

[Idée centrale](CORE_IDEA.md) · [Architecture](PROJECT_ARCHITECTURE.md) · [Glossaire](GLOSSARY.md)

[Service de reconnaissance des signes · KSL / ASL](../../../sample/backend/model_server/sign_video/README.md) · [FastAPI](../../../sample/backend/model_server/sign_video/api.py)

Exécutez chaque bloc dans un terminal distinct à la racine du dépôt.

## Serveur vidéo en langue des signes

Les deux exemples proposent sept langues d’affichage. Changer de langue d’affichage conserve la langue des signes, la voix et le profil serveur choisis.

Le serveur vidéo, le champ de saisie et le studio utilisent la première langue prise en charge en vérifiant dans l’ordre le paramètre `lang` de l’URL, la langue enregistrée et les préférences du navigateur. Si aucune langue ne correspond, l’interface s’affiche en anglais.

`?lang=fr` · 한국어 · English · 日本語 · 简体中文 · Français · Deutsch · Español

```sh
cd sample/backend/model_server
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-video.txt
SIGN_VIDEO_PROVIDER=preview python -m uvicorn main:app --host 127.0.0.1 --port 8765 --no-access-log
```

[Ouvrir la démo vidéo après le démarrage du serveur](http://127.0.0.1:8765/?lang=fr)

Le mode aperçu vérifie uniquement la vidéo. Pour la reconnaissance, connectez un modèle compatible avec la langue des signes coréenne (KSL) ou américaine (ASL).

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[Saisie web](http://localhost:5173/input.html?lang=fr) · [Studio](http://localhost:5173/?lang=fr) · [Vite](../../../sample/backend/web_app/README.md)

Insérez une expression, signez ou dictez, puis copiez le message ou écoutez-le. Les langues de dictée et de lecture vocale dépendent du navigateur et de l’appareil.

[InputComposer.tsx](../../../sample/backend/web_app/src/InputComposer.tsx) · `npm run build:input` → `dist/LinguaSign.html`

Testez avec Node 24. Sur appareil, indiquez dans `VITE_SIGN_BRIDGE_HOST` un hôte et un port accessibles avant la compilation. Configurez WSS et les origines autorisées. Après la copie, ouvrez le projet Android ou iOS.

```sh
cd sample/backend/web_app
npm ci
node --test tests/*.mjs
npm run build && npx cap copy
```

## Flutter · PlatformSampleGallery

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -d chrome
```

`DemoLandmarkFrameSource` envoie des données de test. Passez un extracteur de caméra via `createSource`. Remplacez le tableau vide par les trames extraites de chaque image et vérifiez le miroir et la taille des lots.

```dart
final source = MediaPipeLandmarkFrameSource(
  config: const MediaPipeLandmarkExtractionConfig(
    includeHands: true,
    includePose: true,
    includeFaceContour: true,
    maxFramesPerBatch: 3,
  ),
  extractor: (image, camera, config) async {
    return const MediaPipeLandmarkExtraction(frames: <LandmarkFrame>[]);
  },
);

SlrInputWidget(
  landmarkFrameSource: source,
  disposeLandmarkFrameSource: true,
  onSignRecognized: (text) {},
)
```

## Ancien simulateur web

```sh
cd sample/backend/web
python3 -m http.server 8091
```

[localhost:8091](http://localhost:8091) · LandmarkVisualizer · SystemMetrics · TranslationFeed

Les points, mesures et traductions sont simulés.

[Passer du traitement local au serveur](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Écrire un message en signant ou en dictant](SIGN_INPUT_GUIDE.md) · [Démonstration du serveur et de l’application](SIGN_GEMMA_APP_DEMO.md)

---

**Documents sources**
[sample/README.md](../../../sample/README.md) · [sample/embedded/flutter_app/README.md](../../../sample/embedded/flutter_app/README.md) · [sample/backend/web/README.md](../../../sample/backend/web/README.md) · [sample/backend/web/DETAILED_GUIDE.md](../../../sample/backend/web/DETAILED_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
