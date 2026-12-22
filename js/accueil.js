// Accueil et parcours guidés. Ce fichier s'ajoute à la carte (index.html) et n'en modifie pas les données.
// Les textes des étapes résument les fiches de data/resistance_dauphine_1940_1944.csv ; les noms viennent de data/victimes.csv.
// Une étape : l = position, z = zoom, f = fiche à ouvrir (thème + début de la clé ou identifiant), v = [[commune, début du lieu-dit, dates]].
const PARCOURS={
 oisans:{titre:"L'Oisans en résistance",periode:"1940 à juillet 1944",themes:['mouvements'],
  resume:"Des premiers refus du Bourg-d'Oisans à la fête du 14 juillet 1944, alors que la vallée est tenue par le maquis.",
  etapes:[
   {q:"1940 à 1942",t:"Le Bourg-d'Oisans, le refus en terrasse",f:'mvt-01',
    x:"En 1940-1941, treize légionnaires de la Légion française des combattants défilent dans le bourg devant une trentaine d'habitants assis en terrasse, « silencieux et goguenards ». Le refus naît ici sans les mouvements. Combat s'implante ensuite le premier, grâce aux amitiés de Jean Pain."},
   {q:"1940 à 1945",t:"L'hôtel de Milan et les Polonais",f:'oi-20',z:15,
    x:"La Croix-Rouge polonaise accueille des réfugiés dès 1940 à l'hôtel de Milan, où fonctionne une école d'études commerciales. Plusieurs d'entre eux entrent dans la Résistance."},
   {q:"1941-1942",t:"Huez, les journaux de Berty Albrecht",f:'mvt-02',
    x:"Cofondatrice de Combat, Berty Albrecht est réfugiée à Huez. Avec l'aide de Clotaire Colomb et de Sauzière, elle fournit de nombreux exemplaires du journal pour Le Bourg-d'Oisans."},
   {q:"1942 à 1944",t:"Vizille, le Café du Château",memo:'PC du capitaine Lanvin',z:15,
    x:"M. Enrione et Mme Barbet, propriétaires du café, y accueillent au péril de leur vie les groupes francs de Combat et de l'Armée secrète de Vizille. Le capitaine « Lanvin », chef du maquis de l'Oisans, y a son poste de commandement."},
   {q:"1943",t:"Vaujany, les réfractaires",f:'oi-09',
    x:"Dès 1943, une dizaine de réfractaires de l'Armée secrète se déplacent sans armes autour de Vaujany avec « Paradis », responsable du sous-secteur."},
   {q:"17 février 1944",t:"La Glacière, à Vizille",z:15,themes:['resistants'],v:[['Vizille','La Glacière',['1944-02-17']]],
    x:"La Gestapo tire dans la maison des Bontoux : Jeanne Bontoux et Maurice Chauvin sont tués sur place. Paul Bontoux et Charles Rousset sont emmenés hors de la maison puis exécutés au bord de la route."},
   {q:"6 juin 1944",t:"Le Rivier d'Allemont, le rassemblement",f:'oi-06',
    x:"Le jour du débarquement de Normandie, les sections de Grenoble se regroupent au Rivier d'Allemont. En août, le hameau deviendra le réduit de la défense."},
   {q:"26 juin 1944",t:"Rochetaillée, la route coupée",f:'oi-05',
    x:"Le groupe mobile n° 1 tend une embuscade à deux camions allemands. La liaison de Grenoble à Turin par le Lautaret est coupée et l'Oisans est libéré."},
   {q:"14 juillet 1944",t:"Le Bourg-d'Oisans en fête",f:'oi-19',
    x:"La « pré-libération » est fêtée avec banderoles et défilé. Un fanion polonais pend au balcon de l'hôtel de Milan. Quatre semaines plus tard, l'armée allemande attaque l'Oisans."}
  ]},
 'aout-1944':{titre:"Août 1944, jour par jour",periode:"9 au 22 août 1944",themes:['combats','civils','resistants'],
  resume:"L'attaque allemande contre l'Oisans, la répression dans la vallée de la Romanche et la libération de Vizille. La carte se remplit au fil des jours.",
  etapes:[
   {j:9,q:"9 août",t:"Laffrey, le plan de bataille intercepté",f:'br-05',
    x:"Une patrouille du groupe mobile n° 1 arrête une voiture sanitaire allemande qui transporte tout le courrier de la 157e division. Le plan de bataille tombe entre les mains du maquis."},
   {j:10,q:"10 août",t:"Le col du Lautaret",f:'lib-03',v:[['Col du Lautaret','Tunnel du Rif Blanc',['1944-08-10']]],
    x:"Les maquisards attaquent un convoi au col. Une brochure de 1961 parle de 105 ennemis tués par 23 hommes. Selon le rapport de « Lanvin », l'attaque est stoppée et le tunnel ne saute pas. Les deux récits restent à confronter."},
   {j:11,q:"11 août",t:"Les fusillés de la route du Galibier",v:[['Col du Lautaret','Route du Galibier',['1944-08-11']]],
    x:"Dix-sept otages civils sont abattus près du col, au lendemain des combats. Une chapelle rappelle leur mémoire."},
   {j:12,q:"11 et 12 août",t:"Séchilienne, le village incendié",f:'oi-04',v:[['Séchilienne','Village',['1944-08-12']]],
    x:"Le 11 au soir, le groupe mobile n° 2 bloque les Allemands qui tentent de déboucher du village. Le lendemain, Séchilienne est incendiée et quatre personnes sont tuées."},
   {j:12,q:"11 et 12 août",t:"Le pont de l'Infernet",f:'oi-03',
    x:"Le groupe mobile n° 2 se replie au pont de l'Infernet pour éviter des représailles dans l'agglomération ouvrière de Gavet, Rioupéroux et Livet. Le 12, le pont de la Voudène saute et l'ennemi ne peut dépasser Livet."},
   {j:13,q:"13 août",t:"Le Poursollet",f:'as1-08',v:[['Livet-et-Gavet','Poursollet',['1944-08-13']]],
    x:"Une section du groupe mobile n° 3, accompagnée du poste de secours, est durement accrochée. Le médecin Émile Pardé figure parmi les morts. Les survivants rejoignent leur groupe dans le Taillefer."},
   {j:14,q:"13 et 14 août",t:"La Morte",v:[['La Morte','',['1944-08-13','1944-08-14']]],
    x:"Sept hommes sont exécutés aux Combaz le 13 août, un huitième à La Blache le lendemain."},
   {j:14,q:"14 août",t:"Le combat des Grandes Rousses",f:'oi-11',
    x:"Une forte colonne allemande venue de l'Alpe d'Huez débouche au col de Poutran. Le groupe mobile n° 4, dont c'est le premier combat, la tourne par les hauteurs et la rejette. L'hôpital du maquis, replié sur le plateau avec une soixantaine de blessés et de malades, est sauvé."},
   {j:14,q:"14 août",t:"Livet et Gavet",z:13,v:[['Livet-et-Gavet','Livet - La Chambre',['1944-08-14']],['Livet-et-Gavet','Gavet - L',['1944-08-14']]],
    x:"Cinq résistants sont exécutés à la Chambre d'eau, à Livet. À l'Adret, au-dessus de Gavet, quatre hommes sont abattus en fuyant."},
   {j:15,q:"15 août",t:"Les Ilats, au Bourg-d'Oisans",v:[["Le Bourg-d'Oisans",'Les Ilats',['1944-08-15']]],
    x:"Cinq hommes sont exécutés d'une balle dans la nuque."},
   {j:16,q:"16 août",t:"Les Granges d'Allemont",v:[['Allemont','Les Granges',['1944-08-16']]],
    x:"Cinq résistants, dont deux femmes, sont tués dans un chalet. Leurs corps sont retrouvés calcinés."},
   {j:17,q:"17 août",t:"Vaujany et La Villette incendiés",f:'oi-09',v:[['Vaujany','Village',['1944-08-17']]],
    x:"Attaqué par surprise, le groupe mobile n° 4 se replie. Vaujany et La Villette sont incendiés. Deux habitants sont massacrés en représailles et un maquisard est tué au combat."},
   {j:19,q:"16 au 19 août",t:"Fontfroide et Les Clots",z:13,v:[['Livet-et-Gavet','Gavet - Fontfroide',['1944-08-17','1944-08-19']],['Livet-et-Gavet','Rioupéroux - Les Clots',['1944-08-18']]],
    x:"Dans la commune de Livet-et-Gavet, dix-sept hommes sont exécutés à Fontfroide et dix autres aux Clots. Les corps de Fontfroide sont découverts le 19 et le 22 août."},
   {j:21,q:"20 et 21 août",t:"Grand'Maison, le dernier assaut",f:'oi-16',v:[['Vaujany','Grand Maison',['1944-08-21']]],
    x:"Attaqué par surprise à midi, le poste se replie puis est réoccupé vers 15 heures. Le rapport de « Lanvin » situe l'attaque le 20 août, les notices du Maitron datent les morts du 21."},
   {j:22,q:"22 août, 10 heures",t:"La Croix du Motet",f:'br-04',v:[['Vizille','Le Péage-de-Vizille',['1944-08-22']]],
    x:"Les Allemands qui refluent devant les Américains sont accrochés au Péage-de-Vizille. L'attaque générale est donnée à 17 heures avec un régiment de la 36e division d'infanterie américaine."},
   {j:22,q:"22 août, 19 heures",t:"Le château de Vizille",f:'br-03',z:15,v:[['Vizille','Place du château',['1944-08-22']]],
    x:"Les premiers éléments du maquis pénètrent dans le château, suivis des Américains. Près de 1 200 Allemands sont faits prisonniers. Trois civils ont été tués par des tirs sur la place du château."}
  ]}
};

