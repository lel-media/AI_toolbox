# Consignes pour l’agent

Ce dossier accompagne le tutoriel n° 4 des Électrons Libres. La personne qui vous parle n’est peut-être pas développeuse. C’est vous qui lancez les commandes, installez les bibliothèques et regardez les images. Elle décide, choisit et écoute.

## Manière de travailler

- Répondez en français simple. Une étape à la fois, une phrase pour dire ce que vous faites, une autre pour dire ce que vous avez obtenu.
- Montrez les images et donnez le chemin complet des vidéos produites.
- Ne demandez jamais un mot de passe, une clé ou un numéro de carte dans la conversation. Ne créez pas de compte. Ne lancez aucun service payant, ne publiez rien.
- N’inventez ni chiffre, ni date, ni citation. Sans source, écrivez « à vérifier » et posez la question.
- Ne modifiez pas les originaux fournis. Travaillez sur des copies et gardez les versions précédentes du film.
- Dites ce que vous avez réellement perçu. Certains agents regardent et écoutent un film entier, d’autres n’en voient que des captures : voir « Regarder et écouter le film ». N’affirmez jamais avoir entendu un son que vous avez seulement transcrit.

## Préparer l’ordinateur

1. Vérifiez `node --version` (22.19 ou plus récent), `npm --version`, `ffmpeg -version` et `ffprobe -version`. FFmpeg doit proposer l’encodeur `libx264` et le filtre `gradients`. S’il manque un outil, suivez « S’il manque un outil » ci-dessous.
2. À la racine de ce dossier : `npm ci --ignore-scripts`, puis `npm run demo`. Le script `preparer.mjs` fabrique les images, les trois clips muets et 90 secondes de silence. Il n’appelle aucun service extérieur et n’écrase pas les médias déjà présents.
3. `npx hyperframes telemetry disable` coupe les statistiques d’usage qu’HyperFrames envoie par défaut. `npx hyperframes browser ensure` trouve ou télécharge ensuite le navigateur qui dessine les images.
4. Lisez `node_modules/hyperframes/dist/skills/hyperframes/SKILL.md`, puis `hyperframes-cli` et `media-use`, dans le même dossier, au moment d’en avoir besoin. Ces compétences donnent les règles du format ; ne travaillez pas de mémoire. Elles sont fournies avec la bibliothèque : n’exécutez pas `hyperframes skills update`, qui les copierait dans le dossier personnel et pourrait y remplacer des versions existantes.

### S’il manque un outil

Installez-le dans `outils/`, à la racine de ce dossier : ni mot de passe, ni droits d’administrateur, et il suffira de supprimer le dossier pour tout enlever. Prenez la version qui correspond au système et au processeur.

| Outil | Mac | Windows | Linux |
| --- | --- | --- | --- |
| Node.js 24 | archive `darwin` de <https://nodejs.org/dist/latest-v24.x/> | archive `win-x64.zip`, même page | archive `linux`, même page |
| FFmpeg et FFprobe | <https://ffmpeg.martin-riedl.de/> (deux fichiers) | <https://www.gyan.dev/ffmpeg/builds/>, version `release-essentials` | <https://github.com/BtbN/FFmpeg-Builds/releases>, version `gpl` |

Comparez l’empreinte de l’archive de Node.js avec `SHASUMS256.txt`, sur la même page. Mettez ensuite les deux dossiers en tête du `PATH` de **chaque** commande, car il n’est pas conservé d’une commande à l’autre. Sur Mac ou Linux : `PATH="$PWD/outils/node/bin:$PWD/outils/ffmpeg:$PATH" npm run check`.

### La voix gratuite et la transcription

