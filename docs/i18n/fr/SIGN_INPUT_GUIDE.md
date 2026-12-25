# Écrire un message en signant ou en dictant

[한국어](../ko/SIGN_INPUT_GUIDE.md) · [English](../en/SIGN_INPUT_GUIDE.md) · [日本語](../ja/SIGN_INPUT_GUIDE.md) · [简体中文](../zh/SIGN_INPUT_GUIDE.md) · **Français** · [Deutsch](../de/SIGN_INPUT_GUIDE.md) · [Español](../es/SIGN_INPUT_GUIDE.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

**À mesure que les commandes vocales se généralisent, les personnes sourdes et les autres personnes qui signent doivent pouvoir accomplir les mêmes tâches dans leur langue.**

[Idée centrale](CORE_IDEA.md) · [Architecture](PROJECT_ARCHITECTURE.md) · [Exemples](SAMPLES.md) · [Glossaire](GLOSSARY.md)

LinguaSign ajoute deux boutons au champ de saisie pour signer ou dicter. Vérifiez le mot proposé, modifiez votre message et choisissez de le faire lire à voix haute si vous le souhaitez.

Le lexique personnel de la version web compare les mouvements des mains à des signes isolés de la langue des signes coréenne que vous enregistrez. Les sept profils du serveur renvoient des réponses simulées par défaut. Aucun modèle entraîné pour la traduction en continu n’est fourni.

## Démarrage rapide

Exécutez chaque bloc dans un terminal distinct à la racine du dépôt.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[Saisie web](http://localhost:5173/input.html?lang=fr) · [Studio](http://localhost:5173/?lang=fr) · [Vite](../../../sample/backend/web_app/README.md)

Les deux exemples proposent sept langues d’affichage. Changer de langue d’affichage conserve la langue des signes, la voix et le profil serveur choisis.

Utilisez Node 24. Ouvrez l’adresse localhost indiquée par Vite. Sur un autre appareil, passez par HTTPS pour la caméra. Au premier lancement, le navigateur télécharge le modèle MediaPipe et les fichiers WASM.

## Enregistrer un signe avec la caméra

1. Dans le lexique personnel, choisissez la saisie en langue des signes et autorisez la caméra. Gardez les deux mains dans le cadre.
2. Saisissez un mot comme « merci » et lancez l’enregistrement. Après une seconde, signez pendant deux secondes. Vous pouvez ajouter plusieurs exemples par mot.
3. Lancez la reconnaissance et refaites le signe. Acceptez la suggestion pour l’insérer au curseur ou remplacer la sélection. Ignorez les erreurs.
4. Arrêtez la caméra et touchez le micro pour dicter une fois. Relisez le texte puis touchez le haut-parleur pour lancer ou arrêter la lecture.

## Utiliser une vidéo

Enregistrez une vidéo d’environ deux secondes contenant un seul signe, puis testez une autre prise. Le système utilise 8 à 32 images où les mains sont suivies et s’arrête à 32. L’algorithme DTW compare la forme des mains et le trajet des poignets. Recommencez si les mains sont cachées ou si plusieurs mots se ressemblent.

## 한국어 ↔ Français

| 한국어 | Français |
| --- | --- |
| 내 한국수어 단어장 | Mon lexique KSL |
| 수어 입력 | Signer |
| 동작 등록 | Enregistrer le signe |
| 단어 인식 | Reconnaître le mot |
| 영상으로 등록 | Enregistrer depuis la vidéo |
| 영상에서 인식 | Reconnaître sur vidéo |
| 후보 넣기 | Insérer |
| 음성 입력 | Dicter |
| 읽어주기 | Lire à voix haute |
| 서버 인식 | Reconnaissance serveur |
| 영상 열기 | Ouvrir une vidéo |

## Données et autorisations

La mémoire contient jusqu’à 60 exemples. Touchez un mot pour supprimer ses exemples. Actualiser ou changer de mode efface tout. En mode serveur, choisissez la langue et ouvrez la caméra ou un fichier. Attendez la dernière réponse avant de fermer. Une nouvelle capture vide les suggestions en attente.

Le mode personnel traite les coordonnées sur l’appareil. La reconnaissance sur serveur transmet les coordonnées des mains, la session et la langue. L’image et le son restent sur l’appareil. La synthèse en langue des signes envoie le texte au serveur. Selon l’appareil ou le navigateur, la dictée et la lecture peuvent utiliser des services externes.

[Démonstration du serveur et de l’application](SIGN_GEMMA_APP_DEMO.md) · [Intégration du champ et référence API/SPI](API_SPI_REFERENCE.md) · [Reformulation avec MJ Hub](LLM.md) · [Générer des gestes à partir de texte ou de parole](SIGN_SYNTHESIS_DESIGN.md)

---

**Documents sources**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