const $=id=>document.getElementById(id);
const norme=s=>nkey(s).replace(/‑/g,'-').toLowerCase();
const parId=id=>ITEMS.find(i=>i.evts.some(e=>e.id===id));
// Lieux et noms d'une étape, lus dans les données de la carte
function preparer(e){
  const lieux=[], noms=[];
  (e.v||[]).forEach(([c,l,d])=>ITEMS.filter(i=>(i.t==='civils'||i.t==='resistants'||i.t==='autres')&&norme(i.commune).startsWith(norme(c))&&norme(i.lieu||'').startsWith(norme(l)))
    .forEach(i=>{const x=i.vict.filter(v=>d.includes(v.date));if(x.length){lieux.push(i);noms.push(...x);}}));
  let fiche=e.memo?ITEMS.find(i=>i.memo&&i.memo.titre===e.memo):e.f?parId(e.f):null;
  const evt=e.f&&fiche?fiche.evts.find(x=>x.id===e.f):null;
  const pts=fiche?(evt?[[+evt.lat,+evt.lon]]:[[fiche.lat,fiche.lng]]):[...new Map(lieux.map(i=>[i.lat+','+i.lng,[i.lat,i.lng]])).values()];
  const src=[...new Set([evt&&evt.source,fiche&&fiche.memo&&fiche.memo.source,...noms.map(v=>v.source)].filter(Boolean).join(' ; ').split(' ; ')
    .map(s=>/^Maitron/.test(s)?'Le Maitron':s.trim()))];
  return {fiche:fiche||lieux[0],pts,noms,src};
}

