"use strict";
{
/* ---------- outils ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ech = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const norme = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, ' ').trim();
const nombre = n => Number(n).toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0');
const maj = s => s.charAt(0).toUpperCase() + s.slice(1);
const plur = (n, s, p) => `${nombre(n)}\u00a0${n > 1 ? p : s}`;
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const petit = matchMedia('(max-width:900px)');
const tactile = matchMedia('(pointer: coarse)').matches;
const main = $('#contenu'), volet = $('#volet'), barre = $('#barre');
const DEP = {'38': 'Isère', '26': 'Drôme', '05': 'Hautes-Alpes'};

/* ce que le lecteur a déjà lu, gardé dans son navigateur quand c'est possible */
const etat = {vus: {}, der: null, fil: null};
try { Object.assign(etat, JSON.parse(localStorage.getItem('dauphine-recit') || '{}')); } catch {}
const garder = () => { try { localStorage.setItem('dauphine-recit', JSON.stringify(etat)); } catch {} };

/* ---------- textes : écriture légère → HTML sûr ---------- */
const dehors = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''; // seuls les liens vers d'autres sites ouvrent un onglet
const lien = (u, x) => /^(https?:\/\/|[\w-]+\.html(#|$))/.test(u) ? `<a href="${ech(u)}"${dehors(u)}>${x}</a>` : x;
function mk(t, simple) {
  const R = [], mettre = h => { R.push(h); return `\u0001${R.length - 1}\u0002`; };
  t = String(t ?? '')
    .replace(/\[\[p:([\w-]+)\|([^\]]+)\]\]/g, (m, k, x) => mettre(simple ? mk(x, 1) : `<a class="nom" href="#personne-${ech(k)}" data-p="${ech(k)}" aria-haspopup="dialog">${mk(x, 1)}</a>`))
    .replace(/\[\[d:([\w-]+)\|([^\]]+)\]\]/g, (m, k, x) => mettre(simple ? mk(x, 1) : `<a class="def" href="#mot-${ech(k)}" data-d="${ech(k)}" aria-expanded="false">${mk(x, 1)}</a>`))
    .replace(/\[\^(\d+)\]/g, (m, n) => simple ? '' : mettre(`<button type="button" class="n" data-n="${n}" aria-expanded="false" aria-label="Source ${n}">${n}</button>`))
    .replace(/\[([^\]]*)\]\((?:<([^>]*)>|([^)\s]*))\)/g, (m, x, u, v) => mettre(lien(u || v, mk(x, 1))));
  t = ech(t)
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/(^|[^\wÀ-ÿ])(\d+|[IVX]+)(er|re|e)(?![\wÀ-ÿ])/g, '$1$2<sup>$3</sup>');
  /* un appel de source reste attaché au mot qui le précède */
  t = t.replace(/([^\s<>\u0001\u0002]*)\u0001(\d+)\u0002/g, (m, x, i) => R[i].includes('class="n"') ? `<span class="ins">${x}${m.slice(x.length)}</span>` : m);
  return t.replace(/\u0001(\d+)\u0002/g, (m, i) => R[i]);
}
const nu = t => String(t ?? '').replace(/\[\[\w:[\w-]+\|([^\]]+)\]\]/g, '$1').replace(/\[\^\d+\]/g, '').replace(/\[([^\]]*)\]\((?:<[^>]*>|[^)\s]*)\)/g, '$1').replace(/\*/g, '');
const STATUT = {
  etabli: ['Faits établis', 'Plusieurs sources concordent ou une pièce d’archives l’atteste.'],
  recouper: ['À recouper', 'Le récit s’appuie sur une source unique ou secondaire. Une vérification reste à faire.'],
  discute: ['Sources en désaccord', 'Les auteurs ne donnent pas tous la même version. Le récit dit laquelle il retient.'],
  temoignage: ['Témoignage', 'Le fait n’est connu que par une personne qui l’a vécu ou rapporté.']
};

/* ---------- données ---------- */
let EP = [], GENS = [], MOTS = [], FILS = [], DOS = [];
const SC = new Map(), P = new Map(), D = new Map(), F = new Map();
const lire = f => fetch('recit/donnees/' + f).then(r => { if (!r.ok) throw Error(f); return r.json(); });
const reserve = {};
const data = f => reserve[f] ||= lire(f).catch(e => { delete reserve[f]; throw e; });
const nomEp = e => e.n ? `Épisode ${e.n}` : 'Ouverture';
const vusDe = e => (etat.vus[e.n] || []).length;

/* ---------- cartes ---------- */
const B10 = [[43.85, 4.3], [46.05, 7.45]];
const Q11 = [['00', [45.326199, 4.3], [46.05, 5.349881]], ['01', [45.326199, 5.349881], [46.05, 6.400449]], ['02', [45.326199, 6.400449], [46.05, 7.45033]], ['10', [44.592542, 4.3], [45.326199, 5.349881]], ['11', [44.592542, 5.349881], [45.326199, 6.400449]], ['12', [44.592542, 6.400449], [45.326199, 7.45033]], ['20', [43.849999, 4.3], [44.592542, 5.349881]], ['21', [43.849999, 5.349881], [44.592542, 6.400449]], ['22', [43.849999, 6.400449], [44.592542, 7.45033]]];
const VILLES = [['Grenoble', 45.1885, 5.7245], ['Valence', 44.933, 4.892], ['Gap', 44.5587, 6.0798], ['Lyon', 45.758, 4.835], ['Chambéry', 45.5646, 5.9178], ['Briançon', 44.899, 6.644], ['Montélimar', 44.5575, 4.7524], ['Vienne', 45.5255, 4.874], ['Die', 44.753, 5.3703], ['Romans', 45.0447, 5.0524], ['La Mure', 44.9017, 5.7883], ['Nyons', 44.3619, 5.1401], ['Embrun', 44.5622, 6.4876], ['Le Bourg-d’Oisans', 45.055, 6.03], ['Voiron', 45.364, 5.5927], ['Bourgoin', 45.5862, 5.2737], ['Vizille', 45.0753, 5.7721], ['Modane', 45.2015, 6.6735], ['Crest', 44.7284, 5.0241], ['Veynes', 44.5321, 5.8158], ['Annonay', 45.2396, 4.6707], ['Albertville', 45.6755, 6.3927], ['Barcelonnette', 44.3869, 6.6525], ['Sisteron', 44.196, 5.9436], ['Saint-Marcellin', 45.1517, 5.319]];
const PAYS = [['ISÈRE', 45.4, 5.42], ['DRÔME', 44.69, 5.2], ['HAUTES-ALPES', 44.66, 6.3], ['SAVOIE', 45.47, 6.45], ['ARDÈCHE', 44.84, 4.55], ['ITALIE', 44.98, 7.1]];
const cartes = new Set();

function creerCarte(boite, {libre = false} = {}) {
  const el = document.createElement('div'); el.className = 'mp'; boite.prepend(el);
  const m = L.map(el, {zoomControl: false, attributionControl: false, zoomSnap: 0, zoomDelta: .8, minZoom: 7.2, maxZoom: 17.4, scrollWheelZoom: false, dragging: !tactile || libre, maxBounds: [[43.1, 3], [46.8, 8.6]], maxBoundsViscosity: .7, zoomAnimation: !calme, fadeAnimation: !calme, markerZoomAnimation: !calme, keyboard: false}).setView([44.95, 5.75], 8.4);
  L.control.zoom({position: 'topright', zoomInTitle: 'Agrandir', zoomOutTitle: 'Réduire'}).addTo(m);
  L.control.scale({imperial: false, position: 'bottomleft', maxWidth: 90}).addTo(m);
  L.control.attribution({prefix: false, position: 'bottomleft'}).addAttribution('Fonds : IGN').addTo(m);
  L.imageOverlay('recit/fonds/region10.webp', B10, {zIndex: 1}).addTo(m);
  const faits = new Set(), K = {m, boite, el, marques: [], locaux: {}, fond: null, suiv: 0};
  const detail = () => {
    if (K.fond || m.getZoom() < 9.9) return; const v = m.getBounds();
    for (const [n, a, b] of Q11) if (!faits.has(n) && v.intersects([a, b])) { faits.add(n); L.imageOverlay(`recit/fonds/region11_${n}.webp`, [a, b], {zIndex: 2}).addTo(m); }
  };
  m.on('moveend', () => { detail(); K.semer && K.semer(); placer(K); });
  const ro = new ResizeObserver(() => { if (K.mort) return; m.invalidateSize({pan: false}); K.cadre && K.cadre(true); placer(K); }); ro.observe(boite);
  const bt = document.createElement('button'); bt.type = 'button'; bt.className = 'bp'; bt.textContent = 'Plein écran'; boite.append(bt);
  const plein = o => {
    boite.classList.toggle('plein', o); bt.textContent = o ? 'Fermer la carte' : 'Plein écran'; document.body.style.overflow = o ? 'hidden' : '';
    m.scrollWheelZoom[o ? 'enable' : 'disable'](); if (tactile && !libre) m.dragging[o ? 'enable' : 'disable']();
    barre.style.visibility = o ? 'hidden' : '';
  };
  bt.onclick = () => plein(!boite.classList.contains('plein'));
  K.touche = e => { if (e.key === 'Escape' && boite.classList.contains('plein')) { plein(false); bt.focus(); } };
  addEventListener('keydown', K.touche);
  K.finir = () => { K.mort = 1; ro.disconnect(); cancelAnimationFrame(K.suiv); m.off(); m.stop(); removeEventListener('keydown', K.touche); document.body.style.overflow = ''; barre.style.visibility = ''; m.remove(); cartes.delete(K); };
  cartes.add(K); return K;
}
const finirCartes = () => [...cartes].forEach(k => k.finir());

