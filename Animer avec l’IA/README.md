# Animer avec l’IA : fabriquer un film en parlant à un agent

Pour les vœux 2027 des Électrons Libres, nous n’avons ouvert aucun logiciel de montage. Nous avons écrit à un agent : une IA qui ne se contente pas de répondre, mais crée des fichiers, lance des commandes et regarde le résultat. Il a écrit le film sous forme de code, l’a fabriqué, a repéré trois défauts et les a corrigés.

Ce tutoriel refait ce chemin en sept messages à copier. **Vous écrivez en français, l’agent s’occupe des commandes.** Le premier message vous donne une maquette animée de 90 secondes, avec le code des seize séquences de notre film. Le dernier vous donne le vôtre.

**Difficulté : accessible, sans savoir coder.** Il faut un ordinateur, un abonnement à ChatGPT ou à Claude, et de quoi raconter quelque chose. Aucun achat d’image, de vidéo ou de voix n’est nécessaire.

![Dans la maquette : le titre du livre, deux cartes à comparer, le plasma et la signature](images/maquette.jpg)

*Quatre images de la maquette. Des aplats de couleur remplacent les photos et les vidéos du journal, et la piste sonore est silencieuse : vous partez d’un film qui fonctionne, sans nos images.*

## Avec quoi nous avons fait le film

