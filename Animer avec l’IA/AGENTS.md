# Consignes pour l’agent

Ce dossier accompagne le tutoriel n° 4 des Électrons Libres. La personne qui vous parle n’est peut-être pas développeuse. C’est vous qui lancez les commandes, installez les bibliothèques et regardez les images. Elle décide, choisit et écoute.

**Si la personne veut refaire le film de vœux des Électrons Libres pour sa marque**, le moteur existe déjà : lisez cette page jusqu’à « La voix gratuite et la transcription », puis suivez [voeux/AGENTS.md](voeux/AGENTS.md).

## Manière de travailler

- Répondez en français simple. Une étape à la fois, une phrase pour dire ce que vous faites, une autre pour dire ce que vous avez obtenu.
- Montrez les images et donnez le chemin complet des vidéos produites.
- Ne demandez jamais un mot de passe, une clé ou un numéro de carte dans la conversation. Ne créez pas de compte, ne publiez rien. Un service payant ne se lance que si la personne l’a demandé dans son message, après avoir annoncé la quantité ; seule exception prévue ici : ElevenLabs, par `voix.py`.
- Montrez avant de multiplier. Un personnage, un objet ou un décor se valide seul ; on fabrique la suite ensuite.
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
2. **Les éléments, puis les images.** Personnage, décor, objet en 3D : voir « Fabriquer les éléments ». Les images des scènes viennent après, et chacune reçoit les éléments en modèle.
3. **Les plans filmés.** Deux ou trois au maximum, de cinq secondes chacun, placés aux grands moments. Ils viennent de la personne, d’un générateur qu’elle utilise elle-même, ou d’`exemple/rushes`. Voir « Les plans filmés » plus bas.
4. **Un dossier à part.** `mon-film/elements/` (planche, décor, objet en 3D), `mon-film/images/`, `mon-film/rushes/`, `mon-film/son/`, `mon-film/rendus/film-v1.mp4`, puis `film-v2.mp4`, sans remplacer le précédent. La maquette reste intacte.
5. **Le son avant le montage.** Un fichier par phrase. Mesurez sa durée réelle et calez les scènes dessus. Ne ralentissez pas et n’accélérez pas une voix pour la faire tenir : raccourcissez le texte. Laissez respirer : la musique doit exister seule par moments.
6. **Le mixage.** `outils/voix/bin/python mixer.py mon-film/son/mixage.json` assemble les phrases, la musique et les impacts, baisse la musique sous la voix et règle le volume à −16 LUFS. Le format du fichier est expliqué au début de `mixer.py`. Un raccord fort sur chacun des grands moments, pas partout. Utilisez le fichier produit comme seule piste sonore du film.

`exemple/musique/bal-extrait.mp3` dure soixante secondes. C’est *Bushwick Tarantella*, de Kevin MacLeod, sous licence CC BY 4.0, remonté pour raconter le bal ; le tonnerre est ajouté.

| Temps | Ce qu’on entend |
| --- | --- |
| 0 à 1,2 s | l’accordéon seul, un souffle |
| 1,2 à 25,2 s | le bal explose et danse |
| 25,2 à 28 s | un coup de tonnerre, puis plus de musique |
| 28 à 34,2 s | l’accordéon seul, dans le noir |
| 34,2 à 56,2 s | le bal repart, sommet vers 41 s |
| 56,2 à 60 s | dernier accent, puis la résonance |

Calez le récit sur ces repères et vérifiez-les à l’oreille ou sur la forme d’onde. Laissez vide de paroles la seconde qui suit le tonnerre. Dans les crédits, citez l’auteur et la licence, et dites que le morceau est coupé et remonté.

## Fabriquer les éléments

Un élément est ce que l’on prépare une fois pour s’en resservir à chaque plan : un personnage, un décor, un objet. Rangez tout dans `mon-film/elements/`, avec une fiche `mon-film/elements/LISEZMOI.md` qui note, pour chacun, la consigne exacte, la référence jointe et ce qui a été refusé.

### Le personnage

