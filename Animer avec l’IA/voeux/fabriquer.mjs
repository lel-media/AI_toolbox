// Fabrique un film de vœux à partir d'un dossier qui contient film.json.
//
//   npm run voeux -- nouveau  mes-voeux                 crée le dossier, avec le film d'exemple à remplacer
//   npm run voeux -- marque   mes-voeux https://…       récupère logo, couleurs, polices et captures d'un site
//   npm run voeux -- controle mes-voeux                 relit film.json et dit ce qui manque
//   npm run voeux -- voix     mes-voeux                 enregistre les phrases et cale la durée des scènes
//   npm run voeux -- images   mes-voeux [3,7]           une planche de toutes les scènes, ou de celles demandées
//   npm run voeux -- film     mes-voeux                 la vidéo, sa copie légère, les sous-titres, la couverture, les crédits
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, extname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = dirname(fileURLToPath(import.meta.url)), RACINE = dirname(ICI), exiger = createRequire(join(RACINE, 'package.json'));
const TITAN = { fichier: join(ICI, 'matieres/titan.mp3'), duree: 120, credit: '« Titan », Scott Buckley (www.scottbuckley.com.au), licence CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Extrait coupé, fondu et mixé.' };

// Ce que chaque scène accepte. titre : [lignes au minimum, au maximum, signes par ligne].
const TYPES = {
  ouverture: { duree: 6, moment: 3.5, titre: [1, 2, 20], exige: ['phrase'], permet: ['surtitre', 'soustitre'] },
  photo: { duree: 6, moment: 3.6, titre: [1, 2, 18], details: 3, exige: ['image'], permet: ['marge', 'sujet', 'cote', 'souligne', 'suite'] },
  ecran: { duree: 6, titre: [1, 2, 16], details: 3, exige: ['image'], permet: ['cote', 'cadre', 'souligne'] },
  chiffre: { duree: 6, moment: 1.75, titre: [1, 1, 12], details: 3, exige: ['question'], permet: ['image', 'marge', 'sujet', 'cote'] },
  barres: { duree: 6, titre: [1, 1, 30], details: 1, exige: ['barres'], permet: ['image', 'marge', 'sujet'] },
  gradins: { duree: 6, titre: [1, 2, 16], details: 2, exige: ['total', 'part', 'legende'] },
  onde: { duree: 6, moment: 1.6, titre: [1, 1, 20], details: 2, permet: ['image'] },
  face: { duree: 6, moment: 2.45, titre: [1, 1, 32], details: 1, exige: ['gauche', 'droite'], permet: ['signe', 'image'] },
  plan: { duree: 5, titre: [1, 2, 22], details: 2, permet: ['clip', 'depuis', 'image', 'marge', 'place'] },
  planete: { duree: 5, titre: [1, 2, 18], details: 2 },
  affiche: { duree: 5.5, moment: 2.2, titre: [1, 2, 24], exige: ['image'], permet: ['marge', 'zoom'] },
  tunnel: { duree: 6, titre: [1, 2, 20], details: 3, permet: ['filet'] },
  merci: { duree: 5, titre: [1, 1, 16], permet: ['clip', 'depuis', 'image', 'marge'] },
  final: { duree: 5.5, titre: [1, 1, 22], permet: ['image'] }
};
const COMMUNS = ['type', 'titre', 'details', 'repere', 'mois', 'dit', 'prononce', 'source', 'duree', 'moment', 'raccord', 'ia'];
const TEXTES = {
  fr: { mention: 'Image générée par IA', soustitre: 'LA RÉTROSPECTIVE', voix: 'ff_siwis', code: 'fr-fr' },
  en: { mention: 'AI-generated image', soustitre: 'THE YEAR IN REVIEW', voix: 'af_heart', code: 'en-us' }
};
const DEBUT_VOIX = .35, ARRONDI = n => Math.ceil(n * 10 - 1e-6) / 10;

const arreter = message => { console.error('\n' + message); process.exit(1); };
const lancer = (outil, args, options = {}) => {
  const sortie = spawnSync(outil, args, { encoding: 'utf8', maxBuffer: 1 << 28, ...options });
  if (sortie.error?.code === 'ENOENT') arreter(`Outil introuvable : ${outil}. Voir « S’il manque un outil » dans AGENTS.md.`);
  if (sortie.status) arreter(`${basename(outil)} a échoué.\n${((sortie.stderr || '') + (sortie.stdout || '')).trim().slice(-1800)}`);
  return sortie;
};
const ffmpeg = (...args) => lancer('ffmpeg', ['-nostdin', '-v', 'error', '-y', ...args]);
const sonder = (fichier, champs) => lancer('ffprobe', ['-v', 'error', '-show_entries', champs, '-of', 'json', fichier]).stdout;
const format = fichier => { // largeur et hauteur telles qu'on les voit : un téléphone range ses photos couchées
  if (!existsSync(fichier)) return [0, 0]; const sortie = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-read_intervals', '%+#1', '-show_entries', 'frame=width,height:frame_side_data=rotation', '-of', 'json', fichier], { encoding: 'utf8' });
  try { const { width, height, side_data_list = [] } = JSON.parse(sortie.stdout).frames[0]; return side_data_list.some(d => Math.abs(d.rotation) === 90) ? [height, width] : [width, height]; } catch { return [0, 0]; }
};
const longueur = fichier => Number(JSON.parse(sonder(fichier, 'format=duration')).format.duration);
const enParallele = (outil, args, options) => new Promise(fini => { let texte = ''; const suivi = spawn(outil, args, options); suivi.stdout.on('data', d => { texte += d; }); suivi.stderr.on('data', d => { texte += d; }); suivi.on('close', code => fini({ code, texte })); });
function commandeHyperframes(args) {
  let paquet; try { paquet = exiger.resolve('hyperframes/package.json'); } catch { arreter('HyperFrames n’est pas installé. À la racine du dossier : npm ci --ignore-scripts'); }
  const { bin } = JSON.parse(readFileSync(paquet, 'utf8')); return [join(dirname(paquet), typeof bin === 'string' ? bin : bin.hyperframes), ...args];
}
const hyperframes = (args, options) => lancer(process.execPath, commandeHyperframes(args), options);
function python() {
  const choix = [process.env.HYPERFRAMES_PYTHON, join(RACINE, 'outils/voix/bin/python'), join(RACINE, 'outils/voix/Scripts/python.exe')].find(chemin => chemin && existsSync(chemin));
  return choix || arreter('Le Python de la voix manque. Voir « La voix gratuite et la transcription » dans AGENTS.md.');
}

