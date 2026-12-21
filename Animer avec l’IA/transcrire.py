"""Transcrit une voix sur l'ordinateur, sans rien envoyer en ligne.

Usage : python transcrire.py voix.wav [texte-prevu.txt]
Avec un texte prévu, affiche aussi les mots qui diffèrent.
"""
import difflib
import re
import subprocess
import sys

import numpy as np
from faster_whisper import WhisperModel


def lire_son(chemin):
    # FFmpeg convertit n'importe quel format en 16 kHz mono, ce qu'attend Whisper.
    commande = ["ffmpeg", "-nostdin", "-v", "error", "-i", chemin, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"]
    brut = subprocess.run(commande, capture_output=True, check=True).stdout
    return np.frombuffer(brut, dtype=np.float32)


def mots(texte):
    return re.findall(r"\w+", texte.lower())


if len(sys.argv) < 2:
    sys.exit(__doc__)

modele = WhisperModel("small", device="cpu", compute_type="int8")
segments, _ = modele.transcribe(lire_son(sys.argv[1]), language="fr", vad_filter=True)  # ignore les silences
entendu = []
for s in segments:
    print(f"{s.start:6.2f} → {s.end:6.2f}  {s.text.strip()}")
    entendu.append(s.text)

if len(sys.argv) > 2:
    with open(sys.argv[2], encoding="utf-8") as fichier:
        prevu = mots(fichier.read())
    entendu = mots(" ".join(entendu))
    print("\nÀ écouter (prévu → entendu ; un nombre écrit en chiffres n'est pas une erreur) :")
    ecarts = [o for o in difflib.SequenceMatcher(None, prevu, entendu).get_opcodes() if o[0] != "equal"]
    for _, a, b, c, d in ecarts:
        print(f"- {' '.join(prevu[a:b]) or '(rien)'} → {' '.join(entendu[c:d]) or '(rien)'}")
    if not ecarts:
        print("- aucun écart")
