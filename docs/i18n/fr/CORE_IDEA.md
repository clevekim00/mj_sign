# Idée centrale

[한국어](../ko/CORE_IDEA.md) · [English](../en/CORE_IDEA.md) · [日本語](../ja/CORE_IDEA.md) · [简体中文](../zh/CORE_IDEA.md) · **Français** · [Deutsch](../de/CORE_IDEA.md) · [Español](../es/CORE_IDEA.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

[Architecture](PROJECT_ARCHITECTURE.md) · [Exemples](SAMPLES.md) · [Glossaire](GLOSSARY.md)

SignBridge expose des modèles de reconnaissance des langues des signes via une API. Les applications envoient une vidéo ou les coordonnées de points clés et reçoivent un texte à vérifier.

[Service de reconnaissance des signes](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

**À mesure que les commandes vocales se généralisent, les personnes sourdes et les autres personnes qui signent doivent pouvoir accomplir les mêmes tâches dans leur langue.**

Quelques mots suffisent pour régler un minuteur à la voix. Si une personne qui signe doit parcourir plusieurs menus, le même geste du quotidien lui demande plus d’efforts. J’ai lancé SignBridge pour réduire cet écart.

## Et si l’application comprend dix minutes au lieu de cinq ?

L’objectif est de pouvoir signer la demande, vérifier la durée à l’écran, puis corriger le nombre ou annuler avant le démarrage. Une alerte visuelle doit aussi indiquer la fin du décompte.

## Ce que vous pouvez essayer aujourd’hui

La démo web compare les mouvements des mains à des signes isolés que vous enregistrez en langue des signes coréenne. Choisissez une suggestion, modifiez le message et lancez la lecture à voix haute si vous le souhaitez. La démo ne pilote pas l’appareil et ne traduit pas les échanges en continu.

## [Évaluation de l’accessibilité](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

Testez la même tâche avec des personnes sourdes et d’autres personnes qui signent. Peuvent-elles la terminer seules sans parler ni écouter ? Combien d’étapes faut-il pour corriger une erreur ? Le résultat est-il visible ?
