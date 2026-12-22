#!/bin/bash
# Calcule les deux plans de l’accordéon, puis les encode sur fond transparent.
# Les images déjà calculées sont gardées : on peut arrêter et reprendre.
# bash calcul.sh --test calcule une seule image.
set -eu
cd "$(dirname "$0")"
BLENDER="${BLENDER:-../../outils/blender/blender}"
"$BLENDER" -b accordeon.blend --python-exit-code 1 --python filmer.py -- "$@"
if [ "${1:-}" = --test ]; then exit; fi
for dossier in png-*; do
 n=${dossier#png-}
 ffmpeg -loglevel error -y -framerate 30 -i "png-$n/%04d.png" -an -c:v libvpx-vp9 -b:v 0 -crf 34 -row-mt 1 -tile-columns 2 -cpu-used 3 -auto-alt-ref 0 -pix_fmt yuva420p "accordeon-$n.webm"
done