/* une marque : point et nom ; r = rang de priorité, plus petit d'abord */
function marque(K, la, lo, nom, genre, r, plus = {}) {
  const h = `${genre === 'de' ? '' : `<i class="pt ${genre}${plus.clic || plus.bulle ? ' cl' : ''}${plus.nombre ? ' nb' : ''}"${plus.titre ? ` title="${ech(plus.titre)}"` : ''}>${plus.nombre || ''}</i>`}${nom ? `<b class="et ${genre}">${ech(nom)}</b>` : ''}`;
  const k = L.marker([la, lo], {icon: L.divIcon({className: 'mk', html: h, iconSize: [0, 0]}), keyboard: false, interactive: !!(plus.clic || plus.bulle), zIndexOffset: genre === 'on' ? 900 : genre === 'se' ? 600 : genre === 'vi' || genre === 'de' ? -900 : 300 - r}).addTo(K.m);
  if (plus.clic) k.on('click', plus.clic);
  if (plus.bulle) k.bindPopup(plus.bulle, {maxWidth: 300, maxHeight: 250, autoPanPadding: [24, 24]});
  const o = {k, la, lo, genre, r, et: nom ? $('.et', k.getElement()) : null, ray: plus.nombre ? 15 : {on: 11, se: 7, vi: 4, au: 7, gr: 8, me: 7}[genre] || 0};
  K.marques.push(o); return o;
}
const oter = K => { K.marques.forEach(o => o.k.remove()); K.marques = []; };
/* place les noms sans chevauchement : à droite, à gauche, dessous, dessus, en biais ; un nom secondaire sans place est masqué */
function placer(K) {
  cancelAnimationFrame(K.suiv);
  K.suiv = requestAnimationFrame(() => {
    if (K.mort || !K.el.isConnected) return;
    const T = K.m.getSize(), pris = [[T.x - 54, 0, T.x, 96], [T.x - 120, T.y - 56, T.x, T.y]], V = [];
    if (petit.matches && !K.boite.classList.contains('plein')) { pris.push([0, 0, 80, 20]); if (K.boite.closest('.cote')) pris.push([0, T.y - 56, 140, T.y]); } else pris.push([0, T.y - 46, 96, T.y]);
    for (const o of K.marques) { o.p = K.m.latLngToContainerPoint([o.la, o.lo]); if (o.ray && o.genre !== 'vi') pris.push([o.p.x - o.ray, o.p.y - o.ray, o.p.x + o.ray, o.p.y + o.ray, o]); if (o.et) V.push(o); }
    V.sort((a, b) => a.r - b.r);
    for (const o of V) {
      const e = o.et; if (o.genre === 'de') { const z = K.m.getZoom(); e.style.visibility = K.fond || z > 10.2 ? 'hidden' : ''; if (!e.style.visibility) { const w = e.offsetWidth / 2, h = e.offsetHeight / 2, b = [o.p.x - w, o.p.y - h, o.p.x + w, o.p.y + h]; if (pris.some(q => q[4] !== o && b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]) || b[0] < 4 || b[2] > T.x - 4) e.style.visibility = 'hidden'; } continue; }
      e.style.visibility = ''; const w = o.w ||= e.offsetWidth, h = o.h ||= e.offsetHeight, g = o.ray + (o.genre === 'vi' ? 2 : 5);
      const C = [[g, -h / 2], [-g - w, -h / 2], [-w / 2, g], [-w / 2, -g - h], [g * .7, g * .5], [g * .7, -g * .5 - h], [-g * .7 - w, g * .5], [-g * .7 - w, -g * .5 - h]];
      let mieux = null;
      for (const [dx, dy] of C) {
        const b = [o.p.x + dx, o.p.y + dy, o.p.x + dx + w, o.p.y + dy + h]; let f = 0;
        for (const q of pris) if (q[4] !== o) { const x = Math.min(b[2], q[2] + 2) - Math.max(b[0], q[0] - 2), y = Math.min(b[3], q[3] + 2) - Math.max(b[1], q[1] - 2); if (x > 0 && y > 0) f += x * y; }
        f += 60 * (Math.max(0, 5 - b[0]) + Math.max(0, b[2] - T.x + 5) + Math.max(0, 5 - b[1]) + Math.max(0, b[3] - T.y + 5));
        if (!mieux || f < mieux[0] - .5) mieux = [f, dx, dy, b]; if (!f) break;
      }
      if (mieux[0] > 0 && (o.opt || o.genre !== 'on') && !(o.genre === 'se' && mieux[0] < 60)) { e.style.visibility = 'hidden'; continue; }
      e.style.transform = `translate(${Math.round(mieux[1])}px,${Math.round(mieux[2])}px)`; pris.push(mieux[3]);
    }
  });
}
function reperes(K, sauf = []) {
  const pres = (a, b) => sauf.some(p => Math.abs(p[0] - a) < .012 && Math.abs(p[1] - b) < .016);
  VILLES.forEach((v, i) => { if (!pres(v[1], v[2])) marque(K, v[1], v[2], v[0], 'vi', 50 + i); });
  PAYS.forEach((v, i) => marque(K, v[1], v[2], v[0], 'de', 100 + i));
}
/* change de fond : carte ou photographie ancienne de la scène, sinon le relief de la région */
function poserFond(K, f) {
  K.fond = f ? f.f : null;
  for (const [n, o] of Object.entries(K.locaux)) if (n !== K.fond) { o.setOpacity(0); clearTimeout(o.ote); o.ote = setTimeout(() => { if (!K.mort) o.remove(); }, 700); }
  if (!f) return;
  let o = K.locaux[f.f]; if (!o) { o = K.locaux[f.f] = L.imageOverlay(f.f, f.b, {opacity: 0, className: 'fl', zIndex: 5}); o.on('load', () => { o.pret = 1; if (!K.mort && K.fond === f.f) o.setOpacity(1); }); }
  clearTimeout(o.ote); if (!K.m.hasLayer(o)) o.addTo(K.m); if (o.pret) requestAnimationFrame(() => { if (!K.mort && K.fond === f.f) o.setOpacity(1); });
}
/* vue d'une scène : tous ses points, sans dépasser l'échelle prévue ni sortir de l'image ancienne */
function vueScene(K, s) {
  const m = K.m, T = m.getSize(), B = L.latLngBounds(s.pts.map(p => [p[0], p[1]])), marge = L.point(Math.min(150, T.x * .3), Math.min(110, T.y * .34));
  const bas = petit.matches && !K.boite.classList.contains('plein') ? 42 : 0; // place prise par les boutons, sur téléphone
  let z = Math.min(s.z + (s.fond ? .25 : .7), m.getBoundsZoom(B, false, L.point(marge.x, marge.y + bas))), c = s.pts.length > 1 ? B.getCenter() : L.latLng(s.pts[0][0], s.pts[0][1]);
  if (s.fond) {
    const F_ = L.latLngBounds(s.fond.b); z = Math.max(z, m.getBoundsZoom(F_, true));
    const a = m.project(F_.getNorthWest(), z), b = m.project(F_.getSouthEast(), z), p = m.project(c, z), d = T.divideBy(2), bor = (v, x, y) => x > y ? (x + y) / 2 : Math.min(y, Math.max(x, v));
    c = m.unproject([bor(p.x, a.x + d.x, b.x - d.x), bor(p.y, a.y + d.y, b.y - d.y)], z);
  }
  if (bas) c = m.unproject(m.project(c, z).add([0, bas / 2]), z);
  return [c, z];
}
const bouger = (K, c, z, vite) => { if (K.mort) return; const loin = K.m.getCenter().distanceTo(c); if (vite || calme || !K.el.offsetWidth) K.m.setView(c, z, {animate: false}); else if (loin < 30 && Math.abs(z - K.m.getZoom()) < .05) placer(K); else K.m.flyTo(c, z, {duration: 1.3, easeLinearity: .3}); };
const LEGF = {region: 'Relief de la région, IGN.', c50: 'Carte de l’IGN vers 1950.', aero: 'Photographie aérienne prise entre 1950 et 1965, IGN.'};

/* ---------- morceaux communs ---------- */
const img = (i, v) => `<img src="${ech(v ? i.v : i.f)}" alt="${ech(i.alt)}" width="${i.w}" height="${i.h}" loading="lazy">`;
const legende = i => `${mk(i.leg)}${i.cr ? ` <span class="cr">${mk(i.cr)}</span>` : ''}`;
const etape = (s, phrase, rang) => `<li data-s="${s.id}"><a href="#${s.id}">${img(s.img, 1)}<div><span>${rang ? `${rang}. ` : ''}${ech(nomEp(s.e))} · ${mk(s.d, 1)}</span><b>${mk(s.t, 1)}</b>${phrase ? `<p>${mk(phrase, 1)}</p>` : `<span>${mk(s.l, 1)}</span>`}</div></a></li>`;
const pastille = (k, x) => `<span class="st ${k}"><i></i>${ech(x || STATUT[k][0])}</span>`;
const dept = s => s.dep.map(d => DEP[d]).filter(Boolean);

