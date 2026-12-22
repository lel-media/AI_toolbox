"""Faire dire le texte du film par ElevenLabs, sans jamais montrer la clé.

    python voix.py --verifier                     la clé fonctionne-t-elle ?
    python voix.py --voix                         les voix françaises du compte
    python voix.py mon-film/son/voix.json --compter   nombre de signes, aucun envoi
    python voix.py mon-film/son/voix.json             un fichier par phrase

La clé est lue dans outils/cles/elevenlabs.txt, ou dans la variable
ELEVENLABS_API_KEY. Le script ne l'affiche pas et ne l'écrit nulle part.

Le fichier JSON décrit la voix ; les sons sont rangés à côté de lui :

    {
      "voix": "JBFqnCBsd6RMkjVDRZzb",
      "ton": "warm village storyteller, playful smile",
      "stabilite": 0.45,
      "phrases": [
        {"fichier": "phrase-01.mp3", "texte": "Écoutez."},
        {"fichier": "phrase-02.mp3", "texte": "Il fait noir.", "ton": "whispering"}
      ]
    }

Une phrase déjà enregistrée avec le même texte et les mêmes réglages n'est pas
renvoyée : corriger un mot ne consomme que cette phrase. Python suffit, sans
bibliothèque à installer.
"""
import argparse
import hashlib
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

API = "https://api.elevenlabs.io"
CLE = Path(__file__).resolve().parent / "outils" / "cles" / "elevenlabs.txt"
ERREURS = {
    401: "Clé refusée, expirée, ou droit manquant. Créez-en une nouvelle sur le site d'ElevenLabs.",
    402: "Cette voix ou cette quantité demande une offre payante. Essayez une voix de base.",
    403: "Votre clé n'a pas le droit de faire cela.",
    404: "Voix introuvable. Vérifiez son identifiant.",
    422: "Demande mal formée : vérifiez l'identifiant de la voix et le texte.",
    429: "Trop de demandes à la fois, ou crédits épuisés. Attendez une minute puis relancez.",
}


def cle():
    valeur = os.environ.get("ELEVENLABS_API_KEY", "")
    if not valeur and CLE.is_file():
        valeur = CLE.read_text(encoding="utf-8-sig")
    lignes = [l.strip() for l in valeur.splitlines() if l.strip() and not l.strip().startswith("#")]
    nommees = [l for l in lignes if l.startswith("ELEVENLABS_API_KEY=")]
    valeur = " ".join(nommees[:1] or lignes).removeprefix("ELEVENLABS_API_KEY=").strip().strip("\"'")
    if not valeur:
        sys.exit(f"Aucune clé. Collez-la, seule, dans {CLE}, puis enregistrez.")
    if not valeur.isascii() or any(c.isspace() for c in valeur):
        sys.exit("Le fichier de la clé contient autre chose que la clé. Ne laissez qu'une ligne.")
    return valeur


def appeler(chemin, corps=None):
    demande = urllib.request.Request(
        API + chemin,
        data=None if corps is None else json.dumps(corps).encode(),
        headers={"xi-api-key": cle(), "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(demande, timeout=180) as reponse:
            return reponse.read()
    except urllib.error.HTTPError as erreur:
        try:
            detail = json.loads(erreur.read()).get("detail", {})
            detail = detail.get("message", "") if isinstance(detail, dict) else ""
        except ValueError:
            detail = ""
        sys.exit(f"ElevenLabs a répondu {erreur.code}. {ERREURS.get(erreur.code, '')} {detail}".strip())
    except urllib.error.URLError as erreur:
        sys.exit(f"Connexion impossible : {erreur.reason}")


def demande_de(projet, phrase):
    ton = phrase.get("ton", projet.get("ton", ""))
    return {
        "text": (f"[{ton}] " if ton else "") + phrase["texte"].strip(),
        "model_id": projet.get("modele", "eleven_v4"),
        "language_code": projet.get("langue", "fr"),
        "seed": phrase.get("graine", projet.get("graine", 2027)),
        "voice_settings": {
            "stability": phrase.get("stabilite", projet.get("stabilite", 0.45)),
            "similarity_boost": projet.get("fidelite", 0.8),
        },
    }


def main():
    lire = argparse.ArgumentParser(description="La voix du film avec ElevenLabs.")
    lire.add_argument("projet", nargs="?", type=Path)
    lire.add_argument("--verifier", action="store_true")
    lire.add_argument("--voix", action="store_true")
    lire.add_argument("--compter", action="store_true")
    options = lire.parse_args()

    if options.verifier:
        appeler("/v1/models")
        print("La clé fonctionne.")
        return
    if options.voix:
        voix = json.loads(appeler("/v2/voices?page_size=100"))["voices"]
        for v in voix:
            langues = {l.get("language") for l in v.get("verified_languages") or []}
            if "fr" in langues or (v.get("labels") or {}).get("language") == "fr":
                print(f"{v['voice_id']}  {v['name']}  ({v.get('category')})")
        return
    if not options.projet:
        lire.error("indiquez le fichier JSON de la voix")

    projet = json.loads(options.projet.read_text(encoding="utf-8"))
    dossier = options.projet.resolve().parent
    suivi = dossier / "voix-suivi.json"
    faits = json.loads(suivi.read_text(encoding="utf-8")) if suivi.is_file() else {}
    a_faire = []
    for phrase in projet["phrases"]:
        corps = demande_de(projet, phrase)
        marque = hashlib.sha256(json.dumps([projet["voix"], corps], sort_keys=True).encode()).hexdigest()[:16]
        if faits.get(phrase["fichier"]) != marque or not (dossier / phrase["fichier"]).is_file():
            a_faire.append((phrase["fichier"], corps, marque))
    signes = sum(len(corps["text"]) for _, corps, _ in a_faire)
    print(f"{len(a_faire)} phrase(s) à enregistrer sur {len(projet['phrases'])}, {signes} signes, ton compris.")
    if options.compter:
        return

    for nom, corps, marque in a_faire:
        son = appeler(f"/v1/text-to-speech/{projet['voix']}?output_format=mp3_44100_128", corps)
        cible = dossier / nom
        if cible.is_file():
            numero = 1
            while (garde := cible.with_name(f"{cible.stem}-avant{numero}{cible.suffix}")).exists():
                numero += 1
            cible.rename(garde)
        cible.write_bytes(son)
        faits[nom] = marque
        suivi.write_text(json.dumps(faits, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"  {nom}  enregistrée")


if __name__ == "__main__":
    main()
