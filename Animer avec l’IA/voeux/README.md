# Refaites nos vœux pour votre marque

[![Le film de vœux des Électrons Libres, en accéléré](images/apercu-lel.webp)](https://github.com/lel-media/AI_toolbox/raw/main/Animer%20avec%20l%E2%80%99IA/voeux/films/les-electrons-libres-2027.mp4)

*Nos vœux 2027 : 90 secondes, seize scènes. [Voir le film](https://github.com/lel-media/AI_toolbox/raw/main/Animer%20avec%20l%E2%80%99IA/voeux/films/les-electrons-libres-2027.mp4) (17 Mo, avec le son).*

Ce film, vous pouvez le refaire avec votre logo, vos couleurs et votre année. Tout ce qui le tient est ici : les titres géants, la caméra qui n’arrête pas d’avancer, le calendrier qui défile, la lumière, la musique et le mixage. Vous donnez l’adresse de votre site et ce qui a compté dans l’année ; un agent écrit le film, le fabrique et le regarde. **Il ne code rien : il remplit un fichier.** Vous relisez, vous refusez, vous signez.

| Ce qui reste | Ce qui change |
| --- | --- |
| la mise en scène, le rythme, les raccords | le nom, le logo, les couleurs, l’adresse |
| les quatorze sortes de scènes | leur choix, leur ordre, leurs textes, leurs images |
| la musique, calée pour finir sur l’année nouvelle | la voix : gratuite, la vôtre, ou ElevenLabs |

**Il vous faut** un ordinateur, un abonnement à ChatGPT ou à Claude, et une heure devant vous, corrections comprises. Rien d’autre à payer.

## Avant d’écrire à l’agent

1. **Installez l’application et reliez-la à votre compte** : [la marche à suivre](../README.md#installer-lapplication-et-la-relier-à-chatgpt). Vous l’avez déjà ? Créez un dossier vide, par exemple `film-de-voeux/`, et ouvrez-le dans l’application.
2. **Notez trois à six moments de votre année.** Des faits datés, avec un chiffre quand il existe : une ouverture, un record, une panne, une embauche, une erreur réparée. C’est la partie que personne ne fera à votre place. Une liste de vos produits donnera une publicité ; une année racontée donnera un film.
3. **Rassemblez vos photos**, si vous en avez : six à dix, nettes, prises en largeur de préférence. Déposez-les dans ce dossier, l’agent les rangera. L’équipe, le lieu, l’objet que vous fabriquez valent mieux que n’importe quelle image créée.

## Message 1 : le plan

Copiez ce message, remplacez les points de suspension, envoyez.

```text
Je veux refaire le film de vœux des Électrons Libres pour ma marque. Je ne suis pas développeur : c’est toi qui lances les commandes, et tu m’expliques chaque étape en une phrase simple.

La marque : …
Son site : https://…
Langue du film : français
Ce qui a compté cette année :
- …
- …
- …
Ce que nous voulons annoncer pour l’année prochaine : …

1. Récupère dans ce dossier le contenu du dossier « Animer avec l’IA » du dépôt public https://github.com/lel-media/AI_toolbox, puis lis voeux/AGENTS.md et suis ses consignes.
2. Installe ce qu’elles demandent, voix gratuite comprise. S’il manque un outil, ajoute-le dans le dossier outils. Tu as mon accord pour tout cela. Ne crée aucun compte, n’achète rien et ne me demande aucun mot de passe.
3. Lis mon site : le logo, les couleurs, les images, les textes. Cherches-y les dates et les chiffres que je ne t’ai pas donnés. N’invente rien, et note d’où vient chaque fait.
4. Montre-moi le plan du film : une ligne par scène, avec ce qu’on voit, ce qu’on lit, ce qu’on entend et la source. Puis attends mon accord.
```

**Vous devez obtenir** un tableau, une ligne par scène. Lisez la colonne des sources avant celle des images : c’est votre nom qui est au bout du film. Lisez aussi les phrases à voix haute. Si une ligne vous ennuie, elle ennuiera tout le monde : dites « remplace la scène 6, elle ne raconte rien ».

## Message 2 : le film

L’agent vous a posé des questions ? Répondez-y en tête de ce message, une ligne par réponse. « Je ne sais pas, enlève-le » est une bonne réponse.

```text
Le plan me va. Fabrique le film.

- Crée les images qui manquent si tu sais le faire, dans un seul style. Sinon, sers-toi de mon site et des scènes qui n’ont pas besoin d’image.
- Prends la voix gratuite et la musique du film d’origine.
- Ouvre toutes les planches avant le rendu. Corrige ce qui est coupé, illisible, vide ou répété.
- Quand la vidéo est prête, regarde-la en entier, avec le son si tu le perçois, et corrige encore.

Donne-moi le film, sa copie légère et les trois passages que je dois juger moi-même.
```

**Vous devez obtenir**, dans `mes-voeux/rendus/`, cinq fichiers : la vidéo en haute définition, sa copie légère pour les messageries, les sous-titres, l’image de couverture et les crédits à coller sous la publication.

## Message 3 : vos corrections

Regardez le film une fois sans rien noter. Puis une deuxième, avec un carnet : l’instant, ce qui gêne, ce que vous voulez à la place. Voici le message que nous avons envoyé pour l’un de nos essais, un film en anglais. Gardez la forme, remplacez les trois lignes.

```text
Trois corrections, le reste me va.

- À 18 secondes : « 212 FEEDS » est trop petit. Écris-le sur deux lignes.
- À 54 secondes : le fond est presque noir, la scène paraît vide. Mets une image plus claire et coupe la question en deux lignes.
- À 65 secondes : « EVERY MORNING » passe sur la planète. Écris-le sur deux lignes.

Ne touche ni aux phrases, ni à la musique, ni aux autres scènes. Regarde ces trois scènes avant et après, puis fabrique la version suivante.
```

Chaque version porte un nouveau numéro, l’ancienne reste. Une phrase corrigée se réenregistre seule. Le film entier se recalcule ensuite : environ une minute sur notre machine, qui est puissante, davantage sur un portable.

## Ce que cela donne

Avant de publier ce kit, nous l’avons confié deux fois à un agent neuf, qui ne savait rien de nous, avec les messages de cette page et l’adresse d’un vrai site.

| | Premier essai | Second essai |
| --- | --- | --- |
| L’agent | Codex, avec un abonnement ChatGPT | Claude Code, avec un abonnement Claude |
| Le film | en anglais, 14 scènes, 80 secondes | en français, 13 scènes, 77 secondes |
| Le plan | 5 minutes | 6 minutes |
| Le film fabriqué | 6 minutes | 10 minutes |
| Trois corrections | 4 minutes | pas demandées |
| Les images | celles du site, plus une image créée | celles du site seulement |
| Ce qu’il a repéré seul | un chiffre du site un peu inférieur à celui qu’on lui annonçait | deux pages du site qui ne promettaient pas la même chose |

Deux différences comptent. **Codex crée des images et écoute le film ; Claude Code ne fait ni l’un ni l’autre.** Avec Claude, apportez des photos et écoutez vous-même les noms propres : la voix gratuite en écorche parfois un. Dites alors à l’agent comment il se prononce.

Ces essais ont aussi montré nos propres défauts : un titre trop petit, un autre posé sur la planète, treize blocs éparpillés, des images verticales mal cadrées. Le moteur a été corrigé, et les deux films refaits avec la version publiée ici.

![Le Bal des Lampions, refait avec le kit](images/bal.jpg)

*Le film d’exemple du kit : une association inventée, 75 secondes, voix gratuite. [Télécharger](https://github.com/lel-media/AI_toolbox/raw/main/Animer%20avec%20l%E2%80%99IA/voeux/films/le-bal-des-lampions-2027.mp4) (16 Mo). Tout ce qu’il raconte tient dans [film.json](exemple/film.json).*

## Les scènes disponibles

![Les quatorze sortes de scènes, avec leur nom](images/scenes.jpg)

L’agent choisit parmi elles. Vous pouvez en réclamer une par son nom : « passe la scène 5 en `chiffre` ».

## Aller plus loin

Envoyez l’un de ces messages quand le film vous plaît déjà.

**Votre voix.** C’est le changement qui se remarque le plus, et il est gratuit.

```text
Je veux enregistrer la voix moi-même. Donne-moi les phrases du film dans l’ordre, avec le nom de fichier de chacune et sa durée. Quand j’aurai déposé mes enregistrements dans mes-voeux/son, cale les scènes dessus et refais le film.
```

**Une voix ElevenLabs**, comme dans notre film. Il faut un compte payant et une clé : [comment la relier](../README.md#message-9--la-voix). Notre narration fait environ 1 300 signes.

```text
Je veux une voix ElevenLabs. Suis « La voix avec ElevenLabs » dans AGENTS.md pour la clé, sans jamais l’afficher. Fais-moi entendre trois voix françaises sur la première phrase, annonce le nombre de signes, puis attends mon choix.
```

**Un plan filmé.** Notre film en contient trois, de cinq secondes, faits avec Grok Imagine. Un seul suffit, au moment le plus fort : [comment l’obtenir](../README.md#message-7--les-plans-filmés).

```text
Je veux un plan filmé pour la scène la plus forte. Prépare-moi l’image de départ et la consigne pour Grok Imagine, dans mes-voeux/plans-a-filmer. Quand je t’aurai donné la vidéo, vérifie-la image par image, puis mets-la dans le film avec la mention « Image générée par IA ».
```

## Avant de publier

- **Les faits.** Relisez chaque chiffre et chaque nom, source ouverte. L’agent a pu mal comprendre votre site.
- **Les images.** Les personnes de vos photos sont-elles d’accord pour paraître ? Une image créée qu’on pourrait prendre pour une photo porte la mention « Image générée par IA ».
- **Le crédit de la musique.** *Titan* est gratuit, à une condition : citer Scott Buckley et la licence. La ligne est prête dans le fichier `credits.txt`.
- **Le dernier spectateur.** Montrez le film à quelqu’un qui ne connaît pas votre maison. S’il demande « c’est quoi ? » à une scène, elle est à refaire.

## Pour ceux qui préfèrent le terminal

Tout passe par un fichier, `mes-voeux/film.json`, et six commandes, à lancer depuis le dossier « Animer avec l’IA ». Les champs sont décrits dans [AGENTS.md](AGENTS.md).

```bash
npm run voeux -- nouveau  mes-voeux                    # le dossier, avec le film d’exemple à remplacer
npm run voeux -- marque   mes-voeux https://exemple.fr # logo, couleurs, polices, captures du site
npm run voeux -- controle mes-voeux                    # ce qui manque ou dépasse dans film.json
npm run voeux -- voix     mes-voeux                    # les phrases, puis la durée des scènes
npm run voeux -- images   mes-voeux 3,7                # une planche des scènes 3 et 7
npm run voeux -- film     mes-voeux                    # la vidéo et ses quatre fichiers
```

## Crédits et droits

Le code du kit suit la [licence du dépôt](../../LICENSE). Vous pouvez vous en servir pour votre marque, commerce compris.

**Notre film** est montré ici comme modèle. Son logo, ses illustrations, sa voix et ses plans ne sont pas réutilisables. Les plans du regard, de l’anneau de lumière et du lever de soleil ont été générés par IA : la personne aux lunettes n’existe pas, et l’anneau n’est pas une image du plasma de WEST. La voix est une voix de synthèse ElevenLabs.

**Musique du film et du kit** : « Titan », Scott Buckley ([scottbuckley.com.au](https://www.scottbuckley.com.au)), sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Extrait coupé, fondu et mixé.

**Le Bal des Lampions** : association, chiffres et personnages inventés, images de synthèse. Voix [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) « Siwis », issue de la [base SIWIS](https://doi.org/10.7488/ds/1705) (CC BY 4.0). Le fond étoilé et l’astre sont calculés, pas photographiés. Polices Barlow Condensed et Poppins, sous licence SIL OFL.