/* ---------- accueil et sommaire ---------- */
const ligneEp = e => {
  const v = vusDe(e), t = e.scenes.length, i = e.scenes.find(s => s.id === ({0: 'e0-voreppe', 1: 'e1-four', 2: 'e2-cousine', 3: 'e3-releve', 4: 'e4-romans', 5: 'e5-montagnards', 6: 'e6-villages', 7: 'e7-planeurs', 8: 'e8-vizille', 9: 'e9-reconstruire'})[e.n]) || e.scenes[0];
  return `<li><a href="#${e.id}">${img(i.img, 1)}<div><h3>${e.n ? e.n + '. ' : ''}${mk(e.titre, 1)}</h3><p class="da">${e.n ? '' : 'Ouverture, '}${mk(e.dates, 1)}, ${e.min}\u00a0minutes${v ? ` <span class="vu">· ${v >= t ? 'lu' : `${plur(v, 'scène lue', 'scènes lues')} sur\u00a0${t}`}</span>` : ''}</p><p class="qu">${mk(e.question, 1)}</p></div></a></li>`;
};
const carteFil = f => `<li><a href="#chemin-${f.k}"><h3>${mk(f.t, 1)}</h3><p>${mk(f.x, 1)}</p><small>${f.s.length}\u00a0étapes</small></a></li>`;
const combo = (id, aide) => `<div class="combo"><input class="champ" id="${id}" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="${id}-l" autocomplete="off" spellcheck="false" placeholder="${aide}"><ul class="liste" id="${id}-l" role="listbox" hidden></ul></div>`;
function accueil() {
  const d = etat.der && SC.get(etat.der), a = ACC;
  main.innerHTML = `<section class="hero"><img src="${ech(a.f)}" alt="${ech(a.alt)}" fetchpriority="high"><div class="large">
    <h1>Par quel élan du cœur et sursaut de dignité des hommes et des femmes de l’Isère, de la Drôme et des <span style="white-space:nowrap">Hautes-Alpes</span> ont-ils tout quitté pour embrasser la résistance et prendre les armes\u00a0?</h1>
    <p>En juin\u00a01940, la France était vaincue, mais nulle armée étrangère n’occupait Grenoble, Valence ni Gap. Quelques habitants refusèrent pourtant d’obéir. <span class="gd">Quatre ans plus tard, des milliers de maquisards se battaient et la région recouvrait sa liberté, au prix de nombreux morts.</span></p>
    <small>${legende(a)}</small></div></section>
  <div class="large portes">
    <section class="porte un"><h2>${d ? 'Reprendre l’histoire' : 'Commencer l’histoire'}</h2><p>${d ? `${ech(nomEp(d.e))}, ${mk(d.d, 1)}` : 'Une ouverture et neuf épisodes conduisent de juin\u00a01940 à l’après-guerre. Le récit n’exige aucune connaissance préalable.'}</p><div><a class="bt" href="#${d ? d.id : 'ouverture'}">${d ? mk(d.t, 1) : 'Juin 1940, aux portes de Grenoble'}</a>${d ? '<br><a class="autre" href="#ouverture" data-debut>Reprendre au début</a>' : ''}</div></section>
    <section class="porte"><h2><label for="com-a">Près de chez vous</label></h2><p>Les événements survenus dans votre commune et aux alentours.</p>${combo('com-a', 'Votre commune')}</section>
    <section class="porte"><h2><label for="ch-a">Chercher</label></h2><p>Un nom, un lieu, une organisation ou un mot du sujet.</p><form role="search" data-cherche><input class="champ" id="ch-a" type="search" placeholder="Par exemple\u00a0: maquis" autocomplete="off"><button class="bt">Chercher</button></form></section>
  </div>
  <section class="large bloc"><h2>L’ouverture et les neuf épisodes</h2><ol class="eps">${EP.map(ligneEp).join('')}</ol></section>
  <section class="large bloc"><h2>Les chemins de traverse</h2><p class="intro">Un sujet ou un lieu se suit d’un épisode à l’autre, sans tout lire dans l’ordre.</p><ul class="fils">${FILS.map(carteFil).join('')}</ul><p style="margin-top:22px"><button type="button" class="bt clair" data-hasard>Ouvrir une scène au hasard</button></p></section>`;
  brancherCommune('com-a');
}
function histoire() {
  main.innerHTML = `<section class="large bloc"><h1>Le sommaire du récit</h1><p class="intro">Chaque épisode s’ouvre sur une question et se referme sur sa réponse. Les scènes peuvent aussi se lire une à une.</p>
  ${EP.map(e => `<section style="margin-bottom:34px"><h2 class="tt2"><a href="#${e.id}" style="text-decoration:none">${e.n ? e.n + '. ' : 'Ouverture. '}${mk(e.titre, 1)}</a></h2><p style="color:var(--doux);margin:4px 0 2px">${maj(mk(e.dates, 1))}. ${mk(e.question, 1)}</p><ul class="eps" style="margin-top:12px">${e.scenes.map(s => `<li><a href="#${s.id}">${img(s.img, 1)}<div><h3>${mk(s.t, 1)}</h3><p class="da">${mk(s.d, 1)}</p><p class="qu">${mk(s.l, 1)}</p></div></a></li>`).join('')}</ul></section>`).join('')}</section>`;
}

/* ---------- un épisode ---------- */
const PER = [['Combats', 'cb', 1], ['Zone non occupée', '', 3], ['Armée italienne', 'it', 2], ['Armée allemande', 'al', 3], ['Après', '', 1]];
const perDe = n => n === 0 ? 'Juin 1940, les combats' : n < 4 ? 'La région n’était pas occupée' : n < 6 ? 'L’armée italienne occupait la région' : n < 9 ? 'L’armée allemande occupait la région' : 'Après la Libération';
const bande = n => `<nav class="bande" aria-label="Épisodes dans le temps"><div class="large"><ol class="reg" aria-hidden="true">${PER.map(p => `<li class="${p[1]}" style="grid-column:span ${p[2]}">${p[0]}</li>`).join('')}</ol><ol class="seg">${EP.map(e => `<li><a href="#${e.id}" title="${ech(nu(e.titre))}"${e.n === n ? ' aria-current="page"' : vusDe(e) >= e.scenes.length ? ' class="lu"' : ''} aria-label="${ech(nomEp(e) + ', ' + nu(e.titre))}">${e.n ? e.n : '<span class="lg">Ouverture</span><span class="ct">Ouv.</span>'}</a></li>`).join('')}</ol><p>${perDe(n)}, ${mk(EP[n].dates, 1)}.</p></div></nav>`;
let vue = null; // épisode affiché : {n, K, actif, obs}
function episode(n, onglet, scene) {
  const e = EP[n]; finirVue();
  const on = (k, t) => `<a role="tab" id="o-${k}" href="#${k === 'recit' ? e.id : k + '-' + n}" aria-controls="p-${k}" aria-selected="${k === onglet}"${k === onglet ? '' : ' tabindex="-1"'}>${t}</a>`;
  const suiv = EP[n + 1], fils = FILS.filter(f => f.s.some(x => SC.get(x[0]).e === e));
  const gens = GENS.filter(p => p.sc.some(s => SC.get(s).e === e)), mots = MOTS.filter(p => p.sc.some(s => SC.get(s).e === e));
  main.innerHTML = `${bande(n)}
  <header class="large tete"><div><p class="sur">${ech(nomEp(e))} · ${mk(e.dates, 1)}</p><h1>${mk(e.titre, 1)}</h1><p class="q">${mk(e.question, 1)}</p><p class="chap t">${mk(e.chapeau)}</p></div>
    <nav class="somm" aria-label="Scènes de l’épisode"><h2>${e.scenes.length}\u00a0scènes, ${e.min}\u00a0minutes de lecture</h2><ol>${e.scenes.map(s => `<li><a href="#${s.id}"><b>${mk(s.t, 1)}</b><span>${mk(s.d, 1)}</span></a></li>`).join('')}</ol></nav></header>
  <div class="ong" id="onglets"><div class="large" role="tablist" aria-label="Trois façons de lire l’épisode">${on('recit', 'Le récit')}${on('approfondir', 'Pour approfondir')}${on('sources', petit.matches ? 'Sources et certitude' : 'Sources et degré de certitude')}</div></div>
  <div id="p-recit" role="tabpanel" aria-labelledby="o-recit" class="large"${onglet === 'recit' ? '' : ' hidden'}><div class="duo">
    <div class="texte">${e.scenes.map((s, i) => `<section class="sc" id="s-${s.id}" data-i="${i}" aria-labelledby="t-${s.id}"><p class="sur">${mk(s.d, 1)} · ${mk(s.l, 1)}</p><h2 id="t-${s.id}">${mk(s.t, 1)}</h2><figure class="phm">${img(s.img)}<figcaption>${legende(s.img)}</figcaption></figure>${s.p.map(x => `<p class="t">${mk(x)}</p>`).join('')}<div class="bas"><button type="button" class="st ${s.s}" data-st="${s.s}" aria-expanded="false"><i></i>${STATUT[s.s][0]}</button><button type="button" class="src" data-src="${s.id}" aria-expanded="false">Voir les sources</button></div></section>`).join('')}
      <section class="fin" id="fin"><div class="rep"><h2>Conclusion</h2><p class="t">${mk(e.reponse)}</p></div>
        <h2>Questions en suspens</h2><p class="t">${mk(e.chercher)}</p><p>Un document, une photographie ou un souvenir de famille peut aider. <a href="contact.html">Écrire au responsable du site</a>.</p>
        ${suiv ? `<a class="suite" href="#${suiv.id}">${img(suiv.scenes[0].img, 1)}<div><span>Épisode suivant, ${mk(suiv.dates, 1)}</span><b>${suiv.n}. ${mk(suiv.titre, 1)}</b><span>${mk(suiv.question, 1)}</span></div></a>` : `<a class="suite" href="#chemins">${img(EP[1].scenes[2].img, 1)}<div><span>Le récit est terminé</span><b>Les chemins de traverse</b><span>Suivre un sujet ou un lieu d’un épisode à l’autre.</span></div></a>`}
        ${fils.length ? `<h3 style="font-size:21px;margin:26px 0 10px">Ces chemins passent par l’épisode</h3><ul class="puces">${fils.map(f => `<li><a href="#chemin-${f.k}">${mk(f.t, 1)}</a></li>`).join('')}</ul>` : ''}</section></div>
    <aside class="cote" aria-label="Carte et photographie de la scène"><div class="boite" id="carte"></div><button type="button" class="bp replie" id="b-plie">Replier la carte</button><p class="leg" id="leg"></p><figure class="phd" id="phd"></figure></aside>
  </div></div>
  <div id="p-approfondir" role="tabpanel" aria-labelledby="o-approfondir" class="large pan"${onglet === 'approfondir' ? '' : ' hidden'}><h2 class="tt2">Pour approfondir</h2><ul class="cases">${e.plus.map(p => `<li><h3>${mk(p.t, 1)}</h3><p>${mk(p.x, 1)}</p><a class="v" href="${ech(p.u)}"${dehors(p.u)}>${p.s === 'doc' ? 'Lire le document' : p.s === 'maginot' ? 'Lire la suite sur le site de la ligne Maginot' : 'Lire la suite'}</a></li>`).join('')}</ul>
    ${gens.length ? `<h2 class="tt2">Les personnes de l’épisode</h2><ul class="gens" style="margin-bottom:34px">${gens.map(cartePers).join('')}</ul>` : ''}
    ${mots.length ? `<h2 class="tt2" style="margin-bottom:14px">Les mots de l’épisode</h2><ul class="puces">${mots.map(m => `<li><a href="#mot-${m.k}">${mk(m.n, 1)}</a></li>`).join('')}</ul>` : ''}</div>
  <div id="p-sources" role="tabpanel" aria-labelledby="o-sources" class="large pan"${onglet === 'sources' ? '' : ' hidden'}><h2 class="tt2">Le certain et l’incertain</h2><div class="tb">${e.certitude.map(c => `<div><p>${mk(c.f)}</p>${pastille(c.k, c.s)}<p style="color:var(--doux)">${mk(c.r)}</p></div>`).join('')}</div>
    <h2 class="tt2">Les sources</h2><ol class="notes">${e.notes.map((x, i) => `<li id="note-${i + 1}"><b>${i + 1}</b>${mk(x)}</li>`).join('')}</ol></div>`;
  vue = {n, onglet, actif: -1, K: null, obs: null, t: 0};
  if (onglet === 'recit') recit(scene); else { barreScene(); }
}
function finirVue() { if (vue) { vue.obs && vue.obs.disconnect(); removeEventListener('scroll', vue.def); } vue = null; finirCartes(); }
/* met en route la carte qui suit le texte */
function recit(scene) {
  const e = EP[vue.n], K = vue.K = creerCarte($('#carte')); K.cadre = vite => { if (!vue || vue.K !== K) return; const s = e.scenes[vue.actif]; if (s && !vue.fin) bouger(K, ...vueScene(K, s), vite); else if (vue.fin) tout(vite); };
  const tout = vite => { const B = L.latLngBounds(e.scenes.flatMap(s => s.pts.filter(p => p[3]).map(p => [p[0], p[1]]))); bouger(K, B.getCenter(), Math.min(11, K.m.getBoundsZoom(B, false, L.point(110, 90))), vite); };
  const dessiner = () => {
    oter(K); const s = e.scenes[vue.actif], fin = vue.fin, moi = fin ? e.scenes.flatMap(x => x.pts.filter(p => p[3])) : s.pts, vu = new Set();
    moi.forEach((p, i) => { const k = p[0].toFixed(3) + p[1].toFixed(3); if (vu.has(k)) return; vu.add(k); marque(K, p[0], p[1], p[2], p[3] ? 'on' : 'se', p[3] ? i : 20 + i); });
    if (!fin) e.scenes.forEach((x, j) => { if (j !== vue.actif) x.pts.filter(p => p[3]).forEach(p => { const k = p[0].toFixed(3) + p[1].toFixed(3); if (vu.has(k)) return; vu.add(k); marque(K, p[0], p[1], '', 'au', 40, {titre: `${nu(x.t)}, ${nu(x.d)}`, clic: () => aller(x.id)}); }); });
    if (fin || !s.fond) reperes(K, moi); placer(K);
  };
  vue.montrer = (i, vite, fin = false) => {
    if (i === vue.actif && fin === !!vue.fin) return; vue.actif = i; vue.fin = fin; const s = e.scenes[i];
    poserFond(K, fin ? null : s.fond); dessiner(); K.cadre(vite);
    $('#leg').innerHTML = fin ? 'Tous les lieux de l’épisode. Relief de la région, IGN.' : `<b>${i + 1} sur ${e.scenes.length}.</b> ${LEGF[s.f]} Les points bruns mènent aux autres scènes de l’épisode.`;
    if (!fin) { $('#phd').className = 'phd' + (s.img.w < s.img.h * 1.15 ? ' haut' : ''); $('#phd').innerHTML = `${img(s.img)}<figcaption>${legende(s.img)}</figcaption>`; marquer(s); const n = e.scenes[i + 1]; if (n && n.fond && !K.locaux[n.fond.f]) new Image().src = n.fond.f; }
    barreScene();
  };
  const secs = $$('.sc', main), bloc = $('#fin'), mob = () => petit.matches;
  const suivre = () => {
    if (!vue || !vue.montrer) return; if (vue.cible != null) { if (Math.abs(scrollY - vue.cible) < 110) return; vue.cible = null; } // la scène demandée reste affichée tant que le lecteur ne bouge pas vraiment
    const h = innerHeight, haut = mob() && !$('.cote').classList.contains('plie') ? $('.cote').offsetHeight : 0, y = haut + (h - haut) * .42;
    if (bloc.getBoundingClientRect().top < y) return vue.montrer(e.scenes.length - 1, false, true);
    let i = 0; secs.forEach((s, j) => { if (s.getBoundingClientRect().top < y) i = j; }); vue.montrer(i);
  };
  vue.def = () => { if (vue && !vue.att) { vue.att = 1; requestAnimationFrame(() => { if (vue) { vue.att = 0; if (!vue.saut) suivre(); } }); } };
  addEventListener('scroll', vue.def, {passive: true});
  const pl = $('#b-plie'), co = $('.cote'); pl.onclick = () => { const p = co.classList.toggle('plie'); pl.textContent = p ? 'Afficher la carte' : 'Replier la carte'; if (!p) { K.m.invalidateSize(); K.cadre(true); } };
  const i0 = Math.max(0, e.scenes.findIndex(s => s.id === scene)); vue.sansMarque = !scene; vue.montrer(i0, true); vue.sansMarque = false;
}
/* retient la scène lue et met l'adresse à jour sans ajouter d'étape au bouton Retour */
function marquer(s) {
  if (vue.sansMarque || clic) return; // un lien vient d'être choisi : ne pas changer l'adresse pendant le départ
  const v = etat.vus[vue.n] ||= [], i = s.i; if (!v.includes(i)) v.push(i); etat.der = s.id;
  if (etat.fil) { const j = etat.fil.s.indexOf(s.id); if (j >= 0) etat.fil.i = j; } garder();
  try { history.replaceState(null, '', '#' + s.id); ici = s.id; } catch {}
}
function versScene(id, vite) {
  const el = $('#s-' + id); if (!el) return; const e = SC.get(id), co = $('.cote'), haut = petit.matches && !co.classList.contains('plie') ? co.offsetHeight : 0;
  vue.saut = 1; clearTimeout(vue.fs); vue.montrer(e.i, vite); const y = Math.max(0, Math.min(el.getBoundingClientRect().top + scrollY - haut - (petit.matches ? 0 : 6), document.documentElement.scrollHeight - innerHeight)); vue.cible = y; scrollTo({top: y, behavior: vite || calme ? 'auto' : 'smooth'});
  const v = vue; vue.fs = setTimeout(() => { v.saut = 0; }, vite || calme ? 120 : 900);
  const t = $('#t-' + id); t.tabIndex = -1; t.focus({preventScroll: true});
}