1. **La fiche.** Âge, silhouette, visage, vêtements, objet qu’il ne quitte pas, matière. Trois signes doivent suffire à le reconnaître de dos, de loin ou dans l’ombre : une forme, une couleur, un accessoire. Restez sur un personnage imaginaire, qui ne ressemble à personne de connu.
2. **Le choix.** Trois propositions vraiment différentes, même cadrage, même lumière. La personne choisit.
3. **La planche.** Une seule image en 16:9, fond neutre, lumière égale, sans ombre dure : de face, de trois quarts, de profil et de dos, en pied, puis quatre expressions. Joignez le portrait choisi. Aucun texte.
4. **Le contrôle.** Comparez chaque vue au portrait, signe par signe : nombre de boutons, côté du clavier, couleur de l’écharpe, forme de la moustache. Une planche fausse contamine toutes les images : refaites-la avant de continuer.
5. **L’usage.** À chaque image où il apparaît, joignez **la planche elle-même**. Ne partez jamais de la dernière image produite : l’erreur s’ajoute à l’erreur, et au bout de cinq images ce n’est plus lui. Dites ce qui ne change pas (visage, tenue, objet), puis seulement ce qui change (cadrage, geste, lumière).

Avec Codex, le générateur d’images fait partie de l’abonnement à ChatGPT. Pour les scènes : format 16:9, l’objectif, la source de lumière, la place laissée au titre, ni texte ni logo. Regardez chaque image en grand : mains, doigts, touches, visages du fond. Sans générateur, prenez les images de la personne ou celles d’`exemple/images`.

### Le décor

Une image du lieu, vide, dans la lumière du film. Joignez-la à chaque scène qui s’y passe, avec la planche du personnage. Si la nuit et la lumière changent dans l’histoire, faites la variante à partir de la première, pas d’une nouvelle description.

### L’objet en 3D

Utile pour un objet que l’on veut montrer de près, sous plusieurs angles, ou ressortir dans un autre film. Inutile pour un plan unique : une image suffit.

**Blender, si l’ordinateur suit.** Regardez d’abord la mémoire vive, le processeur, la carte graphique et la place libre, puis donnez votre avis en deux phrases. Repères : moins de 8 Go de mémoire, un disque presque plein ou un Mac à puce Intel, faites l’objet en code. Sinon, prenez la dernière version de la série 5.2 sur <https://download.blender.org/release/Blender5.2/> (archive portable d’environ 400 Mo, 1,2 Go une fois ouverte), comparez son empreinte au fichier `.sha256`, rangez-la dans `outils/blender/`. Sur Mac, ouvrez l’image `.dmg` et copiez `Blender.app` dans ce dossier. Si Blender est déjà installé, servez-vous-en.

- Tout passe par un script Python : `outils/blender/blender --background --python mon-film/elements/accordeon.py -- --vue face`. La personne n’ouvre jamais Blender. Gardez le script et le fichier `.blend`.
- Modélisez d’après la planche, avec des mesures en centimètres. Répétez par le code ce qui se répète : plis du soufflet, touches, boutons. Arrondissez toutes les arêtes.
- **La matière fait la différence.** Une couleur unie et brillante donne un jouet en plastique. L’objet doit sembler sorti des mêmes mains que le personnage. Si vous savez créer des images, faites peindre les surfaces : la face de l’objet vue bien à plat, d’après la planche, sans ombre ni reflet, puis posez cette image sur le volume et tirez-en un léger relief. Sinon, composez la matière par calcul : grain du bois, traces de pinceau, arêtes usées, creux plus sombres.
- Éclairez comme dans le film : une lampe chaude par-derrière, une lumière douce et froide de l’autre côté, presque rien de face. Utilisez Cycles pour un gros plan.
- Prévoyez des réglages en haut du script : ouverture du soufflet, angle de la caméra, couleurs. C’est ce qui permet de refilmer l’objet plus tard sans rien refaire.
- Regardez trois vues fixes à basse qualité, à côté de la planche, corrigez et montrez-les. L’animation ne se calcule qu’avec l’accord de la personne. Mesurez une image avant d’en lancer cent et annoncez la durée. Laissez quelques cœurs libres avec `--threads`.
- Sortie : des images PNG à fond transparent (`film_transparent`), 30 par seconde, réunies avec FFmpeg en WebM VP9 avec transparence (`-c:v libvpx-vp9 -pix_fmt yuva420p`). HyperFrames le pose par-dessus un décor. Vérifiez la transparence sur une capture. Au montage, ne réduisez pas ce plan tant que l’objet touche un bord de son image : la coupe se verrait. Faites reculer la caméra dans Blender et regardez toutes les images du mouvement.

**En code, partout.** Three.js est déjà installé avec la maquette. Mêmes règles : mesures, pièces répétées, arêtes arrondies, matières, trois lumières. L’objet sera plus simple ; montrez-le en mouvement, dans une lumière contrastée. L’accordéon déjà rendu se trouve aussi dans `exemple/accordeon`.