let PG=null, PI=0, ICI=[];
function lancer(k){
  fermerAccueil();map.closePopup();PG=PARCOURS[k];PI=0;document.body.classList.add('en-parcours');$('sidebar').classList.remove('open');
  history.replaceState(null,'','#parcours='+k);map.invalidateSize();etape(0);
}
function quitter(){
  if(!PG)return;PG=null;document.body.classList.remove('en-parcours');ICI.forEach(m=>m.remove());ICI=[];
  history.replaceState(null,'',location.pathname+location.search);
  SEL='';ACTIFS=new Set(['mouvements']);MULTI=false;$('multi').checked=false;periode(VUES[0]);changer();toutVoir();
}
function etape(n){
  const e=PG.etapes[PI=n], p=preparer(e), N=PG.etapes.length, der=n===N-1;map.closePopup();
  SEL='';ACTIFS=new Set(e.themes||PG.themes);
  periode(e.j?VUES[VUES.length-1]:VUES[0]);
  if(e.j){iB=e.j;majFrise();}                       // la carte se remplit jusqu'au jour de l'étape
  changer();
  const noms=p.noms.map(v=>esc(v.nom)).sort((a,b)=>a.localeCompare(b,'fr'));
  $('parcours').innerHTML=`<div class="pg-t"><span>${esc(PG.titre)} · étape ${n+1} sur ${N}</span><button id="pg-q">Quitter</button></div><div class="pg-j"><i style="width:${(n+1)*100/N}%"></i></div>
   <div class="pg-c" aria-live="polite"><p class="quand">${esc(e.q)}</p><h2>${esc(e.t)}</h2><p>${esc(e.x)}</p>
   ${noms.length?`<div class="pg-noms"><b>${noms.length>1?'Leurs noms':'Son nom'}</b>${noms.join(', ')}</div>`:''}<p class="src">Sources : ${p.src.map(esc).join(' ; ')}</p></div>
   <div class="pg-p"><button id="pg-a" ${n?'':'disabled'}>Précédent</button><button id="pg-f">La fiche</button><button id="pg-s" class="fort">${der?'Terminer':'Suivant'}</button></div>`;
  $('pg-q').onclick=quitter;$('pg-a').onclick=()=>etape(PI-1);
  $('pg-s').onclick=()=>{if(!der)return etape(PI+1);quitter();ouvrirAccueil('parcours');};
  $('pg-f').onclick=()=>{const i=p.fiche;if(!i)return;if(!ACTIFS.has(i.t)){ACTIFS.add(i.t);changer();}
    if(!VISIBLES.includes(i)){periode(VUES[0]);refresh();}
    if(map.getZoom()<14)map.setView([i.lat,i.lng],14,{animate:false});setTimeout(()=>i.marker.openPopup(),200);};
  ICI.forEach(m=>m.remove());
  ICI=p.pts.map(c=>L.marker(c,{interactive:false,keyboard:false,zIndexOffset:-500,icon:L.divIcon({className:'',iconSize:[64,64],html:'<div class="pg-ici"></div>'})}).addTo(map));
  const tel=window.innerWidth<=760, z=e.z||14, b=L.latLngBounds(p.pts);
  const o={paddingTopLeft:tel?[30,40]:[440,50],paddingBottomRight:tel?[30,$('parcours').offsetHeight+30]:[50,160],maxZoom:z};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)map.fitBounds(b,{...o,animate:false});else map.flyToBounds(b,{...o,duration:1.3});
}