/* ---------- barre du bas : scène en cours ou chemin suivi ---------- */
function barreScene() {
  const f = etat.fil;
  if (f) {
    const n = f.s.length, i = f.i ?? 0, ici_ = vue && vue.onglet === 'recit' && EP[vue.n].scenes[vue.actif], sur = ici_ && f.s[i] === ici_.id;
    const a = f.s[i - 1], b = sur || i < 0 ? f.s[i + 1] : f.s[Math.max(0, i)];
    barre.className = 'barre fil'; barre.hidden = false;
    barre.innerHTML = `<div class="avance"><i style="width:${((i + 1) / n * 100).toFixed(1)}%"></i></div><div class="large"><a href="#${a || ''}"${a ? '' : ' aria-disabled="true" tabindex="-1"'} aria-label="Étape précédente"><span aria-hidden="true">‹</span><span class="mot">\u00a0Précédente</span></a><p><small>${sur ? `Étape ${i + 1} sur ${n}` : plur(n, 'étape', 'étapes')}</small>${f.p ? '<span class="mot">Sur les pas de\u00a0: </span>' : ''}${ech(f.t)}</p><a href="#${b || ''}"${b ? '' : ' aria-disabled="true" tabindex="-1"'}>${sur || i < 0 ? 'Suivante' : 'Y revenir'}<span aria-hidden="true">\u00a0›</span></a><button type="button" data-quitter aria-label="Quitter ce chemin">×</button></div>`;
  } else if (vue && vue.onglet === 'recit' && vue.actif >= 0) {
    const S = EP[vue.n].scenes, i = vue.actif, s = S[i], a = S[i - 1], b = S[i + 1], suiv = EP[vue.n + 1];
    barre.className = 'barre scene'; barre.hidden = false;
    barre.innerHTML = `<div class="avance"><i style="width:${((vue.fin ? 1 : (i + 1) / (S.length + 1)) * 100).toFixed(1)}%"></i></div><div class="large"><a href="#${a ? a.id : ''}"${a ? '' : ' aria-disabled="true" tabindex="-1"'} aria-label="Scène précédente">‹</a><p><small>${vue.fin ? 'Fin de l’épisode' : `Scène ${i + 1} sur ${S.length}`}</small>${vue.fin ? 'Conclusion' : mk(s.t, 1)}</p><a href="#${b ? b.id : suiv ? suiv.id : 'chemins'}" aria-label="${b ? 'Scène suivante' : 'Épisode suivant'}">›</a></div>`;
  } else { barre.hidden = true; barre.innerHTML = ''; }
  document.body.classList.toggle('avec-barre', !barre.hidden && (barre.classList.contains('fil') || petit.matches));
}
function suivreFil(t, liste, pers) { etat.fil = {t, s: liste, i: 0, p: !!pers}; garder(); if (volet.open) volet.close(); aller(liste[0]); }

/* ---------- encadrés : source, mot expliqué, degré de certitude ---------- */
function encadre(bt, html, ou) {
  const ouvert = bt.getAttribute('aria-expanded') === 'true', zone = ou.nextElementSibling;
  if (zone && zone.classList.contains('enc')) zone.remove();
  const parent = ou.closest('.sc,.fin,.tete') || main; $$('[aria-expanded=true]', parent).forEach(b => { if (b.ou === ou) b.setAttribute('aria-expanded', 'false'); });
  if (ouvert) return;
  const d = document.createElement('div'); d.className = 'enc'; d.innerHTML = html + '<button type="button" class="fx" aria-label="Fermer">×</button>';
  ou.after(d); bt.ou = ou; bt.setAttribute('aria-expanded', 'true');
  $('.fx', d).onclick = () => { d.remove(); bt.setAttribute('aria-expanded', 'false'); bt.focus({preventScroll: true}); };
}

