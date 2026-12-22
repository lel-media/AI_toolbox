# Animer avec l’IA : fabriquer un film en parlant à un agent

[![Le film de vœux 2027 des Électrons Libres, en accéléré](voeux/images/apercu-lel.webp)](https://github.com/lel-media/AI_toolbox/raw/main/Animer%20avec%20l%E2%80%99IA/voeux/films/les-electrons-libres-2027.mp4)

*Nos vœux 2027, fabriqués en parlant à un agent. [Voir le film](https://github.com/lel-media/AI_toolbox/raw/main/Animer%20avec%20l%E2%80%99IA/voeux/films/les-electrons-libres-2027.mp4) (90 secondes, 17 Mo, avec le son). Le regard, l’anneau de lumière et le lever de soleil sont des plans générés par IA ; la voix est une voix de synthèse. Musique : « Titan », Scott Buckley, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

**Deux chemins, selon ce que vous voulez.**

- **Le même film pour votre marque.** Le moteur est prêt : vous donnez l’adresse de votre site et les moments de votre année, l’agent fait le reste. → [Refaites nos vœux](voeux/README.md)
- **Apprendre à tout fabriquer**, du personnage à la dernière image, pour raconter n’importe quelle histoire. → C’est la suite de cette page.

## Le film que nous allons fabriquer

Une association veut annoncer son bal par un film d’une minute, avec un accordéoniste qui garde la même tête du début à la fin. C’est l’exemple de notre article ; ici, nous fabriquons le film pour de vrai, et vous pouvez le refaire.

Vous n’ouvrirez ni logiciel de montage, ni logiciel de 3D. Vous écrivez en français à un agent : une IA qui ne se contente pas de répondre, mais crée des fichiers, lance des commandes et regarde le résultat. **Il s’occupe de la technique ; vous choisissez, vous refusez, vous décidez.**

![Six images du film du bal](images/06-film.jpg)

*Le Bal des Lampions, réalisé par Codex avec les messages de cette page. L’association, ses chiffres et ses personnages sont inventés. [Télécharger le film](https://github.com/lel-media/AI_toolbox/raw/main/Animer%20avec%20l%E2%80%99IA/exemple/film-codex.mp4) (10 Mo, avec le son).*

**Difficulté : accessible, sans savoir coder.** Il faut un ordinateur, un abonnement à ChatGPT ou à Claude, et une demi-journée pour un premier film. Tout le reste est facultatif.

**Pressé ?** Les personnages, les images, l’accordéon et les plans filmés sont déjà dans [exemple](exemple). Suivez [le raccourci](#le-raccourci--partir-de-nos-éléments) ; vous apprendrez à les fabriquer au deuxième film.

## Trois façons de fabriquer une image qui bouge

Tout le travail consiste à choisir la bonne pour chaque plan.

| | Le générateur de vidéo | La 3D | Le code |
| --- | --- | --- | --- |
| **Il sert à** | un visage qui vit, des mains, une foule | un objet montré de près, sous tous les angles | les photos, les titres, les chiffres, les raccords, le mouvement |
| **Chaque nouvel essai** | se paie, et change tout le plan | ne coûte que du temps de calcul | ne coûte rien et ne change que ce qu’on demande |
| **Il rate** | les gestes compliqués, les claviers, la durée | les visages, les tissus, si l’on n’est pas spécialiste | tout ce qui doit avoir l’air vivant |
| **Notre outil** | Grok Imagine | Blender, piloté par l’agent | HyperFrames |
| **Dans le film du bal** | dix secondes | cinq secondes | tout le reste |

Avant cela, il faut des **éléments** : ce qu’on prépare une fois pour s’en resservir à chaque plan, et dans le film suivant. Le métier parle d’*assets*. Ici : un accordéoniste, une place de village, un accordéon, une voix.

## Avec quoi nous travaillons

| Pour… | Nous utilisons | Vous pouvez commencer avec |
| --- | --- | --- |
| parler à l’agent | [T3 Code](https://t3.codes), application gratuite et libre | la même |
| faire le travail | Codex, l’agent d’OpenAI, relié à un compte ChatGPT (modèle GPT-6.3 Astra) | Codex avec ChatGPT, ou Claude Code avec Claude |
| dessiner les personnages et les images | Codex, avec l’abonnement ChatGPT | la même chose, ou les images de l’exemple |
| l’objet en 3D | [Blender](https://www.blender.org), gratuit et libre | la même chose si votre ordinateur suit, sinon du code |
| les plans filmés | Grok Imagine, avec un abonnement Grok | les plans de l’exemple ou votre téléphone |
| la voix | ElevenLabs | votre voix, ou une voix gratuite calculée sur votre ordinateur |
| assembler et fabriquer la vidéo | [HyperFrames](https://github.com/heygen-com/hyperframes), gratuit et libre | la même chose |
| la musique | *Bushwick Tarantella*, de Kevin MacLeod, sous licence CC BY 4.0 | le même extrait, en le créditant |

**HyperFrames** mérite une phrase de plus. L’agent écrit le film comme une page web : une photo ici, un titre là, une caméra qui avance. HyperFrames ouvre cette page dans un navigateur, la photographie trente fois par seconde et assemble les photographies en vidéo. C’est pour cela qu’une date se change en modifiant une ligne, sans toucher au reste.

## Les messages en un coup d’œil

| Message | Ce que vous obtenez | Temps de travail de l’agent |
| --- | --- | --- |
| **1 et 2** | l’atelier installé, un film de démonstration, un mot changé dedans | 12 min |
| **3** | le scénario | 2 min |
| **4 et 5** | le personnage choisi, sa planche, le décor | 10 min |
| **6** | les images du film | 10 min |
| **7** | les consignes des plans filmés, puis leur vérification | 3 min |
| **8** | l’objet en 3D | 4 min, puis une demi-heure de calcul |
| **9 et 10** | la voix et la bande-son | 8 min |
| **11** | la première version | 18 min |
| **12 et 13** | un avis neuf, puis les corrections | 29 min |
| **14** | le film à envoyer | 3 min |
| **15** | l’annonce de l’année suivante | 11 min |

**D’où viennent ces durées.** Nous avons joué ces messages un par un, le 22 décembre 2026, avec Codex, sur un ordinateur puissant sous Linux ; les deux premiers, la veille. Comptez à peu près deux heures pour l’agent, et autant pour vous : choisir, refuser, écouter. Sur un portable, les calculs seront plus longs. Rien n’a été essayé sous Windows ; si une étape y bloque, dites-le à l’agent et [signalez-le-nous](https://github.com/lel-media/AI_toolbox/issues).

**Ce que le film a consommé.** Une part de l’abonnement ChatGPT, trois essais de Grok (environ 2 euros au tarif des développeurs) et un millier de crédits ElevenLabs, voix d’essai et annonce suivante comprises. La 3D, le montage et la musique n’ont rien coûté.

## Comment parler à l’agent

Un bon message contient quatre choses. Vous les retrouverez dans tous ceux de cette page.

1. **Ce que vous voulez voir**, pas comment le faire : « on doit sentir que toute la place retient son souffle » plutôt que « ajoute un effet ».
2. **Un modèle** : une image, un film, une planche. L’agent vise le niveau que vous lui montrez. Sans modèle, vous aurez des pictogrammes sur un fond uni.
3. **Ce qui ne doit pas bouger.** C’est la partie qu’on oublie, et celle qui évite de tout refaire.
4. **Quand s’arrêter** : « montre-moi et attends mon accord ». Un personnage se corrige en une minute ; douze images d’un personnage raté, non.

Le vocabulaire technique est inutile. « Il a l’air d’un méchant » est une très bonne consigne.

## Préparer l’atelier

### Installer l’application et la relier à ChatGPT

1. Téléchargez [T3 Code](https://t3.codes/download) pour Mac, Windows ou Linux, installez-le et ouvrez-le. L’application est en anglais ; vous pourrez parler français à l’agent.
2. Sur la page d’accueil, à droite de **Codex**, cliquez sur **Set up**. T3 Code installe l’agent, puis ouvre la page de connexion de ChatGPT. Connectez-vous et revenez dans l’application.
3. Quand **Ready** s’affiche en vert, cliquez sur **Start**.

![La page d’accueil de T3 Code : Codex est prêt, Claude reste à configurer](images/01-agents.png)

**Vous préférez Claude ?** Cliquez sur **Set up** à côté de Claude et connectez-vous à votre compte. La suite est identique.

**Vous ne voulez pas de T3 Code ?** Ouvrez un dossier vide dans l’application [Codex](https://chatgpt.com/codex) ou dans l’onglet **Code** de l’application [Claude](https://claude.com/download), et envoyez les mêmes messages.

T3 Code ne vend pas d’IA : il se sert de l’abonnement que vous avez déjà. Au moment d’écrire ces lignes, il faut au moins ChatGPT Plus ou Claude Pro. Un film consomme une part sensible du quota ; si l’agent s’arrête parce que la limite est atteinte, la conversation reprendra au même endroit.

### Créer le dossier du film

1. À côté de **Search**, cliquez sur l’icône aux trois traits, puis sur **Add project** et **Local folder**.
2. Tapez `atelier-film/` et cliquez sur **Create & Add**.
3. Sous la zone de message, cliquez sur **Full access**, puis sur la troisième icône, un bouclier : c’est le mode **Auto**. L’agent avance seul sur les gestes courants et une vérification s’ajoute avant les actions risquées.

![Création du dossier atelier-film dans T3 Code](images/02-dossier.png)

L’agent travaillera dans ce dossier. N’y mettez que des documents que vous acceptez de transmettre au service d’IA.

### Message 1 : obtenir un film qui marche

Copiez ce message, collez-le, envoyez-le.

```text
Je veux fabriquer un film avec toi. Je ne suis pas développeur : c’est toi qui lances les commandes, et tu m’expliques chaque étape en une phrase simple.

1. Récupère dans ce dossier le contenu du dossier « Animer avec l’IA » du dépôt public https://github.com/lel-media/AI_toolbox, puis lis AGENTS.md et suis ses consignes.
2. Installe ce que demande la maquette : HyperFrames, ses bibliothèques et son navigateur. S’il manque Node.js ou FFmpeg, ajoute-les dans le dossier outils, comme l’explique AGENTS.md. Tu as mon accord pour tout cela.
3. Contrôle la maquette et regarde toi-même les captures.
4. Fabrique la vidéo de la maquette et donne-moi son emplacement pour que je l’ouvre.

Ne crée aucun compte, n’achète rien et ne me demande aucun mot de passe.
```

![Le premier message, prêt à partir dans T3 Code](images/03-message.png)

**Vous devez obtenir** `renders/retrospective.mp4` : 90 secondes en haute définition, sans son. L’agent vous donne le lien pour l’ouvrir.

S’il demande une permission, lisez la phrase qui l’accompagne. Il a besoin d’écrire dans `atelier-film` et de télécharger les outils cités dans [AGENTS.md](AGENTS.md). Node.js et FFmpeg, s’ils manquent, vont dans le dossier du film : aucun mot de passe administrateur, et supprimer le dossier suffit à les enlever. Le navigateur qui dessine les images et, plus tard, les modèles de voix sont rangés à part, dans le cache de votre ordinateur.

### Message 2 : changer une chose, une seule

C’est la démonstration qui nous a convaincus. Dans une vidéo générée, modifier un mot oblige à relancer le plan, sans garantie de retrouver le même. Ici, l’agent change quelques mots et tout le reste demeure.

```text
Montre-moi que je peux changer le film sans tout refaire. Dans la maquette, à 24 secondes, remplace « NATURELLEMENT » par « UN DIMANCHE » et « CHIMIQUE » par « À VÉLO ». Ne touche à rien d’autre. Montre-moi la même image avant et après, puis dis-moi en deux phrases ce que tu as modifié.
```

**Vous devez obtenir** ces deux images. Dans notre essai, l’agent a modifié deux lignes sur les 451 du fichier.

![Le même instant de la maquette, avant et après la demande](images/04-avant-apres.jpg)

## Écrire

### Message 3 : le plan avant tout le reste

Le dossier contient des [notes d’exemple](exemple/notes.md) sur un bal inventé. Gardez-les pour un premier essai. Ensuite, déposez vos textes, vos photos et votre musique dans `atelier-film` et changez la première phrase.

```text
Maintenant, mon film : l’annonce d’un bal, une minute. Mes notes sont dans exemple/notes.md, la musique dans exemple/musique/bal-extrait.mp3.

Je veux un vrai film, au niveau de la maquette, pas un diaporama : des images plein cadre, une caméra qui bouge, de la 3D, un final. Lis « Le niveau visé » et « Fabriquer les éléments » dans AGENTS.md.

Avant toute image et toute ligne de code, prépare mon-film/plan.md.
- En tête : l’idée du film en une phrase, ce qu’on suit du début à la fin, et les trois moments dont on se souviendra.
- Ensuite, un tableau de dix à douze scènes calées sur la musique : début, fin, ce qu’on voit, ce que fait la caméra, le passage à la scène suivante, le texte à l’écran, la phrase dite et la source.
- Une colonne « fabriqué avec » : image animée, plan filmé par un générateur, objet en 3D ou code. Deux plans filmés au maximum, de cinq secondes.
- À la fin, la liste des éléments à fabriquer (personnage, décor, objet en 3D) et les scènes où chacun sert.
- N’invente aucun chiffre, aucune date, aucune citation. Si une information manque, écris « à vérifier ».

Montre-moi le plan et attends mon accord.
```

**Vous devez obtenir** un scénario : une idée, un fil, des scènes, et la liste de ce qu’il faut fabriquer. Changer d’avis ne coûte encore rien : « Enlève la scène 3 », « Commence par l’orage », « Trop solennel, plus drôle ».

![Le début du plan écrit par l’agent : l’idée, le fil, les trois moments et les quatre premières scènes](images/05-plan.png)

**Ce qu’il faut lire de près,** c’est la colonne « fabriqué avec ». Dans notre plan, le générateur ne sert que deux fois, là où il faut des corps et des mains qui bougent. L’accordéon et les lampions sont en 3D parce qu’on les voit de près et sous plusieurs angles. Un élément qui ne sert qu’à une scène ne mérite pas d’être fabriqué : demandez une simple image.

## Fabriquer ses éléments

### Message 4 : choisir le personnage

```text
D’accord pour le plan. Commençons par le personnage, Firmin. Lis « Le personnage » dans AGENTS.md.

Écris d’abord sa fiche en six lignes : silhouette, visage, vêtements, objet qu’il ne quitte pas, matière, et les trois signes auxquels on le reconnaît de loin ou de dos.

Crée ensuite trois Firmin vraiment différents, un portrait chacun, même cadrage et même lumière. Range-les dans mon-film/elements, montre-les-moi côte à côte, numérotés, et attends mon choix.
```

**Vous devez obtenir** trois propositions qui ne se ressemblent pas. C’est un casting : ne prenez pas la plus jolie, prenez celle qu’on reconnaîtrait en ombre chinoise.

![Trois Firmin : un rond à grande moustache, un long à lunettes rondes, un costaud à barbe argentée](images/03-choix.jpg)

Nous avons pris le 2 : sa mèche, ses lunettes rondes et son foulard orange suffisent à le retrouver au milieu d’une foule.

**Pourquoi une marionnette ?** Un personnage fabriqué garde mieux ses traits, supporte les petits défauts et ne passera jamais pour une vraie personne. Si vous préférez un style réaliste, dites-le, mais n’imitez personne de connu.

### Message 5 : sa planche, puis le décor

Dans les années 1930, le studio Disney dessinait déjà ses personnages sous tous les angles avant de les animer, pour que chaque dessinateur leur donne les mêmes traits. L’agent a besoin de la même chose.

```text
Je prends le numéro 2. Fabrique sa planche à partir de ce portrait, en suivant AGENTS.md : une seule image 16:9, fond neutre, lumière égale, sans texte. Le même Firmin en pied, de face, de trois quarts, de profil et de dos, puis quatre expressions du visage.

Compare chaque vue au portrait : visage, foulard, bretelles, côté du clavier. Si quelque chose a changé, refais la planche avant de continuer.

Crée ensuite le décor : la halle et la place du Marronnier, la nuit, sans personne, dans la même matière et les mêmes couleurs. Puis les autres éléments de ta liste, s’ils servent dans au moins deux scènes.

Montre-moi la planche en grand, le décor, et dis-moi ce que tu as refait.
```

**Vous devez obtenir** cette image. C’est la plus importante du film : toutes les autres en viennent.

![La planche de Firmin : de face, de trois quarts, de profil, de dos, et quatre expressions](images/04-planche.jpg)

**Ce qui rate.** Notre première planche semblait parfaite. L’agent l’a pourtant refusée : les touches noires du clavier formaient une ligne régulière, alors qu’elles vont par deux et par trois sur un vrai instrument. Regardez les détails qui se répètent (boutons, touches, rayures) et ce qui a un côté (une mèche, une montre). Une erreur sur la planche se retrouve dans toutes les images.

Pour le décor, demandez le lieu **vide**. L’agent l’a ensuite décliné en trois lumières à partir de la première image, sans déplacer une poutre :

![La même halle sous les ampoules, dans l’orage et sous les lampions](images/05-decors.jpg)

### Message 6 : les images du film

```text
La planche et le décor me vont. Crée les images que le plan demande, en 16:9, dans mon-film/images.

- Pour chaque image où Firmin apparaît, joins sa planche en modèle. Pour chaque image de la place, joins aussi le décor. Repars toujours de ces deux-là, jamais de la dernière image créée.
- Dis d’abord ce qui ne change pas : son visage, sa tenue, son accordéon. Ensuite seulement ce qui change : le cadrage, le geste, la lumière.
- Ni texte, ni logo. Garde une zone calme pour le titre.

Regarde chaque image en grand. Refais celles où Firmin a perdu un de ses trois signes, où une main est ratée, où l’accordéon a changé de côté.

Montre-moi une planche de toutes les images, avec leur numéro de scène, et la liste de ce que tu as refait.
```

**Vous devez obtenir** une planche où l’on suit la même personne d’une image à l’autre.

![Les douze images du film, numérotées par scène](images/10-images.jpg)

**Pourquoi joindre la planche à chaque fois ?** Parce que le générateur ne se souvient de rien. Si vous partez de la dernière image, chaque petite erreur s’ajoute à la précédente, et au bout de cinq dessins ce n’est plus le même homme.

**Ce qui rate.** L’agent a refait quatre images sur douze. Dans la première version de la panne, une guirlande et une fenêtre restaient allumées. Dans celle de la danse, une main était mal formée ; il a trouvé la parade des illustrateurs : lui donner quelque chose à tenir, ici un pan de jupe.

![Avant et après : la panne sans guirlande, la danse avec des mains qui tiennent les jupes](images/12-refaites.jpg)

*À gauche, les images refusées ; à droite, celles du film.*

Les consignes exactes envoyées au générateur sont dans [PROMPTS.md](PROMPTS.md). Claude Code ne crée pas d’images : voir [le raccourci](#le-raccourci--partir-de-nos-éléments).

### Message 7 : les plans filmés

Deux moments du film ont besoin d’un corps qui bouge : la danse, et Firmin qui continue à jouer dans le noir. L’agent avait d’abord proposé des mains tenant un lampion. **Nous avons changé cela : c’est vous qui savez où est le cœur de votre histoire.**

```text
Prépare maintenant les plans que je vais faire filmer par un générateur. Lis « Les plans filmés » dans AGENTS.md.

Je change une chose : au lieu des mains et du lampion, je veux Firmin qui joue seul dans le noir. C’est le cœur du film. Garde la danse de la petite et de la vieille dame. Mets le plan à jour.

Pour chacun, crée un dossier dans mon-film/plans-a-filmer avec l’image de départ, la planche à joindre et la consigne en anglais avec sa traduction : le mouvement de la caméra, un seul geste, puis ce qui ne doit pas changer.

Ne lance aucun service payant : je m’en occupe et je te rapporterai les vidéos.
```

**Vous devez obtenir** un dossier par plan, avec trois choses : l’image de départ, la planche, la consigne en anglais.

Ouvrez ensuite [Grok Imagine](https://grok.com/imagine), déposez l’image de départ et la planche, collez la consigne, demandez cinq secondes en 16:9. Rangez les vidéos dans `mon-film/rushes`.

**Pourquoi Grok ?** Il anime une image que vous lui donnez, au lieu d’inventer la sienne : votre premier plan est donc déjà réussi. Il accepte aussi des images de référence, ce qui permet de joindre la planche pour que le visage tienne pendant tout le mouvement. Et il répond vite : une quarantaine de secondes par plan ici. D’autres générateurs, comme [Veo](https://blog.google/innovation-and-ai/products/veo-updates-flow/), savent le faire. Au tarif destiné aux développeurs, il faut compter 67 centimes par essai, soit environ 2 euros pour nos deux plans et une prise ratée.

![Firmin joue dans le noir, première puis seconde prise ; en bas, la petite et la vieille dame dansent](images/11-rushes.jpg)

*Le début, le milieu et la fin de chaque prise : Firmin en deux essais, la danse du premier coup.*

**Une bonne consigne de mouvement tient en trois parties :** ce que fait la caméra, un seul geste, ce qui ne change pas. Pour un autre film, nous avions demandé qu’une roue de vélo tourne : la jante s’est cassée au bout de deux secondes. Une main qui serre une clé d’un quart de tour, elle, est passée.

Faites ensuite vérifier les vidéos. Un défaut qui dure un dixième de seconde échappe à l’œil, pas à l’agent :

```text
Mes deux plans sont dans mon-film/rushes. Regarde-les image par image et compare-les à leur consigne. Dis-moi s’il faut en refaire un, et pourquoi.
```

**Vous devez obtenir** un avis tranché, plan par plan. Chez nous, la danse a été acceptée du premier coup. Celui de Firmin, non : la caméra avançait trop et, à partir de 1,7 seconde, une main sortait du cadre. Nous ne l’avions pas vu. L’agent a proposé une consigne plus courte (caméra fixe, un seul mouvement, les deux mains visibles), et le deuxième essai était le bon. La caméra, elle, avance au montage : en code, cela ne coûte rien.

### Message 8 : l’accordéon en 3D

L’accordéon ouvre et ferme le film, on le voit de près et il doit tourner. C’est le bon candidat pour la 3D : une fois fabriqué, il se filme sous n’importe quel angle, sans rien payer.

L’agent se sert de [Blender](https://www.blender.org), le logiciel libre de référence, sans que vous ayez à l’ouvrir. Il faut un ordinateur assez récent, au moins 8 Go de mémoire et 2 Go de place. L’agent regarde et vous le dit. Sinon, il fait l’objet en code : plus simple, mais il tourne partout.

```text
Fabriquons l’accordéon en 3D. Lis « L’objet en 3D » dans AGENTS.md.

1. Regarde si mon ordinateur peut faire tourner Blender et dis-moi en deux phrases ce que tu en penses. Si oui, installe-le dans le dossier outils : tu as mon accord. Sinon, fais l’objet en code.
2. Modélise l’accordéon de Firmin d’après sa planche. Il doit sembler sorti des mêmes mains : bois peint, rouge profond, filets dorés, soufflet en carton, usure aux coins. Un jouet en plastique ne va pas.
3. Mets en réglages l’ouverture du soufflet et la position de la caméra.
4. Fais trois vues fixes, compare-les à la planche, corrige, puis montre-les-moi à côté de Firmin.

Ne calcule aucune animation avant mon accord.
```

**Vous devez obtenir** l’accordéon sous trois angles, posé à côté de la planche. À vous de comparer, comme pour le personnage.

![Le même accordéon, en plastique brillant puis en bois peint](images/14-accordeon.jpg)

**Ce qui rate, c’est la matière.** À gauche, notre premier essai : la forme est bonne, mais une couleur unie et brillante fait jouet en plastique. À droite, l’agent a d’abord dessiné un morceau de bois peint, à plat, puis l’a plaqué sur la même forme, avec des coins usés et des filets dorés. Le personnage et son instrument semblent enfin sortis du même atelier.

**Demandez toujours une image fixe avant l’animation.** Lors de ce premier essai, l’agent avait lancé le calcul de 192 images avant de nous en montrer une seule. Une fois l’objet accepté :

```text
L’accordéon me va. Mesure le temps d’une image et dis-moi combien prendra l’ensemble, puis calcule les plans prévus, sur fond transparent. Range-les dans mon-film/elements avec le script qui les fabrique.

J’ai aussi refait le plan de Firmin avec ta consigne : mon-film/rushes/07-firmin-v2.mp4. Regarde s’il convient.
```

**Vous devez obtenir** d’abord une durée, ensuite deux petites vidéos au fond transparent, qui se posent sur n’importe quel décor comme un autocollant.

C’est ici qu’on rencontre **le rendu** : pour chaque image, l’ordinateur calcule le trajet de la lumière sur le bois, le métal et le carton. Chez nous, cinq secondes par image en moyenne. Or une seconde de film compte trente images : nos deux plans, 6,4 secondes en tout, en demandaient 192. L’agent avait annoncé un quart d’heure ; il a fallu une demi-heure, parce que l’ordinateur travaillait à autre chose en même temps. Sur un portable, lancez le calcul avant le dîner, ou demandez un seul plan.

Voilà pourquoi on réserve la 3D à quelques secondes bien choisies. L’objet, le script et les vidéos sont dans [exemple/accordeon](exemple/accordeon).

## Le son

### Message 9 : la voix

Trois possibilités, de la moins chère à la plus souple :

| | Ce qu’il faut faire | Ce que ça vaut |
| --- | --- | --- |
| **Votre voix** | Lisez le texte dans le dictaphone du téléphone, une phrase par fichier, et déposez le tout dans `mon-film/son` | Souvent le plus chaleureux |
| **La voix gratuite** | Rien : l’agent installe Kokoro sur votre ordinateur | Claire, un peu plate |
| **ElevenLabs** | Un compte et une clé | La plus vivante : elle suit les indications de jeu |

Pour ElevenLabs, vous pouvez vous en tenir au [site](https://elevenlabs.io) : collez le texte, téléchargez le fichier. Mais il faudra recommencer à chaque virgule changée. En reliant l’agent à votre compte, il enregistre lui-même les phrases, une par une, et ne refait que celle qui a changé.

**Une clé, c’est quoi ?** Un long mot de passe réservé à un programme. Il ne donne pas accès à votre compte entier, on peut limiter ce qu’il dépense, et on le supprime en un clic.

1. Sur [la page des clés d’ElevenLabs](https://elevenlabs.io/app/developers/api-keys), créez une clé. Limitez ses crédits et donnez-lui une date d’expiration.
2. Copiez-la, mais **ne la collez jamais dans la conversation**. Envoyez ce message à la place :

```text
Je veux la voix d’ElevenLabs. Lis « La voix avec ElevenLabs » dans AGENTS.md.

Ouvre-moi de quoi saisir ma clé sans qu’elle passe par notre conversation, et ne lis jamais le fichier où elle est rangée. Vérifie ensuite qu’elle fonctionne.

Propose-moi trois voix françaises très différentes et fais dire à chacune la même phrase du film. Donne-moi les trois fichiers : j’en choisirai une.
```

Dans T3 Code, une fiche s’ouvre : la clé y va directement dans un fichier de votre ordinateur, sans passer par la conversation. Ailleurs, l’agent ouvre un fichier vide dans l’éditeur de texte : collez la clé, enregistrez, fermez.

![La fiche de T3 Code : un champ pour la clé, un bouton « Save securely »](images/13-cle.png)

**Vous devez obtenir** trois fichiers qui disent la même phrase. On nous a proposé une voix grave et posée, une voix jeune et énergique, et Marcel, familier, un sourire au coin de la phrase. Firmin méritait Marcel.

**Une voix se dirige comme un acteur.** À chaque phrase, l’agent joint une indication : « souriant », « avec suspense », « émerveillé ». Ne les écrivez pas vous-même ; dites plutôt ce que la scène raconte, et refusez ce qui récite.

**Ce que ça coûte.** ElevenLabs compte en crédits, à peu près un par signe. Notre film tient en 687 signes. L’offre gratuite en donne 10 000 par mois, sans droit d’usage commercial, et ne laisse à l’agent que les voix de base, qui parlent français avec un léger accent. Les voix françaises demandent la première offre payante, à 6 dollars par mois.

### Message 10 : le mixage, avant le montage

La voix donne le rythme, la musique donne les raccords. Si vous animez d’abord, tout sera à recaler.

```text
Fais maintenant tout le son.

- La voix : je prends la 3, un fichier par phrase. Donne à chaque phrase son ton : c’est un conteur, pas une annonce de gare. Tu as mon accord jusqu’à 2 000 signes. Si une phrase est trop longue, raccourcis le texte, ne change pas la vitesse.
- La musique : exemple/musique/bal-extrait.mp3. Elle se tait pendant l’orage : garde ce silence.
- Le mixage : mixer.py, avec un impact aux changements de scène et un plus fort sur les trois grands moments.

Cale les scènes sur la durée réelle des phrases et mets le plan à jour.

Écoute ensuite le mixage en entier avec ta fonction audio : je t’autorise à l’envoyer à ton service d’IA. Refais ce qui sonne faux. Si tu ne peux vraiment pas entendre, dis-le-moi et compare la transcription au texte prévu.

Donne-moi le fichier son pour que je l’écoute avant le montage.
```

**Vous devez obtenir** soixante secondes à écouter les yeux fermés. Si l’histoire tient sans les images, le film tiendra.

Le nôtre a pris moins de quatre minutes. Astra, le modèle de Codex, l’a écouté en entier et a refait deux phrases de lui-même : celle sur la petite danseuse, « trop chuchotée », et le tarif, « trop sec ». Vous entendrez autre chose que lui ; dites-le de la même façon, avec un adjectif et l’endroit.

**Avec une autre musique,** déposez un morceau que vous avez le droit d’utiliser et demandez d’abord : « Écoute ce morceau et dis-moi, seconde par seconde, ce qui s’y passe. » C’est sur ces repères que le film se construit. Le nôtre se tait à 25 secondes, sur un coup de tonnerre : la panne était dans la musique avant d’être dans l’image.

## Monter

### Message 11 : la première version

Tous les éléments sont prêts. HyperFrames les assemble.

```text
Le son me va. Monte le film dans mon-film/ avec HyperFrames.

- Pars du code de la maquette : ses titres, ses mouvements de caméra, ses lumières, sa 3D. Mets-y mes couleurs, mes textes, mes images, l’accordéon et les plans filmés.
- Chaque scène remplit l’écran : une image ou un décor en volume, un texte court et très grand, et du mouvement du début à la fin.
- Les raccords tombent sur les impacts du son. Un compteur monte quand la voix dit le chiffre.
- La date, l’heure, le lieu et le prix sont réunis en haut du code, pour pouvoir les changer l’an prochain.

Travaille en brouillon : fais une planche d’une image par scène et compare-la à celle de la maquette. Si une scène ressemble à une diapositive, refais-la.

Fabrique ensuite film-v1.mp4 et sa copie légère. Regarde et écoute la copie en entier, image et son ensemble, comme un spectateur : je t’autorise à l’envoyer à ton service d’IA. Corrige ce qui gêne avant de me répondre.

Termine par ce que tu as corrigé et ce que je dois juger moi-même.
```

**Vous devez obtenir** une planche d’abord, un film ensuite. Ici, dix-huit minutes de travail.

**C’est au montage que les éléments deviennent un film,** et c’est là que travaille HyperFrames. Une photo fixe suffit à presque toutes nos scènes : la caméra avance dedans, des lampions passent devant, la lumière change. Les personnages ne bougent vraiment que dix secondes sur soixante. On ne s’en aperçoit pas, parce que tout bouge autour d’eux.

**Regardez la planche avant le film.** Une scène plate se voit en miniature, et la refaire prend une minute. Une fois la vidéo fabriquée, il faut tout relancer.

## Reprendre

Un premier montage n’est jamais le bon. Notre film de vœux en a demandé quatre :

| Version | Ce que nous avons dit | Ce que l’agent a livré | Temps |
| --- | --- | --- | --- |
| 1 | Une minute de vœux chaleureux, avec des faits vérifiés | Deux souris en feutrine et une valse. Propre, mais trop sage pour le journal | 47 min |
| 2 | Plus d’élan, de science et d’énergie | Trois plans animés par Grok et 45 secondes programmées | 36 min |
| 3 | Parler aussi de Céleste, l’IA du journal | Une scène et une phrase refaites, le reste conservé | 17 min |
| 4 | « Une vraie rétrospective, même si ça fait 1 min 30 » | Un nouveau récit en seize scènes, sans un plan généré de plus | 26 min |

Prévoyez-en trois ou quatre aussi. Les premières corrigent l’idée, les dernières des secondes. **Dans cet ordre :** inutile de déplacer un titre dans une scène que vous supprimerez.

### Message 12 : un premier spectateur

GPT-6.3 Astra, le modèle que nous utilisons dans Codex, regarde et écoute la vidéo entière : l’image, la voix, la musique, et leur rencontre. Il signale un mot avalé, un raccord en retard, une scène qui traîne.

Ouvrez pour cela un nouveau fil dans le même dossier (l’icône du crayon, à côté de **Search**), choisissez `atelier-film` et remettez le mode **Auto**. L’agent qui a monté le film est indulgent avec son travail.

```text
Prends la copie légère la plus récente de mon-film/rendus. Regarde-la et écoute-la en entier, image et son ensemble, comme quelqu’un qui le découvre. Je t’autorise à l’envoyer à ton service d’IA.

Donne-moi cinq remarques au plus, chacune avec son instant : ce qui touche, ce qui traîne, ce qui sonne faux. Ne corrige rien.
```

**Vous devez obtenir** des remarques datées, avec un avis. Celles de notre film, en cinquante secondes :

> - **0:15, le moment qui me touche.** La petite fille et la vieille dame se prennent la main.
> - **0:25, le meilleur raccord.** Le tonnerre, la disparition des lumières, puis l’accordéon tout seul.
> - **0:31, une petite longueur.** Le musicien reste seul un peu trop longtemps. Je commence à attendre la suite.
> - **0:40, le plus beau moment visuel.** Les lampions vus d’en haut et les deux danseuses que l’on retrouve.
> - **0:49, ce qui sonne faux.** « Et vous ? » me donne envie d’être invité à danser. La réponse immédiate, « L’entrée, c’est six euros », casse un peu la magie.

*Remarques légèrement raccourcies.*

- **Le film part chez OpenAI** pour ce visionnage. S’il est confidentiel, demandez à l’agent de s’en tenir à des captures.
- **S’il répond qu’il n’entend pas,** mettez Codex à jour et choisissez GPT-6.3 Astra dans la liste des modèles.
- **Claude Code n’entend pas.** Il regarde des images extraites du film, compare la transcription au texte et vous dit quelles secondes écouter.

Regardez ensuite le film vous-même, sur un téléphone, avec un casque. Astra repère un défaut ; il ne sait pas si votre film touche les gens à qui vous l’envoyez.

### Message 13 : vos corrections

Revenez dans le premier fil. Triez les remarques, ajoutez les vôtres. Une bonne correction donne **un instant**, **ce qui doit changer** et **ce qui ne doit pas bouger**.

```text
J’ai trié les remarques de l’autre fil et ajouté les miennes. Corrige seulement ceci :

- À 1 seconde : l’accordéon en 3D s’efface au moment où il s’ouvre. Garde-le jusqu’à 3 secondes et demie, soufflet grand ouvert, la date à côté. Firmin arrive ensuite.
- De 28 à 33 secondes : Firmin reste seul un peu trop longtemps, et il manque la phrase que je préfère dans mes notes. Écris-la en grand, en trois temps, sans voix : « Un accordéon / ne se branche / pas. »
- À 48 secondes : « Et vous ? » donne envie de danser, « six euros » casse la magie. Enlève « Et vous ? » et laisse la musique respirer avant le prix.
- Dernière image : ajoute le lieu. C’est celle que les gens prendront en photo.

Le reste me va. Ne touche ni à la danse, ni à la panne, ni aux lampions. Les autres phrases et la musique restent telles quelles.

Montre-moi chaque passage avant et après, puis fabrique film-v2.mp4 et sa copie légère, et réécoute-la en entier.
```

![En haut, l’ouverture avant et après : l’accordéon reste à l’écran. En bas, la réplique ajoutée au solo de Firmin](images/07-correction.jpg)

*À gauche la première version, à droite la deuxième. Huit minutes et demie de travail, fabrication de la vidéo comprise.*

**Ce qui vient de l’agent, ce qui vient de vous.** Le spectateur avait vu la longueur à 31 secondes et la fausse note à 49. Mais il ne pouvait pas savoir que l’accordéon nous avait coûté une demi-heure de calcul pour une seconde à l’écran, ni que la meilleure phrase de nos notes avait disparu du scénario. Relisez toujours vos notes en regardant la première version : ce qui manque ne se voit pas.

**Et il en reste toujours une.** Sur la deuxième version, l’accordéon en 3D était coupé net sur les bords pendant une seconde. L’agent, qui avait regardé le film en entier, ne l’a pas remarqué, et nous l’avons vu trop tard, une fois la livraison et l’annonce suivante terminées. Regardez votre film une fois au ralenti, là où quelque chose grandit ou rétrécit. Voici le message que nous aurions dû envoyer plus tôt :

```text
Un défaut nous avait échappé à tous les deux. Entre 1,3 et 2,3 secondes, l’accordéon en 3D est coupé net sur les bords, comme aux ciseaux : tu réduis le plan alors que l’instrument n’y tient pas encore en entier.

Corrige cela sans toucher au reste du film. Garde le plan plein cadre tant que l’accordéon en déborde, ou recalcule ces images avec une caméra plus large. Vérifie image par image, puis fabrique film-v3.mp4 et sa copie légère.

Refais ensuite les deux vidéos de la livraison à partir de cette version, et corrige l’annonce 2028 de la même façon.
```

![L’accordéon coupé net en haut et en bas, puis entier](images/16-bords.jpg)

*À gauche la deuxième version, à droite la troisième. Dix-neuf minutes de travail pour les deux annonces : il a fallu recalculer une partie des images en 3D.*

## Finir

### Message 14 : le rendu final

Jusqu’ici, l’agent travaillait en brouillon, plus rapide. Le rendu final prend chaque image en pleine qualité. Demandez-le une fois, à la fin.

```text
Le film me va. Prépare la livraison dans mon-film/livraison, sans effacer les versions précédentes.

- Le film définitif, en 1920 × 1080, dans un format que lisent les téléphones, les télévisions et les réseaux : très belle image, moins de 200 Mo.
- Une copie légère en 720p, pour les messageries.
- Les sous-titres dans un fichier .srt, calés sur la voix.
- Une image de couverture : la plus belle du film, avec le nom du bal et la date.
- Les crédits à coller sous la vidéo : musique et licence, voix, images de synthèse, plans filmés avec Grok Imagine, outils.

Contrôle les deux vidéos elles-mêmes, pas le projet : durée, images figées ou noires, textes coupés, fautes, chiffres et dates conformes à mes notes, volume du son. Puis regarde et écoute la copie légère en entier.

Termine par trois listes courtes : ce que tu as vérifié, ce que tu n’as pas pu vérifier, ce que je dois décider. Ne publie rien.
```

**Vous devez obtenir** un dossier prêt à envoyer : le film, sa copie légère, les sous-titres, une couverture et les crédits.

![La couverture du film : le nom du bal, la date et la halle éclairée](images/17-couverture.jpg)

**Ce qui rate.** Nous avions d’abord demandé « la qualité maximale ». L’agent nous a pris au mot : 1,7 gigaoctet pour une minute, dans un format que beaucoup de téléphones ne lisent pas. Dites plutôt à quoi le fichier va servir.

**Les sous-titres ne sont pas un détail.** Sur un réseau social, une vidéo démarre souvent sans le son.

Il reste trois choses que l’agent ne fera pas à votre place :

- **Vérifier vos droits** sur les photos, la musique, les logos et les voix.
- **Demander leur accord** aux personnes reconnaissables.
- **Signaler les images et les voix de synthèse** lorsqu’on pourrait les prendre pour des vraies.

### Message 15 : l’année prochaine

C’est là que le travail se rembourse. Le bal aura lieu en 2028 aussi, et Firmin sera toujours là.

```text
Le film est fini. Range dans boite-a-elements tout ce qui resservira, en suivant « Garder pour la prochaine fois » dans AGENTS.md.

Prouve-moi ensuite que ça marche : à partir de cette boîte, fabrique l’annonce du bal suivant dans un nouveau dossier, annonce-2028.
- La date devient le samedi 17 juin 2028, et l’entrée passe à 7 euros.
- L’accordéon du premier plan est filmé sous un autre angle.
- Ne crée aucune image et aucun plan filmé. Ne réenregistre que les phrases qui changent.

Montre-moi le premier plan et la dernière scène, avant et après. Dis-moi combien de temps ça t’a pris et ce que ça a consommé.
```

![À gauche l’annonce de 2027, à droite celle de 2028](images/18-annee-suivante.jpg)

**Résultat : onze minutes de travail pour l’agent, contre environ deux heures pour le premier film.** L’agent a repris les images, les plans filmés, la musique et onze phrases sur treize. Il a changé deux lignes de texte, réenregistré deux phrases, soit 112 signes, et recalculé l’accordéon sous un autre angle. Aucun plan généré, aucune image nouvelle.

C’est toute la différence avec une vidéo sortie d’une seule consigne. La vôtre a un tiroir : un personnage, un lieu, un objet, une voix. Au troisième film, vous passerez votre temps sur l’histoire.

## Le raccourci : partir de nos éléments

Pour un premier essai, ou si vous utilisez Claude Code, qui ne crée pas d’images, sautez la fabrication. Envoyez les messages 1 et 3, puis celui-ci :

```text
D’accord pour le plan. Je veux aller vite : prends les éléments déjà faits au lieu d’en fabriquer.

- Le personnage est dans exemple/personnage, les images dans exemple/images et les plans filmés dans exemple/rushes. Adapte le plan à ce qui existe.
- Mon ordinateur est trop juste pour Blender : fais l’accordéon en code, d’après la planche, et montre-le-moi sous trois angles.

Copie ce que tu utilises dans mon-film et attends mon accord.
```

Pour le son, prenez le message 10 et remplacez sa première ligne par :

```text
- La voix : la voix française gratuite de HyperFrames, un fichier par phrase. Tu as mon accord pour installer ce que demande AGENTS.md. Si une phrase est trop longue, raccourcis le texte, ne change pas la vitesse.
```

Puis continuez au message 11. Voici ce que Claude Code a rendu, sans générateur, sans Blender et sans service payant :

![Neuf images du film réalisé par Claude Code](images/08-film-claude.jpg)

*[Télécharger la version de Claude Code](https://github.com/lel-media/AI_toolbox/raw/main/Animer%20avec%20l%E2%80%99IA/exemple/film-claude.mp4) (12 Mo, avec le son).*

Comptez une heure de travail de l’agent, du plan à la version corrigée. Son premier spectateur, dans un fil neuf, a trouvé ce que nous n’avions pas vu : l’âge de Firmin défilait comme un compteur, et l’accordéon en code faisait jouet. Voici la fin du message que nous lui avons envoyé :

```text
- À 50 secondes : l’accordéon fait jouet. Donne-lui la matière de la planche : bois peint, filets dorés, coins usés. Ne touche ni à sa forme ni à la caméra.
- Dernière image : ajoute le lieu et le prix sous la date.

Le reste me va : ne change ni la voix, ni la musique, ni la durée des scènes. Montre-moi chaque passage avant et après, puis fabrique la nouvelle version et sa copie légère.
```

![L’accordéon en code avant et après la correction : le rouge uni devient du bois peint](images/15-accordeon-code.jpg)

Comparez avec l’accordéon de Blender, plus haut : c’est la différence entre les deux méthodes. Le code donne un objet honnête, tout de suite, sur n’importe quel ordinateur ; la 3D calculée donne une matière.

## Si ça coince

| Ce qui se passe | Ce que vous écrivez |
| --- | --- |
| Le personnage change de tête | « Repars de la planche, pas de la dernière image. Compare les trois signes. » |
| Les mains sont ratées | « Donne-lui quelque chose à tenir, ou cadre plus serré. » |
| L’objet en 3D est coupé net sur un bord | « L’objet déborde de son plan. Recule la caméra dans Blender au lieu de réduire l’image. » |
| L’objet en 3D fait jouet | « Décris-moi la matière de la planche, puis refais celle de l’objet. Ne touche pas à la forme. » |
| Le générateur abîme un plan | « Simplifie : un seul geste, plus petit. Dis ce qui reste immobile. » |
| La voix récite | « Refais cette phrase comme si tu la disais à un ami, avec un sourire à la fin. » |
| La musique couvre la voix | « Baisse la musique de 3 décibels sous la voix et refais seulement le mixage. » |
| Le film ressemble à un diaporama | « Compare ta planche à celle de la maquette. Refais chaque scène qui ressemble à une diapositive : image plein cadre, titre géant, caméra qui avance. » |
| Une correction en a cassé une autre | « Reviens à la version précédente de cette scène et ne change que… » |
| L’agent s’arrête au milieu | « Reprends où tu en étais et va jusqu’à la vidéo. » |
| Il demande s’il peut installer un outil | « Oui, dans le dossier outils, comme l’explique AGENTS.md. » |
| Vous ne comprenez pas sa réponse | « Explique-le-moi sans vocabulaire technique, en trois phrases. » |

## Ce que contient le dossier

- [voeux](voeux) : le kit pour refaire nos vœux avec votre marque, le film des Électrons Libres et un film d’exemple.
- [exemple](exemple) : les notes du bal, Firmin et sa planche, les images, l’accordéon en 3D avec son script, les deux plans filmés, la musique et les films.
- [AGENTS.md](AGENTS.md) : les consignes que l’agent lit avant de commencer. Claude Code les trouve par `CLAUDE.md`. Vous pouvez les lire aussi : elles sont en français.
- [PROMPTS.md](PROMPTS.md) : nos demandes pour les vœux, et toutes les consignes envoyées aux générateurs pour le bal.
- [SOUS-LE-CAPOT.md](SOUS-LE-CAPOT.md) : la maquette séquence par séquence, et les commandes pour ceux qui préfèrent le terminal.
- [voix.py](voix.py), [mixer.py](mixer.py) et [transcrire.py](transcrire.py) : la voix par ElevenLabs, le mixage, et la transcription qui sert à comparer la voix au texte.
- `elan.js`, `index.html` et `preparer.mjs` : le code de la maquette, tiré de nos vœux 2027. Ses textes sont des exemples : remplacez les mentions du journal, les noms et la signature avant de diffuser votre film.

La [licence du dépôt](../LICENSE) concerne le code fourni ; les bibliothèques gardent la leur. Notre film de vœux est montré comme modèle : les illustrations du journal, son logo, la voix et les plans filmés qu’il contient ne sont pas réutilisables.

**Film d’exemple.** Association, chiffres et personnages inventés. Images de synthèse créées par Codex ; deux plans animés par Grok Imagine ; accordéon modélisé dans Blender ; montage de Codex et de Claude Code avec HyperFrames. Voix de synthèse : ElevenLabs pour le film de Codex, [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) « Siwis », issue de la [base SIWIS](https://doi.org/10.7488/ds/1705) (CC BY 4.0), pour celui de Claude Code. Polices libres, sous licence SIL OFL.

**Musique.** « Bushwick Tarantella », Kevin MacLeod ([incompetech.com](https://incompetech.com)), sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Extrait coupé et remonté ; tonnerre ajouté. Gardez ce crédit sous votre vidéo.