### Les plans filmés

Un générateur de vidéo coûte à la seconde et ne refait jamais deux fois le même plan. Réservez-le à ce que ni le code ni la 3D ne savent faire : un visage qui vit, des mains, de l’eau, une foule.

- Partez toujours d’une image finie du film : elle fixe le cadre, la lumière et le visage. Si le générateur accepte des images de référence, ajoutez la planche du personnage.
- Écrivez la consigne en anglais avec sa traduction : le mouvement de la caméra, **un seul** geste, puis ce qui ne change pas. Cinq secondes, un seul plan, ni texte ni parole.
- Préparez un dossier `mon-film/plans-a-filmer/` : l’image de départ, la planche et la consigne de chaque plan, prêtes à déposer sur le site du générateur. C’est la personne qui s’en charge.
- À la réception, regardez une image tous les dixièmes de seconde. Une main à six doigts, un clavier qui fond, un visage qui change : dites-le, avec l’instant, et proposez une consigne plus simple.

### La voix avec ElevenLabs

Seulement si la personne le demande. La clé ne passe jamais par la conversation.

1. Si votre application propose une fiche sécurisée pour saisir un secret (dans T3 Code, l’outil `request_secret`, avec `delivery: "file"`), servez-vous-en et copiez le fichier reçu vers `outils/cles/elevenlabs.txt` sans l’afficher. Sinon, créez ce fichier vide et ouvrez-le dans l’éditeur de texte de l’ordinateur (`open -t` sur Mac, `notepad` sous Windows, `xdg-open` sous Linux) : la personne colle sa clé, enregistre et vous prévient.
2. Ne lisez jamais ce fichier : ni `cat`, ni recherche, ni copie dans une commande. Seul `voix.py` l’ouvre. Vérifiez avec `python voix.py --verifier`.
3. Proposez trois voix (`python voix.py --voix`) et faites-les entendre sur une seule phrase. Choisissez des voix dont la langue d’origine est le français : elles viennent de la bibliothèque et demandent une offre payante. Avec l’offre gratuite, seules les voix de base passent par l’API ; elles parlent français avec un léger accent, dites-le.
4. Écrivez `mon-film/son/voix.json`, lancez-le avec `--compter`, annoncez le nombre de signes, puis enregistrez. Une phrase corrigée se refait seule.
5. À la fin, rappelez à la personne de supprimer la clé sur le site et effacez le fichier avec son accord.

## Garder pour la prochaine fois

Quand le film est fini, rangez dans `boite-a-elements/` ce qui resservira : la planche et le portrait du personnage, le décor, le script et le fichier de l’objet en 3D, `voix.json` sans la clé, la palette, les polices, la musique et son crédit, `plan.md`, le code du film. Ajoutez `LISEZMOI.md` : pour chaque élément, à quoi il sert, comment le relancer, ce qu’il ne faut pas changer.

Mettez en haut du code du film les textes variables (date, heure, lieu, prix, chiffres), en un seul endroit. Le film suivant commence en changeant ces lignes. Avant de générer quoi que ce soit, cherchez dans la boîte.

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
5. Le film définitif doit s’ouvrir partout : H.264, `-pix_fmt yuv420p -movflags +faststart`, `-crf 16`, son en AAC. N’exportez pas « sans perte » : une minute pèserait plus d’un gigaoctet et beaucoup de téléphones la refuseraient.
6. Une copie légère en 720p : `ffmpeg -n -i film-v1.mp4 -vf "scale=1280:720:flags=lanczos" -c:v libx264 -crf 20 -c:a copy film-v1-720p.mp4`.
7. Sur les deux fichiers, `ffmpeg -i film-v1.mp4 -vf "freezedetect=n=-56dB:d=0.3,blackdetect=d=0.1" -an -f null -`. Une alerte désigne un passage à regarder. Si l’image est figée sans raison, ajoutez du mouvement ; ne relevez pas le seuil pour faire passer le test.
8. Le film regardé et écouté en entier, comme expliqué plus haut.
9. La voix transcrite avec `transcrire.py` et comparée au texte prévu. Une différence peut venir de la transcription : réécoutez avant de refaire la phrase.
10. Une liste courte : ce qui a été vérifié et comment, ce qui a été corrigé, ce que la personne doit juger.
