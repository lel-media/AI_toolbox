"""Mixer la voix, la musique et les impacts d'un film, comme pour les vœux 2027.

    outils/voix/bin/python mixer.py mon-film/son/mixage.json

Le fichier JSON décrit le film ; les chemins partent de son dossier :

    {
      "duree": 60,
      "voix": [{"fichier": "phrase-01.wav", "debut": 0.6}],
      "musique": {"fichier": "../../exemple/musique/titan-extrait.mp3", "depart": 0,
                  "niveaux": [[0, 1], [20, 0.7], [47, 1.2]]},
      "raccords": [6, 11.5, {"t": 18, "fort": true}],
      "accents": [7.2, 7.4],
      "sortie": "mixage.wav"
    }

La musique baisse sous la voix, surtout là où se trouvent les consonnes. Chaque
raccord reçoit un souffle montant puis un impact, « fort » pour les grands
moments. Les accents sont de petites notes brèves, pour un compteur ou une carte
qui se pose. « niveaux » est facultatif : des couples [seconde, force] pour faire
monter ou descendre la musique. Tout est calculé sur l'ordinateur ; aucun son n'est téléchargé.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

FREQ = 48000


def lire(fichier, canaux, depart=0, duree=None):
    """Décode n'importe quel son avec FFmpeg."""
    if not Path(fichier).is_file():
        sys.exit(f"Son introuvable : {fichier}")
    commande = ["ffmpeg", "-v", "error", "-ss", str(depart), "-i", str(fichier)]
    if duree:
        commande += ["-t", str(duree)]
    commande += ["-f", "f32le", "-ac", str(canaux), "-ar", str(FREQ), "-"]
    brut = subprocess.run(commande, stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(brut, "<f4").reshape(-1, canaux).astype("f8")


def bande(son, bas, haut):
    """Garde les fréquences entre bas et haut, avec des bords doux."""
    taille = len(son)
    spectre = np.fft.rfft(son, axis=0)
    freq = np.maximum(np.fft.rfftfreq(taille, 1 / FREQ), 1e-3)
    gain = 1 / np.sqrt(1 + (bas / freq) ** 4) / np.sqrt(1 + (freq / haut) ** 4)
    return np.fft.irfft(spectre * (gain[:, None] if son.ndim == 2 else gain), taille, axis=0)


def poser(piste, instant, onde, niveau, pan=0.0):
    """Ajoute une onde à la piste stéréo ; pan va de -1 (gauche) à 1 (droite)."""
    debut = round(instant * FREQ)
    if debut < 0:
        onde, pan, debut = onde[-debut:], pan[-debut:] if np.ndim(pan) else pan, 0
    onde = onde[: max(0, len(piste) - debut)]
    if not len(onde):
        return
    pan = pan[: len(onde)] if np.ndim(pan) else np.full(len(onde), float(pan))
    onde = onde / max(1e-9, np.abs(onde).max()) * niveau
    piste[debut : debut + len(onde)] += onde[:, None] * np.column_stack((np.sqrt(1 - pan), np.sqrt(1 + pan)))


def souffle(piste, hasard, instant, duree, niveau, sens):
    axe = np.arange(round(duree * FREQ)) / FREQ
    phase = axe / duree
    bruit = bande(hasard.normal(size=len(axe)), 240, 6400)
    glisse = np.sin(2 * np.pi * 95 * duree / np.log(13) * (13**phase - 1))
    forme = np.exp(-np.abs((phase - 0.76) * np.where(phase < 0.76, 3.4, 12)) ** 1.55) * np.sin(np.pi * phase) ** 0.32
    poser(piste, instant - 0.76 * duree, (bruit * 0.8 + glisse * 0.19) * forme, niveau, sens * (phase * 1.72 - 0.86))


def impact(piste, hasard, instant, niveau):
    axe = np.arange(FREQ) / FREQ
    grave = np.sin(2 * np.pi * (44 * axe + 5.4 * (1 - np.exp(-axe * 34)))) * np.exp(-axe * 5.2)
    claque = bande(hasard.normal(size=len(axe)), 20, 2600) * np.exp(-axe * 38)
    poser(piste, instant, (grave + claque * 0.7) * np.minimum(1, axe * 500), niveau)


def accent(piste, instant):
    axe = np.arange(round(0.23 * FREQ)) / FREQ
    note = np.sin(2 * np.pi * (900 * axe - 1600 * axe**2)) * np.exp(-axe * 40) * np.minimum(1, axe * 800)
    poser(piste, instant, note, 0.02, 0.35 * np.sin(8 * instant))


def niveau_sonore(fichier, filtre):
    sortie = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", str(fichier), "-af", filtre + ":print_format=json", "-f", "null", "-"],
        capture_output=True, text=True, check=True).stderr
    return json.loads(sortie[sortie.rindex("{") : sortie.rindex("}") + 1])


