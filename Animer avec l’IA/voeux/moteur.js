// Le moteur des vœux. Il lit film.js (fabriqué par fabriquer.mjs à partir de votre film.json)
// et dessine chaque image. Vous n'avez rien à modifier ici pour faire votre film.
(() => {
  const film = window.FILM, { scenes, marque } = film;
  const canvas = document.getElementById('dessin'), ctx = canvas.getContext('2d');
  const { PI, sin, cos, abs, min, max, round } = Math, TAU = 2 * PI;

  // ————— Couleurs : tout part des quatre couleurs de la marque —————
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const hexa = list => '#' + list.map(v => round(max(0, min(255, v))).toString(16).padStart(2, '0')).join('');
  const melange = (one, two, part) => hexa(rgb(one).map((v, i) => v + (rgb(two)[i] - v) * part));
  const voile = (hex, alpha) => `rgba(${rgb(hex)},${alpha})`;
  const lumiere = hex => rgb(hex).map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
    .reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
  const contraste = (one, two) => { const [a, b] = [lumiere(one), lumiere(two)].sort((x, y) => y - x); return (a + .05) / (b + .05); };
  const lisible = (hex, sur, seuil) => { let out = hex; for (let i = 0; i < 20 && contraste(out, sur) < seuil; i++) out = melange(out, '#ffffff', .1); return out; };
  const { fond, accent, clair } = marque.couleurs;
  const second = lisible(marque.couleurs.second, fond, 1.9);
  const nuit = melange(fond, '#000000', .42), vif = lisible(accent, fond, 3.2);
  const blanc = melange(clair, '#ffffff', .82), or = melange(clair, vif, .16);
  const surVif = contraste(accent, blanc) > contraste(accent, nuit) ? blanc : nuit;
  const FEU = [melange(clair, '#ffffff', .6), clair, melange(clair, vif, .55), vif];

  // ————— Caméra et volume —————
  const borne = v => max(0, min(1, v));
  const elan = v => 1 - (1 - borne(v)) ** 4;
  const doux = v => .5 - .5 * cos(PI * borne(v));
  const camera = new THREE.PerspectiveCamera(54, 16 / 9, 1, 20000);
  const socle = new THREE.Group(); new THREE.Scene().add(socle);
  const point = new THREE.Vector3(), focale = 540 / Math.tan(camera.fov * PI / 360);
  const hasard = () => THREE.MathUtils.seededRandom();
  THREE.MathUtils.seededRandom(2027);
  const etoiles = Array.from({ length: 1120 }, () => ({ angle: hasard() * TAU, loin: 140 + hasard() ** .65 * 2600, fond: hasard() * 5500, taille: hasard() * 1.7 + .24 }));
  function viser(distance, roulis = 0, x = 0) { camera.position.set(x, 0, distance); camera.lookAt(0, 0, 0); camera.rotateZ(roulis); camera.updateMatrixWorld(); }
  function poser(x, y, z, rx, ry, rz) { socle.position.set(x, -y, z); socle.rotation.set(rx, ry, rz); socle.updateMatrixWorld(); }
  function projeter(x, y, z) {
    point.set(x, -y, z).applyMatrix4(socle.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
    const echelle = focale / -point.z; point.applyMatrix4(camera.projectionMatrix);
    return { x: 960 * (1 + point.x), y: 540 * (1 - point.y), echelle };
  }

  // ————— Dessin —————
  function dans(x, y, angle, taille, dessin, alpha = 1) {
    if (alpha <= 0 || taille <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(taille, taille); ctx.globalAlpha *= borne(alpha); dessin(); ctx.restore();
  }
  function bande(x, y, w, h, couleur) { ctx.fillStyle = couleur; ctx.fillRect(x, y, w, h); }
  function rond(x, y, rayon, couleur) { ctx.fillStyle = couleur; ctx.beginPath(); ctx.arc(x, y, rayon, 0, TAU); ctx.fill(); }
  function trait(points, couleur, w = 1) { ctx.strokeStyle = couleur; ctx.lineWidth = w; ctx.beginPath(); for (const p of points) ctx.lineTo(p.x, p.y); ctx.stroke(); }
  function degrade(x, y, x2, y2, ...couleurs) { const g = ctx.createLinearGradient(x, y, x2, y2); couleurs.forEach((c, i) => g.addColorStop(i / (couleurs.length - 1), c)); return g; }
  const ombre = (x, y, x2, y2, couleur, ...alphas) => degrade(x, y, x2, y2, ...alphas.map(a => voile(couleur, a)));
  const feu = (haut, hauteur) => degrade(0, haut, 0, haut + hauteur, ...FEU);
  function halo(x, y, rayon, couleur, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rayon); g.addColorStop(0, voile(couleur, alpha)); g.addColorStop(1, voile(couleur, 0));
    bande(x - rayon, y - rayon, rayon * 2, rayon * 2, g);
  }
  function soleil(x, y, rayon) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; halo(x, y, rayon * 3, accent, .33); halo(x, y, rayon, vif, .82);
    dans(x, y, 0, 1, () => { ctx.scale(1, .018); halo(0, 0, rayon * 5, or, .72); }); rond(x, y, rayon * .123, '#ffffff'); ctx.restore();
  }

  // ————— Textes —————
  const TITRE = 'Titre', TEXTE = 'Texte', formes = {};
  const largeur = (mot, police = TITRE) => { ctx.font = `${police === TITRE ? 800 : 600} 200px ${police}`; return ctx.measureText(mot).width / 200; };
  function ecrire(mot, x, base, taille, couleur = blanc, sens = 'left', police = TITRE) {
    ctx.font = `${police === TITRE ? 800 : 600} ${taille}px ${police}`; ctx.textAlign = sens; ctx.fillStyle = couleur; ctx.fillText(mot, x, base);
  }
  function note(mot, x, base, taille = 34, couleur = blanc, sens = 'left', espace = 0, place = 1700) {
    const cote = min(taille, place / (largeur(mot, TEXTE) + espace * mot.length / taille));
    ctx.letterSpacing = espace + 'px'; ecrire(mot, x, base, cote, couleur, sens, TEXTE); ctx.letterSpacing = '0px';
  }
  const accentue = mot => /[ÀÂÄÉÈÊËÎÏÔÖÙÛÜŸ]/.test(mot);
  const haut = (mot, taille) => taille * (accentue(mot) ? formes.accent : formes.capitale);
  const tenir = (mot, taille, place) => min(taille, place / (largeur(mot) * 1.03));
  function repere(mot, x, y, temps) {
    if (!mot) return; const entre = elan(temps / .4);
    dans(x - 80 * (1 - entre), y, 0, 1, () => { bande(0, -29, 72 * entre, 7, accent); note(mot, 98, -12, 30, or, 'left', 2, 1000); }, entre);
  }
  function frapper(mot, x, y, taille, temps, couleur = blanc, sens = 'left') {
    const entre = elan(temps / .49);
    dans(x - (sens === 'left' ? 270 : 0) * (1 - entre), y + 44 * (1 - entre), -.08 * (1 - entre), 1 + .45 * (1 - entre), () => ecrire(mot, 0, 0, taille, couleur, sens), entre);
  }
  // Un repère, une ou deux lignes géantes, des précisions : la taille s'ajuste à la largeur et le bloc se centre.
  function bloc(s, temps, { x = 113, place = 900, milieu = 540, tailles = [218, 312], sens = 'left', precision = .7, espace = 20 } = {}) {
    const lignes = (s.titre || []).map((mot, i, tous) => { const taille = tenir(mot, tous.length === 1 ? tailles[1] : tailles[i], place); return { mot, taille, haut: haut(mot, taille) }; });
    const details = s.details || [], tete = s.repere ? 74 : 0;
    const total = tete + lignes.reduce((sum, l) => sum + l.haut + espace, 0) + (s.souligne ? 118 : 0) + details.length * 72 + (details.length ? 18 : 0);
    let y = milieu - total / 2;
    repere(s.repere, x + 22, y + 30, temps); y += tete;
    lignes.forEach((l, i) => {
      y += l.haut; const dernier = i === lignes.length - 1;
      frapper(l.mot, x, y, l.taille, temps - .1 - .11 * i, dernier ? feu(-l.taille * .74, l.taille * .78) : blanc, sens); y += espace;
    });
    if (s.souligne) { y += 88; dans(x + 20, y, 0, 1, () => { note(s.souligne, 0, 0, 74, blanc, 'left', 0, place); bande(1, 29, min(place, largeur(s.souligne, TEXTE) * 74) * elan((temps - 1.4) / .6), 7, accent); }, elan((temps - .8) / .4)); y += 30; }
    details.forEach((mot, i) => { y += i ? 70 : 84; const ici = y; dans(0, 0, 0, 1, () => note(mot, x + 22, ici, i ? 40 : 50, i ? or : blanc, 'left', 0, place), elan((temps - precision - i * .22) / .45)); });
  }

  // ————— Images —————
  const images = {}, matieres = {};
  const charger = src => { const image = new Image(); image.src = src; return image.decode().then(() => image); };
  function teinter(image, couleur, force) {
    const toile = document.createElement('canvas'); toile.width = image.width; toile.height = image.height; const g = toile.getContext('2d');
    g.drawImage(image, 0, 0); g.globalCompositeOperation = 'color'; g.globalAlpha = force; g.fillStyle = couleur; g.fillRect(0, 0, toile.width, toile.height);
    g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.drawImage(image, 0, 0); return toile;
  }
  function vignette(image, x, y, w, h) { // remplit le cadre sans déformer
    const k = max(w / image.width, h / image.height), sw = w / k, sh = h / k; ctx.drawImage(image, (image.width - sw) / 2, (image.height - sh) * .35, sw, sh, x, y, w, h);
  }
  function plein(nom, temps, zoom = 1.06, alpha = 1) {
    const image = images[nom]; if (image) dans(960, 540, -.02 + .003 * temps, zoom + .02 * temps, () => vignette(image, -960, -540, 1920, 1080), alpha);
  }
  function ciel(temps, chaud = false) {
    bande(0, 0, 1920, 1080, fond);
    dans(960, 540, .026 * sin(temps * .8), 1.12 + .043 * cos(temps * .67), () => ctx.drawImage(matieres.cosmos, -960, -540, 1920, 1080), .72);
    halo(1430 + 210 * sin(temps), 560, 1030, chaud ? accent : second, chaud ? .36 : .26);
  }
  function vol(temps, vitesse = 1, alpha = 1, roulis = 0) { // les poussières qui filent vers nous
    viser(focale, roulis); poser(0, 0, 0, 0, 0, temps * .13); ctx.save(); ctx.globalAlpha *= alpha;
    for (const e of etoiles) {
      const z = focale - 110 - (e.fond + 55000 - temps * 780) % 5500, x = cos(e.angle) * e.loin, y = sin(e.angle) * e.loin, tete = projeter(x, y, z);
      if (tete.x < 0 || tete.x > 1920 || tete.y < 0 || tete.y > 1080) continue;
      trait([projeter(x, y, z - 25 * vitesse), tete], voile(e.taille > 1.5 ? vif : blanc, e.taille > 1.5 ? .67 : .56), max(.7, tete.echelle * e.taille));
    }
    ctx.restore();
  }
  function anneau(rayon, depart, longueur, couleur, w) {
    const points = Array.from({ length: 126 }, (_, i) => { const a = depart + longueur * i / 125; return projeter(rayon * cos(a), rayon * sin(a), 0); });
    trait(points, couleur, w); return points[125];
  }
  function comete(rayon, angle, longueur, force = 1) {
    const depart = angle - longueur; anneau(rayon, depart, longueur, voile(accent, .13), 31 * force); anneau(rayon, depart, longueur, voile(vif, .27), 13 * force); anneau(rayon, depart, longueur, or, 5 * force);
    const tete = anneau(rayon, depart, longueur, FEU[0], 2 * force); soleil(tete.x, tete.y, 38 * force);
  }

  // Le texte se place d'un côté, le sujet de l'image de l'autre.
  const cote = s => s.cote === 'droite' ? { x: 935, sens: -1, cible: 540 } : { x: 113, sens: 1, cible: 1400 };
  function cadrer(nom, sujet, temps, c, zoom = 1.09) {
    bande(0, 0, 1920, 1080, fond); const image = images[nom]; if (!image) return ciel(temps);
    const haute = image.width < image.height * 1.25, entre = elan(temps / .85), k = max((haute ? 1030 : 1920) / image.width, 1080 / image.height) * (zoom + .019 * temps + .13 * (1 - entre)), w = image.width * k, h = image.height * k;
    const x = haute ? (c.sens > 0 ? 2010 - w : -90) : max(c.sens > 0 ? 2010 - w : 1360 - w, min(c.sens > 0 ? 560 : -90, c.cible - sujet[0] * w)), y = max(1125 - h, min(-45, 540 - sujet[1] * h));
    dans(960, 540, -.014 + .004 * temps, 1, () => {
      const gauche = x - 960 + c.sens * (100 * (1 - entre) - temps * 8), bas = y - 540 + 12 * sin(temps * .8); ctx.drawImage(image, gauche, bas, w, h); if (!haute) return;
      const d = c.sens > 0 ? gauche : gauche + w; bande(d - 330 + 165 * (1 + c.sens) - 3, bas - 3, 336, h + 6, ombre(d - 3 * c.sens, 0, d + 330 * c.sens, 0, fond, 1, .72, .25, 0)); // une image en hauteur tient sur un côté, bord fondu
    });
    const bord = c.sens > 0 ? [0, 1750] : [1920, 170]; bande(0, 0, 1920, 1080, ombre(bord[0], 0, bord[1], 0, melange(fond, nuit, .4), 1, .99, .91, .38, 0, 0));
    vol(temps, .66, .29);
  }

  // ————— L'écran en perspective : une page web ou une application —————
  const dalles = {};
  function preparerEcran(nom, telephone) {
    const image = images[nom], w = telephone ? 470 : 1180, barre = telephone ? 0 : 44, h = telephone ? 960 : 740, k = w / image.width, page = document.createElement('canvas');
    page.width = w; page.height = min(round(image.height * k), (h - barre) * 4); let source = image, reste = k; // réduction par moitiés : le texte reste net
    while (reste < .5) { const demi = document.createElement('canvas'); demi.width = round(source.width / 2); demi.height = round(source.height / 2); demi.getContext('2d').drawImage(source, 0, 0, demi.width, demi.height); source = demi; reste *= 2; }
    const g = page.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(source, 0, 0, w, image.height * k);
    const dalle = document.createElement('canvas'); dalle.width = w; dalle.height = h + 230; dalles[nom + telephone] = { page, dalle, w, h, barre, telephone };
  }
  function ecran({ page, dalle, w, h, barre, telephone }, cx, cy, taille, lacet, defile) {
    const g = dalle.getContext('2d'), coin = telephone ? 54 : 18, vue = h - barre;
    g.clearRect(0, 0, w, dalle.height); g.save(); g.beginPath(); g.roundRect(0, 0, w, h, coin); g.clip(); g.fillStyle = nuit; g.fillRect(0, 0, w, h);
    g.drawImage(page, 0, min(max(0, page.height - vue), vue * 1.15) * defile, w, min(vue, page.height), 0, barre, w, min(vue, page.height));
    if (barre) { g.fillStyle = melange(fond, '#ffffff', .1); g.fillRect(0, 0, w, barre); [accent, or, second].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(26 + i * 24, 22, 7, 0, TAU); g.fill(); }); }
    g.restore(); g.strokeStyle = voile(blanc, .5); g.lineWidth = telephone ? 10 : 3; g.beginPath(); g.roundRect(2, 2, w - 4, h - 4, coin); g.stroke();
    g.save(); g.translate(0, 2 * h + 16); g.scale(1, -1); g.globalAlpha = .3; g.drawImage(dalle, 0, h - 214, w, 214, 0, h - 214, w, 214); g.restore(); // le reflet
    g.save(); g.beginPath(); g.rect(0, h + 10, w, 220); g.clip(); g.globalCompositeOperation = 'destination-in'; const fondu = g.createLinearGradient(0, h + 10, 0, h + 225); fondu.addColorStop(0, '#000'); fondu.addColorStop(1, 'transparent'); g.fillStyle = fondu; g.fillRect(0, h + 10, w, 220); g.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; halo(cx, cy, taille * .8, accent, .34); ctx.restore();
    const c = cos(lacet), s = sin(lacet), F = 1750, lire = x => x * F / (taille * (c * F - x * s)), gauche = -.5 * taille * c * F / (F - .5 * taille * s), droite = .5 * taille * c * F / (F + .5 * taille * s);
    for (let x = gauche; x < droite; x += 2) { // une tranche verticale tous les deux pixels : la perspective est exacte
      const u = lire(x), u2 = lire(min(droite, x + 2.6)), k = F / (F + u * taille * s) * taille / w; ctx.drawImage(dalle, (u + .5) * w, 0, max(.2, (u2 - u) * w), dalle.height, cx + x, cy - h / 2 * k, min(2.6, droite - x), dalle.height * k);
    }
  }

  // ————— Les scènes —————
  const types = {};
  types.ouverture = (s, t) => {
    ciel(t, true); vol(t * 1.65, 7, .88); const lance = elan(t / .92), passe = doux((t - s.moment + .13) / .48), cartes = film.vignettes;
    for (let i = 0; i < 10 && cartes.length; i++) {
      const sens = i % 2 ? 1 : -1, z = (i * .5 + t * .89) % 5, k = .24 + .075 * z ** 1.95;
      dans(960 + sens * (480 + 370 * k), 546 + (i % 4 < 2 ? -1 : 1) * k * 304, sens * (-.15 + .04 * sin(i + t)), k, () => { bande(-437, -248, 874, 496, or); vignette(images[cartes[i % cartes.length]], -432, -243, 864, 486); }, .86 * borne(z * 2) * borne((5 - z) * 3));
    }
    bande(0, 0, 1920, 1080, ombre(0, 0, 1920, 0, nuit, .38, .93, .96, .93, .38));
    dans(960, 532, -.047, .72 + .22 * lance + .027 * t + passe * 1.36, () => {
      note(s.surtitre, 0, -232, 47, blanc, 'center', 7, 1200); const mot = String(film.annee), taille = tenir(mot, 573, 1240); frapper(mot, 0, 197, taille, t, feu(-taille * .43, taille * .84), 'center'); note(s.soustitre, 0, 319, 37, or, 'center', 9, 1200);
    }, 1 - passe);
    const [un, deux] = s.titre, grand = tenir(deux || un, 390, 1300), petit = deux ? tenir(un, 235, 1350) : 0;
    dans(960, 532, -.04, .92 + .046 * (t - s.moment), () => {
      note(s.phrase || '', 0, deux ? -241 : -190, 40, or, 'center', 3, 1400); if (deux) frapper(un, 0, -12, petit, t - s.moment - .02, blanc, 'center');
      frapper(deux || un, 0, deux ? 6 + haut(deux, grand) : 110, grand, t - s.moment - .21, feu(-grand * .74, grand * .78), 'center');
    }, passe);
  };
  types.photo = (s, t) => {
    const c = cote(s); cadrer(s.image, s.sujet, t, c); bloc(s, t, { x: c.x, milieu: s.centre });
    if (!s.suite || t < s.moment) return; const tourne = doux((t - s.moment) / .56), age = t - s.moment, d = cote(s.suite);
    dans(1920 * (1 - tourne), 0, 0, 1, () => { cadrer(s.suite.image, s.suite.sujet, age, d); bande(0, 0, 15, 1080, accent); bloc(s.suite, age, { x: d.x, milieu: s.centre }); });
  };
  types.ecran = (s, t) => {
    const c = cote(s), entre = elan(t / .95), dalle = dalles[s.image + (s.cadre === 'telephone')], tel = dalle.telephone; ciel(t); vol(t, .5, .45);
    ecran(dalle, (c.sens > 0 ? 1375 : 548) + c.sens * 620 * (1 - entre), 500 + 9 * sin(t * .9), (tel ? 430 : 930) * (1 + .012 * t), -c.sens * (.98 - .5 * entre - .035 * t), doux((t - 1.2) / max(1.5, s.duree - 1.8)));
    const bord = c.sens > 0 ? [0, 1300] : [1920, 620]; bande(0, 0, 1920, 1080, ombre(bord[0], 0, bord[1], 0, nuit, .97, .9, .72, .1, 0)); bloc(s, t, { x: c.sens > 0 ? 113 : 1050, place: 760, milieu: s.centre, tailles: [190, 270] });
  };
  const cube = new THREE.BoxGeometry(69, 68, 64).attributes.position;
  types.gradins = (s, t) => { // un hémicycle de blocs : une part d'un tout
    ciel(t); vol(t + 1, .4, .46); halo(1420, 462, 655, accent, .33); viser(1420 - 145 * elan(t / 1.05) - t * 7, .025 * sin(t), -45 * cos(.65 * t)); poser(530, 215, 0, .5 + .51 * (1 - elan(t / .94)), .12 * cos(.81 * t), .14 - .014 * t);
    let rangs = s.total > 14 ? 2 : 1; while (rangs > 1 && 3.6 * rangs * (rangs - 1) < s.total) rangs++; const ecart = rangs > 1 ? min(92, 260 / (rangs - 1)) : 60, bloc3d = rangs > 1 ? ecart / 65 : 2.5, rayons = Array.from({ length: rangs }, (_, i) => 439 - ecart * (rangs - 1 - i)), somme = rayons.reduce((a, b) => a + b), places = [];
    let pose = 0; rayons.forEach((r, i) => { const n = i === rangs - 1 ? s.total - pose : round(s.total * r / somme); pose += n; for (let j = 0; j < n; j++) places.push({ r, i, angle: (j + .5) * PI / n, pas: min(bloc3d, PI * r / n / 62) }); });
    places.sort((a, b) => b.angle - a.angle); places.forEach((p, i) => { p.fort = i < s.part; });
    const teintes = base => [base, melange(base, '#000000', .45), melange(base, '#ffffff', .3), melange(base, '#ffffff', .42), melange(base, '#ffffff', .72), melange(base, '#000000', .15)], fortes = teintes(vif), autres = teintes(melange(second, fond, .25)), blocs = [];
    places.forEach((p, n) => {
      const entre = elan((t - .2 - 1.5 * n / places.length) / .62); if (!entre) return; const x = p.r * cos(p.angle), y = -p.r * sin(p.angle), z = p.i * 16 * bloc3d + 226 * (1 - entre), tourne = new THREE.Matrix4().makeRotationZ(PI / 2 - p.angle), faces = [];
      for (let f = 0; f < 6; f++) {
        const poly = [0, 1, 3, 2].map(coin => { const v = new THREE.Vector3().fromBufferAttribute(cube, f * 4 + coin).applyMatrix4(tourne).multiplyScalar(.67 * entre * p.pas); return projeter(x + v.x, y + v.y, z + v.z); }), [a, b, c] = poly;
        if ((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) > 0) faces.push({ poly, couleur: (p.fort ? fortes : autres)[f] });
      }
      blocs.push({ echelle: projeter(x, y, z).echelle, faces });
    });
    blocs.sort((a, b) => a.echelle - b.echelle); ctx.save(); ctx.translate(1000, 540); ctx.scale(.836, .836); ctx.translate(-970, -540);
    for (const b of blocs) for (const f of b.faces) { ctx.beginPath(); f.poly.forEach(p => ctx.lineTo(p.x, p.y)); ctx.closePath(); ctx.fillStyle = f.couleur; ctx.fill(); ctx.strokeStyle = voile(clair, .6); ctx.lineWidth = 1.6; ctx.stroke(); }
    ctx.restore(); bande(0, 0, 1100, 1080, ombre(0, 0, 1100, 0, nuit, .98, .69, 0)); bloc(s, t, { place: 800, milieu: s.centre, tailles: [300, 330] });
    dans(0, 0, 0, 1, () => note(s.legende || '', 1425, 890, 33, or, 'center', 0, 820), elan((t - 1.25) / .56));
  };
  types.barres = (s, t) => {
    cadrer(s.image, s.sujet, t, cote({})); bande(0, 0, 1920, 1080, ombre(0, 0, 1850, 0, nuit, .98, .92, .84, .4)); const n = s.barres.length, pas = min(127, 400 / n), grand = max(...s.barres.map(b => abs(b.valeur)));
    repere(s.repere, 139, 183, t); const taille = tenir(s.titre[0], 223, 1500); frapper(s.titre[0], 115, 205 + haut(s.titre[0], taille), taille, t - .07); const sous = 205 + haut(s.titre[0], taille) + 82; note(s.details?.[0] || '', 139, sous, 43, or, 'left', 0, 1600);
    const noms = min(560, max(...s.barres.map(b => largeur(b.nom, TEXTE) * 49))), x = 139 + noms + 45, y = sous + 105;
    bande(x, y - 50, 2, pas * n, voile(blanc, .66));
    s.barres.forEach((b, i) => {
      const p = doux((t - .56 - i * .24) / 1.15), w = abs(b.valeur) / grand * (1920 - x - 420) * p, ici = y + i * pas; note(b.nom, 137, ici + 17, 49, blanc, 'left', 0, 560); bande(x + 2, ici - 31, w, 61, (s.barres.some(x => x.fort) ? b.fort : i === 0) ? accent : second);
      if (p > 0) ecrire(p < 1 && b.affiche === undefined ? String(round(p * b.valeur)) : b.affiche ?? String(b.valeur).replace('.', ',').replace('-', '−'), x + w + 27, ici + 28, 83);
    });
  };
  types.onde = (s, t) => { // un signal qui se cale : direct, mesure, vérification
    ciel(t, true); plein(s.image, t, 1.12, .33); const entre = elan(t / .61), cale = doux((t - s.moment) / .52); bande(0, 0, 1920, 1080, ombre(0, 0, 0, 1080, nuit, .4, .84, .5));
    viser(1240 - 150 * entre, .06 * cos(t)); poser(0, 0, 0, .11, .5 * (1 - cale) * cos(t * 3), 0);
    for (let i = -91; i <= 91; i++) { const x = i * 16, z = 145 * cos(t * 2 + i * .034), r = (52 + 293 * abs(sin(i * .17 + t * 4)) * abs(cos(i * .34 - t * 5))) * (1 - cale * .83) + 188; for (const sens of [-1, 1]) trait([projeter(x, sens * 175, z), projeter(x, sens * r, z)], i % 4 ? voile(vif, .37) : voile(or, .45), 6); }
    dans(960, 535, 0, 1 + .013 * t, () => {
      note(s.repere || '', 0, -244, 36, or, 'center', 7, 1500); const taille = tenir(s.titre[0], 284, 1600); frapper(s.titre[0], 0, haut(s.titre[0], taille) / 2 - 10, taille, t, blanc, 'center'); const w = 1520 * elan((t - .44) / .6); bande(-760, 159, w, 11, accent); if (w > 0 && w < 1519) soleil(-760 + w, 165, 67);
      dans(0, 0, 0, 1, () => note((s.details || []).join('   ·   '), 0, 286, 51, blanc, 'center', 0, 1560), cale);
    });
  };
  types.face = (s, t) => { // deux affirmations, un signe entre elles
    ciel(t); vol(t, .46, .54); plein(s.image, t, 1.04, .22); bande(0, 0, 1920, 1080, voile(nuit, .5)); const k = .939 + t * .019; ctx.save(); ctx.translate(960, 540); ctx.scale(k, k); ctx.translate(-960, -540);
    repere(s.repere, 137, 184, t); const taille = tenir(s.titre[0], 200, 1670), base = 210 + haut(s.titre[0], taille); frapper(s.titre[0], 104, base, taille, t - .09); note(s.details?.[0] || '', 131, base + 101, 51, or);
    [s.gauche, s.droite].forEach((b, i) => { const p = elan((t - (i ? s.moment : 1.04)) / .58), sens = i ? 1 : -1; dans(960 + sens * (461 + 470 * (1 - p)), 709, 0, 1, () => { bande(-355, -137, 710, 274, i ? accent : fond); bande(-355, -137, 710, 6, i ? or : accent); note(b.nom, 0, -47, 42, i ? surVif : blanc, 'center', 0, 640); ecrire(b.texte, 0, 81, tenir(b.texte, 118, 630), i ? surVif : blanc, 'center'); }, p); });
    dans(960, 740, 0, 1, () => note(s.signe || '→', 0, 0, 110, or, 'center'), elan((t - s.moment + .3) / .4)); ctx.restore();
  };
  types.chiffre = (s, t) => { // une question, puis le nombre
    const c = cote(s); cadrer(s.image, s.sujet, t, c, 1.16); if (t < s.moment) dans(0, 0, 0, 1, () => bloc({ repere: s.repere, titre: s.question }, t, { x: c.x, milieu: s.centre, tailles: [300, 200] }), 1 - doux((t - s.moment + .17) / .17));
    else { repere(s.repere, c.x + 22, 260, 9); bloc({ titre: s.titre, details: s.details }, t - s.moment, { x: c.x, milieu: s.centre + 40, tailles: [240, 400], precision: .35 }); }
    vol(t + 3, .7, .35);
  };
  types.plan = (s, t) => { // un plan filmé ; à défaut, une image qui avance
    if (!s.clip) plein(s.image, t, 1.1);
    if (s.place === 'gauche') { bande(0, 0, 1920, 1080, ombre(0, 0, 1920, 0, nuit, .96, .56, 0)); return bloc(s, t, { place: 950, milieu: s.centre, tailles: [202, 385] }); }
    bande(0, 430, 1920, 650, ombre(0, 430, 0, 1080, nuit, 0, .72, .96)); const mot = s.titre[0], taille = tenir(mot, 190, 1660), base = s.details?.length ? 850 : 930; repere(s.repere, 136, base - haut(mot, taille) - 28, t); frapper(mot, 116, base, taille, t - .26); dans(0, 0, 0, 1, () => note((s.details || []).join('   ·   '), 133, base + 96, 49, or, 'left', 0, 1640), elan((t - .6) / .41));
  };
  types.planete = (s, t) => {
    const entre = elan(t / 1.53); ciel(t); bande(0, 0, 1920, 1080, voile(nuit, .55)); vol(t, 1 + 24 * (1 - entre), .87); viser(1350 - 24 * t, -.05); poser(565, -21, 0, 1.21, .1, .25); for (const r of [735, 842, 1018, 1313]) anneau(r, 0, TAU, voile(or, .4), 1.7);
    const o = projeter(0, 0, 0), r = 464 + 330 * (1 - entre) - t * 17; halo(o.x, o.y, r * 1.52, vif, .6); dans(o.x, o.y, .05 * t - .28, 1, () => ctx.drawImage(matieres.astre, -r, -r, 2 * r, 2 * r)); soleil(o.x - r * .76, o.y - r * .64, 90 + 38 * sin(t * 2.01));
    bande(0, 0, 1270, 1080, ombre(0, 0, 1270, 0, nuit, 1, .64, 0)); bloc(s, t - .22, { place: 745, milieu: s.centre, tailles: [270, 330], precision: 1.1 }); // le titre attend que l'astre lui laisse la place
  };
  types.tunnel = (s, t) => { // la traversée de toutes les images : le sommet du film
    const v = t * 5 / s.duree; ciel(v, true); vol(v * 1.88, 12 + v * 1.8, .92, -.27 * sin(v * 1.4)); camera.position.set(0, 0, 1020 - v * 1290 - 78 * v * v); camera.rotation.set(0, 0, .16 * sin(v * 1.4)); camera.updateMatrixWorld(); poser(0, 0, 0, 0, 0, 0); const cartes = film.vignettes;
    for (let i = 12; i >= 0 && cartes.length; i--) {
      const sens = i % 2 ? 1 : -1, o = projeter(sens * 880, 245 * sin(1.7 * i), -470 * i); if (o.echelle <= 0 || o.echelle > 2.65) continue;
      dans(o.x, o.y, sens * .18 + .13 * sin(v * 1.4), o.echelle, () => { ctx.transform(.92, -sens * .08, 0, 1, 0, 0); bande(-535, -302, 1070, 605, or); vignette(images[cartes[i % cartes.length]], -529, -296, 1058, 595); }, min(1, o.echelle * 2.1) * borne((4.28 - v) / .79) * .7);
    }
    bande(0, 0, 1920, 1080, ombre(0, 0, 1920, 0, nuit, .09, .88, .97, .88, .09)); const sort = doux((t - s.duree + .28) / .28), [un, deux] = s.titre, a = tenir(un, 269, 1200), b = deux ? tenir(deux, 200, 1240) : 0;
    dans(960, 540, 0, .93 + .021 * v + sort * .34, () => {
      note(s.repere || '', 0, -378, 44, or, 'center', 3, 1200); dans(0, -98, 0, .76 + .24 * elan((t - .06) / .34), () => ecrire(un, 0, 0, a, blanc, 'center'), elan((t - .06) / .27)); if (deux) dans(0, 66, 0, .85 + .15 * elan((t - .3) / .32), () => ecrire(deux, 0, 0, b, feu(-b * .73, b * .78), 'center'), elan((t - .3) / .26));
      const p = elan((t - .54) / .62), trou = s.filet ? 300 : 0; bande(-510, 134, (510 - trou) * p, 4, accent); bande(510 - (510 - trou) * p, 134, (510 - trou) * p, 4, accent); note(s.filet || '', 0, 148, 35, or, 'center', 1, 540);
      dans(0, 0, 0, 1, () => (s.details || []).forEach((mot, i) => note(mot, 0, 236 + i * 68, i === 2 ? 36 : 52, i === 2 ? or : blanc, 'center', 0, 1250)), elan((t - .78) / .38));
    }, 1 - sort);
  };
  types.affiche = (s, t) => { // l'image en grand, un cartel, puis un détail
    const p = s.zoom ? doux((t - s.moment) / .54) : 0, k = 1.06 + .14 * elan(t / .78) + p * 1.2 + .02 * t, [zx, zy] = s.zoom?.point || [.5, .5]; bande(0, 0, 1920, 1080, fond);
    const image = images[s.image], e = max(1920 / image.width, 1080 / image.height), w = image.width * e, h = image.height * e, vers = s.zoom?.cote === 'droite' ? -330 : 330;
    dans(960 + vers * p, 540, -.02 + .005 * t, k, () => ctx.drawImage(image, max(960 / k * 1.02 + p * abs(vers) / k - w, min(-960 / k * 1.02 - p * abs(vers) / k, -w * (.5 + (zx - .5) * p))), max(540 / k * 1.04 - h, min(-540 / k * 1.04, -h * (.5 + (zy - .5) * p))), w, h));
    bande(0, 0, 1920, 1080, ombre(0, 0, 0, 1080, nuit, .07, .04, .82));
    if (p < 1) { const tailles = s.titre.map(mot => tenir(mot, 124, 1000)), large = max(...s.titre.map((mot, i) => largeur(mot) * tailles[i]), 420) + 130, basse = s.titre.length > 1 ? 342 : 230; dans(1800 - large + 1160 * (1 - elan(t / .52)), 640 + 400 * p, -.05, 1, () => { bande(0, 0, large, basse, fond); bande(0, 0, 15, basse, accent); note(s.repere || '', 62, 74, 30, or, 'left', 2, large - 90); s.titre.forEach((mot, i) => ecrire(mot, 56, 184 + i * 114, tailles[i])); }); }
    if (p > 0) dans(0, 0, 0, 1, () => { const d = s.zoom.cote === 'droite'; bande(d ? 975 : 0, 0, 945, 1080, ombre(d ? 1920 : 0, 0, d ? 975 : 945, 0, nuit, .86, .7, 0)); bloc({ titre: s.zoom.titre }, t - s.moment - .1, { x: d ? 1060 : 96, place: 740, milieu: 620, tailles: [218, 258] }); }, p);
  };
  types.merci = (s, t) => {
    if (!s.clip) { if (s.image) plein(s.image, t, 1.05); else { ciel(t, true); soleil(960, 500, 240 + 40 * t); } } bande(0, 0, 1920, 1080, ombre(0, 0, 0, 1080, nuit, 0, .1, .55)); const taille = tenir(s.titre[0], 260, 1500);
    dans(960, 748, 0, .9 + t * .05, () => { ctx.shadowColor = nuit; ctx.shadowBlur = 35; frapper(s.titre[0], 0, 94, taille, t - .07, blanc, 'center'); });
  };
  types.final = (s, t) => {
    ciel(t); const monte = elan(t / 1.28); if (images[s.image]) dans(960, 540 + 312 * monte - 9 * t, -.07 + .018 * t, 1.05 + .037 * t, () => vignette(images[s.image], -960, -540, 1920, 1080), .9);
    bande(0, 0, 1920, 1080, degrade(0, 0, 0, 1080, voile(fond, 1), voile(fond, 1), voile(melange(fond, nuit, .4), .91), voile(melange(fond, nuit, .4), .66), voile(nuit, .74))); vol(t * 1.35, 2.4, .85); viser(1470 - 100 * monte, -.03); poser(0, 0, 0, 1.33, .25, .16);
    for (let i = 0; i < 4; i++) anneau(1010 + 26 * i, 0, TAU, voile(or, .31), 1.35); comete(1040, t * 1.08 + 1, 1.55, 1.25); comete(1072, t * 1.08 + 1 + PI, 1.24, .63);
    dans(960, 540, 0, .89 + .054 * monte + .0158 * t, () => {
      dans(0, -328, 0, 1, () => { const l = matieres.logo; if (l) { const k = min(560 / l.width, 150 / l.height); ctx.drawImage(l, -l.width * k / 2, -l.height * k / 2, l.width * k, l.height * k); } else ecrire(marque.nom, 0, 44, tenir(marque.nom, 118, 1000), blanc, 'center'); }, elan(t / .48));
      dans(0, 0, 0, 1, () => note(s.titre[0], 0, -131, 74, blanc, 'center', 11, 1200), elan((t - .35) / .48)); const mot = String(film.annee + 1), pas = 275, taille = min(466, pas / max(...[...mot].map(c => largeur(c))) * .98);
      [...mot].forEach((c, i) => { const p = elan((t - .61 - i * .11) / .48); dans((i - (mot.length - 1) / 2) * pas, 231 + 162 * (1 - p), -.13 * (1 - p), 1.71 - .71 * p, () => { ctx.shadowColor = voile(nuit, .8); ctx.shadowBlur = 23; ctx.shadowOffsetY = 12; ecrire(c, 0, 0, taille, feu(-taille * .72, taille * .78), 'center'); }, p); });
      dans(0, 0, 0, 1, () => { ctx.shadowColor = nuit; ctx.shadowBlur = 20; note(marque.adresse || '', 0, 407, 74, blanc, 'center', 1, 1500); }, elan((t - 1.38) / .58));
    });
    soleil(941, 814 - 20 * monte, 47 + 11 * sin(t * 2));
  };

  // ————— Ce qui traverse les scènes —————
  function calendrier(s, i, t) { // le fil de l'année, sous les scènes datées
    if (!s.mois) return; const avant = scenes.slice(0, i).findLast(x => x.mois), de = avant?.mois || 1, ici = de + (s.mois - de) * doux(t / .64), x = m => 272 + 137 * (m - 1);
    const alpha = (scenes[i - 1]?.mois ? 1 : borne(t / .28)) * (scenes[i + 1]?.mois ? 1 : borne((s.duree - t) / .32));
    dans(0, 0, 0, 1, () => {
      bande(0, 962, 1920, 118, ombre(0, 962, 0, 1080, nuit, 0, .74, 1)); note(String(film.annee), 132, 1016, 30); bande(272, 1003, 1507, 2, voile(blanc, .3)); bande(272, 1002, x(ici) - 272, 4, accent);
      for (let m = 1; m <= 12; m++) rond(x(m), 1004, m === s.mois ? 8 : 4, m <= ici ? or : blanc); soleil(x(ici), 1004, 35);
    }, alpha);
  }
  function mention(s) { // obligatoire dès qu'une image de synthèse peut passer pour une vraie
    if (!s.ia) return; const w = largeur(film.mention, TEXTE) * 32 + 56; ctx.fillStyle = voile(nuit, .85); ctx.beginPath(); ctx.roundRect(1856 - w, 56, w, 64, 12); ctx.fill(); note(film.mention, 1856 - w / 2, 99, 32, '#ffffff', 'center');
  }
  function raccords(temps) {
    scenes.forEach((s, i) => {
      const age = temps - s.debut; if (!i || age < -.23 || age > .24) return; const p = doux((age + .23) / .47);
      if (s.raccord === 'volet') dans(-1200 + 4300 * p, 540, .28, 1, () => { bande(-380, -920, 630, 1840, accent); bande(274, -920, 69, 1840, or); bande(-446, -920, 28, 1840, blanc); });
      else dans(0, 0, 0, 1, () => { halo(950, 520, 1410, or, .72); soleil(-110 + 2140 * p, 557, 346); }, sin(PI * p));
    });
  }
  const horloge = { secondes: 0 };
  function peindre() {
    const temps = min(horloge.secondes, film.duree - 1e-4), i = scenes.findLastIndex(s => temps >= s.debut), s = scenes[i], t = temps - s.debut;
    ctx.resetTransform(); ctx.globalAlpha = 1; ctx.clearRect(0, 0, 1920, 1080); ctx.lineJoin = ctx.lineCap = 'round'; types[s.type](s, t); calendrier(s, i, t); mention(s); raccords(temps);
  }

  window.__hf = window.__hf || {}; window.__hf.buildReady = window.__hf.buildReady || {}; window.__timelines = window.__timelines || {};
  const montage = gsap.timeline({ paused: true }).to(horloge, { secondes: film.duree, duration: film.duree, ease: 'none' }); window.__timelines.main = montage;
  window.__hf.buildReady.voeux = Promise.all([
    document.fonts.load('800 300px Titre'), document.fonts.load('600 60px Texte'), ...film.images.map(src => charger(src).then(image => { images[src] = image; })),
    charger('assets/cosmos.jpg').then(image => { matieres.cosmos = teinter(image, second, 1); }), charger('assets/astre.png').then(image => { matieres.astre = teinter(image, second, .5); }), marque.logo && charger(marque.logo).then(image => { matieres.logo = image; })
  ]).then(() => {
    ctx.font = '800 200px Titre'; formes.capitale = ctx.measureText('H').actualBoundingBoxAscent / 200; formes.accent = ctx.measureText('É').actualBoundingBoxAscent / 200;
    scenes.filter(s => s.type === 'ecran').forEach(s => preparerEcran(s.image, s.cadre === 'telephone')); montage.eventCallback('onUpdate', peindre); peindre();
  });
})();
