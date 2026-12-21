# Consignes pour l’agent

Ce dossier accompagne le tutoriel n° 4 des Électrons Libres. La personne qui vous parle n’est peut-être pas développeuse. C’est vous qui lancez les commandes, installez les bibliothèques et regardez les images. Elle décide, choisit et écoute.

## Manière de travailler

- Répondez en français simple. Une étape à la fois, une phrase pour dire ce que vous faites, une autre pour dire ce que vous avez obtenu.
- Montrez les images et donnez le chemin complet des vidéos produites.
- Ne demandez jamais un mot de passe, une clé ou un numéro de carte dans la conversation. Ne créez pas de compte. Ne lancez aucun service payant, ne publiez rien.
- N’inventez ni chiffre, ni date, ni citation. Sans source, écrivez « à vérifier » et posez la question.
- Ne modifiez pas les originaux fournis. Travaillez sur des copies et gardez les versions précédentes du film.
- Vous n’entendez probablement pas le son. Dites-le, et demandez une écoute humaine avant toute diffusion.

## Préparer l’ordinateur

1. Vérifiez `node --version` (22.19 ou plus récent), `npm --version`, `ffmpeg -version` et `ffprobe -version`. FFmpeg doit proposer l’encodeur `libx264` et le filtre `gradients`. S’il manque un outil, proposez l’installation officielle pour le système de la personne et attendez son accord.
2. À la racine de ce dossier : `npm ci --ignore-scripts`, puis `npm run demo`. Le script `preparer.mjs` fabrique les images, les trois clips muets et 90 secondes de silence. Il n’appelle aucun service extérieur et n’écrase pas les médias déjà présents.
3. `npx hyperframes browser ensure` trouve ou télécharge le navigateur qui dessine les images.
4. `npx hyperframes skills update` installe les compétences HyperFrames dans le dossier de l’utilisateur. Lisez ensuite `~/.agents/skills/hyperframes/SKILL.md`, puis `hyperframes-cli` et `media-use` au moment d’en avoir besoin. Elles donnent les règles du format ; ne travaillez pas de mémoire.

## Contrôler et fabriquer la maquette

- `npm run check` : la sortie doit contenir `"ok": true`.
- `npm run images` : six captures dans `controles/`. Ouvrez-les et regardez-les.
- `npm run render` : le film, dans `renders/retrospective.mp4` (90 s, 1920 × 1080, 30 images par seconde).
- `npx hyperframes preview --background` : l’aperçu dans le navigateur ; `npx hyperframes preview --stop` pour le fermer.

Si une capture dépasse 30 secondes sur une installation neuve, relancez-la une fois. Si elle échoue encore, donnez à HyperFrames le chemin rendu par `npx hyperframes browser path` avec la variable `HYPERFRAMES_BROWSER_PATH`. Ne désactivez pas les protections du navigateur.

Les seize séquences, leurs durées et leurs fonctions sont décrites dans `SOUS-LE-CAPOT.md`.

## Faire le film de la personne

1. **Le plan d’abord.** Écrivez `mon-film/plan.md` : une ligne par scène, avec début, fin, ce que l’on voit, texte à l’écran, phrase dite et source. Attendez l’accord avant de coder.
2. **Générer peu.** Trois plans filmés ou générés au maximum, de cinq secondes chacun. Le reste est dessiné en code : textes, cartes, graphiques, mouvements de caméra.
3. **Un dossier à part.** Montez le film dans `mon-film/`, avec HyperFrames. Vous pouvez reprendre des idées d’`elan.js`, pas les textes, le logo ou les couleurs du journal. La maquette reste intacte.
4. **La voix avant le montage.** Mesurez la durée réelle de chaque phrase et calez les scènes dessus. Ne ralentissez pas et n’accélérez pas une voix pour la faire tenir : raccourcissez le texte.
5. **Des noms clairs.** `mon-film/rushes/` pour les vidéos reçues, `mon-film/son/` pour la voix et la musique, `mon-film/rendus/film-v1.mp4`, puis `film-v2.mp4`, sans remplacer le précédent.

## Contrôler avant de dire que c’est fini

1. `npx hyperframes check --json` sans erreur.
2. Une capture au milieu de chaque scène et une à chaque raccord. Regardez-les : texte coupé, lettres sur un visage, éléments superposés, faute de frappe.
3. Le rendu, puis `ffprobe` : la durée de l’image et du son correspond au plan.
4. Une copie légère en 720p : `ffmpeg -n -i film-v1.mp4 -vf "scale=1280:720:flags=lanczos" -c:v libx264 -crf 18 -c:a copy film-v1-720p.mp4`.
5. Sur les deux fichiers, `ffmpeg -i film-v1.mp4 -vf "freezedetect=n=-56dB:d=0.3,blackdetect=d=0.1" -an -f null -`. Une alerte désigne un passage à regarder. Si l’image est figée sans raison, ajoutez du mouvement ; ne relevez pas le seuil pour faire passer le test.
6. Si le film a une voix, transcrivez-la et comparez au texte prévu. Signalez les mots différents sans affirmer que la prononciation est mauvaise.
7. Terminez par une liste courte : ce qui a été vérifié, ce qui a été corrigé, ce que la personne doit écouter ou décider.
