# Découvrir LinguaSign

[한국어](../ko/PROJECT_PROMOTION.md) · [English](../en/PROJECT_PROMOTION.md) · [日本語](../ja/PROJECT_PROMOTION.md) · [简体中文](../zh/PROJECT_PROMOTION.md) · **Français** · [Deutsch](../de/PROJECT_PROMOTION.md) · [Español](../es/PROJECT_PROMOTION.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

**À mesure que les commandes vocales se généralisent, les personnes sourdes et les autres personnes qui signent doivent pouvoir accomplir les mêmes tâches dans leur langue.**

[Idée centrale](CORE_IDEA.md) · [Architecture](PROJECT_ARCHITECTURE.md) · [Exemples](SAMPLES.md) · [Glossaire](GLOSSARY.md)

**Pourquoi ajouter un bouton pour signer à côté du micro ?**

En regardant le micro dans une messagerie, je me suis demandé pourquoi on pouvait dicter un message sans pouvoir le signer. Un service qui ne fonctionne qu’à la voix risque d’exclure de la conversation les personnes sourdes qui signent. J’ai pensé à la tristesse ou à la colère que cette exclusion pouvait susciter.

Pour moi, il est juste que chacun puisse participer dans sa langue, qu’on parle ou qu’on signe. J’ai créé LinguaSign pour y contribuer à mon échelle, en commençant par le champ de saisie.

Pour moi, un accès équitable, c’est pouvoir aller au bout d’une tâche en toute autonomie. Il faut pouvoir signer une commande, vérifier à l’écran ce que l’application a compris, puis corriger ou annuler.

LinguaSign ajoute deux boutons au champ de saisie pour signer ou dicter. Vérifiez le mot proposé, modifiez votre message et choisissez de le faire lire à voix haute si vous le souhaitez.

Enregistrez une salutation habituelle. Refaites le geste, vérifiez le mot proposé et insérez-le dans votre message. Vous gardez la main sur chaque mot avant la lecture vocale.

Le lexique personnel de la version web compare les mouvements des mains à des signes isolés de la langue des signes coréenne que vous enregistrez. Les sept profils du serveur renvoient des réponses simulées par défaut. Aucun modèle entraîné pour la traduction en continu n’est fourni.

## Exemples

[Exemples](SAMPLES.md) · [Serveur vidéo en langue des signes](../../../sample/backend/model_server/sign_video/README.md) · [Saisie web](../../../sample/backend/web_app/README.md)

Les deux exemples proposent sept langues d’affichage. Changer de langue d’affichage conserve la langue des signes, la voix et le profil serveur choisis.

## React · Capacitor · Flutter

Intégrez les exemples à un champ de discussion ou de recherche. Essayez le lexique personnel sur le web puis explorez les commandes et le traitement des résultats dans l’application.

[Écrire un message en signant ou en dictant](SIGN_INPUT_GUIDE.md) · [Exécuter les exemples web et mobiles](SAMPLES.md) · [Intégration du champ et référence API/SPI](API_SPI_REFERENCE.md) · [Propositions de publications](SOCIAL_POSTS.md)

---

**Documents sources**
[docs/embedded/PROJECT_PROMOTION_EN.md](../../../docs/embedded/PROJECT_PROMOTION_EN.md) · [docs/embedded/PROJECT_PROMOTION_KO.md](../../../docs/embedded/PROJECT_PROMOTION_KO.md)