def main(chemin):
    chemin = Path(chemin)
    dossier = chemin.parent
    plan = json.loads(chemin.read_text(encoding="utf-8"))
    duree = float(plan["duree"])
    taille = round(duree * FREQ)
    hasard = np.random.default_rng(2027)

    voix = np.zeros(taille)
    parle = np.zeros(taille)
    fin_precedente = 0.0
    for ligne in sorted(plan.get("voix", []), key=lambda item: item["debut"]):
        phrase = bande(lire(dossier / ligne["fichier"], 1)[:, 0], 70, 20000)
        debut = float(ligne["debut"])
        fin = debut + len(phrase) / FREQ
        if debut < fin_precedente - 0.01:
            sys.exit(f"{ligne['fichier']} commence à {debut:.2f} s, avant la fin de la phrase précédente ({fin_precedente:.2f} s).")
        if fin > duree:
            sys.exit(f"{ligne['fichier']} finit à {fin:.2f} s, après la fin du film ({duree:.2f} s).")
        doux = min(240, len(phrase) // 4)
        phrase[:doux] *= np.linspace(0, 1, doux)
        phrase[-doux:] *= np.linspace(1, 0, doux)
        phrase *= np.clip(0.06 / max(1e-6, phrase.std()), 0.2, 6)
        place = round(debut * FREQ)
        bout = min(taille, place + len(phrase))
        voix[place:bout] += phrase[: bout - place]
        parle[place:bout] = 1
        fin_precedente = fin
        print(f"voix     {debut:6.2f} → {fin:6.2f} s  {ligne['fichier']}")

    musique = np.zeros((taille, 2))
    if plan.get("musique"):
        source = plan["musique"]
        morceau = lire(dossier / source["fichier"], 2, source.get("depart", 0), duree)
        if len(morceau) < taille - FREQ // 10:
            print(f"attention : la musique ne couvre que {len(morceau) / FREQ:.1f} s sur {duree:.1f} s")
        musique[: len(morceau)] = morceau[:taille]
        musique *= 0.17 / max(1e-6, musique.std())
        fenetre = np.hanning(round(0.45 * FREQ))
        pas = 480
        reduit = np.convolve(np.pad(parle[::pas], 50, mode="edge"), fenetre[::pas] / fenetre[::pas].sum(), "same")[50:-50]
        baisse = np.interp(np.arange(taille), np.arange(len(reduit)) * pas, reduit)
        musique -= 0.32 * baisse[:, None] * bande(musique, 900, 4400)
        musique *= (0.62 - 0.46 * baisse)[:, None]
        if source.get("niveaux"):
            instants, forces = zip(*sorted(source["niveaux"]))
            musique *= np.interp(np.arange(taille) / FREQ, instants, forces)[:, None]
        entree, sortie = round(0.08 * FREQ), round(1.6 * FREQ)
        musique[:entree] *= np.linspace(0, 1, entree)[:, None]
        musique[-sortie:] *= (np.linspace(1, 0, sortie) ** 1.5)[:, None]

    effets = np.zeros((taille, 2))
    for rang, raccord in enumerate(plan.get("raccords", [])):
        instant, fort = (raccord["t"], raccord.get("fort", False)) if isinstance(raccord, dict) else (raccord, False)
        souffle(effets, hasard, instant, 1.36 if fort else 0.64, 0.088 if fort else 0.054, (-1) ** rang)
        impact(effets, hasard, instant, 0.155 if fort else 0.085)
    for instant in plan.get("accents", []):
        accent(effets, instant)

    somme = dossier / "somme-provisoire.wav"
    sortie = dossier / plan.get("sortie", "mixage.wav")
    sf.write(somme, voix[:, None] + musique + effets, FREQ, subtype="FLOAT")
    cible = "loudnorm=I=-16:TP=-1.5:LRA=11"
    mesure = niveau_sonore(somme, cible)
    reglage = (f"{cible}:measured_I={mesure['input_i']}:measured_TP={mesure['input_tp']}:measured_LRA={mesure['input_lra']}"
               f":measured_thresh={mesure['input_thresh']}:offset={mesure['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(somme), "-af", reglage, "-ar", str(FREQ), "-t", str(duree),
                    "-c:a", "pcm_s24le", str(sortie)], check=True)
    somme.unlink()
    final = niveau_sonore(sortie, cible)
    print(f"mixage   {sortie}  {duree:.2f} s, {final['input_i']} LUFS, crête {final['input_tp']} dB")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