function onglet(k){
  document.querySelectorAll('.ac-onglets button').forEach(b=>b.setAttribute('aria-selected',b.dataset.o===k));
  document.querySelectorAll('.ac-corps section').forEach(s=>s.classList.toggle('on',s.dataset.o===k));
  document.querySelector('.ac-corps').scrollTop=0;
}
function ouvrirAccueil(k){onglet(k||'presentation');$('accueil').classList.add('ouvert');$('ac-x').focus();}
function fermerAccueil(){$('accueil').classList.remove('ouvert');try{localStorage.setItem('accueil-vu','1');}catch(e){}}

function demarrerAccueil(){   // appelé par la carte quand les données sont lues
  const f=n=>n.toLocaleString('fr-FR'), l=t=>ITEMS.filter(i=>i.t===t).length, q=t=>VICTIMES.filter(v=>v.t===t).length;
  $('ac-nb').innerHTML=[['mouvements',l('mouvements'),'lieux de mouvements et de maquis'],['combats',l('combats'),'lieux de combats'],['civils',q('civils'),'victimes civiles'],['resistants',q('resistants'),'victimes résistantes']]
    .map(([t,n,x])=>`<div style="--c:${THEMES[t].color}"><b>${f(n)}</b>${x}</div>`).join('');
  $('ac-parcours').innerHTML=Object.entries(PARCOURS).map(([k,p])=>`<article><h3>${esc(p.titre)}</h3><p>${esc(p.resume)}</p><p class="nb">${esc(p.periode)} · ${p.etapes.length} étapes</p><button data-k="${k}">Commencer ce parcours</button></article>`).join('');
  document.querySelectorAll('#ac-parcours button').forEach(b=>b.onclick=()=>lancer(b.dataset.k));
  document.querySelectorAll('.ac-onglets button').forEach(b=>b.onclick=()=>onglet(b.dataset.o));
  document.querySelectorAll('[data-ouvre]').forEach(b=>b.onclick=()=>ouvrirAccueil(b.dataset.ouvre));
  $('ac-x').onclick=$('ac-libre').onclick=fermerAccueil;$('ac-guide').onclick=()=>onglet('parcours');
  $('accueil').onclick=e=>{if(e.target===$('accueil'))fermerAccueil();};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('accueil').classList.contains('ouvert'))fermerAccueil();return;}
    if(PG&&!$('accueil').classList.contains('ouvert')&&!/^(INPUT|SELECT)$/.test(e.target.tagName)&&!e.target.closest('#map')){if(e.key==='ArrowRight'&&PI<PG.etapes.length-1)etape(PI+1);if(e.key==='ArrowLeft'&&PI>0)etape(PI-1);}});
  const m=location.hash.match(/^#parcours=(.+)$/);let vu=false;try{vu=!!localStorage.getItem('accueil-vu');}catch(e){}
  if(m&&PARCOURS[m[1]])lancer(m[1]);else if(!vu)ouvrirAccueil();
}
