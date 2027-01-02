/* Dauphiné 1940-1944 : fonctions communes aux pages du site. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const NB='\u00a0',GRAND=()=>innerWidth>860;
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const date=d=>{if(!d)return'date inconnue';const[a,m,j]=d.split('-');return(j?(+j===1?'1er':+j)+NB:'')+(m?MOIS[m-1]+NB:'')+a};

/* sommaire du chapitre et renvois vers les notes */
{const S=$('.somm .large');if(S)$$('main [data-t]').forEach(b=>{const e=document.createElement('button');e.textContent=b.dataset.t;e.onclick=()=>b.scrollIntoView();S.append(e)})}
$$('sup a[data-n]').forEach(a=>a.onclick=e=>{e.preventDefault();const li=$('ol.notes').children[a.dataset.n-1];$$('.vu').forEach(x=>x.classList.remove('vu'));li.classList.add('vu');li.scrollIntoView({block:'center'})});

/* récits en photographies : l'image suit la lecture */
const calmeR=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth';
function agrandir(o){const d=$('#loupe'),i=d.querySelector('img'),r=o.w/o.h;i.src=o.im.getAttribute('src');i.alt=o.im.alt;
 i.style.width=(o.f.dataset.j?Math.min(o.w,Math.max(innerWidth*.94,1200)):Math.min(o.w*1.2,innerWidth*.94,(innerHeight*.94-90)*r))+'px';
 d.querySelector('div').innerHTML=o.f.querySelector('figcaption').innerHTML;d.showModal();d.scrollTo(0,0)}
function album(S){const q=s=>S.querySelector(s),PH=[...S.querySelectorAll('.pas')],FG=[],QF=[];let pf=-1,ap=0;
 const A={PH,QF,FG,pp:-1,get pf(){return pf}};
 PH.forEach((p,i)=>{const f=p.querySelector('figure');if(f){const im=f.querySelector('img');FG.push({i,f,im,w:+im.getAttribute('width'),h:+im.getAttribute('height')})}QF.push(Math.max(0,FG.length-1));p.querySelector('.ou').onclick=()=>A.va(i)});
 FG.forEach(o=>{const c=document.createElement('img');c.alt='';c.style.maxWidth='min(100%,'+Math.round(o.w*1.35+60)+'px)';o.c=c;q('.vues').append(c);o.im.onclick=()=>agrandir(o)});
 A.va=i=>scrollTo({top:scrollY+PH[i].getBoundingClientRect().top-(GRAND()?innerHeight*.3:100),behavior:calmeR()});
 const montre=n=>{if(n===pf)return;pf=n;FG.forEach((o,k)=>{if(Math.abs(k-n)<2&&!o.c.src)o.c.src=o.im.getAttribute('src');o.c.classList.toggle('on',k===n)});q('.phl').innerHTML=FG[n].f.querySelector('figcaption').innerHTML;q('.phn').textContent=(n+1)+' sur '+FG.length;q('.pha').disabled=!n;q('.phb').disabled=n===FG.length-1};
 A.lire=()=>{ap=0;const l=innerHeight*(GRAND()?.45:.5);let n=0;PH.forEach((p,i)=>{if(p.getBoundingClientRect().top<=l)n=i});if(n!==A.pp){A.pp=n;PH.forEach((p,k)=>p.classList.toggle('ici',k===n))}if(GRAND())montre(QF[n])};
 addEventListener('scroll',()=>{if(!ap)ap=requestAnimationFrame(A.lire)},{passive:true});addEventListener('resize',A.lire);
 q('.pha').onclick=()=>A.va(FG[pf-1].i);q('.phb').onclick=()=>A.va(FG[pf+1].i);q('.vues').onclick=()=>agrandir(FG[pf]);A.lire();return A}
const AL=$('.recit.photos')?album($('.recit.photos')):null;
if($('#loupe'))$('#loupe').onclick=e=>{if(e.target.tagName==='BUTTON'||e.target===$('#loupe'))$('#loupe').close()};
/* cartes de lieux numérotés : chaque numéro mène au passage qui le raconte */
if(AL)$$('.lieuxp [data-v]').forEach(b=>{const f=()=>AL.va(AL.PH.indexOf($('[data-lieu="'+b.dataset.v+'"]')));b.addEventListener('click',f);if(b.tagName!=='BUTTON')b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
{const g=$('.plgw');if(g)g.scrollLeft=(g.scrollWidth-g.clientWidth)*.62}
$$('.arbre button').forEach(b=>b.onclick=()=>$('#r-'+b.dataset.v).scrollIntoView());

/* les données de la carte servent aussi au mémorial et aux nombres affichés */
function csv(t){const R=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===','){r.push(c);c=''}else if(x==='\n'){r.push(c);R.push(r);r=[];c=''}else if(x!=='\r')c+=x}
 if(c||r.length){r.push(c);R.push(r)}const h=R.shift().map(k=>k.replace(/^\ufeff/,'').trim());return R.filter(l=>l.length>1).map(l=>Object.fromEntries(h.map((k,i)=>[k,l[i]||''])))}
