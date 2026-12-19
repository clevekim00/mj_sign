# Reformulation avec MJ Hub

[한국어](../ko/LLM.md) · [English](../en/LLM.md) · [日本語](../ja/LLM.md) · [简体中文](../zh/LLM.md) · **Français** · [Deutsch](../de/LLM.md) · [Español](../es/LLM.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

La reformulation automatique porte sur le texte final d’un modèle réel, avec un seuil de confiance de 0,6 par défaut. Le lexique personnel et la dictée ne sont pas transmis automatiquement.

## Exécuter Qwen3 sur macOS

[MJ Local LLM Hub · LiteRT](https://github.com/clevekim00/mj_llm_wapper/blob/main/docs/mj-llm-runtime.md)

Préparez la version native macOS, LiteRT et Qwen3 0.6B dans le dépôt voisin `mj_llm_wapper`. Pour un autre emplacement, définissez `MJ_HUB_REPO`. Créez le paquet une fois à la racine du projet.

```sh
bash scripts/bundle_local_llm_macos.sh
build/local-llm/run recommend
```

Le script vérifie les empreintes de la bibliothèque et du modèle et conserve les paquets existants. Changez la destination avec `SIGN_LLM_BUNDLE`. Ce paquet reste hors de Git et des applications mobiles. Les deux processus partagent le même jeton.

```sh
export MJ_HUB_TOKEN="$(openssl rand -hex 32)"
export SIGN_TRANSLATION_PROVIDER=mj
export SIGN_TRANSLATION_MODEL=mj-llm/qwen3-0.6b
build/local-llm/run serve &
hub_pid=$!
(cd sign/backend/bridge && ./gradlew bootRun)
kill "$hub_pid"
```

## Fournisseur et transmission des données

| Paramètre | Par défaut | Option |
| --- | --- | --- |
| SIGN_TRANSLATION_PROVIDER | ollama | mj |
| MJ_HUB_URL | http://127.0.0.1:3210 | HTTPS |
| SIGN_TRANSLATION_MODEL | mj-llm/qwen3-0.6b | llm:translator |
| SIGN_TRANSLATION_ALLOW_EXTERNAL | false (local_only) | true (external_allowed) |
| sign.translation.timeout-ms | 5000 | ms |
| sign.translation.refinement-enabled | true | false |

Conservez jetons et clés sur le serveur. Même avec local_only, un serveur distant reçoit le texte. Vérifiez le destinataire et recueillez le consentement avant d’activer un modèle externe.

## POST /api/v2/translate

```sh
curl -fsS http://127.0.0.1:8080/api/v2/translate \
  -H 'Content-Type: application/json' \
  -d '{"keywords":["I","eat","rice"],"locale":"en-US","sign_language":"asl"}'
```

Envoyez 1 à 128 mots-clés non vides, soit 4 096 caractères au plus avec les espaces. Un élément vide entraîne HTTP 400. Lisez `translatedText`. En cas d’erreur, de réponse vide ou de troncature par MJ, le texte initial est conservé. Vérifiez les nombres et les négations avant la lecture.

[bundle_local_llm_macos.sh](../../../scripts/bundle_local_llm_macos.sh) · [MjLlmProvider.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/MjLlmProvider.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

[Ajouter une langue et un modèle](LANGUAGE_MODEL_GUIDE.md) · [Cahier des charges initial de Gemma 2](PROMPT_LLM_INTEGRATION.md)

---

**Documents sources**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