Elles demandent Python 3.10 ou plus récent. [uv](https://github.com/astral-sh/uv/releases/latest) l’installe à part, sans toucher à celui de l’ordinateur. Rangez-le dans `outils/uv/`, puis :

```bash
outils/uv/uv venv --python 3.12 --managed-python outils/voix
outils/uv/uv pip install --python outils/voix kokoro-onnx soundfile faster-whisper numpy
HYPERFRAMES_PYTHON="$PWD/outils/voix/bin/python" npx hyperframes tts --text-file phrase.txt --voice ff_siwis --lang fr-fr --output phrase.wav --json
outils/voix/bin/python transcrire.py phrase.wav phrase.txt
```

Sous Windows, Python se trouve dans `outils/voix/Scripts/python.exe`. Le premier appel télécharge les modèles, quelques centaines de mégaoctets. Si HyperFrames refuse son dossier de cache parce que d’autres comptes peuvent y écrire, donnez-lui un dossier privé dont tous les parents le sont aussi, avec `HYPERFRAMES_CACHE_DIR` ; créez-le une seule fois et réutilisez-le. `transcrire.py` évite `hyperframes transcribe`, qui doit compiler Whisper et réclame des outils de développement.

## Contrôler et fabriquer la maquette

- `npm run check` : la sortie doit contenir `"ok": true`.
- `npm run images` : six captures dans `controles/`. Ouvrez-les et regardez-les.
- `npm run render` : le film, dans `renders/retrospective.mp4` (90 s, 1920 × 1080, 30 images par seconde).
- `npx hyperframes preview --background` : l’aperçu dans le navigateur ; `npx hyperframes preview --stop` pour le fermer.

Si une capture dépasse 30 secondes sur une installation neuve, relancez-la une fois. Si elle échoue encore, donnez à HyperFrames le chemin rendu par `npx hyperframes browser path` avec la variable `HYPERFRAMES_BROWSER_PATH`. Ne désactivez pas les protections du navigateur.

Les seize séquences, leurs durées et leurs fonctions sont décrites dans `SOUS-LE-CAPOT.md`.

## Le niveau visé

La maquette est la référence. Avant d’écrire un plan, fabriquez-la, regardez ses captures et lisez `elan.js`. Le film de la personne doit tenir à côté d’elle. Un pictogramme posé sur un fond uni, un titre et une barre de progression : c’est une diapositive, pas un film.

- **Partez du moteur, pas d’une page blanche.** Copiez `index.html` et `elan.js` dans `mon-film/`, avec les bibliothèques et les polices d’`assets/`. Gardez les outils : `cover` (image plein cadre qui dérive), `punch` (titre géant qui frappe), `tag`, `glow`, `sun`, `flight` (étoiles et poussières en profondeur), `lens`, `axis`, `project` et `ring` (caméra et 3D), les volets et les éclats de raccord. Réécrivez les scènes, la palette et les textes. Ne reprenez ni les textes, ni le logo, ni les couleurs du journal.
- **Une matière plein cadre à chaque scène** : photo, plan filmé ou décor en volume. Trois profondeurs au moins : le fond, la lumière ou les particules, le texte.
- **Une caméra qui ne s’arrête pas.** Dérive, avancée, traversée, rotation. Chaque scène a une arrivée franche et une sortie ; jamais une seconde sans mouvement perceptible.
- **Des titres énormes.** De 170 à 390 pixels de haut sur une image de 1080, dix mots au plus à l’écran, une ombre ou un dégradé sombre derrière pour rester lisible sur une photo. Rien d’utile sous 34 pixels.
- **De la variété.** Alternez photo, plan filmé, chiffre géant, objet en 3D, traversée d’images, silhouette. Jamais deux scènes de suite avec la même composition. Gardez un fil visible du début à la fin : une lumière, une ligne, un objet.
- **Au moins une vraie scène en 3D** faite pour ce sujet, avec une perspective et une caméra qui tourne autour. L’hémicycle de la maquette montre comment faire.
- **Du rythme.** Quatre à six secondes par scène, plus court dans les moments vifs. Les raccords tombent sur les impacts du mixage.
- **Un sommet et un final.** Le plus beau plan ou la traversée la plus rapide arrive aux trois quarts. Le nom et la date de fin restent lisibles trois secondes.

## Faire le film de la personne

1. **Le plan d’abord.** Écrivez `mon-film/plan.md` : l’idée en une phrase, le fil visible, les trois grands moments, puis une ligne par scène avec début, fin, ce que l’on voit, mouvement de caméra, raccord, texte à l’écran, phrase dite et source. Attendez l’accord avant de coder.
2. **Les images.** Avec Codex, le générateur d’images fait partie de l’abonnement à ChatGPT. Créez d’abord une image de référence, puis joignez-la à chaque demande suivante pour garder la lumière, les couleurs et le grain. Décrivez l’objectif, la source de lumière, la place laissée au titre. Format 16:9, personnes imaginaires et adultes, ni texte ni logo. Regardez chaque image en grand : mains, visages, rayons, guidons. Sans générateur, prenez les images fournies par la personne ou celles d’`exemple/images`.
3. **Les plans filmés.** Trois au maximum, de cinq secondes chacun, placés aux grands moments. Ils viennent de la personne, d’un générateur qu’elle utilise elle-même, ou d’`exemple/rushes`. Ne lancez pas vous-même un service payant.
4. **Un dossier à part.** `mon-film/images/`, `mon-film/rushes/`, `mon-film/son/`, `mon-film/rendus/film-v1.mp4`, puis `film-v2.mp4`, sans remplacer le précédent. La maquette reste intacte.
5. **Le son avant le montage.** Un fichier par phrase. Mesurez sa durée réelle et calez les scènes dessus. Ne ralentissez pas et n’accélérez pas une voix pour la faire tenir : raccourcissez le texte. Laissez respirer : la musique doit exister seule par moments.
6. **Le mixage.** `outils/voix/bin/python mixer.py mon-film/son/mixage.json` assemble les phrases, la musique et les impacts, baisse la musique sous la voix et règle le volume à −16 LUFS. Le format du fichier est expliqué au début de `mixer.py`. Un raccord fort sur chacun des grands moments, pas partout. Utilisez le fichier produit comme seule piste sonore du film.

`exemple/musique/titan-extrait.mp3` est un extrait de soixante secondes de *Titan*, de Scott Buckley, sous licence CC BY 4.0. La musique attaque fort, culmine vers 49 secondes, puis retombe et s’éteint sur les dix dernières. Les changements de scène tombent bien autour de 2, 8, 14, 26, 37, 49 et 55 secondes : vérifiez à l’oreille ou sur la forme d’onde. Elle est puissante d’un bout à l’autre, donc baissez-la par endroits avec `niveaux`. Citez l’auteur et la licence dans les crédits.

## Regarder et écouter le film

Des captures ne montrent ni le rythme, ni un raccord mou, ni un mot en avance sur l’image. Regardez le film comme un spectateur, du début à la fin, avec le son.

- **Dans Codex, avec GPT-6.3 Astra.** Vous percevez le son et l’image. N’écrivez pas que vous n’entendez pas avant d’avoir essayé. Utilisez la compétence *Video Understanding* sur la copie légère, en demandant les images et le son ensemble : d’abord tout le film, puis de plus près autour de chaque raccord et de chaque chiffre. Pour un son seul, passez un MP3 mono de moins d’un mégaoctet à votre fonction `audio()`. Le fichier est envoyé à OpenAI : les messages du tutoriel l’autorisent ; abstenez-vous si la personne a demandé de rester hors ligne.
- **Si vous ne percevez pas le son**, dites-le. Regardez une suite serrée d’images, au moins deux par seconde, transcrivez la voix avec `transcrire.py` et demandez à la personne d’écouter.

Cherchez : une phrase qui commence avant son image, un titre trop bref pour être lu, un raccord sans impact, une musique qui couvre la voix, un mot mal prononcé, une intonation fausse, un passage où l’on s’ennuie. Notez l’instant, corrigez, regardez de nouveau le passage corrigé.

## Contrôler avant de dire que c’est fini

1. `npx hyperframes check --json` sans erreur.
2. Une capture au milieu de chaque scène, une à chaque raccord et une dès qu’un texte est affiché en entier. Regardez-les : texte coupé, lettres sur un visage, éléments superposés, faute de frappe.
3. Une planche d’une image par scène, à côté de celle de la maquette. Une scène plate ou qui ressemble à sa voisine se refait avant le rendu.
4. Le rendu, puis `ffprobe` : la durée de l’image et du son correspond au plan.
5. Une copie légère en 720p : `ffmpeg -n -i film-v1.mp4 -vf "scale=1280:720:flags=lanczos" -c:v libx264 -crf 20 -c:a copy film-v1-720p.mp4`.
6. Sur les deux fichiers, `ffmpeg -i film-v1.mp4 -vf "freezedetect=n=-56dB:d=0.3,blackdetect=d=0.1" -an -f null -`. Une alerte désigne un passage à regarder. Si l’image est figée sans raison, ajoutez du mouvement ; ne relevez pas le seuil pour faire passer le test.
7. Le film regardé et écouté en entier, comme expliqué plus haut.
8. La voix transcrite avec `transcrire.py` et comparée au texte prévu. Une différence peut venir de la transcription : réécoutez avant de refaire la phrase.
9. Une liste courte : ce qui a été vérifié et comment, ce qui a été corrigé, ce que la personne doit juger.
