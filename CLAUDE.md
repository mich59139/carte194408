# Dauphiné 1940-1944 : organisation du site

Site de Michel Thuillier, publié par GitHub Pages. Répondre en français. Rien n'est mis en ligne sans son accord.

- `index.html` : le récit, qui sert d'accueil (une ouverture et neuf épisodes). Programme, données, images, fonds de carte et polices : dossier `recit/`. Une scène s'ouvre par son adresse, par exemple `index.html#e8-vizille`. Les anciens liens `#parcours=…` et `#theme=…` y sont renvoyés vers la carte.
- `documentation.html` : l'ancien accueil, devenu la vue d'ensemble des dossiers.
- `carte.html` : la carte interactive (elle occupait auparavant `index.html`). Styles et parcours : `css/accueil.css`, `js/accueil.js`.
- `chapitres.html`, `vizille.html`, `mouvements-et-reseaux.html`, `prisons-camps-deportations.html`, `combattants-etrangers.html`, `femmes-dans-la-resistance.html`, `refuges-et-sauvetage.html`, `resistance-civile-et-ouvriere.html`, `missions-alliees-et-parachutages.html`, `drome.html`, `vercors-juillet-1944.html` : les chapitres.
- `vercors-juillet-1944.html` : l'assaut de juillet 1944 sur un relief en trois dimensions. Programmes : `js/relief.js`, `js/relief-moteur.js`. Relief et images : `relief/vercors/`. La page est rangée dans un cadre à part (`#relief`), avec ses propres styles. Les nombres de l'onglet « Les victimes » viennent de `data/victimes.csv` au 28 décembre 2026, sans les personnes mortes en déportation, qui y portent la date de leur arrestation. Ils sont à recalculer si ce fichier change. Les planeurs y sont des points fixes, placés d'après deux cartes. Chaque étape du récit est une vue fixe, avec ses flèches dessinées en entier (`fleches` dans les données de la page). Une seule image évoque les planeurs, la photographie de la carcasse de Vassieux (`photos/dfs.webp`). Un lien direct s'écrit `vercors-juillet-1944.html#pres`. L'accueil porte une carte large vers cette page, avec la même photographie.
- `vu-du-ciel.html` : les photographies aériennes de l'IGN à comparer. Styles et curseurs : `css/ciel.css`, `js/ciel.js`, aussi chargés par l'accueil. Images : `photos/ciel/`. Un lien direct vers un lieu s'écrit `vu-du-ciel.html#ciel-vassieux`.
- `contact.html` : formulaire Tally intégré (numéro Z9Jx9B, compte de Michel) et mentions légales. Styles : `css/contact.css`. Aucune adresse électronique ne doit figurer dans les pages.
- `memorial.html`, `sources.html` : la recherche des noms, les sources.
- `css/site.css`, `js/site.js` : communs à toutes les pages, sauf la carte. `js/vizille.js` : la carte du chapitre sur Vizille.
- `css/menu.css`, `js/menu.js`, `photos/menu/` : le menu principal, commun à toutes les pages et à la carte. Un chapitre nouveau s'ajoute aussi au volet « Chapitres » du menu, dans chaque page.
- `photos/`, `tuiles/` : les images et le fond de carte ancien du chapitre sur Vizille.

## Données

- `data/victimes.csv` et `data/resistance_dauphine_1940_1944.csv` alimentent la carte, le mémorial et les nombres affichés dans `documentation.html`. Le récit a sa propre copie des noms (`recit/donnees/memorial.json`), à refaire si ces fichiers changent.
- Morts en déportation : `victimes.csv` n'en nomme que quinze, alors que les relevés publiés en comptent plus de 1 500 pour les trois départements (tableau `#bilan` de `prisons-camps-deportations.html`). Les pages donnent toujours ce minimum à côté du nombre des noms. Quand des noms s'ajoutent, corriger « quinze » dans ce chapitre et dans `recit/` ainsi que « sept » dans `vercors-juillet-1944.html`.
- Dans `carte.html`, `EMBEDDED_CSV` doit rester identique à `data/victimes.csv` et tout lieu nouveau doit figurer dans `COORDS_RAW`.
- Une commune nouvelle s'ajoute aussi à `js/territoires.js`, pour le filtre du mémorial.

## Rédaction

Pas d'animation (décision de Michel, 2 janvier 2027) : ni vol, ni tir, ni pluie, ni flèche qui avance. Une image ne bouge que sous la main du visiteur. Seules les cartes qui suivent le récit se déplacent avec sa lecture.

Phrases complètes et sobres. Pas de tiret long dans les textes des pages, pas de virgule devant « et », pas de « on ». Chaque fait porte sa source ; un désaccord entre sources est signalé.
