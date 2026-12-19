# Revue technique et priorités

[한국어](../ko/REVIEW_AND_ENHANCEMENT_PLAN.md) · [English](../en/REVIEW_AND_ENHANCEMENT_PLAN.md) · [日本語](../ja/REVIEW_AND_ENHANCEMENT_PLAN.md) · [简体中文](../zh/REVIEW_AND_ENHANCEMENT_PLAN.md) · **Français** · [Deutsch](../de/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Español](../es/REVIEW_AND_ENHANCEMENT_PLAN.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

Le lexique personnel de la version web compare les mouvements des mains à des signes isolés de la langue des signes coréenne que vous enregistrez. Les sept profils du serveur renvoient des réponses simulées par défaut. Aucun modèle entraîné pour la traduction en continu n’est fourni.

## P1 · WebSocket · LLM

Distinguez état, erreur et résultat. Vérifiez que les états et les simulations restent hors du champ. Réservez la reformulation automatique aux résultats réels définitifs assez fiables. Conservez le texte initial en cas d’échec.

## P2 · Flutter · MediaPipe

Sur appareil, testez l’extracteur, le refus des autorisations, le changement de caméra, les trames perdues et la fin de session.

## P3 · Kafka · RabbitMQ

Surveillez séparément courtier et inférence. Testez l’envoi et la réception, puis cherchez les doublons après reprise.

[Exécuter les exemples web et mobiles](SAMPLES.md) · [Exploitation et vérification](OPERATIONS.md) · [Accessibilité et évaluation](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

---

**Documents sources**
[docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md](../../../docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md)
