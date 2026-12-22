# Animer avec l’IA : fabriquer un film en parlant à un agent

Pour les vœux 2027 des Électrons Libres, nous n’avons ouvert aucun logiciel de montage. Nous avons écrit à un agent : une IA qui ne se contente pas de répondre, mais crée des fichiers, lance des commandes et regarde le résultat. Il a écrit le film sous forme de code, l’a fabriqué, a repéré trois défauts et les a corrigés.

Ce tutoriel refait ce chemin en huit messages à copier. **Vous écrivez en français, l’agent s’occupe des commandes.** Le premier vous donne une maquette animée de 90 secondes, avec le code des seize séquences de notre film. À la fin, vous avez le vôtre : une minute, avec des images de cinéma, de la 3D, une voix et de la musique.

**Difficulté : accessible, sans savoir coder.** Il faut un ordinateur, un abonnement à ChatGPT ou à Claude, et de quoi raconter quelque chose. Aucun achat d’image, de vidéo ou de voix n’est nécessaire.

![Six images du film d’exemple](images/06-film.jpg)

*Le film d’exemple, réalisé par Codex avec les huit messages de cette page. L’association et ses chiffres sont inventés, les images aussi. [Télécharger le film](https://github.com/lel-media/AI_toolbox/raw/main/Animer%20avec%20l%E2%80%99IA/exemple/film-codex.mp4) (9 Mo, avec le son).*

![Dans la maquette : le titre du livre, deux cartes à comparer, le plasma et la signature](images/maquette.jpg)

*Quatre images de la maquette, votre point de départ. Des aplats de couleur remplacent les photos et les vidéos du journal, et la piste sonore est silencieuse : vous partez d’un film qui fonctionne, sans nos images.*

## Avec quoi nous avons fait le film

| Pour… | Nous avons utilisé | Vous pouvez commencer avec |
| --- | --- | --- |
| parler à l’agent | [T3 Code](https://t3.codes), application gratuite et libre | la même |
| faire le travail | Codex, l’agent d’OpenAI, relié à un compte ChatGPT (modèle GPT-6.3 Astra) | Codex avec ChatGPT, ou Claude Code avec Claude |
| dessiner et animer | [HyperFrames](https://github.com/heygen-com/hyperframes), qui transforme une page web en vidéo | la même chose : l’agent l’installe |
| les images | les photos et les couvertures du journal | celles que Codex crée avec votre abonnement ChatGPT, vos photos, ou les dix de l’exemple |
| trois plans de cinq secondes | Grok Imagine, avec un abonnement Grok | les trois plans de l’exemple, votre téléphone ou le générateur de votre choix |
| la voix | ElevenLabs, voix de synthèse « Antoine » | votre voix, ou une voix gratuite calculée sur votre ordinateur |
| la musique | [*Titan*](https://www.scottbuckley.com.au/library/titan/), de Scott Buckley, sous licence CC BY 4.0 | le même extrait, fourni ici, en le créditant |
| contrôler | FFmpeg pour les fichiers, Whisper pour retranscrire la voix | la même chose, et GPT-6.3 Astra, qui regarde et écoute le film en entier |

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

## Les huit messages en un coup d’œil

| Message | Ce que vous obtenez | Codex | Claude Code |
| --- | --- | --- | --- |
| 1 | La maquette de 90 secondes, fabriquée sur votre ordinateur | 8 min 30 | 5 min |
| 2 | La même, avec deux mots changés | 3 min | 35 s |
| 3 | Le plan de votre film | 1 min 30 | 1 min 10 |
| 4 | Les images | 4 min | 1 min 15 |
| 5 | La voix, la musique et les impacts, mixés | 3 min 30 | 4 min 45 |
| 6 | Votre film | 6 min | 9 min 45 |
| 7 | L’avis d’un premier spectateur | 1 min 15 | 25 s, sur images fixes |
| 8 | La version corrigée, contrôlée, avec ses crédits | 4 min 45 | 3 min |

Avant publication, un agent a joué votre rôle et envoyé ces messages dans des dossiers vides, sous Linux, sur un ordinateur puissant : le vôtre sera peut-être plus lent. Les messages 1, 2 et 7 sont passés par T3 Code, les autres directement par Codex, le même agent. Pour Claude Code, nous avions masqué Node.js, FFmpeg et Python ; il les a ajoutés seul. La maquette et la voix ont aussi été fabriquées sur un Mac. **Nous n’avons pas essayé Windows.**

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
3. Sous la zone de message, cliquez sur **Full access**, puis sur la troisième icône, un bouclier : c’est le mode **Auto**. L’agent avance seul sur les gestes courants et une vérification s’ajoute avant les actions risquées.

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

Le dossier contient des [notes d’exemple](exemple/notes.md) sur une association inventée, les Vélos du Canal. Gardez-les pour un premier essai. Ensuite, déposez vos propres textes et photos dans `atelier-film` et changez la première phrase.

```text
Maintenant, mon film : les vœux d’une association, une minute. Mes notes sont dans exemple/notes.md.

Je veux un vrai film, au niveau de la maquette, pas un diaporama : des images plein cadre, une caméra qui bouge, de la 3D, de la musique, un final. Lis « Le niveau visé » dans AGENTS.md.

Avant d’écrire la moindre ligne de code, prépare mon-film/plan.md.
- En tête : l’idée du film en une phrase, l’objet ou la lumière qu’on suit du début à la fin, et les trois moments dont on se souviendra.
- Ensuite, un tableau de dix à douze scènes : début, fin, ce qu’on voit, ce que fait la caméra, le passage à la scène suivante, le texte à l’écran, la phrase dite et la source.
- Ne mets jamais deux fois de suite la même composition.
- N’invente aucun chiffre, aucune date, aucune citation. Si une information manque, écris « à vérifier ».

Montre-moi le plan et attends mon accord.
```

**Vous devez obtenir** un scénario : une idée, un fil, des scènes. C’est le moment où changer d’avis ne coûte rien : « Enlève la scène 3 », « Commence par la sortie de nuit », « Trop solennel, plus simple ».

![Le début du plan écrit par l’agent pour les Vélos du Canal](images/05-plan.png)

La deuxième phrase du message compte plus que les autres. À notre premier essai, nous demandions seulement un film « lisible » : nous avons obtenu des pictogrammes sur fond bleu. **L’agent vise le niveau que vous lui montrez.** Donnez-lui une référence et interdisez-lui le diaporama.

## 6. Message 4 : les images

Codex sait créer des images avec l’abonnement ChatGPT, sans autre compte. Claude Code ne le peut pas : il prendra celles de l’exemple. Si vous avez de vraies photos, elles vaudront toujours mieux ; déposez-les dans `mon-film/images` et dites-le-lui.

```text
D’accord pour le plan. Passons aux images.

- Si tu sais créer des images, fais celles que le plan demande, en 16:9. Commence par une image de référence, puis donne-la en modèle aux suivantes : même lumière, mêmes couleurs, même grain. Aucun texte ni logo, de la place pour le titre, seulement des adultes imaginaires. Regarde chaque image en grand et refais celles où une main, un visage ou un vélo est raté.
- Si tu ne sais pas créer d’images, prends celles d’exemple/images.
- Pour les plans filmés, utilise les trois vidéos d’exemple/rushes.

Range tout dans mon-film/images et mon-film/rushes, puis montre-moi une planche de l’ensemble.
```

**Vous devez obtenir** une planche où toutes les images semblent sortir du même film. Codex en a créé sept pour celui-ci. S’il en rate une, donnez son numéro et ce qui cloche.

![Les images créées par Codex](images/10-images.jpg)

### Et les plans filmés ?

Notre film en contient trois, de cinq secondes chacun : un reflet dans des lunettes, un anneau de plasma, un lever de soleil vu de l’espace. L’exemple aussi : un cycliste dans la nuit, deux mains sur une roue, l’aube sur un canal. Tout le reste est dessiné ou animé en code.

Ces plans se font hors de l’agent. Demandez-lui d’abord les textes :

```text
Choisis dans mon-film/plan.md trois moments, au maximum, où une vraie prise de vue serait plus forte qu’une image animée. Pour chacun, écris en anglais la consigne qui animera l’image pendant cinq secondes : le mouvement de la caméra, un seul geste, puis ce qui ne doit pas changer. Ajoute la traduction en français. Ne lance aucun service payant : je m’en occupe.
```

Donnez ensuite l’image et sa consigne à [Grok Imagine](https://grok.com/imagine) ou au générateur de votre choix. Vous pouvez aussi filmer avec votre téléphone. Rangez les vidéos dans `mon-film/rushes` et prévenez l’agent : « Mes trois plans sont dans rushes, regarde-les et dis-moi si l’un d’eux pose problème. »

Au tarif destiné aux développeurs, les trois images et les trois plans de nos vœux auraient coûté 2,16 euros. Les consignes, les nôtres et celles de l’exemple, sont dans [PROMPTS.md](PROMPTS.md).

## 7. Message 5 : le son avant le montage

La voix donne le rythme et la musique donne les raccords. Si vous animez d’abord, tout sera à recaler.

```text
Les images me vont. Fais maintenant tout le son, sans aucun service payant.

- La voix : la voix française fournie par HyperFrames, un fichier par phrase. Tu as mon accord pour installer ce que demande AGENTS.md. Si une phrase est trop longue, raccourcis le texte, ne change pas la vitesse.
- La musique : exemple/musique/titan-extrait.mp3.
- Le mixage : mixer.py, avec un impact à chaque changement de scène et un plus fort sur les trois grands moments.

Cale les scènes sur la durée réelle des phrases et mets le plan à jour.

Écoute ensuite le mixage en entier : ouvre le fichier avec ta fonction audio, je t’autorise à l’envoyer à ton service d’IA. Refais ce qui sonne faux. Si tu ne peux vraiment pas entendre, dis-le-moi et compare la transcription au texte prévu.

Donne-moi le fichier son pour que je l’écoute avant le montage.
```

**Vous devez obtenir** un fichier son d’une minute. Dans notre essai, la transcription avait retrouvé tous les chiffres. À l’écoute, Codex a pourtant remarqué que, vers 16 secondes, la voix avalait la fin de « trente-six ». Il a réécrit la phrase, refait ce passage et réécouté le tout.

**Avec votre propre voix.** Lisez le texte avec le dictaphone de votre téléphone, une phrase à la fois, et déposez les fichiers dans `mon-film/son`. C’est souvent le plus chaleureux.

**Avec ElevenLabs, comme nous.** Collez le texte sur [le site](https://elevenlabs.io), choisissez une voix, téléchargez le fichier et déposez-le au même endroit. L’offre gratuite permet d’essayer ; la licence commerciale commence avec la première offre payante. Ne donnez pas votre mot de passe à l’agent.

**Avec une autre musique,** déposez un morceau que vous avez le droit d’utiliser, avec son auteur et sa licence.

## 8. Message 6 : monter le film

```text
Le son me va. Monte le film dans mon-film/ avec HyperFrames.

- Pars du code de la maquette : ses titres, ses mouvements de caméra, ses lumières, sa 3D. Mets-y mes couleurs, mes textes et mes images.
- Chaque scène remplit l’écran : une image ou un décor en volume, un texte court et très grand, et du mouvement du début à la fin.
- Les raccords tombent sur les impacts du son. Un compteur monte quand la voix dit le chiffre.

Fais une planche d’une image par scène et compare-la à celle de la maquette. Si une scène ressemble à une diapositive, refais-la.

Fabrique ensuite film-v1.mp4 et sa copie légère. Regarde et écoute la copie en entier, image et son ensemble, comme un spectateur : je t’autorise à l’envoyer à ton service d’IA. Corrige ce qui gêne avant de me répondre.

Termine par ce que tu as corrigé et ce que je dois juger moi-même.
```

**Vous devez obtenir** `mon-film/rendus/film-v1.mp4`. C’est l’étape la plus longue. Votre film ne sera pas identique au nôtre : le plan, le son et les images guident l’agent, mais il invente la mise en scène.

Avant de répondre, Codex s’était déjà corrigé : sur sa planche, « 1978 » recouvrait une roue du tandem et des titres manquaient de contraste. Son film est en haut de cette page. Voici celui de Claude Code, avec les mêmes messages et les images de l’exemple :

![Six images du film réalisé par Claude Code](images/08-film-claude.jpg)

*Des portes en bois s’ouvrent en 3D, les zéros de « 100 » et de « 2027 » deviennent des roues. [Télécharger le film de Claude Code](https://github.com/lel-media/AI_toolbox/raw/main/Animer%20avec%20l%E2%80%99IA/exemple/film-claude.mp4) (11 Mo, avec le son).*

## 9. Message 7 : faire de l’agent votre premier spectateur

Des captures ne suffisent pas pour juger un film. GPT-6.3 Astra, le modèle que nous utilisons dans Codex, perçoit les images et le son ensemble : il suit la vidéo du début à la fin, avec tout le son et deux images par seconde, puis revoit de plus près les passages qui l’intriguent.

Ouvrez pour cela un nouveau fil dans le même dossier : cliquez sur l’icône du crayon, à côté de **Search**, choisissez `atelier-film` et remettez le mode **Auto**. L’agent qui a monté le film est indulgent avec son travail. Chez nous, il aimait beaucoup une scène que l’autre, qui découvrait le film, a trouvée trop longue.

```text
Regarde et écoute mon-film/rendus/film-v1-720p.mp4 en entier, image et son ensemble, comme quelqu’un qui le découvre. Je t’autorise à l’envoyer à ton service d’IA.

Donne-moi cinq remarques au plus, chacune avec son instant : ce qui touche, ce qui traîne, ce qui sonne faux. Ne corrige rien.
```

**Vous devez obtenir** des remarques minutées. Voici celles de notre essai :

![Dans T3 Code, les cinq remarques d’Astra : la sortie de nuit donne envie d’en être, le tunnel d’images traîne de 43 à 49 secondes, les deux sourires touchent le plus](images/09-remarques.png)

Aucun contrôle automatique ne dit cela. Nous avons aussi tendu deux pièges à Astra, sans le prévenir : huit dixièmes de seconde de silence dans une musique, une image figée pendant un peu plus d’une seconde dans un extrait. Il a trouvé les deux, au bon endroit.

- **Le film part chez OpenAI** pour ce visionnage. Si vos images sont confidentielles, demandez à l’agent de s’en tenir aux captures.
- **Deux visionnages ne donnent pas les mêmes remarques.** Lors d’un premier essai, Astra avait relevé un compteur en retard sur la voix ; pas cette fois.
- **Si l’agent a fabriqué plusieurs versions,** indiquez-lui la dernière.
- **S’il répond qu’il n’entend pas**, mettez Codex à jour et choisissez GPT-6.3 Astra dans la liste des modèles.
- **Claude Code n’entend pas.** Il regarde des images extraites du film, compare la transcription au texte et vous dit quelles secondes écouter.

Regardez ensuite le film vous-même, sur un téléphone, avec un casque. Astra repère un raccord en retard ou un mot avalé ; il ne sait pas si votre film touche les gens à qui vous l’envoyez.

## 10. Message 8 : corriger, contrôler, finir

Revenez dans le premier fil, celui du montage. Choisissez parmi les remarques et ajoutez les vôtres. Pour chaque défaut, donnez **un instant**, **ce qui doit changer** et **ce qui ne doit pas bouger**. Vous pouvez coller une capture d’écran dans la conversation.

Nous n’avons pas tout suivi : le tandem en 3D nous plaît, nous l’avons gardé. Voici ce que nous avons demandé, à adapter à votre film :

```text
Fais ces corrections, et rien d’autre.

- À 40 secondes, le compteur doit afficher 142 au moment où la voix finit de le dire.
- De 43 à 49 secondes, le tunnel d’images traîne et on perd les gens de l’atelier : fais passer les images en grand, une par une, jusqu’au canal.

Montre-moi chaque passage avant et après. Fabrique ensuite film-v2.mp4 et sa copie légère, sans effacer la première version, puis regarde et écoute le résultat en entier.

Contrôle enfin les deux fichiers : durée, images figées ou noires, textes coupés, fautes, chiffres et dates conformes à mes notes. Termine par ce que tu as vérifié, ce que tu n’as pas pu vérifier, ce que je dois décider, et les crédits à indiquer sous la vidéo. Ne publie rien.
```

**Vous devez obtenir** les images avant et après, un deuxième film, et la liste de ce qui a été vérifié ou non.

![En haut, la première version ; en bas, la version corrigée](images/07-correction.jpg)

*En haut, avant ; en bas, après. À 40,8 secondes, quand la voix finit de dire « cent quarante-deux », le compteur affichait encore 136. Et six secondes de tunnel sont devenues les mains, les outils, les visages, la file de phares, puis l’aube sur le canal. La bande-son et les autres scènes n’ont pas changé.*

Pour son propre film, Claude Code a reçu deux autres corrections, tirées de ses remarques : une année qui défilait et montrait de fausses dates, un titre qui cachait les images.

Dans nos vœux 2027, voici ce qui n’allait pas et ce qui a été fait :

| Le défaut | Qui l’a vu | La correction |
| --- | --- | --- |
| À la 26e seconde, le titre couvrait un visage | L’agent, sur ses captures | La photo a glissé de 324 pixels, le titre n’a pas bougé |
| La transcription comprenait « c’est l’est-aîné » au lieu de « Céleste est née » | L’agent, en comparant les textes | Deux phrases réécrites et réenregistrées, pas toute la voix |
| Sur la copie légère, une scène paraissait figée | L’agent, avec un contrôle automatique | Un lent mouvement de caméra ajouté |
| Le film manquait de consistance | **Nous** | Un nouveau récit |

Les trois premiers défauts se mesurent. Le quatrième, aucune commande ne le détecte.

Il reste trois choses que l’agent ne fera pas à votre place :

- **Vérifier vos droits** sur les photos, la musique, les logos et les voix.
- **Demander leur accord** aux personnes reconnaissables.
- **Signaler les images et les voix de synthèse** lorsqu’on pourrait les prendre pour des vraies.

## Si ça coince

| Ce qui se passe | Ce que vous écrivez |
| --- | --- |
| L’agent demande s’il peut installer un outil | « Oui, dans le dossier outils, comme l’explique AGENTS.md. » |
| Il s’arrête au milieu | « Reprends où tu en étais et va jusqu’à la vidéo. » |
| Les captures n’aboutissent pas | « Le navigateur ne répond pas. Suis la solution prévue dans AGENTS.md. » |
| Le film ressemble à un diaporama | « Compare ta planche à celle de la maquette. Refais chaque scène qui ressemble à une diapositive : image plein cadre, titre géant, caméra qui avance. » |
| Le film est rempli de textes | « Une idée et moins de huit mots par scène. Montre-moi trois captures avant de tout refaire. » |
| La musique couvre la voix | « Baisse la musique de 3 décibels sous la voix et refais seulement le mixage. » |
| Une correction en a cassé une autre | « Reviens à la version précédente de cette scène et ne change que… » |
| Vous ne comprenez pas sa réponse | « Explique-le-moi sans vocabulaire technique, en trois phrases. » |

## Ce que contient le dossier

- [AGENTS.md](AGENTS.md) : les consignes que l’agent lit avant de commencer. Claude Code les trouve par `CLAUDE.md`. Vous pouvez les lire aussi : elles sont en français.
- [PROMPTS.md](PROMPTS.md) : nos vraies demandes, les textes envoyés à Grok et la direction de voix.
- [SOUS-LE-CAPOT.md](SOUS-LE-CAPOT.md) : les seize séquences, leurs durées, et les commandes pour ceux qui préfèrent le terminal.
- [exemple](exemple) : les notes de l’association inventée, dix images, trois plans filmés, un extrait de musique et les deux films qui en sont sortis.
- [mixer.py](mixer.py) : le mixage de la voix, de la musique et des impacts.
- [transcrire.py](transcrire.py) : la transcription de la voix, sur votre ordinateur, pour la comparer au texte prévu.
- `elan.js`, `index.html` et `preparer.mjs` : le code de la maquette.

Le dessin et la chronologie viennent de la quatrième version des vœux 2027. Les textes à l’écran sont des exemples datés de décembre 2026 : remplacez les mentions du journal, les noms et la signature avant de diffuser votre film. La [licence du dépôt](../LICENSE) concerne le code fourni ; les bibliothèques gardent la leur. Les illustrations du journal, son logo, la voix et les plans de nos vœux ne sont pas fournis.

**Musique :** [*Titan*](https://www.scottbuckley.com.au/library/titan/), de Scott Buckley, sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Le dossier en contient une minute, prise à partir de 1 min 48 et recompressée. Gardez ce crédit sous votre vidéo et indiquez que le morceau est coupé et mixé.

**Films d’exemple :** association et chiffres inventés ; images de synthèse créées par Codex, trois d’entre elles animées par Grok Imagine ; montage réalisé par Codex et par Claude Code, avec HyperFrames ; voix de synthèse [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) « Siwis », issue de la [base SIWIS](https://doi.org/10.7488/ds/1705) (CC BY 4.0) ; polices libres, sous licence SIL OFL.
