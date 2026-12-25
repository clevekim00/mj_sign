# Guide de SignBridge

[한국어](../ko/README.md) · [English](../en/README.md) · [日本語](../ja/README.md) · [简体中文](../zh/README.md) · **Français** · [Deutsch](../de/README.md) · [Español](../es/README.md)

[SignBridge](../../../README_fr.md)

**À mesure que les commandes vocales se généralisent, les personnes sourdes et les autres personnes qui signent doivent pouvoir accomplir les mêmes tâches dans leur langue.**

[Idée centrale](CORE_IDEA.md) · [Architecture](PROJECT_ARCHITECTURE.md) · [Exemples](SAMPLES.md) · [Glossaire](GLOSSARY.md)

LinguaSign ajoute deux boutons au champ de saisie pour signer ou dicter. Vérifiez le mot proposé, modifiez votre message et choisissez de le faire lire à voix haute si vous le souhaitez.

Le lexique personnel de la version web compare les mouvements des mains à des signes isolés de la langue des signes coréenne que vous enregistrez. Les sept profils du serveur renvoient des réponses simulées par défaut. Aucun modèle entraîné pour la traduction en continu n’est fourni.

Les deux exemples proposent sept langues d’affichage. Changer de langue d’affichage conserve la langue des signes, la voix et le profil serveur choisis. Les langues de dictée et de lecture vocale dépendent du navigateur et de l’appareil.

[guide de saisie](SIGN_INPUT_GUIDE.md) · [Exemples](SAMPLES.md)

## Démarrage rapide

Exécutez chaque bloc dans un terminal distinct à la racine du dépôt.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Ouvrez l’adresse locale affichée dans le terminal, autorisez la caméra et enregistrez un signe dans votre lexique. Cet exercice fonctionne sans serveur de modèles.

## Saisie et exemples

- [Écrire un message en signant ou en dictant](SIGN_INPUT_GUIDE.md)
- [Exécuter les exemples web et mobiles](SAMPLES.md)
- [Passer du traitement local au serveur](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [Démonstration du serveur et de l’application](SIGN_GEMMA_APP_DEMO.md)

## Intégration et protocoles

- [Architecture du système](PROJECT_ARCHITECTURE.md)
- [Intégration du champ et référence API/SPI](API_SPI_REFERENCE.md)
- [Flux en temps réel et reprise sur erreur](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [Protocole du serveur de modèles](MODEL_PROTOCOL.md)

## Langues, modèles et exploitation

- [Ajouter une langue et un modèle](LANGUAGE_MODEL_GUIDE.md)
- [Reformulation avec MJ Hub](LLM.md)
- [Générer des gestes à partir de texte ou de parole](SIGN_SYNTHESIS_DESIGN.md)
- [Exploitation et vérification](OPERATIONS.md)

## Évaluation et historique

- [Revue technique et priorités](REVIEW_AND_ENHANCEMENT_PLAN.md)
- [Accessibilité et évaluation](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [Notes de recherche sur SignGemma](SIGN_GEMMA_RESEARCH.md)
- [Cahier des charges initial de Gemma 2](PROMPT_LLM_INTEGRATION.md)

## Présentation et communication

- [Découvrir LinguaSign](PROJECT_PROMOTION.md)
- [Propositions de publications](SOCIAL_POSTS.md)

---

**Documents sources**
[docs/README.md](../../../docs/README.md) · [docs/backend/README.md](../../../docs/backend/README.md) · [docs/embedded/README.md](../../../docs/embedded/README.md)
