# Glossaire

[한국어](../ko/GLOSSARY.md) · [English](../en/GLOSSARY.md) · [日本語](../ja/GLOSSARY.md) · [简体中文](../zh/GLOSSARY.md) · **Français** · [Deutsch](../de/GLOSSARY.md) · [Español](../es/GLOSSARY.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

[Idée centrale](CORE_IDEA.md) · [Architecture](PROJECT_ARCHITECTURE.md) · [Exemples](SAMPLES.md) · [Évaluation de l’accessibilité](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

| Terme | Sens dans ce projet |
| --- | --- |
| **LinguaSign** | Le produit qui permet de signer et de vérifier le texte proposé. |
| **SignBridge** | La plateforme qui relie les applications aux modèles de reconnaissance. |
| **SignInputKit** | Le kit de développement pour intégrer la saisie en langue des signes. |
| **KSL · ASL** | La langue des signes coréenne et la langue des signes américaine sont distinctes. Traduire l’interface ne suffit pas pour reconnaître une langue des signes. |
| **STT · Sign to Text** | Dans ce projet, conversion d’un signe en proposition de texte. |
| **ASR · Automatic Speech Recognition** | Transcription de la parole. Une commande vocale exige aussi que l’application exécute la demande. |
| **TTS · Text to Speech** | Lecture du texte à voix haute à la demande de la personne. |
| **Sign to Speech** | Lecture par TTS du texte signé après vérification par son auteur. |
| **Landmark** | Coordonnées de points de la main, par exemple les articulations des doigts, extraites de la vidéo dans la démo web. |
| **DTW · Dynamic Time Warping** | Aligne les mouvements dans le temps pour les comparer à un exemple enregistré, même si leur vitesse varie. |
| **LLM · Large Language Model** | Modèle facultatif qui reformule le texte après reconnaissance. Ce parcours transmet du texte au modèle. |
| **Mock** | Réponse simulée pour tester l’intégration. Elle ne mesure pas la reconnaissance des signes. |