/* ---------- personnes ---------- */
const cartePers = p => `<li><a href="#personne-${p.k}"><b>${mk(p.n, 1)}</b><span>${mk(p.r, 1)}</span></a></li>`;
const suite = p => p.sc.length > 1 ? `<button type="button" class="bt" data-suivre="${p.k}">Suivre cette personne</button>` : '';
function ouvrirVolet(k) {
  const p = P.get(k); if (!p) return;
  volet.innerHTML = `<button type="button" class="fx" data-ferme aria-label="Fermer">×</button><h2 id="volet-t">${mk(p.n, 1)}</h2><p class="ro">${mk(p.r, 1)}${p.d ? `<br>${mk(p.d, 1)}` : ''}</p><p>${mk(p.x)}</p><div class="rang">${suite(p)}<a class="bt clair" href="${ech(p.u)}"${dehors(p.u)}>Lire le dossier</a></div><h3>Dans le récit</h3><ol class="etapes">${p.sc.map(s => SC.get(s)).map(s => `<li><a href="#${s.id}"><div><span>${ech(nomEp(s.e))} · ${mk(s.d, 1)}</span><b>${mk(s.t, 1)}</b></div></a></li>`).join('')}</ol><div class="srcs">Sources<ul>${p.s.map(x => `<li>${mk(x)}</li>`).join('')}</ul></div>`;
  volet.showModal(); volet.scrollTop = 0;
}
function personnes() {
  const G = [...GENS].sort((a, b) => a.pr - b.pr);
  main.innerHTML = `<section class="large bloc"><h1>Les personnes du récit</h1><p class="intro">${nombre(G.length)}\u00a0femmes et hommes, dans l’ordre où le récit les rencontre. Le mémorial porte ${nombre(1559)}\u00a0noms.</p><div class="fl2" style="grid-template-columns:minmax(0,520px)"><div><label for="f-gens">Chercher un nom, un métier ou une commune</label><input class="champ" id="f-gens" type="search" autocomplete="off"></div></div><ul class="gens" id="l-gens">${G.map(cartePers).join('')}</ul><p id="r-gens" role="status" style="margin-top:18px"></p></section>`;
  $('#f-gens').oninput = e => {
    const q = norme(e.target.value).split(' ').filter(Boolean), R = G.filter(p => q.every(m => p.idx.includes(m)));
    $('#l-gens').innerHTML = R.map(cartePers).join(''); $('#r-gens').innerHTML = R.length ? '' : `Aucune personne du récit ne correspond. <a href="#chercher" data-q="${ech(e.target.value)}">Chercher ce nom dans le mémorial</a>.`;
  };
}
/* points du récit sur une carte : les lieux trop proches à l'échelle choisie sont réunis, avec le nombre de scènes */
function semer(K, L_) {
  let zs = -9;
  K.semer = () => {
    const z = K.m.getZoom(); if (Math.abs(z - zs) < .2) return; zs = z;
    K.marques = K.marques.filter(o => !o.sem || (o.k.remove(), false)); const G = [];
    for (const x of L_) { const p = K.m.project([x.la, x.lo], z); let g = G.find(y => y.p.distanceTo(p) < 26); if (!g) G.push(g = {p, L: []}); g.L.push(x); }
    for (const g of G) {
      const freq = k => { const nb = new Map(); g.L.forEach(x => nb.set(x[k], (nb.get(x[k]) || 0) + 1)); return [...nb].sort((x, y) => y[1] - x[1])[0][0]; };
      const c = freq('c'); g.nom = new Set(g.L.map(x => x.n)).size > 1 ? c : g.L[0].n; g.t = g.L.find(x => x.n === c) || g.L.find(x => x.c === c); g.S = [...new Map(g.L.map(x => [x.s.id, x.s])).values()].sort((x, y) => x.o - y.o);
    }
    G.sort((x, y) => y.S.length - x.S.length).forEach((g, i) => {
      const n = g.S.length, h = `<b>${ech(g.nom)}</b><ul>${g.S.map(x => `<li><a href="#${x.id}">${mk(x.t, 1)}</a>, ${mk(x.d, 1)}</li>`).join('')}</ul>`;
      const o = marque(K, g.t.la, g.t.lo, g.nom, 'on', i, {bulle: h, nombre: n > 1 ? n : 0, titre: n > 1 ? `${g.nom}, ${n} scènes` : nu(g.S[0].t)}); o.sem = 1; o.opt = 1; o.sc = g.S.map(x => x.id);
    });
  };
  K.semer();
}
function petiteCarte(boite, L_, max = 10.8) {
  const K = creerCarte(boite), B = L.latLngBounds(L_.map(x => [x.la, x.lo]));
  K.cadre = v => bouger(K, B.getCenter(), Math.min(max, K.m.getBoundsZoom(B, false, L.point(Math.min(130, boite.offsetWidth * .28), 90))), v);
  reperes(K, L_.map(x => [x.la, x.lo])); K.cadre(true); semer(K, L_); placer(K); return K;
}
const lieuxDe = pl => pl.map(x => ({la: x[0], lo: x[1], n: x[2], s: SC.get(x[3]), c: x[4]}));
/* une étape survolée ou atteinte au clavier se signale sur la carte */
function signaler(ev) {
  const li = ev.target.closest && ev.target.closest('.etapes [data-s]'), id = li ? li.dataset.s : null;
  for (const K of cartes) for (const o of K.marques) if (o.sem) { const i = $('.pt', o.k.getElement()), oui = id && o.sc.includes(id); i && i.classList.toggle('vif', !!oui); if (o.et && oui) o.et.style.visibility = ''; }
}
document.addEventListener('pointerover', signaler); document.addEventListener('focusin', signaler);
function personne(k) {
  const p = P.get(k); if (!p) return perdu(); const S = p.sc.map(x => SC.get(x));
  main.innerHTML = `<article class="large bloc cotea"><div class="za"><p class="sur"><a href="#personnes">Les personnes du récit</a></p><h1>${mk(p.n, 1)}</h1><p class="ro">${mk(p.r, 1)}${p.d ? `. ${mk(p.d, 1)}` : ''}</p><p class="tx">${mk(p.x)}</p><div class="rang">${suite(p)}<a class="bt clair" href="${ech(p.u)}"${dehors(p.u)}>Lire le dossier</a></div></div>
  <div class="zb"><div class="boite" id="carte"></div><p class="leg">Les lieux du récit où cette personne intervient. Relief de la région, IGN.</p></div>
  <div class="zc"><h2 class="tt2">Dans le récit</h2><ol class="etapes">${S.map((s, i) => etape(s, '', S.length > 1 ? i + 1 : 0)).join('')}</ol><div class="srcs">Sources<ul>${p.s.map(x => `<li>${mk(x)}</li>`).join('')}</ul></div></div></article>`;
  petiteCarte($('#carte'), lieuxDe(p.pl), 10.2);
}

/* ---------- chemins de traverse ---------- */
function chemins() { main.innerHTML = `<section class="large bloc"><h1>Les chemins de traverse</h1><p class="intro">Un sujet ou un lieu se suit d’un épisode à l’autre, sans tout lire dans l’ordre.</p><h2 class="tt2">Par sujet</h2><ul class="fils" style="margin-bottom:34px">${FILS.filter(f => !f.lieu).map(carteFil).join('')}</ul><h2 class="tt2">Par lieu</h2><ul class="fils">${FILS.filter(f => f.lieu).map(carteFil).join('')}</ul></section>`; }
function chemin(k) {
  const f = F.get(k); if (!f) return perdu();
  main.innerHTML = `<article class="large bloc cotea"><div class="za"><p class="sur"><a href="#chemins">Les chemins de traverse</a></p><h1>${mk(f.t, 1)}</h1><p class="tx" style="margin-top:12px">${mk(f.x, 1)}</p><div class="rang"><button type="button" class="bt" data-fil="${f.k}">Suivre ce chemin, ${f.s.length}\u00a0étapes</button></div></div>
  <div class="zb"><div class="boite" id="carte"></div><p class="leg">Les lieux du chemin. Un chiffre indique plusieurs scènes au même endroit. Relief de la région, IGN.</p></div>
  <div class="zc"><h2 class="lu-seul">Les étapes</h2><ol class="etapes">${f.s.map((x, i) => etape(SC.get(x[0]), x[1], i + 1)).join('')}</ol></div></article>`;
  petiteCarte($('#carte'), lieuxDe(f.s.flatMap(x => x[2].map(y => [y[0], y[1], y[2], x[0], y[3]]))));
}