// ————— Lire et contrôler film.json —————
const liste = valeur => valeur === undefined || valeur === '' ? [] : Array.isArray(valeur) ? valeur : [valeur];
const luminance = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const contraste = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
function proche(mot, choix) { // la faute de frappe la plus probable
  const ecart = (a, b) => { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let coin = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const garde = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, coin + (a[i - 1] !== b[j - 1])); coin = garde; } } return d[b.length]; };
  const [un] = [...choix].sort((a, b) => ecart(mot, a) - ecart(mot, b)); return ecart(mot, un) < 4 ? ` Vouliez-vous dire « ${un} » ?` : '';
}
function lire(dossier) {
  const chemin = join(dossier, 'film.json'); if (!existsSync(chemin)) arreter(`Il manque ${chemin}. Commencez par : npm run voeux -- nouveau ${relative(RACINE, dossier) || dossier}`);
  try { return JSON.parse(readFileSync(chemin, 'utf8')); } catch (erreur) { arreter(`film.json n’est pas lisible : ${erreur.message}`); }
}
function controler(film, dossier) {
  const erreurs = [], avis = [], fichier = (nom, ou) => { if (typeof nom !== 'string') return erreurs.push(`${ou} : un nom de fichier est attendu.`); if (!existsSync(isAbsolute(nom) ? nom : join(dossier, nom))) erreurs.push(`${ou} : le fichier « ${nom} » n’existe pas.`); };
  const { marque = {}, scenes = [] } = film, teintes = marque.couleurs || {};
  if (!marque.nom) erreurs.push('marque.nom : écrivez le nom de la marque.');
  for (const nom of ['fond', 'accent', 'clair', 'second']) if (!/^#[0-9a-f]{6}$/i.test(teintes[nom] || '')) erreurs.push(`marque.couleurs.${nom} : une couleur du type #21043D est attendue.`);
  if (!erreurs.length) {
    if (contraste(teintes.fond, '#ffffff') < 9) erreurs.push('marque.couleurs.fond : trop clair. Prenez la couleur la plus sombre de la marque, ou assombrissez-la.');
    if (contraste(teintes.clair, teintes.fond) < 7) erreurs.push('marque.couleurs.clair : trop proche du fond. Prenez une teinte pâle.');
    const [rouge, vert, bleu] = [1, 3, 5].map(i => parseInt(teintes.second.slice(i, i + 2), 16)); if (rouge > bleu * 1.6 && vert > rouge * .3 && rouge > 90) avis.push('marque.couleurs.second : un orange ou un jaune devient brun dans les lueurs du décor. Prenez un bleu, un violet, un rouge ou un vert.');
    if (contraste(teintes.accent, teintes.fond) < 2.2) avis.push('marque.couleurs.accent : peu visible sur le fond ; le moteur l’éclaircira dans les titres.');
  }
  if (marque.logo) fichier(marque.logo, 'marque.logo'); for (const nom of ['titre', 'texte']) if (marque.polices?.[nom]) fichier(marque.polices[nom], `marque.polices.${nom}`);
  if (!Number.isInteger(film.annee)) erreurs.push('annee : l’année racontée, par exemple 2026. Les vœux porteront l’année suivante.');
  if (film.langue && !TEXTES[film.langue]) erreurs.push(`langue : ${Object.keys(TEXTES).join(' ou ')}.`);
  if (!['gratuite', 'elevenlabs', 'fichiers', 'aucune'].includes(film.voix?.moteur)) erreurs.push('voix.moteur : gratuite, elevenlabs, fichiers ou aucune.');
  if (film.voix?.moteur === 'elevenlabs' && !film.voix.voix) erreurs.push('voix.voix : l’identifiant de la voix ElevenLabs (python voix.py --voix).');
  if (film.musique?.fichier) { fichier(film.musique.fichier, 'musique.fichier'); if (!film.musique.credit) erreurs.push('musique.credit : auteur, titre et licence du morceau.'); }
  if (film.vignettes) { if (!Array.isArray(film.vignettes) || film.vignettes.length < 3) erreurs.push('vignettes : au moins trois images, ou retirez ce champ.'); else for (const nom of film.vignettes) fichier(nom, 'vignettes'); }
  if (scenes.length < 6) erreurs.push('scenes : il en faut au moins six, de l’ouverture au final.');
  if (scenes[0]?.type !== 'ouverture') erreurs.push('scenes : la première est de type « ouverture ».'); if (scenes.at(-1)?.type !== 'final') erreurs.push('scenes : la dernière est de type « final ».');
  scenes.forEach((s, i) => {
    const ou = `scène ${i + 1} (${s.type})`, regle = TYPES[s.type]; if (!regle) return erreurs.push(`scène ${i + 1} : type « ${s.type} » inconnu.${proche(String(s.type), Object.keys(TYPES))}`);
    const connus = [...COMMUNS, ...(regle.exige || []), ...(regle.permet || [])]; for (const cle of Object.keys(s)) if (!connus.includes(cle)) erreurs.push(`${ou} : « ${cle} » n’existe pas ici.${proche(cle, connus)}`);
    for (const cle of regle.exige || []) if (s[cle] === undefined || s[cle] === '') erreurs.push(`${ou} : il manque « ${cle} ».`);
    const titres = (lignes, [mini, maxi, signes], nom) => { const mots = liste(lignes); if (mots.length < mini || mots.length > maxi) erreurs.push(`${ou}, ${nom} : ${mini === maxi ? mini : `${mini} ou ${maxi}`} ligne(s), pas ${mots.length}.`); for (const mot of mots) if ([...String(mot)].length > signes) erreurs.push(`${ou}, ${nom} : « ${mot} » fait ${[...mot].length} signes, ${signes} au plus.`); };
    titres(s.titre, s.type === 'plan' && s.place !== 'gauche' ? [1, 1, 24] : regle.titre, 'titre'); if (s.question) titres(s.question, [1, 2, 20], 'question');
    if (s.zoom) { titres(s.zoom.titre, [1, 2, 14], 'zoom.titre'); if (s.zoom.point?.length !== 2) erreurs.push(`${ou}, zoom.point : deux nombres entre 0 et 1, [horizontal, vertical].`); }
    const details = liste(s.details); if (details.length > (regle.details || 0)) erreurs.push(`${ou} : ${regle.details || 0} ligne(s) de détails au plus.`); for (const mot of details) if (mot.length > 48) erreurs.push(`${ou} : le détail « ${mot} » dépasse 48 signes.`);
    for (const [bloc, nom] of [[s, ''], [s.suite, 'suite, ']]) { if (!bloc) continue; let haute = false; if (bloc.image) { fichier(bloc.image, `${ou}, ${nom}image`); const [l, h] = format(isAbsolute(bloc.image) ? bloc.image : join(dossier, bloc.image)); haute = l < h * 1.25; if (haute && ['plan', 'affiche', 'merci', 'final'].includes(s.type)) avis.push(`${ou} : image en hauteur, elle sera rognée. Elle tient entière dans une scène photo ou chiffre.`); if (l && Math.min(l, h * 1.4) < 900 && !bloc.marge && s.type !== 'ecran') avis.push(`${ou}, ${nom}image : ${l} × ${h} pixels, elle sera floue. Prenez-en une plus grande, ou ajoutez "marge": 0.2.`); }
      if (bloc.sujet && !(bloc.sujet.length === 2 && bloc.sujet.every(v => v >= 0 && v <= 1))) erreurs.push(`${ou}, ${nom}sujet : deux nombres entre 0 et 1.`);
      if (bloc.sujet && !haute && !['barres'].includes(s.type) && (bloc.cote === 'droite' ? bloc.sujet[0] > .68 : bloc.sujet[0] < .32)) avis.push(`${ou} : le sujet de l’image est sous le texte. Essayez "cote": "${bloc.cote === 'droite' ? 'gauche' : 'droite'}".`); }
    if (s.suite) { titres(s.suite.titre, [1, 2, 18], 'suite.titre'); if (!s.suite.image) erreurs.push(`${ou}, suite : il manque l’image.`); }
    if (s.clip) fichier(s.clip, `${ou}, clip`); if (['plan'].includes(s.type) && !s.clip && !s.image) erreurs.push(`${ou} : donnez un « clip », ou à défaut une « image ».`);
    if (s.type === 'barres' && !(Array.isArray(s.barres) && s.barres.length > 1 && s.barres.length < 5 && s.barres.every(b => b.nom && Number.isFinite(b.valeur)))) erreurs.push(`${ou} : deux à quatre barres, avec « nom » et « valeur ».`);
    if (s.type === 'gradins' && !(Number.isInteger(s.total) && s.total >= 6 && s.total <= 220 && s.part >= 0 && s.part <= s.total)) erreurs.push(`${ou} : « total » entre 6 et 220 blocs, « part » le nombre de blocs allumés.`);
    if (s.type === 'face') for (const nom of ['gauche', 'droite']) if (!s[nom]?.nom || !s[nom]?.texte) erreurs.push(`${ou} : « ${nom} » contient « nom » et « texte ».`);
    for (const [cle, choix] of [['cote', ['gauche', 'droite']], ['cadre', ['fenetre', 'telephone']], ['raccord', ['volet', 'eclair']], ['place', ['bas', 'gauche']]]) for (const bloc of [s, s.suite, s.zoom]) if (bloc?.[cle] !== undefined && !choix.includes(bloc[cle])) erreurs.push(`${ou} : « ${cle} » vaut ${choix.join(' ou ')}.`);
    for (const bloc of [s, s.suite]) if (bloc?.marge !== undefined && !(bloc.marge > 0 && bloc.marge < .4)) erreurs.push(`${ou}, marge : un nombre entre 0,05 et 0,35 ; il écarte l’image des bords.`);
    if (s.mois !== undefined && !(s.mois >= 1 && s.mois <= 12)) erreurs.push(`${ou} : « mois » va de 1 à 12.`);
    if (!s.source && !['ouverture', 'merci', 'final'].includes(s.type)) erreurs.push(`${ou} : il manque « source », l’adresse ou le document qui prouve ce que dit la scène.`);
    if (s.clip && s.ia === undefined) erreurs.push(`${ou} : précisez « ia » : true si le plan vient d’un générateur, false s’il a été filmé.`);
    if (liste(s.dit).length > (regle.moment ? 2 : 1)) erreurs.push(`${ou} : ${regle.moment ? 'deux phrases' : 'une phrase'} au plus dans « dit ».`); if (s.prononce && liste(s.prononce).length !== liste(s.dit).length) erreurs.push(`${ou} : « prononce » suit le même découpage que « dit ».`);
    if (i && s.type === scenes[i - 1].type && !(s.type === 'photo' && s.cote !== scenes[i - 1].cote)) avis.push(`${ou} : même composition que la scène précédente. Changez de type, ou de côté.`);
  });
  const reste = dossier === join(ICI, 'exemple') ? [] : scenes.flatMap((s, i) => [s.image, s.suite?.image, s.clip].some(nom => typeof nom === 'string' && /(^|\/)exemple\//.test(nom)) ? [i + 1] : []); if (reste.length) avis.push(`Scène(s) ${reste.join(', ')} : encore une image du film d’exemple.`);
  if (scenes.length && !scenes.some(s => ['tunnel', 'planete', 'gradins', 'ecran'].includes(s.type))) avis.push('Aucune scène en volume : ajoutez un tunnel, des gradins ou un écran.');
  return { erreurs, avis };
}
function verifier(film, dossier, muet) {
  const { erreurs, avis } = controler(film, dossier); for (const mot of avis) console.log(`À regarder  ${mot}`);
  if (erreurs.length) arreter(`${erreurs.length} point(s) à corriger dans film.json :\n${erreurs.map(mot => '  - ' + mot).join('\n')}`); if (!muet) console.log('film.json est complet.');
}

// ————— La voix, puis la durée des scènes —————
const phrases = film => film.scenes.flatMap((s, i) => liste(s.dit).map((texte, j) => ({ scene: i, rang: j, texte, prononce: liste(s.prononce)[j] || texte, base: `phrase-${String(i + 1).padStart(2, '0')}${j ? 'b' : ''}` })));
const extension = film => film.voix.moteur === 'elevenlabs' ? '.mp3' : '.wav';
async function enregistrer(film, dossier) {
  if (film.voix.moteur === 'aucune') return console.log('Film sans voix.'); const son = join(dossier, 'son'), langue = TEXTES[film.langue || 'fr']; mkdirSync(son, { recursive: true });
  if (film.voix.moteur === 'elevenlabs') {
    writeFileSync(join(son, 'voix.json'), JSON.stringify({ voix: film.voix.voix, ton: film.voix.ton || '', langue: film.langue || 'fr', phrases: phrases(film).map(p => ({ fichier: p.base + '.mp3', texte: p.prononce })) }, null, 2));
    process.stdout.write(lancer(python(), [join(RACINE, 'voix.py'), join(son, 'voix.json')]).stdout);
  } else if (film.voix.moteur === 'gratuite') {
    const suivi = join(son, 'voix-suivi.json'), faits = existsSync(suivi) ? JSON.parse(readFileSync(suivi, 'utf8')) : {}, voix = film.voix.voix || langue.voix;
    const empreinte = p => createHash('sha256').update(voix + p.prononce).digest('hex').slice(0, 16), attente = phrases(film).filter(p => faits[p.base] !== empreinte(p) || !existsSync(join(son, p.base + '.wav')));
    const ouvrier = async () => { // trois phrases à la fois ; une phrase inchangée n'est pas refaite
      for (let p = attente.shift(); p; p = attente.shift()) {
        const cible = join(son, p.base + '.wav'), texte = join(son, p.base + '.txt'); writeFileSync(texte, p.prononce);
        const { code, texte: retour } = await enParallele(process.execPath, commandeHyperframes(['tts', '--text-file', texte, '--voice', voix, '--lang', langue.code, '--output', cible, '--json']), { env: { ...process.env, HYPERFRAMES_PYTHON: python() } });
        if (code) arreter(`La voix a échoué sur « ${p.prononce} ».\n${retour.trim().slice(-1200)}`); faits[p.base] = empreinte(p); writeFileSync(suivi, JSON.stringify(faits, null, 2)); console.log(`  ${p.base}  ${longueur(cible).toFixed(1)} s`);
      }
    };
    const reste = attente.splice(1); await ouvrier(); attente.push(...reste); await Promise.all([ouvrier(), ouvrier(), ouvrier()]); // la première phrase télécharge le modèle s'il manque
  }
  const absentes = phrases(film).filter(p => !existsSync(join(son, p.base + extension(film)))); if (absentes.length) arreter(`Il manque dans son/ : ${absentes.map(p => p.base + extension(film)).join(', ')}`);
}
function caler(film, dossier) { // chaque scène dure au moins le temps de sa phrase
  let debut = 0, estimees = 0; const dites = film.voix.moteur === 'aucune' ? [] : phrases(film).map(p => { const chemin = join(dossier, 'son', p.base + extension(film)), pret = existsSync(chemin); if (!pret) estimees++; return { ...p, chemin, duree: pret ? longueur(chemin) : p.prononce.length / 14.5 }; });
  const scenes = film.scenes.map((s, i) => {
    const regle = TYPES[s.type], [un, deux] = dites.filter(p => p.scene === i); let moment = s.moment ?? regle.moment ?? 0, besoin = 0;
    if (un) { un.debut = DEBUT_VOIX; besoin = un.debut + un.duree; } if (deux) { moment = Math.max(moment, besoin + .1); deux.debut = moment + .12; besoin = deux.debut + deux.duree; }
    const scene = { ...s, debut, moment, duree: ARRONDI(Math.max(s.duree || regle.duree, besoin + (s.type === 'final' ? 1.3 : .4), regle.moment ? moment + 1.9 : 0)) };
    for (const p of [un, deux]) if (p) p.debut += debut; debut = Math.round((debut + scene.duree) * 10) / 10; return scene;
  });
  return { scenes, dites, duree: debut, estimees };
}

// ————— La page que HyperFrames photographie —————
function preparer(film, dossier) {
  const page = join(dossier, 'page'), medias = join(page, 'medias'), actifs = join(page, 'assets'), plan = caler(film, dossier), garde = new Set(), chemin = nom => isAbsolute(nom) ? nom : join(dossier, nom);
  mkdirSync(medias, { recursive: true }); mkdirSync(actifs, { recursive: true });
  const ranger = (nom, suffixe, recette, cle = '') => { const source = chemin(nom), { mtimeMs, size } = statSync(source), sortie = `${createHash('sha256').update(source + mtimeMs + size + cle).digest('hex').slice(0, 10)}${suffixe}`, cible = join(medias, sortie); if (!existsSync(cible)) recette(source, cible); garde.add(sortie); return `medias/${sortie}`; };
  const teinte = film.marque.couleurs.fond.replace('#', '0x');
  const image = (nom, ecran, marge) => marge ? ranger(nom, '.jpg', (a, b) => { // une petite image posée sur le fond de la marque, bords fondus
    const place = (1 - 2 * marge).toFixed(3), bord = "min(min(X,W-1-X)/W,min(Y,H-1-Y)/H)/.07";
    ffmpeg('-f', 'lavfi', '-i', `color=${teinte}:s=1920x1080`, '-i', a, '-filter_complex', `[1]scale=1920*${place}:1080*${place}:force_original_aspect_ratio=decrease:flags=lanczos,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='alpha(X,Y)*clip(${bord},0,1)'[i];[0][i]overlay=(W-w)/2:(H-h)/2:format=auto,format=yuvj444p`, '-frames:v', '1', '-q:v', '2', b);
  }, `marge-${marge}-${teinte}`) : ecran ? ranger(nom, '.png', (a, b) => ffmpeg('-i', a, '-vf', "crop=iw:'min(ih,iw*4)':0:0,scale='min(1800,iw)':-1:flags=lanczos", '-frames:v', '1', b), 'ecran')
    : ranger(nom, '.jpg', (a, b) => ffmpeg('-f', 'lavfi', '-i', `color=${teinte}:s=16x16`, '-i', a, '-filter_complex', "[1]scale='min(2560,iw)':-1:flags=lanczos,format=rgba[i];[0][i]scale2ref[f][i2];[f][i2]overlay=format=auto,format=yuvj444p", '-frames:v', '1', '-q:v', '2', b), film.marque.couleurs.fond);
  const clips = []; let derniere = '';
  const scenes = plan.scenes.map((s, i) => {
    const scene = { ...s, titre: liste(s.titre), details: liste(s.details), sujet: s.sujet || [.5, .42], centre: s.mois ? 500 : 540, raccord: s.raccord || (['plan', 'merci', 'final', 'tunnel', 'planete'].includes(s.type) || i % 2 ? 'eclair' : 'volet') };
    if (s.question) scene.question = liste(s.question); if (s.image) scene.image = image(s.image, s.type === 'ecran', s.marge); if (s.zoom) scene.zoom = { ...s.zoom, titre: liste(s.zoom.titre) };
    if (s.type === 'ouverture') Object.assign(scene, { surtitre: s.surtitre ?? film.marque.nom.toUpperCase(), soustitre: s.soustitre ?? TEXTES[film.langue || 'fr'].soustitre });
    if (s.suite) scene.suite = { ...s.suite, titre: liste(s.suite.titre), details: liste(s.suite.details), sujet: s.suite.sujet || [.5, .42], image: image(s.suite.image, false, s.suite.marge) };
    if (s.clip) {
      const brut = longueur(chemin(s.clip)) - (s.depuis || 0), voulu = s.duree + .2, etire = Math.max(1, voulu / brut); if (etire > 1.4) arreter(`scène ${i + 1} : le clip dure ${brut.toFixed(1)} s pour une scène de ${s.duree} s. Raccourcissez la phrase, ou donnez un plan plus long.`);
      scene.clip = ranger(s.clip, '.mp4', (a, b) => ffmpeg('-ss', String(s.depuis || 0), '-i', a, '-vf', `setpts=${etire}*(PTS-STARTPTS),scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,fps=30`, '-t', String(voulu), '-an', '-c:v', 'libx264', '-crf', '15', '-g', '15', '-pix_fmt', 'yuv420p', b), `${s.duree}-${s.depuis || 0}`);
      clips.push(scene); derniere = ranger(s.clip, '-fin.jpg', (a, b) => ffmpeg('-sseof', '-0.4', '-i', join(page, scene.clip), '-update', '1', '-q:v', '2', b), `fin-${s.duree}-${s.depuis || 0}`);
    }
    if (s.type === 'final' && !s.image) scene.image = derniere || plan.scenes.findLast(x => x.image && x.type !== 'ecran')?.image && image(plan.scenes.findLast(x => x.image && x.type !== 'ecran').image) || '';
    for (const cle of ['dit', 'prononce', 'source']) delete scene[cle]; return scene;
  });
  const logo = film.marque.logo ? ranger(film.marque.logo, extname(film.marque.logo).toLowerCase(), copyFileSync) : '';
  const vignettes = film.vignettes?.length ? film.vignettes.map(nom => image(nom)) : [...new Set(scenes.flatMap(s => s.type === 'final' ? [] : [s.type !== 'ecran' && s.image, s.suite?.image, s.type === 'ecran' && s.image]).filter(Boolean))]; if (vignettes.length < 3 && derniere) vignettes.push(derniere);
  const images = [...new Set([...vignettes, ...scenes.map(s => s.image)].filter(Boolean))];
  for (const nom of readdirSync(medias)) if (!garde.has(nom)) rmSync(join(medias, nom)); // la page est reconstruite à chaque fois : rien d'original ici
  exiger('esbuild').buildSync({ entryPoints: [join(RACINE, 'node_modules/three/build/three.module.js')], bundle: true, minify: true, globalName: 'THREE', outfile: join(actifs, 'three.min.js'), logLevel: 'error' });
  copyFileSync(join(RACINE, 'node_modules/gsap/dist/gsap.min.js'), join(actifs, 'gsap.min.js')); for (const nom of ['cosmos.jpg', 'astre.png']) copyFileSync(join(ICI, 'matieres', nom), join(actifs, nom));
  const polices = { titre: film.marque.polices?.titre ? chemin(film.marque.polices.titre) : join(RACINE, 'node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-italic.woff2'), texte: film.marque.polices?.texte ? chemin(film.marque.polices.texte) : join(RACINE, 'node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2') };
  for (const [nom, source] of Object.entries(polices)) { polices[nom] = `assets/${nom}${extname(source)}`; copyFileSync(source, join(page, polices[nom])); }
  copyFileSync(join(ICI, 'moteur.js'), join(page, 'moteur.js'));
  writeFileSync(join(page, 'film.js'), 'window.FILM = ' + JSON.stringify({ marque: { ...film.marque, logo }, annee: film.annee, mention: TEXTES[film.langue || 'fr'].mention, duree: plan.duree, images, vignettes, scenes }, null, 1) + ';\n');
  const son = existsSync(join(dossier, 'son/mixage.wav')); if (son) copyFileSync(join(dossier, 'son/mixage.wav'), join(actifs, 'mixage.wav'));
  writeFileSync(join(page, 'index.html'), `<!doctype html>
<html lang="${film.langue || 'fr'}">
<head>
  <meta charset="utf-8">
  <title>Vœux ${film.annee + 1}</title>
  <style>
    @font-face{font-family:Titre;src:url('${polices.titre}');font-weight:800}
    @font-face{font-family:Texte;src:url('${polices.texte}');font-weight:600}
    *{margin:0;padding:0;box-sizing:border-box}
    body,#film{width:1920px;height:1080px;overflow:hidden;background:${film.marque.couleurs.fond};position:relative}
    video,canvas{position:absolute;inset:0;width:1920px;height:1080px}
  </style>
  <script src="assets/gsap.min.js"></script>
  <script src="assets/three.min.js"></script>
</head>
<body>
  <div id="film" data-composition-id="main" data-start="0" data-duration="${plan.duree}" data-width="1920" data-height="1080" data-fps="30">
${clips.map((s, i) => `    <video id="clip-${i + 1}" class="clip" data-start="${s.debut}" data-duration="${s.duree}" data-track-index="0" muted playsinline src="${s.clip}"></video>\n`).join('')}    <canvas id="dessin" class="clip" width="1920" height="1080" data-start="0" data-duration="${plan.duree}" data-track-index="1" data-layout-allow-overflow="true"></canvas>
${son ? `    <audio id="son" class="clip" data-start="0" data-duration="${plan.duree}" data-track-index="2" src="assets/mixage.wav" data-volume="1"></audio>\n` : ''}  </div>
  <script src="film.js"></script>
  <script src="moteur.js"></script>
</body>
</html>
`);
  return { ...plan, scenes, page };
}

// ————— Le mixage —————
function mixer(film, dossier, plan) {
  const son = join(dossier, 'son'), perso = film.musique?.fichier; mkdirSync(son, { recursive: true }); if (!perso && plan.duree > TITAN.duree) arreter(`Le film dure ${plan.duree} s, l’extrait de musique ${TITAN.duree} s. Raccourcissez, ou donnez un autre morceau.`);
  const forts = ['gradins', 'plan', 'tunnel', 'merci', 'final'], raccords = plan.scenes.flatMap((s, i) => [i ? { t: s.debut, fort: i === 1 || forts.includes(s.type) } : .04, ...(s.moment && (s.suite || s.zoom || ['ouverture', 'onde', 'chiffre'].includes(s.type)) ? [s.debut + s.moment + .1] : [])]);
  const accents = plan.scenes.flatMap(s => s.type === 'gradins' ? [...Array(8).keys()].map(i => s.debut + .5 + i * .19) : s.type === 'barres' ? s.barres.map((_, i) => s.debut + 1.2 + i * .24) : s.type === 'face' ? [s.debut + 1.25, s.debut + s.moment + .2] : s.type === 'final' ? [0, 1, 2, 3].map(i => s.debut + .8 + i * .11) : []);
  // L'extrait de Titan se cale sur la fin : le dernier plan tombe toujours sur son sommet.
  const musique = perso ? { fichier: relative(son, isAbsolute(perso) ? perso : join(dossier, perso)), depart: film.musique.depart || 0 } : { fichier: relative(son, TITAN.fichier), depart: TITAN.duree - plan.duree };
  musique.niveaux = film.musique?.niveaux || [[0, 1.15], [plan.duree - 6, 1.05], [plan.duree - 1.6, 1.25], [plan.duree, 1.1]];
  writeFileSync(join(son, 'mixage.json'), JSON.stringify({ duree: plan.duree, voix: plan.dites.map(p => ({ fichier: basename(p.chemin), debut: Math.round(p.debut * 1000) / 1000 })), musique, raccords, accents, sortie: 'mixage.wav' }, null, 2));
  console.log(lancer(python(), [join(RACINE, 'mixer.py'), join(son, 'mixage.json')]).stdout.trim().split('\n').at(-1));
}

// ————— Les commandes —————
const heure = s => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace('.', ',');
function sousTitres(plan) { // deux lignes de 42 signes au plus, partagées selon la longueur
  const blocs = plan.dites.flatMap(p => { const morceaux = [''], part = p.texte.length / Math.ceil(p.texte.length / 76); for (const mot of p.texte.split(' ')) morceaux.at(-1).length >= part - 3 ? morceaux.push(mot) : morceaux[morceaux.length - 1] = (morceaux.at(-1) + ' ' + mot).trim(); let ici = p.debut; return morceaux.map(texte => { const debut = ici; ici += p.duree * texte.length / morceaux.join('').length; return { debut, fin: ici, texte }; }); });
  return blocs.map((b, i) => { const mots = b.texte.split(' '); let un = ''; if (b.texte.length > 42) while (mots.length && un.length < b.texte.length / 2 - 3) un = (un + ' ' + mots.shift()).trim(); return `${i + 1}\n${heure(b.debut)} --> ${heure(b.fin)}\n${un ? un + '\n' : ''}${mots.join(' ')}\n`; }).join('\n');
}
const resume = plan => { console.log(`\n${plan.scenes.length} scènes, ${plan.duree} s${plan.estimees ? ` (${plan.estimees} phrase(s) pas encore enregistrée(s) : durée estimée)` : ''}`); plan.scenes.forEach((s, i) => console.log(`${String(i + 1).padStart(3)}  ${s.debut.toFixed(1).padStart(5)} s  ${s.duree.toFixed(1)} s  ${s.type.padEnd(9)}  ${liste(s.titre).join(' / ')}`)); if (plan.duree > 100) console.log('À regarder  Plus de 100 secondes : coupez une scène ou raccourcissez les phrases.'); };

const [action, cible, option] = process.argv.slice(2); if (!action || !cible) arreter(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\nimport')[0].replace(/^\/\/ ?/gm, ''));
const dossier = resolve(process.env.INIT_CWD || process.cwd(), cible);
const actions = {
  nouveau() {
    if (existsSync(join(dossier, 'film.json'))) arreter(`${cible} contient déjà un film. Choisissez un autre nom.`); for (const nom of ['images', 'plans', 'son', 'rendus']) mkdirSync(join(dossier, nom), { recursive: true });
    const film = lire(join(ICI, 'exemple')), relier = (bloc, cle) => { if (bloc?.[cle]) bloc[cle] = relative(dossier, join(ICI, 'exemple', bloc[cle])).replaceAll('\\', '/'); }; // les images de l'exemple restent où elles sont : votre dossier commence vide
    for (const s of film.scenes) { relier(s, 'image'); relier(s.suite, 'image'); relier(s, 'clip'); } writeFileSync(join(dossier, 'film.json'), JSON.stringify(film, null, 2)); console.log(`${dossier} est prêt. Il contient le film d’exemple : remplacez tout dans film.json.`);
  },
  marque() {
    if (!/^https?:\/\//.test(option || '')) arreter('Donnez l’adresse du site : npm run voeux -- marque mes-voeux https://exemple.fr'); const site = join(dossier, 'site'); mkdirSync(dossier, { recursive: true }); if (existsSync(site)) renameSync(site, `${site}-${Date.now()}`);
    hyperframes(['capture', option, '-o', site, '--skip-vision']); for (const nom of ['AGENTS.md', 'CLAUDE.md', '.cursorrules']) rmSync(join(site, nom), { force: true }); // les consignes restent celles de ce dépôt
    const jetons = JSON.parse(readFileSync(join(site, 'extracted/tokens.json'), 'utf8')); console.log(`${jetons.title}\n${jetons.description || ''}\nCouleurs : ${(jetons.colors || []).slice(0, 10).join(' ')}\nPolices : ${(jetons.fonts || []).map(f => f.family).join(', ')}\nDans ${site} : assets (logos, images, polices), screenshots (captures), extracted/visible-text.txt (textes).`);
  },
  controle() { const film = lire(dossier); verifier(film, dossier); resume(caler(film, dossier)); },
  async voix() { const film = lire(dossier); verifier(film, dossier, true); await enregistrer(film, dossier); resume(caler(film, dossier)); },
  images() {
    const film = lire(dossier); verifier(film, dossier, true); const plan = preparer(film, dossier), voulues = option?.split(',').map(Number), temps = plan.scenes.flatMap((s, i) => voulues && !voulues.includes(i + 1) ? [] : [...(s.moment && s.type !== 'onde' && (s.type !== 'affiche' || s.zoom) && (s.type !== 'photo' || s.suite) ? [s.debut + s.moment - .35] : []), s.type === 'tunnel' ? s.debut + s.duree * .42 : s.debut + s.duree - .5]).map(t => t.toFixed(2));
    const sortie = join(dossier, 'controles'); hyperframes(['snapshot', plan.page, '--at', temps.join(','), '--no-end', '-o', sortie]); resume(plan); console.log(`\nPlanches dans ${sortie} : ${readdirSync(sortie).filter(nom => nom.startsWith('contact')).join(', ')}`);
  },
  async film() {
    const film = lire(dossier); verifier(film, dossier, true); await enregistrer(film, dossier); mixer(film, dossier, caler(film, dossier)); const plan = preparer(film, dossier), rendus = join(dossier, 'rendus'), an = film.annee + 1; resume(plan); mkdirSync(rendus, { recursive: true });
    let version = 1; while (existsSync(join(rendus, `voeux-${an}-v${version}.mp4`))) version++; const nom = join(rendus, `voeux-${an}-v${version}`), brut = join(rendus, 'brut.mp4'), depart = Date.now();
    hyperframes(['render', plan.page, '--quality', 'delivery', '--fps', '30', '-o', brut]); console.log(`Images calculées en ${Math.round((Date.now() - depart) / 1000)} s.`);
    const synthese = film.scenes.flatMap((s, i) => s.ia ? [i + 1] : []), voix = { gratuite: 'voix de synthèse Kokoro' + (film.langue === 'en' ? '' : ' « Siwis », issue de la base SIWIS (CC BY 4.0)'), elevenlabs: 'voix de synthèse ElevenLabs' }[film.voix.moteur], credits = [`Musique : ${film.musique?.fichier ? film.musique.credit : TITAN.credit}`, voix && `Voix : ${voix}.`, synthese.length && `Images générées par IA : scène(s) ${synthese.join(', ')}.`, 'Montage : HyperFrames et le kit « Refaites nos vœux » des Électrons Libres.', '', 'Sources :', ...film.scenes.flatMap((s, i) => s.source ? [`- ${liste(s.titre).join(' ')} : ${liste(s.source).join(' ; ')}`] : [])].filter(mot => mot !== undefined && mot !== false && mot !== 0);
    ffmpeg('-i', brut, '-i', join(dossier, 'son/mixage.wav'), '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-t', String(plan.duree), '-movflags', '+faststart', '-metadata', `title=${film.marque.nom} · ${film.annee + 1}`, '-metadata', `comment=${credits[0]}`, nom + '.mp4'); rmSync(brut);
    ffmpeg('-i', nom + '.mp4', '-vf', 'scale=1280:720:flags=lanczos', '-c:v', 'libx264', '-crf', '23', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', nom + '-720p.mp4');
    ffmpeg('-ss', String(plan.duree - .6), '-i', nom + '.mp4', '-frames:v', '1', '-q:v', '2', nom + '-couverture.jpg'); writeFileSync(nom + '.srt', sousTitres(plan)); writeFileSync(nom + '-credits.txt', credits.join('\n') + '\n');
    const journal = lancer('ffmpeg', ['-hide_banner', '-nostats', '-i', nom + '.mp4', '-vf', 'blackdetect=d=0.1:pix_th=0.05,freezedetect=n=-56dB:d=0.4', '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr, alertes = journal.match(/(black_start|freeze_start)[^\n]*/g) || [], volume = journal.match(/I:\s+(-[\d.]+) LUFS/g)?.at(-1);
    console.log(`\n${nom}.mp4\n  durée ${longueur(nom + '.mp4').toFixed(2)} s pour ${plan.duree} s prévues, volume ${volume}, ${(statSync(nom + '.mp4').size / 1e6).toFixed(0)} Mo (copie légère : ${(statSync(nom + '-720p.mp4').size / 1e6).toFixed(0)} Mo)\n  images noires ou figées : ${alertes.length ? alertes.join(' ; ') : 'aucune'}\n  avec : -720p.mp4, .srt, -couverture.jpg, -credits.txt`);
  }
};
if (!actions[action]) arreter(`« ${action} » n’existe pas.${proche(action, Object.keys(actions))}`); await actions[action]();