| Pour… | Nous avons utilisé | Vous pouvez commencer avec |
| --- | --- | --- |
| parler à l’agent | [T3 Code](https://t3.codes), application gratuite et libre | la même |
| faire le travail | Codex, l’agent d’OpenAI, relié à un compte ChatGPT (modèle GPT-6.3 Astra) | Codex avec ChatGPT, ou Claude Code avec Claude |
| dessiner et animer | [HyperFrames](https://github.com/heygen-com/hyperframes), qui transforme une page web en vidéo | la même chose : l’agent l’installe |
| trois plans de cinq secondes | Grok Imagine, avec un abonnement Grok | rien, votre téléphone ou le générateur de votre choix |
| la voix | ElevenLabs, voix de synthèse « Antoine » | votre voix, ou une voix gratuite calculée sur votre ordinateur |
| la musique | [*Titan*](https://www.scottbuckley.com.au/library/titan/), de Scott Buckley, sous licence CC BY 4.0 | le même morceau, en le créditant, ou aucun |
| contrôler | FFmpeg pour les fichiers, Whisper pour retranscrire la voix | la même chose : l’agent s’en charge |

Pas de Blender, pas de logiciel de montage. HyperFrames fournit aussi des *compétences* : des fiches de méthode que l’agent lit avant de travailler.

## Comment ça s’est passé

Notre film est la quatrième version. Il a fallu trois changements de cap pour y arriver.

| Version | Ce que nous avons demandé | Ce que l’agent a livré | Du message au film |
| --- | --- | --- | --- |
| 1 | Une minute de vœux chaleureux, avec des faits vérifiés | Deux souris en feutrine et une valse. Propre, mais trop sage pour le journal | 47 min |
| 2 | Plus d’élan, de science et d’énergie | Trois plans animés par Grok et 45 secondes programmées | 36 min |
| 3 | Parler aussi de Céleste, l’IA du journal | Une scène et une phrase refaites, le reste conservé | 17 min |
| 4 | « Une vraie rétrospective, même si ça fait 1 min 30 » | Un nouveau récit en seize scènes, sans générer un plan de plus | 26 min |

Ces durées sont celles de l’agent, outils déjà installés. Les deux premiers briefs ont été mis en forme par un autre agent, Claude, à partir de nos indications ; les deux dernières demandes tenaient en une phrase. Tout est dans [Nos vraies consignes](PROMPTS.md).

## Les sept messages en un coup d’œil

| Message | Ce que vous obtenez | Codex, dans T3 Code | Claude Code |
| --- | --- | --- | --- |
| 1 | La maquette de 90 secondes, fabriquée sur votre ordinateur | 8 min 30 | 5 min |
| 2 | La même, avec deux mots changés | 3 min | 35 s |
| 3 | Le plan de votre film | 1 min | 30 s |
| 4 | La voix, gratuite | 4 min | 1 min 30 |
| 5 | Votre film | 10 min | 4 min 30 |
| 6 | Une correction | 3 min | 2 min |
| 7 | Le contrôle final et les crédits | 2 min 30 | 1 min |

Avant publication, un agent a joué votre rôle et envoyé ces messages dans des dossiers vides, sous Linux, sur un ordinateur puissant : le vôtre sera peut-être plus lent. Pour Claude Code, nous avions masqué Node.js, FFmpeg et Python ; il les a ajoutés seul. La maquette et la voix ont aussi été fabriquées sur un Mac. **Nous n’avons pas essayé Windows.**

## 1. Installer l’application et la relier à ChatGPT

1. Téléchargez [T3 Code](https://t3.codes/download) pour Mac, Windows ou Linux, installez-le et ouvrez-le. L’application est en anglais ; vous pourrez parler français à l’agent.
2. Sur la page d’accueil, à droite de **Codex**, cliquez sur **Set up**. T3 Code installe l’agent, puis ouvre la page de connexion de ChatGPT. Connectez-vous et revenez dans l’application.
3. Quand **Ready** s’affiche en vert, cliquez sur **Start**.

![La page d’accueil de T3 Code : Codex est prêt, Claude reste à configurer](images/01-agents.png)

**Vous préférez Claude ?** Cliquez sur **Set up** à côté de Claude et connectez-vous à votre compte. La suite est identique.

**Vous ne voulez pas de T3 Code ?** Ouvrez un dossier vide dans l’application [Codex](https://chatgpt.com/codex) ou dans l’onglet **Code** de l’application [Claude](https://claude.com/download), et envoyez les mêmes messages.

T3 Code ne vend pas d’IA : il se sert de l’abonnement que vous avez déjà. Au moment d’écrire ces lignes, il faut au moins ChatGPT Plus ou Claude Pro. Un film consomme une part sensible du quota ; si l’agent s’arrête parce que la limite est atteinte, la conversation reprendra au même endroit.

## 2. Créer le dossier du film

1. À côté de **Search**, cliquez sur l’icône aux trois traits, puis sur **Add project** et **Local folder**.
2. Tapez `atelier-film/` et cliquez sur **Create & Add**.
3. Sous la zone de message, cliquez sur **Full access** et choisissez **Auto** : l’agent avance seul sur les gestes courants et une vérification s’ajoute avant les actions risquées.

![Création du dossier atelier-film dans T3 Code](images/02-dossier.png)

L’agent travaillera dans ce dossier. N’y mettez que des documents que vous acceptez de transmettre au service d’IA.

## 3. Message 1 : obtenir un film qui marche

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

## 4. Message 2 : changer une chose, une seule

C’est la démonstration qui nous a convaincus. Dans une vidéo générée, modifier un mot oblige à relancer le plan, sans garantie de retrouver le même. Ici, l’agent change quelques mots et tout le reste demeure.

```text
Montre-moi que je peux changer le film sans tout refaire. Dans la maquette, à 24 secondes, remplace « NATURELLEMENT » par « UN DIMANCHE » et « CHIMIQUE » par « À VÉLO ». Ne touche à rien d’autre. Montre-moi la même image avant et après, puis dis-moi en deux phrases ce que tu as modifié.
```

**Vous devez obtenir** ces deux images. Dans notre essai, l’agent a modifié deux lignes sur les 451 du fichier.

![Le même instant de la maquette, avant et après la demande](images/04-avant-apres.jpg)

## 5. Message 3 : écrire le plan avant le film

Le dossier contient des [notes d’exemple](exemple/notes.md) sur une association inventée, les Vélos du Canal. Gardez-les pour un premier essai. Ensuite, déposez vos propres textes et photos dans `atelier-film` et remplacez les deux phrases du début.

```text
Maintenant, mon film. Sujet : les vœux d’une association, 30 secondes. Mes notes sont dans exemple/notes.md.

Avant d’écrire la moindre ligne de code, prépare mon-film/plan.md : un tableau avec, pour chaque scène, le début, la fin, ce qu’on voit, le texte à l’écran, la phrase dite et la source.
- Une seule idée par scène, et un fil conducteur du début à la fin.
- N’invente aucun chiffre, aucune date, aucune citation. Si une information manque, écris « à vérifier ».
- Signale au maximum trois moments où une vraie prise de vue serait plus forte qu’un dessin.

Montre-moi le plan et attends mon accord.
```

**Vous devez obtenir** un tableau à relire comme un scénario. C’est le moment où changer d’avis ne coûte rien : « Enlève la scène 3 », « Commence par la sortie de nuit », « Trop solennel, plus simple ». Si l’agent écrit « à vérifier » à côté d’une source qu’il n’a pas sous les yeux, c’est voulu.

![Le début du plan écrit par l’agent pour les Vélos du Canal](images/05-plan.png)

### Et les plans filmés ?

Notre film n’en contient que trois, de cinq secondes chacun : un reflet dans des lunettes, un anneau de plasma, un lever de soleil vu de l’espace. Tout le reste est dessiné en code. Pour faire pareil, demandez d’abord les textes à l’agent :

```text
Relis mon-film/plan.md et choisis les moments, trois au maximum, où une prise de vue serait plus forte qu’un dessin. Pour chacun, écris deux consignes en anglais : une pour créer une image fixe en 16:9, une pour animer cette image pendant cinq secondes. Même lumière et mêmes couleurs partout, aucun texte ni logo dans l’image, de la place pour mon titre. Ajoute la traduction en français. Ne lance aucun service payant : je m’en occupe.
```

Collez la première consigne dans [Grok Imagine](https://grok.com/imagine) ou dans le générateur de votre choix, gardez une image réussie, puis demandez son animation pendant cinq secondes. Vous pouvez aussi filmer avec votre téléphone. Rangez les vidéos dans `mon-film/rushes` et prévenez l’agent : « Mes trois plans sont dans rushes, regarde-les et dis-moi si l’un d’eux pose problème. »

Au tarif destiné aux développeurs, nos trois images et nos trois plans auraient coûté 2,16 euros. Commencez par un seul : le deuxième se décide mieux une fois le premier dans le montage.

## 6. Message 4 : la voix d’abord

La voix donne le rythme. Il vaut mieux l’enregistrer avant d’animer, sinon les scènes devront être recalées.

```text
D’accord pour le plan. Je n’ai pas de prise de vue : remplace-les par des scènes dessinées.

Fais la voix du film sur mon ordinateur, gratuitement, avec la voix française fournie par HyperFrames. Tu as mon accord pour installer ce que demande AGENTS.md pour la voix et la transcription. Mesure la durée de chaque phrase et ajuste les scènes. Si une phrase est trop longue, raccourcis le texte, ne change pas la vitesse. Transcris ensuite la voix et compare-la au texte prévu.
Pas de musique pour l’instant.

Donne-moi le fichier son pour que je l’écoute avant le montage.
```

**Vous devez obtenir** un fichier son et la liste des mots douteux. Dans notre essai, la transcription a compris « ouvre » au lieu de « ouvrait ». Écoutez surtout ces passages : l’erreur peut venir de la voix ou de la transcription. Pour corriger, écrivez par exemple : « Refais seulement la phrase 3, avec : *En juin, on a roulé de nuit le long du canal.* »

**Avec votre propre voix.** Lisez le texte avec le dictaphone de votre téléphone, une phrase à la fois, et déposez les fichiers dans `mon-film/son`. C’est souvent le plus chaleureux.

**Avec ElevenLabs, comme nous.** Collez le texte sur [le site](https://elevenlabs.io), choisissez une voix, téléchargez le fichier et déposez-le au même endroit. L’offre gratuite permet d’essayer ; la licence commerciale commence avec la première offre payante. Ne donnez pas votre mot de passe à l’agent.

**Pour la musique,** déposez dans `mon-film/son` un morceau que vous avez le droit d’utiliser, avec son auteur et sa licence, et dites à l’agent de la baisser sous la voix.

## 7. Message 5 : monter le film

```text
La voix me va. Monte le film dans mon-film/ avec HyperFrames, aux couleurs de mes notes.
- Gros titres, lisibles sur un téléphone, une seule information à la fois.
- Le mouvement doit aider à comprendre : une carte arrive quand la voix en parle, un compteur monte quand on dit un chiffre.
- Les raccords s’enchaînent, sans écran vide ni image figée.

Regarde toi-même une capture par scène et une par raccord, corrige ce qui gêne, puis fabrique film-v1.mp4 et sa copie légère en 720p. Contrôle les deux fichiers comme le demande AGENTS.md. Termine par ce que tu as corrigé et ce que je dois vérifier moi-même.
```

**Vous devez obtenir** `mon-film/rendus/film-v1.mp4`. C’est l’étape la plus longue. Votre film ne sera pas identique au nôtre : le plan, les chiffres et la voix guident l’agent, mais il invente les dessins. Voici ce que Codex a rendu dans notre essai, à partir des seules notes d’exemple :

![Six images du film réalisé par Codex](images/06-film.jpg)

Et voici celui de Claude Code, avec les mêmes messages :

![Six images du film réalisé par Claude Code](images/08-film-claude.jpg)

Les deux durent 30 secondes, avec la voix gratuite. Pour les regarder, téléchargez [le film de Codex](https://github.com/lel-media/AI_toolbox/raw/main/Animer%20avec%20l%E2%80%99IA/exemple/film-codex.mp4) (3 Mo), corrigé à l’étape suivante, et [celui de Claude Code](https://github.com/lel-media/AI_toolbox/raw/main/Animer%20avec%20l%E2%80%99IA/exemple/film-claude.mp4) (3,5 Mo), corrigé au contrôle final.

Avant de répondre, Codex avait agrandi les dates, éclairci des titres trop sombres à leur arrivée et retiré un « 0 » qui s’affichait avant un compteur. Son contrôle a aussi repéré une image figée pendant presque une seconde ; il a refabriqué le film sans attendre qu’on le lui demande.

## 8. Message 6 : corriger en parlant

Regardez le film sur un téléphone, avec un casque. Pour chaque défaut, donnez **un instant**, **ce qui doit changer** et **ce qui ne doit pas bouger**. Vous pouvez coller une capture d’écran dans la conversation.

Dans le film de Codex, aucun contrôle ne signalait de problème. Pourtant, la scène des enfants restait difficile à comprendre : deux mains sans corps autour d’une roue. Voici le message envoyé, à adapter à ce que vous voyez dans le vôtre :

```text
À 16 secondes, on comprend mal les deux mains. Remplace-les par une personne adulte et un enfant, de chaque côté de la roue, dans le même style que le cycliste. Ne change rien d’autre. Montre-moi la même image avant et après. Quand c’est bon, fabrique film-v2.mp4 et sa copie légère, sans effacer la première version.
```

**Vous devez obtenir** l’image avant et après, puis un deuxième film. Ici, seules les six secondes de cette scène ont changé ; la voix et les autres scènes sont restées identiques.

![La scène des enfants, avant et après notre message](images/07-correction.jpg)

Dans nos vœux 2027, voici ce qui n’allait pas et ce qui a été fait :

| Le défaut | Qui l’a vu | La correction |
| --- | --- | --- |
| À la 26e seconde, le titre couvrait un visage | L’agent, sur ses captures | La photo a glissé de 324 pixels, le titre n’a pas bougé |
| La transcription comprenait « c’est l’est-aîné » au lieu de « Céleste est née » | L’agent, en comparant les textes | Deux phrases réécrites et réenregistrées, pas toute la voix |
| Sur la copie légère, une scène paraissait figée | L’agent, avec un contrôle automatique | Un lent mouvement de caméra ajouté |
| Le film manquait de consistance | **Nous** | Un nouveau récit |

Les trois premiers défauts se mesurent. Le quatrième, aucune commande ne le détecte.

## 9. Message 7 : vérifier avant de partager

```text
Fais un dernier contrôle de la version que je veux partager, en haute définition et en copie légère : durée, images figées ou noires, textes coupés, fautes, chiffres et dates conformes à mes sources, voix conforme au plan. Compare aussi avec la version précédente pour vérifier que mes corrections n’ont rien cassé.

Donne-moi ensuite trois listes courtes : ce que tu as vérifié, ce que tu n’as pas pu vérifier, ce que je dois écouter ou décider. Ajoute les crédits à indiquer sous la vidéo. Ne publie rien.
```

**Vous devez obtenir** la liste de ce qui a été vérifié, celle de ce qui ne l’a pas été, et les crédits à mettre sous la vidéo.

Lisez-la avant d’envoyer votre film. Dans notre essai, Claude Code a déconseillé de partager le sien : à la 22e seconde, la carte du 9 janvier touchait l’atelier dessiné à côté, et il ne l’avait pas vu en montant le film. Voici la réponse envoyée :

```text
Oui, corrige la carte du 9 janvier, et rien d’autre. Montre-moi la même image avant et après, puis fabrique film-v3.mp4 et sa copie légère, sans effacer les autres versions.
```

Un peu plus d’une minute après, la carte était corrigée. Le reste du film et la voix n’avaient pas bougé.

![La carte du 9 janvier, avant et après la réponse](images/09-controle.jpg)

Il reste quatre choses que l’agent ne fera pas à votre place :

- **Écouter le film en entier.** Dans notre installation, l’agent ne perçoit pas le son. Une transcription repère un mot douteux, pas un ton qui sonne faux.
- **Vérifier vos droits** sur les photos, la musique, les logos et les voix.
- **Demander leur accord** aux personnes reconnaissables.
- **Signaler les images et les voix de synthèse** lorsqu’on pourrait les prendre pour des vraies.

## Si ça coince

| Ce qui se passe | Ce que vous écrivez |
| --- | --- |
| L’agent demande s’il peut installer un outil | « Oui, dans le dossier outils, comme l’explique AGENTS.md. » |
| Il s’arrête au milieu | « Reprends où tu en étais et va jusqu’à la vidéo. » |
| Les captures n’aboutissent pas | « Le navigateur ne répond pas. Suis la solution prévue dans AGENTS.md. » |
| Le film est rempli de textes | « Une idée et moins de huit mots par scène. Montre-moi trois captures avant de tout refaire. » |
| Une correction en a cassé une autre | « Reviens à la version précédente de cette scène et ne change que… » |
| Vous ne comprenez pas sa réponse | « Explique-le-moi sans vocabulaire technique, en trois phrases. » |

## Ce que contient le dossier

- [AGENTS.md](AGENTS.md) : les consignes que l’agent lit avant de commencer. Claude Code les trouve par `CLAUDE.md`. Vous pouvez les lire aussi : elles sont en français.
- [PROMPTS.md](PROMPTS.md) : nos vraies demandes, les textes envoyés à Grok et la direction de voix.
- [SOUS-LE-CAPOT.md](SOUS-LE-CAPOT.md) : les seize séquences, leurs durées, et les commandes pour ceux qui préfèrent le terminal.
- [exemple](exemple) : les notes de l’association inventée et les deux films qui en sont sortis.
- [transcrire.py](transcrire.py) : la transcription de la voix, sur votre ordinateur, pour la comparer au texte prévu.
- `elan.js`, `index.html` et `preparer.mjs` : le code de la maquette.

Le dessin et la chronologie viennent de la quatrième version des vœux 2027. Les textes à l’écran sont des exemples datés de décembre 2026 : remplacez les mentions du journal, les noms et la signature avant de diffuser votre film. La [licence du dépôt](../LICENSE) concerne le code fourni ; les bibliothèques gardent la leur. Les illustrations du journal, son logo, la voix, les plans générés et la musique ne sont pas fournis. *Titan*, de Scott Buckley, est sous [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) : si vous le reprenez, créditez-le et indiquez vos modifications.

Films d’exemple : association et chiffres inventés ; dessins et montage réalisés par Codex et par Claude Code, avec HyperFrames ; voix de synthèse [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) « Siwis », issue de la [base SIWIS](https://doi.org/10.7488/ds/1705) (CC BY 4.0) ; polices libres, sous licence SIL OFL.