/* ---------- lieux : près de chez vous ---------- */
const km = (a, b, c, d) => { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
const cleCom = c => c[1] + '-' + norme(c[0]).replace(/ /g, '-');
const dist = d => d < .8 ? 'sur la commune' : `à ${nombre(Math.round(d))}\u00a0km`;
function brancherCommune(id, valeur) {
  const i = $('#' + id), l = $('#' + id + '-l'); let R = [], a = -1, C = null; if (valeur) i.value = valeur;
  const fermer = () => { l.hidden = true; i.setAttribute('aria-expanded', 'false'); i.removeAttribute('aria-activedescendant'); };
  const choisir = c => { if (!c) return; i.value = c[0]; fermer(); aller('pres-' + cleCom(c)); };
  const montrer = () => {
    const q = norme(i.value); a = -1; if (!q || !C) { R = []; return fermer(); }
    const deb = [], dans = []; for (const c of C) { const n = c.n ||= norme(c[0]); if (n.startsWith(q)) deb.push(c); else if (n.includes(q)) dans.push(c); }
    R = deb.sort((x, y) => x.n.length - y.n.length).concat(dans).slice(0, 8);
    l.innerHTML = R.length ? R.map((c, k) => `<li role="option" id="${id}-${k}" data-k="${k}" aria-selected="false">${ech(c[0])} <small>(${DEP[c[1]]})</small></li>`).join('') : '<li role="option" aria-disabled="true">Aucune commune de ce nom en Isère, dans la Drôme ou dans les Hautes-Alpes</li>';
    l.hidden = false; i.setAttribute('aria-expanded', 'true');
  };
  const aller_ = d => { if (!R.length) return; a = (a + d + R.length) % R.length; $$('li', l).forEach((x, k) => x.setAttribute('aria-selected', k === a)); i.setAttribute('aria-activedescendant', `${id}-${a}`); $$('li', l)[a].scrollIntoView({block: 'nearest'}); };
  i.onfocus = () => data('communes.json').then(c => { C = c; });
  i.oninput = () => data('communes.json').then(c => { C = c; montrer(); });
  i.onkeydown = e => { if (e.key === 'ArrowDown') { e.preventDefault(); l.hidden ? montrer() : aller_(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); aller_(-1); } else if (e.key === 'Enter') { e.preventDefault(); choisir(R[Math.max(0, a)]); } else if (e.key === 'Escape') fermer(); };
  i.onblur = () => setTimeout(fermer, 180);
  l.onmousedown = e => { const t = e.target.closest('[data-k]'); if (t) { e.preventDefault(); choisir(R[+t.dataset.k]); } };
}
let rayon = 10;
const entete = c => `<div class="fl2"><div><label for="com-l">Votre commune</label>${combo('com-l', 'Par exemple\u00a0: Vizille')}</div><div><label for="ray">Jusqu’à</label><select class="champ" id="ray">${[5, 10, 20].map(r => `<option value="${r}"${r === rayon ? ' selected' : ''}>${r}\u00a0kilomètres</option>`).join('')}</select></div></div><ul class="puces">${[['38-vizille', 'Vizille'], ['05-gap', 'Gap'], ['26-romans-sur-isere', 'Romans-sur-Isère'], ['05-briancon', 'Briançon'], ['38-la-mure', 'La Mure'], ['26-dieulefit', 'Dieulefit'], ['26-vassieux-en-vercors', 'Vassieux-en-Vercors']].map(x => `<li><a href="#pres-${x[0]}">${x[1]}</a></li>`).join('')}</ul>`;
function lieux() {
  main.innerHTML = `<section class="large bloc"><h1>Près de chez vous</h1><p class="intro">Choisissez une commune de l’Isère, de la Drôme ou des Hautes-Alpes pour connaître les événements survenus dans ses environs.</p>${entete()}</section>
  <section class="large bloc cotea tous"><div class="za"><h2>Tous les lieux du récit</h2><p class="intro" style="margin-bottom:0">Chaque point rouge ouvre la liste des scènes qui s’y passent. Un chiffre indique leur nombre.</p></div>
  <div class="zb"><div class="boite" id="carte"></div><p class="leg">Relief de la région, IGN.</p></div><div class="zc"><h3 style="font-size:24px;margin-top:8px">Trois chemins par lieu</h3><ul class="fils">${FILS.filter(f => f.lieu).map(carteFil).join('')}</ul></div></section>`;
  brancherCommune('com-l'); $('#ray').onchange = e => { rayon = +e.target.value; };
  petiteCarte($('#carte'), [...SC.values()].flatMap(s => s.lx.map(x => ({la: x[0], lo: x[1], n: x[2], s, c: x[3]}))));
}
async function pres(cle) {
  main.innerHTML = `<section class="large bloc"><h1>Près de chez vous</h1><p role="status">La recherche est en cours…</p></section>`;
  const [C, FI, ME] = await Promise.all(['communes.json', 'fiches.json', 'memorial.json'].map(data)), c = C.find(x => cleCom(x) === cle); if (!c) return perdu();
  if (ici !== 'pres-' + cle) return;
  const [nom, dep, la, lo] = c, S = [], G = [], M = new Map();
  for (const s of SC.values()) { const [d, n] = s.lx.map(p => [km(la, lo, p[0], p[1]), p[2]]).sort((a, b) => a[0] - b[0])[0]; if (d <= rayon) S.push([d, s, n]); }
  for (const f of FI) { const d = km(la, lo, f.la, f.lo); if (d <= rayon) G.push([d, f]); }
  let morts = 0; for (const v of ME) { if (v.la == null) continue; const d = km(la, lo, v.la, v.lo); if (d > rayon) continue; morts++; const k = v.c + '|' + v.l; if (!M.has(k)) M.set(k, {d, c: v.c, l: v.l, la: v.la, lo: v.lo, n: []}); M.get(k).n.push(v); }
  const ML = [...M.values()].sort((a, b) => a.d - b.d); G.sort((a, b) => a[0] - b[0]); S.sort((a, b) => a[1].o - b[1].o);
  const jour = d => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(d); return m ? new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString('fr-FR', {day: 'numeric', month: 'long', year: 'numeric'}).replace(/^1 /, '1er ') : d; };
  const plus = (L_, f, n, k) => `${L_.slice(0, n).map(f).join('')}${L_.length > n ? `<li data-reste="${k}"><button type="button" class="bt clair" style="margin:12px 0">Voir les ${nombre(L_.length - n)} autres</button></li>` : ''}`;
  const fS = ([d, s, n]) => `<li><a class="l" href="#${s.id}">${img(s.img, 1)}<div><span>${ech(nomEp(s.e))} · ${mk(s.d, 1)}</span><b>${mk(s.t, 1)}</b><span>${ech(n)}, ${dist(d)}</span></div></a></li>`;
  const fG = ([d, f]) => `<li><details><summary>${mk(f.n, 1)} <span>${mk(f.c, 1)}${f.p ? `, ${mk(f.p, 1)}` : ''}, ${dist(d)}</span></summary><div>${f.r ? `<p><b>${mk(f.r, 1)}</b>${f.h ? `, ${mk(f.h, 1)}` : ''}</p>` : ''}<p>${mk(f.x, 1)}</p><p class="srcs">Source\u00a0: ${mk(f.s, 1)}</p></div></details></li>`;
  const fM = m => `<li><details><summary>${mk(m.c, 1)}, ${mk(m.l, 1)} <span>${plur(m.n.length, 'nom', 'noms')}, ${dist(m.d)}</span></summary><div><ul>${m.n.map(v => `<li><b>${ech(v.n)}</b>, ${mk(jour(v.d), 1)}. ${mk(v.s, 1)}</li>`).join('')}</ul></div></details></li>`;
  main.innerHTML = `<section class="large bloc"><h1>Autour de ${ech(nom)}</h1><p class="intro">${DEP[dep]}. Dans un rayon de ${rayon}\u00a0kilomètres\u00a0: ${plur(S.length, 'scène du récit', 'scènes du récit')}, ${plur(G.length, 'lieu ou groupe', 'lieux et groupes')}, ${plur(morts, 'nom au mémorial', 'noms au mémorial')}.</p>${entete()}
  <div class="pres"><div class="txt">
    <h2 class="tt2">Dans le récit <span class="compte">${S.length}</span></h2>${S.length ? `<ul class="res">${plus(S, fS, 8, 'S')}</ul>` : `<p class="avis" style="margin-top:12px">Le récit ne passe pas par ici. ${rayon < 20 ? 'Élargir la recherche à vingt kilomètres peut aider.' : 'Les lieux et les noms ci-dessous viennent de la carte et du mémorial.'}</p>`}
    <h2 class="tt2">Lieux et groupes <span class="compte">${G.length}</span></h2>${G.length ? `<ul class="res">${plus(G, fG, 10, 'G')}</ul>` : '<p style="margin:8px 0 26px">Aucune fiche dans ce rayon.</p>'}
    <h2 class="tt2">Au mémorial <span class="compte">${nombre(morts)}</span></h2>${dep === '38' ? '' : '<p class="avis" style="margin-top:12px">Le mémorial a été établi pour l’Isère et le Vercors. Il ne porte pas encore la plupart des morts de la Drôme et des Hautes-Alpes. Un nombre faible ne veut donc pas dire qu’il ne s’est rien passé.</p>'}${ML.length ? `<ul class="res">${plus(ML, fM, 10, 'M')}</ul>` : '<p style="margin:8px 0 26px">Aucun nom dans ce rayon.</p>'}
    <p><a href="memorial.html">Ouvrir le mémorial complet</a></p></div>
  <div class="crt"><div class="boite" id="carte"></div><p class="leg" style="margin-top:10px">En rouge, le récit. Les ronds bruns sont les lieux et les groupes, les carrés noirs les lieux du mémorial.</p></div></div></section>`;
  brancherCommune('com-l', nom); $('#ray').onchange = e => { rayon = +e.target.value; pres(cle); };
  $$('[data-reste]', main).forEach(x => { x.firstChild.onclick = () => { const [L_, f, n] = {S: [S, fS, 8], G: [G, fG, 10], M: [ML, fM, 10]}[x.dataset.reste]; x.insertAdjacentHTML('beforebegin', L_.slice(n).map(f).join('')); const p = x.previousElementSibling; x.remove(); }; });
  const K = creerCarte($('#carte')); L.circle([la, lo], {radius: rayon * 1000, color: '#9e2a23', weight: 1.5, fillOpacity: .05, interactive: false}).addTo(K.m);
  const vus = new Map(), put = (a, b, g, n, h) => { const k = a.toFixed(3) + b.toFixed(3), r = {gr: 1, me: 2}; let o = vus.get(k); if (!o) vus.set(k, o = {a, b, g, n, h: []}); if (r[g] < r[o.g]) { o.g = g; o.n = n; } o.h.push(h); };
  const R_ = S.flatMap(([d, s]) => s.lx.filter(p => km(la, lo, p[0], p[1]) <= rayon).map(p => ({la: p[0], lo: p[1], n: p[2], s, c: p[3]})));
  G.forEach(([d, f]) => put(f.la, f.lo, 'gr', '', `<li>${mk(f.n, 1)}, ${mk(f.c, 1)}</li>`)); ML.forEach(m => put(m.la, m.lo, 'me', '', `<li>Mémorial\u00a0: ${plur(m.n.length, 'nom', 'noms')}, ${mk(m.l, 1)}</li>`));
  for (const o of vus.values()) marque(K, o.a, o.b, '', o.g, 200, {bulle: `<ul>${o.h.slice(0, 7).join('')}${o.h.length > 7 ? `<li>et ${o.h.length - 7} autres</li>` : ''}</ul>`});
  reperes(K, R_.map(x => [x.la, x.lo]));
  const B = L.latLng(la, lo).toBounds(rayon * 2000); K.cadre = v => bouger(K, L.latLng(la, lo), K.m.getBoundsZoom(B, false, L.point(16, 16)), v); K.cadre(true); semer(K, R_); placer(K);
}

