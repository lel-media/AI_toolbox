# Sous le capot : la maquette, séquence par séquence

Le [tutoriel](README.md) se suit en parlant à un agent. Cette page est la documentation de la maquette : votre agent la lira pour s’y retrouver, et vous pouvez l’ouvrir si vous voulez comprendre le code ou taper les commandes vous-même.

## Lancer la maquette à la main

Il faut [Node.js](https://nodejs.org/) 22.19 ou plus récent avec npm, ainsi que [FFmpeg](https://ffmpeg.org/download.html) et FFprobe, dans une distribution qui contient le filtre `gradients` et l’encodeur `libx264`. Dans un terminal ouvert à côté de `package.json` :

```sh
npm ci --ignore-scripts
npm run demo
npm run check
npm run images
npm run preview
```

La première installation nécessite Internet. [HyperFrames](https://github.com/heygen-com/hyperframes) peut aussi télécharger un navigateur au premier contrôle. Le script [preparer.mjs](preparer.mjs) fabrique les images, les trois clips muets et les 90 secondes de silence sur votre ordinateur, sans appeler Grok ni ElevenLabs. Il laisse en place vos images, vidéos et pistes sonores. La sortie de `check` doit indiquer `ok: true`. Un double-clic sur `index.html` ne lance pas la chronologie : passez par l’aperçu, et arrêtez-le avec `Ctrl+C`.

**Si Chrome ne répond pas.** Lors d’un de nos tests sur une installation neuve, la capture a dépassé le délai de 30 secondes. Nous avons indiqué à HyperFrames le chemin de Chrome Headless Shell, puis relancé `npm run images`. Sous macOS ou Linux : `export HYPERFRAMES_BROWSER_PATH="/chemin/vers/chrome-headless-shell"`. Sous PowerShell : `$env:HYPERFRAMES_BROWSER_PATH="C:\chemin\vers\chrome-headless-shell.exe"`. Ne désactivez pas les protections du navigateur.

## Les seize séquences

Dans [index.html](index.html), trois balises `video` donnent le début et la durée de chaque plan. Le canevas vient par-dessus. Dans [elan.js](elan.js), cherchez `const frames` : chaque paire associe une seconde de départ à une fonction. La fonction reçoit le temps écoulé **depuis le début de sa scène**. À 47,15 s, `corrections` en est donc à 4,15 s. GSAP cadence le dessin. Three.js calcule les positions en perspective et Canvas dessine le résultat.

| Secondes | Fonction | Ce que vous pouvez changer |
| --- | --- | --- |
| 0–6 | `opening` | Accroche et sélection des couvertures dans `covers` |
| 6–11 | `cities` | Première une, `municipales.jpg` |
| 11–17 | `chamber` | Effectifs du conseil fictif et position des sièges |
| 17–24 | `celeste` | Portrait, `jour.jpg`, et nom affiché |
| 24–31 | `chemistry` | Deux couvertures et leur décalage |
| 31–37 | `school` | Barres sur une échelle commune, écarts en points |
| 37–43 | `check` | Chiffre à révéler et contexte |
| 43–49 | `corrections` | Deux périodes à distinguer et travelling |
| 49–55 | `water` | Question, unité et périmètre de la mesure |
| 55–60 | `research` | Premier clip et légende |
| 60–64 | `neptune` | Objet, orbites et degré d’incertitude |
| 64–69 | `plasma` | Deuxième clip et compteur |
| 69–75 | `tunnel` | Traversée des unes et retour de Céleste |
| 75–80 | `story` | Dernière illustration et chute |
| 80–85 | `thanks` | Troisième clip et remerciements |
| 85–90 | `finale` | Horizon fixe, logo, millésime et adresse |

Si vous changez une durée, reportez les nouveaux départs dans `frames`, dans les balises vidéo et dans les repères de `calendar`. Ajustez la piste sonore et la durée totale dans le HTML et la chronologie GSAP. Pour un premier essai, gardez les durées et changez seulement une image ou un texte.

## Déplacer une seule image

1. Choisissez une photo horizontale avec un sujet près du centre. Exportez-la en JPEG 16:9 sous le nom `assets/lel/livrechimie.jpg`, à la place du dégradé de démonstration.
2. Dans [elan.js](elan.js), trouvez la fonction `chemistry`, puis `cover('livrechimie',time,427,1.04)`. Le troisième argument décale la photo en pixels. Remplacez `427` par `103` et enregistrez.
3. Lancez `npm run images`. Gardez une copie de `controles/at-25.9s.png` ailleurs : la prochaine capture du même instant remplacera celle-ci.
4. Remettez `427`, relancez `npm run images` et comparez. La photo s’est déplacée de 324 pixels vers la droite. Le titre n’a pas bougé. Retenez la valeur qui convient à votre photo, pas nécessairement la nôtre.

Dans le film, le premier réglage cachait une partie du visage. Dans votre version, contrôlez aussi la transition vers la seconde image à 28 s. Le fichier `assets/lel/journee.jpg` prend alors le relais. Une seule image fixe ne permet pas de juger ce raccord.

## Remplacer les trois mouvements

Les [six consignes originales et la direction de voix](PROMPTS.md) permettent d’étudier la méthode sans payer une nouvelle génération. Dans le film, trois images ont servi de départ à trois plans de cinq secondes. Ces images de fiction ne sont pas des documents scientifiques. Vous pouvez tout aussi bien utiliser des prises tournées avec votre téléphone.

| Début | Fichier de remplacement | Sujet du film |
| --- | --- | --- |
| 55 s | `assets/humaine-muet.mp4` | Reflet dans les lunettes |
| 64 s | `assets/fusion-muet.mp4` | Anneau de plasma |
| 80 s | `assets/orbite-muet.mp4` | Lever du soleil |

Par exemple, partez d’une vidéo `source.mp4` d’au moins cinq secondes. Exportez un fichier distinct, vérifiez le recadrage central, puis remplacez le clip voulu. La deuxième commande prépare le fond des cinq dernières secondes si vous remplacez le survol orbital. Déplacez alors `nouvel-horizon.jpg` vers `assets/orbite-fin.jpg`.

```sh
ffmpeg -n -i source.mp4 -t 5 -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=30" -an -c:v libx264 -pix_fmt yuv420p nouveau-plan.mp4
ffmpeg -n -ss 4.96 -i nouveau-plan.mp4 -frames:v 1 nouvel-horizon.jpg
```

## Caler une voix sans refaire toute la narration

Enregistrez votre propre voix ou une voix dont vous avez les droits. Commencez par une seule phrase à 17 s, puis laissez de la place à la suivante à 20,18 s. Dans notre premier essai, le logiciel de transcription comprenait mal « Céleste est née ». Nous avons repris « Le vingt-sept mai, on vous présentait Céleste », sans refaire les autres scènes. Écoutez la jonction : la transcription ne donne pas le ton.

Dans votre éditeur audio, placez les phrases sur une piste, la musique et les effets sur deux autres. Atténuez la musique sous les phrases. Exportez le mélange sur **exactement 90 secondes**, en WAV PCM stéréo à 48 kHz, puis remplacez `assets/mix.wav`. Les trois clips restent muets. Il ne faut pas ajouter une deuxième piste de voix dans le HTML.

## Vérifier le fichier que les gens recevront

```sh
npm run check
npm run render
ffprobe -v error -show_entries stream=codec_type,width,height,duration,nb_frames -of csv=p=0 renders/retrospective.mp4
ffmpeg -n -i renders/retrospective.mp4 -vf "scale=1280:720:flags=lanczos" -c:v libx264 -crf 18 -c:a copy renders/lecture.mp4
ffmpeg -i renders/lecture.mp4 -vf "freezedetect=n=-56dB:d=0.3" -an -f null -
```

Visez 2 700 images à 30 images par seconde et 90 secondes pour chaque piste. Avant un nouvel export, renommez les fichiers que vous souhaitez conserver. `freeze_start` signale un passage à regarder, pas nécessairement une erreur. Les fonds de démonstration peuvent produire des alertes différentes de celles du film. Pour contrôler le fichier 1080p, remplacez `lecture.mp4` par `retrospective.mp4` dans la dernière commande.

Notre premier fichier 1080p passait le test. La copie 720p déclenchait sept alertes entre 46 et 49 s. En cause : les cartes ne bougeaient plus assez après compression. Dans `corrections`, `const approach=.939+time*.019` fait avancer la caméra pendant six secondes, de 93,9 à 105,3 % de l’échelle initiale. Nous avons conservé le même seuil. Contrôlez les deux fichiers et écoutez la version finale sur le téléphone qui servira à la lire.