const LOCAL=location.protocol==='file:';   // aperçu sur l'ordinateur : les tableaux sont lus dans data/apercu.js
const lireCsv=f=>LOCAL?Promise.resolve(csv(window[f==='victimes'?'VICTIMES_CSV':'RESISTANCE_CSV']||'')):fetch('data/'+f+'.csv').then(r=>{if(!r.ok)throw 0;return r.text()}).then(csv);
if($('[data-nb]')&&!$('#res'))Promise.all([lireCsv('victimes'),lireCsv('resistance_dauphine_1940_1944')]).then(([v,r])=>{const n={noms:v.length,fiches:r.length,deportes:v.filter(x=>x.qualite==='déporté').length};$$('[data-nb]').forEach(e=>{if(n[e.dataset.nb])e.textContent=n[e.dataset.nb].toLocaleString('fr-FR')})}).catch(()=>{});

/* mémorial */
if($('#res')){
 let N=null,pg=0;const PAR=40,net=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[‑’'-]/g,' '),nk=s=>net(s).replace(/[^a-z0-9]/g,'');
 const QL={r:'Résistant ou résistante',c:'Victime civile',d:'Mort ou morte en déportation',n:'Qualité non établie'},QV={'civil':'c','résistant':'r','déporté':'d'};
 const FEM=/\bnée\b|^(Jeanne|Louise|Raymonde|Paulette|Marie|Blanche|Rose|Léa) /;
 const nom=v=>{let s=v.statut.replace(/^Victime civile — /,'').replace('Exécuté·e',FEM.test(v.nom)?'Exécutée':'Exécuté').replace(/ — /g,' : ').replace(/—/g,':');s=s.charAt(0).toUpperCase()+s.slice(1);
  const w=v.nom.replace(/[«(].*/,'').trim().split(/\s+/),i=w.findIndex(a=>a.toUpperCase()===a&&/[A-ZÀ-Ý][’'-]?[A-ZÀ-Ý]/.test(a)),f=/inconnu|identifi/i.test(v.nom);
  return{n:v.nom,c:v.commune,l:v.lieu_dit,d:v.date,s,q:QV[v.qualite]||'n',o:v.source.replace(/ — /g,', '),t:(window.TERRITOIRES||{})[v.commune]||'',z:(f?'1':'0')+nk(w.slice(i<0?w.length-1:i).join(''))+' '+nk(w.join(''))}};
 const el=(t,x,p)=>{const e=document.createElement(t);e.textContent=x;p.append(e);return e};
 const montrer=()=>{if(!N)return;const m=net($('#q').value).split(/\s+/).filter(Boolean),t=$('#qt').value,q=$('#qq').value;
  const R=N.filter(o=>(!t||o.t===t)&&(!q||o.q===q)&&m.every(x=>o.k.includes(x))),np=Math.max(1,Math.ceil(R.length/PAR));pg=Math.min(pg,np-1);
  $('#cpt').textContent=R.length?R.length.toLocaleString('fr-FR')+(R.length>1?' noms':' nom')+(q==='d'&&!t&&!m.length?', sur plus de 1\u00a0500 morts en déportation dans les trois départements':''):'Aucun nom ne correspond à cette recherche. Essayez une orthographe plus courte ou une commune.';
  const z=$('#res');z.textContent='';R.slice(pg*PAR,pg*PAR+PAR).forEach(o=>{const a=el('article','',z),x=el('div','',a);el('b',o.n,x);el('small',QL[o.q],x);const y=el('div','',a);el('span',o.c,y);el('small',o.l,y);const w=el('div','',a);el('span',(o.q==='d'?'Arrestation en '+date(o.d).replace(/^\S+\s/,''):date(o.d))+'. '+o.s,w);el('small',o.o,w)});
  $('#pn').textContent='Page '+(pg+1)+' sur '+np;$('#pp').disabled=!pg;$('#ps').disabled=pg>=np-1};
 ['q','qt','qq'].forEach(i=>$('#'+i).addEventListener('input',()=>{pg=0;montrer()}));
 $('#pp').onclick=()=>{pg--;montrer();$('#cpt').scrollIntoView()};$('#ps').onclick=()=>{pg++;montrer();$('#cpt').scrollIntoView()};
 const P=new URLSearchParams(location.search);$('#q').value=P.get('nom')||'';if(P.get('qualite'))$('#qq').value=P.get('qualite');
 lireCsv('victimes').then(d=>{if(!d.length)throw 0;N=d.map(nom).sort((a,b)=>a.z<b.z?-1:a.z>b.z?1:0);N.forEach(o=>o.k=net(o.n+' '+o.c+' '+o.l));$$('[data-nb=noms]').forEach(e=>e.textContent=N.length.toLocaleString('fr-FR'));$$('[data-nb=deportes]').forEach(e=>e.textContent=N.filter(o=>o.q==='d').length.toLocaleString('fr-FR'));
  [...new Set(N.map(o=>o.t).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'fr')).forEach(t=>$('#qt').add(new Option(t,t)));montrer()}).catch(()=>{$('#cpt').textContent="La liste des noms n'a pas pu être chargée. Rechargez la page pour réessayer."});
}