/* ---------- dossiers, mots, à propos ---------- */
function dossiers() {
  const c = d => `<li><img src="${ech(d.v)}" alt="" loading="lazy"><div><h3>${mk(d.t, 1)}</h3><p>${mk(d.x, 1)}</p>${d.e.length ? `<small>Cité dans ${d.e.length > 1 ? 'les épisodes' : d.e[0] ? 'l’épisode' : 'l’ouverture'} ${d.e.map(n => `<a href="#approfondir-${n}">${n || 'd’ouverture'}</a>`).join(', ').replace(/, ([^,]*)$/, ' et $1')}</small>`.replace('l’ouverture <a href="#approfondir-0">d’ouverture</a>', '<a href="#approfondir-0">l’ouverture</a>').replace(/les épisodes <a href="#approfondir-0">d’ouverture<\/a>(, | et )/, (m, s) => `<a href="#approfondir-0">l’ouverture</a>${s}`) : ''}<a class="v" href="${ech(d.u)}"${dehors(d.u)}>Lire le dossier</a></div></li>`;
  main.innerHTML = `<section class="large bloc"><h1>Les dossiers</h1><p class="intro">Le récit donne le fil. Les chapitres, les cartes en relief et le mémorial gardent le détail.</p><h2 class="tt2">La Résistance dans le Dauphiné</h2><ul class="dos">${DOS.filter(d => d.s === 'resistance').map(c).join('')}</ul>
  <h2 class="tt2">Les combats de la frontière</h2><ul class="dos">${DOS.filter(d => d.s === 'maginot').map(c).join('')}</ul>
  <h2 class="tt2">Les outils de recherche</h2><ul class="cases"><li><h3>La carte interactive</h3><p>Dix territoires, 285\u00a0fiches et tous les lieux du mémorial.</p><a class="v" href="carte.html">Ouvrir la carte</a></li><li><h3>Le mémorial</h3><p>${nombre(1559)}\u00a0noms, avec le lieu, la date et la source. Les morts en déportation y manquent presque tous.</p><a class="v" href="memorial.html">Ouvrir le mémorial</a></li><li><h3>Vu du ciel</h3><p>Les villages détruits puis rebâtis, sur les photographies aériennes de 1944 à 1951.</p><a class="v" href="vu-du-ciel.html">Comparer les vues</a></li><li><h3>Les sources</h3><p>Les livres, les archives et les sites consultés.</p><a class="v" href="sources.html">Voir les sources</a></li><li><h3>La vue d’ensemble</h3><p>Tous les dossiers réunis sur une seule page, avec leurs photographies.</p><a class="v" href="documentation.html">Ouvrir la page</a></li></ul></section>`;
}
function mots(k) {
  main.innerHTML = `<section class="large bloc"><h1>Les mots du sujet</h1><p class="intro">${nombre(MOTS.length)}\u00a0mots que le récit explique aussi au passage.</p><div class="lex">${MOTS.map(m => `<div id="m-${m.k}"${m.k === k ? ' class="ici"' : ''}><h2>${mk(m.n, 1)}</h2><p>${mk(m.x, 1)}</p>${m.sc.length ? `<p class="srcs">Dans le récit\u00a0: ${m.sc.map(s => `<a href="#${s}">${mk(SC.get(s).t, 1)}</a>`).join(', ')}</p>` : ''}</div>`).join('')}</div></section>`;
  if (k && $('#m-' + k)) requestAnimationFrame(() => $('#m-' + k).scrollIntoView({block: 'center'}));
}
function apropos() {
  main.innerHTML = `<section class="large bloc"><h1>À propos</h1><p class="intro">Ce récit conduit le visiteur dans l’histoire de la Résistance en Isère, dans la Drôme et dans les Hautes-Alpes. Les chapitres, la carte et le mémorial se consultent à part, dans la rubrique «\u00a0Les dossiers\u00a0».</p><div class="deux">
  <div><h2>Trois façons de lire</h2><ul><li><b>Le récit.</b> Chaque épisode part d’une question et y répond en quelques scènes. La carte se déplace avec le texte.</li><li><b>Pour approfondir.</b> Les chapitres, la carte et le mémorial gardent toutes les informations spécialisées.</li><li><b>Les sources.</b> Chaque fait porte la sienne. Le dernier onglet d’un épisode sépare les faits établis, les points à vérifier et les questions discutées.</li></ul></div>
  <div><h2>Le sens des mentions</h2><dl>${Object.entries(STATUT).map(([k, v]) => `<dt>${pastille(k)}</dt><dd>${v[1]}</dd>`).join('')}</dl></div>
  <div><h2>La règle suivie</h2><p>Le récit n’invente aucun dialogue, aucune pensée et aucune scène. Tout fait rapporté s’appuie sur une source.</p><p>Quand les auteurs ne sont pas d’accord, la version d’Olivier Wieviorka, <em>Histoire de la Résistance, 1940-1945</em>, est donnée en premier. Un nombre local différent n’est gardé que s’il repose sur une pièce d’archives ou sur un décompte des personnes. Le texte le signale alors.</p></div>
  <div><h2>Les limites du récit</h2><ul><li>Le mémorial a été établi pour l’Isère et le Vercors. La plupart des morts de la Drôme et des Hautes-Alpes n’y figurent pas encore.</li><li>Plus de 1\u00a0500\u00a0personnes des trois départements moururent en déportation. Le mémorial n’en nomme encore que quinze. <a href="prisons-camps-deportations.html#bilan">Voir le compte par département</a>.</li><li>Les Hautes-Alpes sont racontées d’après des notices et des travaux publiés. Les archives du département n’ont pas été consultées.</li><li>Les combats de la frontière, en juin\u00a01940, ont <a href="https://mich59139.github.io/ligne-maginot-alpes/" target="_blank" rel="noopener">leur propre site</a>.</li></ul></div>
  <div><h2>Les fonds de carte</h2><p>Le relief, la carte au 1/50\u00a0000 dressée vers 1950 et les photographies aériennes prises entre 1950 et 1965 viennent de l’IGN, sous Licence ouverte. Ces vues sont plus récentes que les faits racontés\u00a0: des rues et des routes ont pu changer entre-temps.</p></div>
  <div><h2>Les photographies</h2><p>L’auteur et la licence sont indiqués sous chaque image. Plusieurs clichés montrent un lieu avant la guerre ou aujourd’hui. La légende le précise.</p></div>
  <div><h2>L’auteur</h2><p>Ce site est un travail de Michel Thuillier, membre des Amis de l’Histoire du Pays Vizillois. Le projet n’est pas commercial. <a href="contact.html">Signaler un document ou une erreur</a>.</p></div>
  </div></section>`;
}
function perdu() { main.innerHTML = `<section class="large bloc"><h1>Cette page n’existe pas</h1><p class="intro">L’adresse est incomplète ou le contenu a changé de place.</p><p><a class="bt" href="#histoire">Ouvrir le sommaire du récit</a></p></section>`; }

