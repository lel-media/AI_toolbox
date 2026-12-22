# L’accordéon de Firmin

Fabriqué par Codex dans [Blender](https://www.blender.org), avec le message 8 du tutoriel.

| Fichier | À quoi il sert |
| --- | --- |
| `accordeon-01.webm` | Le premier plan : 5,2 secondes, la caméra recule depuis les touches et tourne autour de l’instrument |
| `accordeon-01-titre.webm` | Le même plan, tel qu’on le voit dans le film : l’accordéon finit à droite et laisse la place d’un titre |
| `accordeon-07.webm` | Le plan de l’orage : 1,2 seconde, le soufflet se referme et prend un reflet orange |
| `vue.jpg` | L’instrument de face |
| `accordeon.blend` | L’objet, à ouvrir dans Blender |
| `accordeon.py` | Le script qui le construit |
| `bois.png` | Le bois peint plaqué sur la caisse |
| `filmer.py` | Les mouvements de caméra ; les réglages sont en haut |
| `calcul.sh` | Le calcul des images et des deux vidéos |

Les vidéos ont un fond transparent : elles se posent sur n’importe quel décor. HyperFrames les lit ; certains lecteurs affichent un fond noir, c’est normal.

## S’en servir

Avec un agent : « Utilise les deux plans d’exemple/accordeon et pose-les sur la halle. »

Pour un nouveau mouvement de caméra : « Copie exemple/accordeon dans mon-film/elements, change la caméra dans filmer.py et montre-moi une image avant de tout calculer. » Il faut Blender ; l’agent l’installe dans `outils`.

Comptez 5 à 10 secondes de calcul par image sur un ordinateur puissant, davantage sur un portable, et trente images par seconde de film.