/* ---------- recherche ---------- */
let requete = '';
function chercher() {
  main.innerHTML = `<section class="large bloc"><h1>Chercher</h1><div style="max-width:640px;margin:14px 0 8px"><label class="lab" for="ch-p">Un nom, une commune, une organisation ou un mot</label><input class="champ" id="ch-p" type="search" autocomplete="off" value="${ech(requete)}"></div><div id="rep"></div></section>`;
  const i = $('#ch-p'); let t; i.oninput = () => { requete = i.value; clearTimeout(t); t = setTimeout(reponses, 160); }; reponses(); if (!tactile) i.focus({preventScroll: true});
}
async function reponses() {
  const z = $('#rep'); if (!z) return; const Q = norme(requete).split(' ').filter(m => m.length > 1 || /\d/.test(m));
  if (!Q.length) { z.innerHTML = `<p style="margin-top:18px">Quelques départs possibles</p><ul class="puces">${['Vizille', 'maquis', 'Paul Héraud', 'parachutage', 'Gap', 'tirailleurs', 'grève', 'Justes'].map(x => `<li><button type="button" data-essai="${x}">${x}</button></li>`).join('')}</ul>`; return; }
  const q0 = requete, [C, FI, ME] = await Promise.all(['communes.json', 'fiches.json', 'memorial.json'].map(data)); if (q0 !== requete || !$('#rep')) return;
  const mot = (txt, m) => { let p = -1; do { p = txt.indexOf(m, p + 1); } while (p > 0 && txt[p - 1] !== ' '); return p; };
  const va = txt => Q.every(m => mot(txt, m) >= 0);
  const note = (titre, corps) => va(titre) ? 3 : va(titre + ' ' + corps) ? 1 : 0;
  const tri = (L_, f) => L_.map(x => [f(x), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  const gens = tri(GENS, p => note(p.idn, p.idx)), sc = tri([...SC.values()], s => note(s.idt, s.idx)), mo = tri(MOTS, m => note(norme(m.n), norme(m.x))), fi = tri(FILS, f => note(norme(f.t), norme(f.x))), dos = tri(DOS, d => note(norme(d.t), norme(d.x)));
  const com = C.filter(c => va(c.n ||= norme(c[0]))).sort((a, b) => (b.n === Q.join(' ')) - (a.n === Q.join(' ')) || a.n.length - b.n.length), me = ME.filter(v => va(v.i ||= norme(v.n + ' ' + v.c + ' ' + v.l))), gr = FI.filter(f => va(f.i ||= norme([f.n, f.o, f.c, f.l, f.r, f.h].join(' '))));
  const surl = t => { let h = ech(t); const b = norme; return h.replace(/[\wÀ-ÿœŒł’-]+/g, w => Q.some(m => b(w).split(' ').some(x => x.startsWith(m))) ? `<mark>${w}</mark>` : w); };
  const extrait = s => { const T = s.p.map(nu).join(' '), P_ = T.split(/(?<=[.!?»])\s+(?=[A-ZÀ-Ý«])/), x = P_.find(p => Q.some(m => mot(norme(p), m) >= 0)) || P_[0]; return surl(x.length > 230 ? x.slice(0, 225).replace(/\s\S*$/, '') + '…' : x); };
  const bloc = (t, L_, f, n, cl = 'res') => L_.length ? `<h2 class="tt2" style="margin-top:26px">${t} <span class="compte">${nombre(L_.length)}</span></h2><ul class="${cl}">${L_.slice(0, n).map(f).join('')}</ul>${L_.length > n ? `<p class="srcs">Les ${n} premiers résultats sont affichés. Un mot de plus réduit la liste.</p>` : ''}` : '';
  const h = bloc('Les communes', com, c => `<li><a href="#pres-${cleCom(c)}">${ech(c[0])}</a></li>`, 8, 'puces') + bloc('Les personnes du récit', gens, cartePers, 12, 'gens') +
    bloc('Les scènes', sc, s => `<li><a class="l" href="#${s.id}">${img(s.img, 1)}<div><span>${ech(nomEp(s.e))} · ${mk(s.d, 1)}</span><b>${mk(s.t, 1)}</b><span>${extrait(s)}</span></div></a></li>`, 12) +
    bloc('Les mots', mo, m => `<li><a href="#mot-${m.k}">${mk(m.n, 1)}</a></li>`, 8, 'puces') + bloc('Les chemins de traverse', fi, f => `<li><a href="#chemin-${f.k}">${mk(f.t, 1)}</a></li>`, 9, 'puces') +
    bloc('Les dossiers', dos, d => `<li><a href="${ech(d.u)}"${dehors(d.u)}>${mk(d.t, 1)}</a></li>`, 8, 'puces') +
    bloc('Les lieux et les groupes', gr, f => `<li><details><summary>${mk(f.n, 1)} <span>${mk(f.c, 1)}${f.p ? `, ${mk(f.p, 1)}` : ''}</span></summary><div><p>${mk(f.x, 1)}</p><p class="srcs">Source\u00a0: ${mk(f.s, 1)}</p></div></details></li>`, 12) +
    bloc('Le mémorial', me, v => `<li style="padding:9px 0"><b>${surl(v.n)}</b>, ${surl(v.c)}, ${surl(v.l)}<span>${mk(v.s, 1)}</span></li>`, 20);
  z.innerHTML = h ? `<p role="status" class="lu-seul">Résultats affichés</p>${h}${me.length ? `<p style="margin-top:14px"><a href="memorial.html">Ouvrir le mémorial complet</a></p>` : ''}` : `<p role="status" class="avis" style="margin-top:20px">Aucun résultat pour «\u00a0${ech(requete.trim())}\u00a0». Essayez un seul mot, un nom de famille ou une commune voisine.</p>`;
}

/* ---------- adresses ---------- */
let ici = null, clic = false; const hauts = new Map();
const aller = h => { clic = true; if (location.hash.slice(1) === h) route(); else location.hash = h; };
function titre(t) { document.title = t ? `${t}, Dauphiné 1940-1944` : 'Dauphiné 1940-1944 : la Résistance, la répression et la Libération'; }
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'accueil', avant = ici, parClic = clic; clic = false;
  if (volet.open) volet.close(); $('#menu').classList.remove('ouvert'); $('#b-menu').setAttribute('aria-expanded', 'false');
  const s = SC.get(h), e = EP.find(x => x.id === h), t = /^(approfondir|sources)-(\d)$/.exec(h);
  const rub = s || e || t || ['accueil', 'histoire', 'chemins'].includes(h) || h.startsWith('chemin') ? 'histoire' : /^(lieux|pres-)/.test(h) ? 'lieux' : /^personne/.test(h) ? 'personnes' : h === 'dossiers' ? 'dossiers' : /^(a-propos|mot)/.test(h) ? 'a-propos' : '';
  $$('.mn a').forEach(a => { if (a.dataset.r === rub && h !== 'accueil') a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  ici = h; let focus = true, haut = parClic || avant === null ? 0 : hauts.get(h) || 0;
  if (s) {
    const meme = vue && vue.n === s.e.n && vue.onglet === 'recit'; if (!meme) episode(s.e.n, 'recit', s.id);
    titre(nu(s.t)); barreScene(); return requestAnimationFrame(() => versScene(s.id, !meme));
  }
  if (e || t) {
    const n = e ? e.n : +t[2], o = e ? 'recit' : t[1], meme = vue && vue.n === n; episode(n, o); titre(`${nu(EP[n].titre)}${o === 'recit' ? '' : o === 'sources' ? ', sources' : ', pour approfondir'}`); barreScene();
    if (meme) { const y = $('#onglets').getBoundingClientRect().top + scrollY; if (scrollY > y || o !== 'recit') scrollTo(0, y); $('#o-' + o).focus({preventScroll: true}); return; }
    scrollTo(0, haut); return main.focus({preventScroll: true});
  }
  finirVue();
  if (h === 'accueil') { accueil(); titre(''); }
  else if (h === 'histoire') { histoire(); titre('Le sommaire du récit'); }
  else if (h === 'lieux') { lieux(); titre('Près de chez vous'); }
  else if (h.startsWith('pres-')) { pres(h.slice(5)).catch(panne); titre('Près de chez vous'); }
  else if (h === 'personnes') { personnes(); titre('Les personnes du récit'); }
  else if (h.startsWith('personne-')) { personne(h.slice(9)); titre(nu(P.get(h.slice(9))?.n || '')); }
  else if (h === 'dossiers') { dossiers(); titre('Les dossiers'); }
  else if (h === 'chemins') { chemins(); titre('Les chemins de traverse'); }
  else if (h.startsWith('chemin-')) { chemin(h.slice(7)); titre(nu(F.get(h.slice(7))?.t || '')); }
  else if (h === 'mots') { mots(); titre('Les mots du sujet'); }
  else if (h.startsWith('mot-')) { mots(h.slice(4)); titre('Les mots du sujet'); haut = null; }
  else if (h === 'chercher') { chercher(); titre('Chercher'); focus = tactile; }
  else if (h === 'a-propos') { apropos(); titre('À propos'); }
  else { perdu(); titre('Page introuvable'); }
  barreScene(); if (haut !== null) scrollTo(0, haut); if (focus && avant !== null) main.focus({preventScroll: true});
}
function panne() { main.innerHTML = `<section class="large bloc"><h1>Les données n’ont pas pu être chargées</h1><p>Rechargez la page. Si le message revient, la connexion est peut-être coupée.</p></section>`; }

/* ---------- gestes communs ---------- */
document.addEventListener('click', ev => {
  const c = s => ev.target.closest(s); let b;
  if ((b = c('[data-saut]'))) { ev.preventDefault(); main.focus(); return; }
  const nouvel = ev.ctrlKey || ev.metaKey || ev.shiftKey;
  if ((b = c('.def')) && !nouvel) { ev.preventDefault(); const d = D.get(b.dataset.d); return encadre(b, `<b>${mk(d.n, 1)}</b><p>${mk(d.x, 1)}</p>`, b.closest('p')); }
  if ((b = c('.nom')) && !nouvel) { ev.preventDefault(); return ouvrirVolet(b.dataset.p); }
  if ((b = c('a[href^="#"]')) && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey) {
    clic = true; if (ici) hauts.set(ici, scrollY); if (b.dataset.q) requete = b.dataset.q; if ('debut' in b.dataset) { etat.der = null; garder(); }
    if (b.getAttribute('href').slice(1) === location.hash.slice(1)) { ev.preventDefault(); route(); } return;
  }
  if ((b = c('.n'))) { const n = +b.dataset.n; return encadre(b, `<b>Source ${n}</b><p>${mk(EP[vue.n].notes[n - 1])}</p>`, b.closest('p')); }
  if ((b = c('button.st'))) { const k = b.dataset.st; return encadre(b, `<b>${STATUT[k][0]}</b><p>${STATUT[k][1]}</p><p><a href="#sources-${vue.n}">Voir le certain et l’incertain dans cet épisode</a></p>`, b.parentElement); }
  if ((b = c('.src'))) { const s = SC.get(b.dataset.src), N = [...new Set(s.p.flatMap(p => [...p.matchAll(/\[\^(\d+)\]/g)].map(m => +m[1])))].sort((x, y) => x - y); return encadre(b, `<b>Sources de la scène</b><ol style="list-style:none;padding:0">${N.map(n => `<li><b style="display:inline;font:700 16px var(--texte);color:var(--rouge)">${n}.</b> ${mk(s.e.notes[n - 1])}</li>`).join('')}</ol>`, b.parentElement); }
  if ((b = c('[data-suivre]'))) { const p = P.get(b.dataset.suivre); return suivreFil(nu(p.n), p.sc, 1); }
  if ((b = c('[data-fil]'))) { const f = F.get(b.dataset.fil); return suivreFil(nu(f.t), f.s.map(x => x[0])); }
  if (c('[data-quitter]')) { etat.fil = null; garder(); return barreScene(); }
  if (c('[data-ferme]') || ev.target === volet) return volet.close();
  if (c('[data-hasard]')) { const T = [...SC.keys()]; return aller(T[Math.floor(Math.random() * T.length)]); }
  if ((b = c('[data-essai]'))) { requete = b.dataset.essai; $('#ch-p').value = requete; return reponses(); }
  if ((b = c('#b-menu'))) { const o = $('#menu').classList.toggle('ouvert'); b.setAttribute('aria-expanded', o); }
});
document.addEventListener('submit', ev => { const f = ev.target.closest('[data-cherche]'); if (!f) return; ev.preventDefault(); requete = $('input', f).value; aller('chercher'); });
/* onglets au clavier */
document.addEventListener('keydown', ev => { const o = ev.target.closest && ev.target.closest('[role=tab]'); if (!o || !/^Arrow(Left|Right)$/.test(ev.key)) return; const T = $$('[role=tab]'), i = (T.indexOf(o) + (ev.key === 'ArrowRight' ? 1 : T.length - 1)) % T.length; ev.preventDefault(); aller(T[i].getAttribute('href').slice(1)); });
petit.addEventListener('change', () => { barreScene(); if (vue && vue.K) { vue.K.m.invalidateSize(); vue.K.cadre(true); } });
addEventListener('hashchange', () => { if (EP.length) route(); });
try { history.scrollRestoration = 'manual'; } catch {}

/* ---------- départ ---------- */
let ACC = null;
Promise.all(['episodes.json', 'personnes.json', 'mots.json', 'chemins.json', 'dossiers.json', 'accueil.json'].map(lire)).then(R => {
  [EP, GENS, MOTS, FILS, DOS] = R; ACC = R[5].accueil; let o = 0;
  for (const e of EP) e.scenes.forEach((s, i) => { s.e = e; s.i = i; s.o = o++; s.idt = norme(nu(s.t) + ' ' + s.l); s.idx = norme(s.p.map(nu).join(' ') + ' ' + s.d + ' ' + [...s.pts, ...s.lx].map(p => p[2]).join(' ')); SC.set(s.id, s); });
  for (const p of GENS) { p.idn = norme(p.n); p.idx = norme([p.n, p.r, p.d, nu(p.x)].join(' ')); p.pr = Math.min(...p.sc.map(s => SC.get(s).o)); P.set(p.k, p); }
  MOTS.forEach(m => D.set(m.k, m)); FILS.forEach(f => F.set(f.k, f));
  if (etat.fil && !etat.fil.s.every(s => SC.has(s))) etat.fil = null; if (etat.der && !SC.has(etat.der)) etat.der = null;
  route();
}).catch(e => { console.error(e); panne(); });
}
