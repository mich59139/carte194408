/* Un lieu en relief : onglets, récit, étiquettes et commandes. Tout ce qui est propre au lieu vient de window.RELIEF. */
import {Moteur,borne,mel,doux} from './relief-moteur.js';
const hote=document.getElementById('relief'),gab=hote&&hote.querySelector('template');if(gab&&!hote.shadowRoot){hote.attachShadow({mode:'open'}).append(gab.content);gab.remove()}
const RAC=hote?hote.shadowRoot:document,D=window.RELIEF,$=s=>RAC.querySelector(s),$$=s=>[...RAC.querySelectorAll(s)];
const toile=$('#toile'),etiq=$('#etiq'),scene=$('.scene');
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,leger=matchMedia('(pointer:coarse)').matches||(navigator.deviceMemory||8)<4;
const url=f=>(D.dossier||'')+f;
const panne=t=>{$('.attente').hidden=true;const p=$('.panne');p.hidden=false;if(t)p.querySelector('p').textContent=t};
let M=null;try{M=Moteur(toile,{url,leger})}catch(e){console.error(e)}
const nb=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f'),km=d=>d<1?nb(Math.round(d*100)*10)+' m':d.toFixed(1).replace('.',',')+' km';
const hm=h=>{h=((h%24)+24)%24;const m=Math.round(h*60/5)*5;return Math.floor(m/60)+' h'+(m%60?' '+String(m%60).padStart(2,'0'):'')};
/* ---------- état ---------- */
const V=D.vues,premier=D.onglets[0],E={terrain:null,a:null,b:null,melange:0,heure:V[premier].h,soleil:[27,276],cam:{fov:30,...V[premier].cam},lampe:0,brume:0,temps:0,sombre:0,lunaire:0,pied:0,air:0,couvert:0,plan:null,lignes:[],nuages:[],pieces:[],fort:[0,0,0],lum:[1,1],curseur:null};
const S={},H0=D.terrains.secteur.premiere;let ici='',onglet=premier,habit=H0,voulu=H0,pas=0,sel=null,coupe=Object.keys(D.coupes||{})[0],lampe=Object.keys(D.lampes||{})[0],nuit=0,lune=null,brume=0;
const soleil=h=>{const k=borne((h-D.h0)*4,0,D.soleil.length-1.001),i=k|0,f=k-i,a=D.soleil[i],b=D.soleil[i+1],d=((b[1]-a[1]+540)%360)-180;return[mel(a[0],b[0],f),a[1]+d*f]};
const LUM=D.lum,pt=k=>D.pts[k],lieu=(k,h=0)=>{const p=pt(k),R=S[p.ou||'secteur'];return[p.p[0],p.p[1],(p.p[2]!=null?p.p[2]:R.alt(p.p[0],p.p[1]))+h]};
/* ---------- animation ---------- */
const T=new Map(),OB=[],PA=[],MC=[],EV=[];let bat=0,dernier=0;
const reveil=()=>{if(!bat){dernier=performance.now();bat=requestAnimationFrame(boucle)}};
function anime(k,ms,fn,fin){if(calme)ms=Math.min(ms,1);T.set(k,{t:performance.now(),ms,fn,fin});reveil()}
function boucle(t){bat=0;const dt=Math.min(.05,(t-dernier)/1000);dernier=t;
 for(const[k,a]of[...T]){const p=borne((t-a.t)/a.ms,0,1);a.fn(doux(p),p);if(p>=1&&T.get(k)===a){T.delete(k);a.fin&&a.fin()}}
 for(let i=EV.length;i--;)if(t>=EV[i].t){const e=EV.splice(i,1)[0];e.fn()}
 for(let i=OB.length;i--;){const o=OB[i];o.u=borne((t-o.t)/o.ms,0,1);if(o.u>=1){OB.splice(i,1);if(o.muet){const s=ech();PA.push({p:o.but,r0:.05*s,r1:.16*s,vie:.22,v:0,c:[1,.86,.55],a:.8,g:1,add:1})}else eclat(o.but,o.force||1);o.fin&&o.fin()}}
 for(const m of MC)m.f=borne((t-m.t)/m.ms,0,1);
 for(const v of VO){const u=borne((t-v.t)/v.ms,0,1);if(u>=1&&v.u<1&&!regard){const z=S.pres.alt(v.q[0],v.q[1]);for(let i=0;i<3;i++)PA.push({p:[v.q[0]+al()*.02,v.q[1]-.03+al()*.03,z+.006],d:[al()*.004,.003,.004],r0:.012,r1:.05,vie:1.8+Math.random(),v:0,c:[.72,.68,.60],a:.34,g:0,s:Math.random()})}v.u=u}
 for(let i=PA.length;i--;){const p=PA[i];p.v+=dt;if(p.v>=p.vie)PA.splice(i,1)}
 if(brume>.02)E.temps+=dt;
 peint();if(T.size||OB.length||PA.length||EV.length||MC.some(m=>m.f<1)||VO.some(v=>v.u<1)||(brume>.02&&!calme&&!document.hidden&&visible))reveil()}
/* ---------- course des obus ---------- */
const arc=k=>{const q=D.tirs[k];if(q.pts)return q.pts;const a=lieu(q.a),b=lieu(q.b);return q.pts=q.s.map((s,i)=>[mel(a[0],b[0],s),mel(a[1],b[1],s),q.h[i]/1000])};
const surArc=(P,u)=>{const x=borne(u,0,1)*(P.length-1),i=Math.min(P.length-2,x|0),f=x-i;return P[i].map((v,j)=>mel(v,P[i+1][j],f))};
const al=()=>Math.random()-.5,ech=()=>ici==='secteur'?(D.echelle||1):(D.echelle2||.05);
function lueur(p,s=1){s*=ech();PA.push({p:[p[0],p[1],p[2]+.04*s],r0:.10*s,r1:.34*s,vie:.5,v:0,c:[1,.72,.35],a:.95,g:1,add:1});for(let i=0;i<4;i++)PA.push({p:[p[0]+al()*.08*s,p[1]+al()*.08*s,p[2]+.05*s],d:[0,0,(.05+Math.random()*.05)*s],r0:.07*s,r1:.30*s,vie:2.2+Math.random(),v:0,c:[.80,.77,.73],a:.42,g:0,s:Math.random()})}
/* un coup, ou une salve de plusieurs pièces dont les obus s'écartent un peu */
function tirer(k,n=1,force=.8){const q=D.tirs[k],P=arc(k),a=P[0],f=P[P.length-1];if(calme)return;
 for(let i=0;i<n;i++)EV.push({t:performance.now()+i*260+(n>1?Math.random()*120:0),fn(){const e=n>1?[al()*.32,al()*.32]:[0,0],but=[f[0]+e[0],f[1]+e[1],f[2]];if(S[ici]===E.terrain)but[2]=E.terrain.alt(but[0],but[1]);lueur(a,.8);OB.push({k,pts:P.map((p,j)=>{const u=j/(P.length-1);return[p[0]+e[0]*u,p[1]+e[1]*u,p[2]]}),t:performance.now(),ms:q.t*100,u:0,but,force})}});reveil()}
/* rafale de mitrailleuse : des balles traçantes, d'un point à un autre */
function rafale(a,b,n=6,ec=.03,ms=430){if(calme)return;const A=lieu(a,.002),B0=lieu(b,.001);for(let i=0;i<n;i++)EV.push({t:performance.now()+i*95,fn(){const q=[B0[0]+al()*ec,B0[1]+al()*ec];q.push(S[ici]===E.terrain&&q[0]>0&&q[1]>0&&q[0]<E.terrain.T&&q[1]<E.terrain.T?E.terrain.alt(q[0],q[1])+.001:B0[2]);OB.push({muet:1,pts:Array.from({length:9},(_,j)=>A.map((v,m)=>mel(v,q[m],j/8))),t:performance.now(),ms:ms*(.9+Math.random()*.2),u:0,but:q})}});reveil()}
function eclat(p,f){if(calme)return;const s=ech();PA.push({p:[p[0],p[1],p[2]+.03*s],r0:.12*f*s,r1:.62*f*s,vie:.75,v:0,c:[1,.66,.28],a:1,g:1,add:1});
 for(let i=0;i<8*f+2;i++)PA.push({p:[p[0]+al()*.12*f*s,p[1]+al()*.12*f*s,p[2]+(.03+Math.random()*.05)*s],d:[(al()*.05+.02)*s,(al()*.05+.01)*s,(.10+Math.random()*.10*f)*s],r0:.07*f*s,r1:(.30+Math.random()*.2)*f*s,vie:3+Math.random()*2,v:-i*.03,c:i<3?[.55,.36,.22]:[.30,.27,.25],a:.6,g:0,s:Math.random()})}
/* ---------- chemins posés sur le sol ---------- */
const CH={};function chemin(k){const id=ici+k;if(CH[id])return CH[id];const c=D.chemins[k],R=E.terrain,L=[],h=(c.h||.02)*(ici==='secteur'?1:.12),g=R.T/340;for(let i=0;i<c.p.length-1;i++){const a=c.p[i],b=c.p[i+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/g));for(let j=i?1:0;j<=n;j++){const x=mel(a[0],b[0],j/n),y=mel(a[1],b[1],j/n);L.push([x,y,R.alt(x,y)+h])}}
 let s=0;const l=[0];for(let i=1;i<L.length;i++)l.push(s+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));return CH[id]={p:L,l,s}}
function bout(C,a,b){a=borne(a,0,C.s);b=borne(b,0,C.s);if(b-a<1e-6)return[];const at=x=>{let i=1;while(i<C.l.length-1&&C.l[i]<x)i++;const f=(x-C.l[i-1])/Math.max(1e-9,C.l[i]-C.l[i-1]);return C.p[i].map((v,j)=>mel(C.p[i-1][j],v,f))},L=[at(a)];C.l.forEach((x,i)=>{if(x>a&&x<b)L.push(C.p[i])});L.push(at(b));return L}
const COUL={fr:[.36,.66,1,1],al:[1,.44,.30,1],it:[1,.44,.30,1],an:[.92,.88,.8,1],...(D.coul||{})};
/* ---------- planeurs : petits volumes posés dans les prés ou en descente ---------- */
const FL=D.planeurs||{},VO=[],POSE=new Set();let GEO=null;
/* DFS 230 et Go 242, cotes en mètres : fuselage par sections, ailes et empennage en lames minces */
function geometrie(){if(GEO)return GEO;const loft=(S,k)=>{const T=[],q=(a,b,c,d,k)=>{T.push([a,b,c,k],[a,c,d,k])},c=S.map(([y,w,h,z,x=0])=>[[x-w/2,y,z-h/2],[x+w/2,y,z-h/2],[x+w/2,y,z+h/2],[x-w/2,y,z+h/2]]);for(let i=0;i<c.length-1;i++){const a=c[i],b=c[i+1],f=k.map(v=>v*.8);q(a[3],a[2],b[2],b[3],k);q(a[1],a[0],b[0],b[1],f);q(a[2],a[1],b[1],b[2],f);q(a[0],a[3],b[3],b[0],f)}q(c[0][0],c[0][1],c[0][2],c[0][3],k);const e=c[c.length-1];q(e[1],e[0],e[3],e[2],k);return T};
 const lame=(P,ep,k)=>{const h=P.map(p=>[p[0],p[1],p[2]+ep/2]),b=P.map(p=>[p[0],p[1],p[2]-ep/2]),f=k.map(v=>v*.6),T=[];for(let i=1;i<P.length-1;i++){T.push([h[0],h[i],h[i+1],k]);T.push([b[0],b[i+1],b[i],f])}P.forEach((_,i)=>{const j=(i+1)%P.length;T.push([h[i],b[i],b[j],f],[h[i],b[j],h[j],f])});return T};
 const der=(y0,y1,z0,z1,x,k)=>[[[x,y0,z0],[x,y1+.5,z0],[x,y1,z1],k],[[x,y0,z0],[x,y1,z1],[x,y0+.4,z1],k],[[x,y0,z0],[x,y1,z1],[x,y1+.5,z0],k],[[x,y0,z0],[x,y0+.4,z1],[x,y1,z1],k]];
 const g=k=>({dfs:M.pieces([{t:'mesh',tri:[...loft([[4.3,.5,.6,0],[3.1,1,1.3,.05],[-1,1,1.35,.1],[-6.9,.2,.4,.4]],k),...lame([[-.5,1.7,.85],[-11,.75,1.15],[-11,-.45,1.15],[-.5,-.85,.85]],.2,k),...lame([[.5,-.85,.85],[11,-.45,1.15],[11,.75,1.15],[.5,1.7,.85]],.2,k),...lame([[-2.7,-5.9,.6],[-2.7,-6.8,.6],[2.7,-6.8,.6],[2.7,-5.9,.6]],.12,k),...der(-7.2,-6.2,.5,1.9,0,k)]}]),
  go:M.pieces([{t:'mesh',tri:[...loft([[5.4,1.2,1.2,-.2],[4,2.6,2.6,0],[-2.4,2.6,2.7,.1],[-4.2,1.6,1.2,.7]],k),...lame([[-1.3,2.1,1.4],[-12.2,1,1.8],[-12.2,-.6,1.8],[-1.3,-1.2,1.4]],.3,k),...lame([[1.3,-1.2,1.4],[12.2,-.6,1.8],[12.2,1,1.8],[1.3,2.1,1.4]],.3,k),...loft([[1.2,.4,.5,1.3,-3],[-10.2,.3,.4,1.2,-3]],k),...loft([[1.2,.4,.5,1.3,3],[-10.2,.3,.4,1.2,3]],k),...lame([[-3,-9.2,1.4],[-3,-10.4,1.4],[3,-10.4,1.4],[3,-9.2,1.4]],.16,k),...der(-10.8,-9.6,1,2.7,-3,k),...der(-10.8,-9.6,1,2.7,3,k)]}])});
 return GEO={a:g(D.teintes?D.teintes[0]:[.80,.27,.20]),b:g(D.teintes?D.teintes[1]:[.88,.56,.20])}}
const tourner=(az,p,r)=>{const a=az*Math.PI/180,sa=Math.sin(a),ca=Math.cos(a),sp=Math.sin(p),cp=Math.cos(p),f=[sa*cp,ca*cp,sp],d=[ca,-sa,0],h=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]],cr=Math.cos(r),sr=Math.sin(r);return[...d.map((v,i)=>v*cr-h[i]*sr),...f,...d.map((v,i)=>v*sr+h[i]*cr)]};
const hasard=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
/* une descente : arrivée haute par-dessus la crête, piqué, puis glissade dans les prés */
function descente(q,i){const[x,y]=q,R=S.pres,z=R.alt(x,y),A=D.arrivee||{y:-2.6,z:1.86},e=(hasard(i,1)-.5),P=[[x+e*1.1+(A.dx||0),A.y,A.z+hasard(i,2)*.12],[x+e*.8+(A.dx||0)*.6,Math.min(y-2.4,A.y+2.2),A.z-.10+hasard(i,2)*.08],[x+e*.28,y-.95,z+.40],[x+e*.05,y-.24,z+.045],[x,y,z+.004]],L=[],C=[P[0],...P,P[P.length-1]];for(let j=1;j<C.length-2;j++){const[a,b,c,d]=C.slice(j-1,j+3);for(let k=0;k<14;k++){const t=k/14;L.push([0,1,2].map(m=>.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t*t+(3*b[m]-a[m]-3*c[m]+d[m])*t*t*t)))}}L.push(P[P.length-1]);
 for(const p of L)if(p[1]>0)p[2]=Math.max(p[2],R.alt(borne(p[0],0,R.T),borne(p[1],0,R.T))+.004);const l=[0];for(let j=1;j<L.length;j++)l.push(l[j-1]+Math.hypot(L[j][0]-L[j-1][0],L[j][1]-L[j-1][1],L[j][2]-L[j-1][2]));return{p:L,l,s:l[l.length-1]}}
const surVol=(C,s)=>{let i=1;while(i<C.l.length-1&&C.l[i]<s)i++;const f=borne((s-C.l[i-1])/Math.max(1e-9,C.l[i]-C.l[i-1]),0,1);return C.p[i].map((v,j)=>mel(C.p[i-1][j],v,f))};
function voldegroupe(k,o={}){if(calme){POSE.add(k);reveil();return}(FL[k]||[]).forEach((q,i)=>VO.push({k,i,q,C:descente(q,i),t:performance.now()+(q[4]!=null?q[4]:i)*(o.dt||260),ms:(o.ms||8200)*(.92+.16*hasard(i,3)),u:0}));reveil()}
function flotte(){const L=[],g=(regard?1:(D.gros||4)*borne(E.cam.d/3,1,D.grosmax||2))/1000,G=geometrie();for(const k of POSE)(FL[k]||[]).forEach((q,i)=>{const z=S.pres.alt(q[0],q[1]);L.push({o:[q[0],q[1],z+.55*g],e:g,g:G[q[3]&2?'b':'a'][q[3]&1?'go':'dfs'],r:tourner(q[2],.05,(hasard(i,5)-.5)*.22)})});
 for(const v of VO){if(v.u<=0)continue;if(v.u>=1){L.push({o:[v.q[0],v.q[1],S.pres.alt(v.q[0],v.q[1])+.55*g],e:g,g:G[v.q[3]&2?'b':'a'][v.q[3]&1?'go':'dfs'],r:tourner(v.q[2],.05,(hasard(v.i,5)-.5)*.22)});continue}const s=(1-Math.pow(1-v.u,1.55))*v.C.s,p=surVol(v.C,s),n=surVol(v.C,Math.min(v.C.s,s+.05)),b=surVol(v.C,Math.max(0,s-.05)),d=[n[0]-b[0],n[1]-b[1],n[2]-b[2]],l=Math.hypot(d[0],d[1])||1,az=Math.atan2(d[0],d[1])*180/Math.PI,f=doux((v.u-.93)/.07);v.pos=p;L.push({o:[p[0],p[1],p[2]+.4*g],e:g,g:G[v.q[3]&2?'b':'a'][v.q[3]&1?'go':'dfs'],r:tourner(az+(((v.q[2]-az+540)%360)-180)*f,Math.atan2(d[2],l)*(1-f)+.05*f,0)})}
 return L}
/* ---------- étiquettes ---------- */
const ET=[];
function etiquette(id,p,txt,cl,pr,on,ou){const rep=cl==='rep',vi=cl==='ville',b=document.createElement(rep||vi?'div':'button');if(!rep&&!vi)b.type='button';b.className='et '+cl;b.innerHTML='<span></span><i></i>';b.firstChild.textContent=txt;if(!rep&&!vi){b.setAttribute('aria-label',txt);b.addEventListener('click',()=>choisir(id,true));b.addEventListener('pointerenter',()=>b.classList.add('sur'));b.addEventListener('pointerleave',()=>b.classList.remove('sur'))}etiq.append(b);const e={id,p,b,pr,vi,on:new Set(on.split(' ')),ou:ou||'secteur',l:0,k:0,k0:0,rep,cote:[0]};ET.push(e);return e}
const croise=(B,L)=>L.some(q=>B[0]<q[2]&&B[2]>q[0]&&B[1]<q[3]&&B[3]>q[1]);
let OBST=null;const obstacles=()=>{if(OBST)return OBST;const r=scene.getBoundingClientRect();return OBST=['.habit','.jour','.loupe','.nord','.vol','.temps'].map(k=>$(k)).filter(e=>e&&e.offsetParent).map(e=>{const q=e.getBoundingClientRect();return[q.left-r.left-4,q.top-r.top-4,q.right-r.left+4,q.bottom-r.top+4]})};
/* une ville cède la place aux combats ; son nom reste sur la carte, jamais dans le vide autour */
const bords=(W,H)=>{const T0=E.terrain.T,Q=[[0,0],[T0,0],[T0,T0],[0,T0]].map(([a,b])=>M.ecran([a,b,0]));if(Q.some(q=>q[2]<=0))return null;const q=Q.map(a=>[a[0]*W,a[1]*H]);let s=0;q.forEach((a,i)=>{const b=q[(i+1)%4];s+=a[0]*b[1]-b[0]*a[1]});return(x,y)=>q.every((a,i)=>{const b=q[(i+1)%4];return((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))*s>=0})};
function poser(){const W=scene.clientWidth,H=toile.clientHeight,R=E.terrain,L0=[],P=[...obstacles()],pl=E.plan,de=D.cumul?bords(W,H):null;
 const ce=D.cumul&&onglet==='recit'?new Set(ET.filter(e=>e.et&&e.et.has(pas)).map(e=>e.lk)):null;
 for(const e of ET){const ps=ce&&e.et&&!e.et.has(pas)&&e.deb<pas&&!ce.has(e.lk);if(ps&&e.id!==sel){const[u,v,w]=M.ecran(e.p),x=u*W,y=v*H;if(w<=0||x<4||y<10||x>W-4||y>H-4){e.b.hidden=true;continue}e.b.hidden=false;e.b.classList.add('mini','passe');e.b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;e.b.style.zIndex=0;const l=e.l||(e.l=1);e.b.style.setProperty('--g',(-l/2)+'px');e.b.style.setProperty('--b','15px');continue}if(e.b.classList.contains('passe')){e.b.classList.remove('passe');e.l=0}
  if(!(e.ou===ici&&e.on.has(onglet)&&(!e.et||onglet!=='recit'||e.et.has(pas))&&(!e.si||e.si()))||(regard&&(e.rep||(REG[regard].sans||[]).includes(e.id)))){e.b.hidden=true;continue}const[u,v,w]=M.ecran(e.p),x=u*W,y=v*H;if(w<=0||x<4||y<10||x>W-4||y>H-4||(pl&&e.p[0]*pl[0]+e.p[1]*pl[1]>pl[2]+.02)){e.b.hidden=true;continue}
  e.b.hidden=false;e.b.classList.toggle('cache',!!regard&&(REG[regard].cache||[]).includes(e.id));if(!e.l){e.b.classList.remove('mini');e.l=e.b.firstChild.offsetWidth||80}e.x=x;e.y=y;e.m=!pl&&!e.rep&&!regard&&e.id!==sel&&M.masque(R,e.p);L0.push(e)}
 L0.sort((a,b)=>(b.id===sel)-(a.id===sel)||a.pr-b.pr);const pq=o=>{const r=o.ray||8;return[o.x-r,o.y-r,o.x+r,o.y+r]};
 L0.forEach((e,n)=>{const h=24,l=e.l,x=e.x,y=e.y,g=borne(x-l/2,6,Math.max(6,W-l-6))-x,C=[[g,15],[-11,15],[11-l,15],[17,-12],[-17-l,-12],[g,-39],[-11,-39],[11-l,-39]],bon=(c,P1)=>{const B=[x+c[0]-3,y-c[1]-h-1,x+c[0]+l+3,y-c[1]+1];return B[0]<2||B[2]>W-2||B[1]<3||B[3]>H-3||croise(B,P1)||(e.vi&&de&&!(de(B[0],B[1])&&de(B[2],B[1])&&de(B[0],B[3])&&de(B[2],B[3])))?null:B};
  if(e.vi&&croise([x-4,y-4,x+4,y+4],P)){e.b.hidden=true;return}const A=[...P,...L0.filter(o=>o!==e&&!o.rep&&(e.vi?!o.vi||!o.b.hidden:!o.vi)).map(pq)],Z=[...P,...L0.slice(0,n).filter(o=>!o.rep).map(pq)];let q=-1,B=null;const O=e.rep?e.cote:[e.k,0,1,2,3,4,5,6,7];
  for(const L of (D.cumul||e.ray)&&e.id!==sel?[A]:[A,Z]){for(const k of O)if(B=bon(C[k],L)){q=k;break}if(B)break}
  if(!B&&e.id===sel){q=0;B=[x+g-3,y-40,x+g+l+3,y-14]}
  const c=C[Math.max(0,q)],b=e.b;b.classList.toggle('mini',q<0);b.classList.toggle('loin',!!e.m);b.classList.toggle('cote',q===3||q===4);b.classList.toggle('bas',q>4);if(q>=0){e.k=q;P.push(B);if(e.vi)P.push(pq(e))}else if(e.vi)b.hidden=true;
  b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;b.style.setProperty('--g',(q<0?g:c[0]).toFixed(1)+'px');b.style.setProperty('--b',(q<0?15:c[1])+'px');b.style.zIndex=e.id===sel?9:q<0?1:5})}
/* repères de la coupe : la crête, ce qui manque pour voir le canon, le point haut de la course */
const REP=[];function reperes(){const c=D.coupes&&D.coupes[coupe];if(!c)return;c.rep.forEach(([p,x,cote],i)=>{const e=REP[i]||(REP[i]=etiquette('r-'+i,p,x,'rep',1+i,'coupe'));e.p=p;e.cote=cote;e.b.firstChild.textContent=x;e.l=0})}
/* ---------- dessin ---------- */
let visible=true;const NAP=(D.nappe||[]);
function peint(){if(!E.terrain)return;E.soleil=lune&&nuit>.35?lune:soleil(E.heure);const L=[],or=[1,.45,.22],e=onglet==='recit'?D.etapes[pas]:null;
 if(ici==='secteur'||(e&&e.ou)||(V[onglet]||{}).ou){const A=onglet==='coupe'?[D.coupes[coupe].tir]:onglet==='recit'?e.arcs||[]:onglet==='terrain'?V.terrain.arcs||[]:[];
  for(const k of A)L.push({p:arc(k),c:[...or,onglet==='coupe'?.95:onglet==='terrain'?.42:.26],e:onglet==='coupe'?2.8:1.7});
  const tr=e?e.traits||[]:(V[onglet]||{}).traits||[];for(const t of tr){const[k,o={}]=Array.isArray(t)?t:[t],c=D.chemins[k],q=COUL[o.c||c.c||'an'];L.push({p:chemin(k).p,c:[q[0],q[1],q[2],o.a||c.a||.9],e:o.e||c.e||3,tirets:o.tirets||c.tirets||0})}
  for(const m of MC){const C=chemin(m.k),x=mel(m.a,m.b,doux(m.f))*C.s,l=m.l||.5,q=COUL[m.c||D.chemins[m.k].c||'al'],p=bout(C,x-l,x);if(p.length>1){L.push({p,c:q,e:m.e||5,tirets:m.tirets==null?Math.max(3,Math.round(l/.11)):m.tirets});if(m.trace)L.push({p:bout(C,m.a*C.s,x-l),c:[q[0],q[1],q[2],.55],e:2.2})}}
  for(const o of OB)if(o.u>0)L.push(o.muet?{p:o.pts,c:[1,.84,.52,1],e:2.4,tete:o.u,queue:.05}:{p:o.pts,c:[1,.80,.48,1],e:3.6,tete:o.u,queue:.16});
  if(onglet==='coupe'&&E.plan){const v=D.coupes[coupe].vue;if(v){L.push({p:[v[0],v[1]],c:[1,.93,.80,.95],e:2,dessus:1});L.push({p:[v[1],v[2]],c:[1,.93,.80,.8],e:2,tirets:9,dessus:1});L.push({p:[v[2],v[3]],c:[1,.93,.80,.95],e:3,dessus:1})}}}
 if(ici==='secteur')for(const f of D.fixes||[])L.unshift({p:chemin(f.k).p,c:f.c,e:f.e});E.lignes=L;const B=[];for(const p of PA){if(p.v<0)continue;const u=p.v/p.vie,q=p.d?p.p.map((v,i)=>v+p.d[i]*p.v):p.p;B.push({p:q,r:mel(p.r0,p.r1,Math.sqrt(u)),c:[...p.c,p.a*(p.g===3?1-Math.pow(u,14):p.g?1-u:Math.min(1,p.v*4)*(1-u)*(1-u*.3))],g:p.g===3?2:p.g,a:(p.s||0)*6,s:p.s||0,add:p.add?1:0})}
 for(const o of OB)if(o.u>0&&o.u<1&&!regard&&!o.muet)B.push({p:surArc(o.pts,o.u),r:.20*E.cam.d/24,c:[1,.90,.66,1],g:2,add:1});
 if(ici==='secteur'&&brume>.02)for(const n of NAP)B.push({p:[n[0]+Math.sin(E.temps*.05+n[4])*.15,n[1]+Math.cos(E.temps*.04+n[4])*.1,n[2]],r:n[3],c:[.74,.76,.78,.36*brume],g:0,a:n[4]+E.temps*.008,s:n[5]});
 E.pieces=ici==='pres'&&D.planeurs&&M?flotte():[];if(ici==='pres')for(const v of VO)if(v.u>0&&v.u<1&&v.pos&&v.pos[1]>.02){const[x,y]=v.pos,z=E.terrain.alt(x,y);if(v.pos[2]-z<.9)E.lignes.push({p:[[x-.018,y,z+.004],[x+.018,y,z+.004]],c:[0,0,0,.30],e:4})}
 E.nuages=B;E.ciel=!!regard||ici!=='secteur';E.nuit=nuit;E.lunaire=lune&&!lune[2]?nuit:0;{const j=$('.jour'),c=nuit>.5||(onglet==='vue'&&!regard);if(j.hidden!==c){j.hidden=c;OBST=null}}M.dessine(E);poser();boussole();lecture()}
const boussole=()=>{const n=$('.nord i');if(n)n.style.transform=`rotate(${-(E.cam.az+180)}deg)`};
/* ---------- caméra ---------- */
let bas=0;const pied=()=>{const t=$('.temps');if(!t||t.hidden)return 0;const a=scene.getBoundingClientRect(),b=t.getBoundingClientRect();return b.height?borne((a.bottom-b.top)/Math.max(1,a.height),0,.3):0};
const large=m=>{const r=toile.clientWidth/Math.max(1,toile.clientHeight*(1-bas));return r<1.42?Math.min(m||1.62,1.42/r):1};
function voler(c,ms=1500,fin){const a={fov:30,...E.cam},b={...a,fov:30,...c};{const g=c.brut?1:large(c.g);b.d=(c.d||a.d)*g;if(g>1&&c.z)b.z=c.z-b.d*.035*Math.min(1,(g-1)*2)}const da=((b.az-a.az+540)%360)-180;anime('cam',ms,f=>{const k=E.cam;k.x=mel(a.x,b.x,f);k.y=mel(a.y,b.y,f);k.z=mel(a.z,b.z,f);k.el=mel(a.el,b.el,f);k.az=a.az+da*f;k.d=Math.exp(mel(Math.log(a.d),Math.log(b.d),f));k.fov=mel(a.fov,b.fov,f)},fin)}
const grand=()=>E.terrain.T*3,petit=()=>E.terrain.T*(ici==='secteur'?.07:.12);
const vers=(k,v,ms=1100)=>{const a=E[k];if(Math.abs(a-v)<1e-4)return;anime(k,ms,f=>{E[k]=mel(a,v,f)})};
const versN=(v,ms=1200)=>{const a=nuit;if(Math.abs(a-v)>.001)anime('nuit',ms,f=>{nuit=mel(a,v,f)})},versB=(v,ms=1300)=>{const a=brume;if(Math.abs(a-v)>.001)anime('nappe',ms,f=>{brume=mel(a,v,f)})};
function heure(h,ms=1400){const a=E.heure;anime('h',ms,f=>{E.heure=mel(a,h,f);regle()})}
function regle(){const c=$('#heure');c.value=E.heure;$('#hlu').textContent=hm(E.heure);c.setAttribute('aria-valuetext',hm(E.heure))}
/* ---------- se placer à un poste : l'œil reste fixe, seul le regard tourne ---------- */
const REG=D.regards||{};let regard=null,oeil=[0,0,0],vueReg=null;
const cible=c=>{const a=c.az*Math.PI/180,e=c.el*Math.PI/180;return{x:oeil[0]-c.d*Math.sin(a)*Math.cos(e),y:oeil[1]-c.d*Math.cos(a)*Math.cos(e),z:oeil[2]-c.d*Math.sin(e)}};
const tenir=()=>{Object.assign(E.cam,cible(E.cam));reveil()};
const pause=ms=>new Promise(r=>setTimeout(r,ms)),voile=$('.voile'),couper=async fn=>{if(calme){await fn();reveil();return}voile.classList.add('on');await pause(260);await fn();reveil();await pause(60);voile.classList.remove('on')};
let habitAvant=H0;const mettre=k=>{const t=E.terrain.im[k];if(!t)return;T.delete('habit');E.a=t;E.b=null;E.melange=0;E.lum=[...LUM[k]];habit=k;$$('.habit button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))};
const boutons=()=>{$$('.placer').forEach(b=>{const o=b.dataset.oeil===regard;b.dataset.t=b.dataset.t||b.textContent;b.textContent=o?'Revenir à la vue d’ensemble':b.dataset.t;b.setAttribute('aria-pressed',o)});$$('.tirvu').forEach(b=>{b.hidden=regard!==b.dataset.oeil});$('.jour').hidden=onglet==='vue'&&!regard;$('.bulle').hidden=true;E.curseur=null;OBST=null;scene.classList.toggle('poste',!!regard);ET.forEach(e=>{e.k=e.k0;e.l=0})};
function quitter(){if(REG[regard]&&REG[regard].vols){VO.length=0;poses((V[onglet]||{}).sol)}regard=null;T.delete('cam');OB.length=PA.length=EV.length=0;E.oeil=false;E.pres=0;E.air=0;E.clair=1;E.cam.fov=30;mettre(habitAvant);boutons()}
async function placer(q){const r=REG[q];if(q===regard||onglet!==(r&&r.onglet||(regard&&REG[regard].onglet)||'vue'))return;if(regard)quitter();if(!r){if(onglet!=='vue'){const c=V[onglet].cam;Object.assign(E.cam,c,{fov:30,d:c.d*large(c.g)});E.air=D.terrains[ici].air||1/9;boutons();return}E.lampe=1;const c=V.vue.cam;Object.assign(E.cam,c,{fov:30,d:c.d*large(c.g)});boutons();return}
 habitAvant=habit;const hr=r.habit||'photo';await S[r.ou||'secteur'].charge(hr);if(onglet!==(r.onglet||'vue')||ici!==(r.ou||'secteur'))return;regard=q;mettre(hr);oeil=r.o;vueReg={az:(r.vers+180)%360,el:-r.site,d:2,fov:r.fov[toile.clientWidth<toile.clientHeight?1:0]};T.delete('cam');T.delete('lampe');T.delete('h');Object.assign(E.cam,vueReg,cible(vueReg));E.oeil=true;E.clair=r.clair||1;E.pres=r.pres||.03;E.lampe=0;E.air=r.air||1/30;E.heure=r.h;regle();boutons()}
/* ---------- coupe ---------- */
const plan=k=>{const c=D.coupes[k],a=c.a,b=c.b,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return[...n,a[0]*n[0]+a[1]*n[1]]};
function ouvrir(k,oui){if(!D.coupes)return;const p=plan(k),T0=S.secteur.T,m=Math.max(0,p[0]*T0,p[1]*T0,(p[0]+p[1])*T0)+.05;if(oui){if(E.plan){const q=[...E.plan];anime('plan',900,f=>{E.plan=[mel(q[0],p[0],f),mel(q[1],p[1],f),mel(q[2],p[2],f)];const l=Math.hypot(E.plan[0],E.plan[1]);E.plan=E.plan.map(v=>v/l)})}else anime('plan',1700,f=>{E.plan=[p[0],p[1],mel(m,p[2],f)]})}
 else if(E.plan){const q=[...E.plan];anime('plan',1100,f=>{E.plan=[q[0],q[1],mel(q[2],m,f)]},()=>{E.plan=null})}}
/* ---------- habillages ---------- */
/* un onglet peut demander sa propre image ; le choix du visiteur revient ensuite */
let garde=null;let libre=false;const image0=k=>{const h=k==='recit'?(libre?null:D.etapes[pas].habit):(V[k]||{}).habit;if(h){if(garde==null)garde=voulu;voulu=h}else if(garde!=null){voulu=garde;garde=null}};
const habiller=k=>{voulu=k;if(onglet==='recit'){libre=true;garde=null}return vetir(k)};
async function vetir(k){if(!D.terrains[ici].images[k])return;habit=k;$$('.habit button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));const R=E.terrain;if(!R.im[k])attend(true);let t;try{t=await R.charge(k)}catch(e){attend(false);return}attend(false);if(R!==E.terrain)return;const l0=[...E.lum],l1=LUM[k];E.b=t;E.melange=0;anime('habit',800,f=>{E.melange=f;E.lum=[mel(l0[0],l1[0],f),mel(l0[1],l1[1],f)]},()=>{if(E.b===t){E.a=t;E.b=null;E.melange=0}});arriere()}
const attend=o=>{$('.attente').hidden=!o};
/* ---------- terrains ---------- */
async function charger(k){if(S[k])return S[k];const c=D.terrains[k],im={};for(const i in c.images)im[i]=Array.isArray(c.images[i])?c.images[i][leger?1:0]:c.images[i];return S[k]=await M.terrain({...c,images:im})}
/* derrière un relief rapproché, le grand relief continue le paysage, avec la même image */
function arriere(){const k=ici,c=D.terrains[k];if(k==='secteur')return;const h=(c.fonds||{})[habit]||c.fond||'photo';charger('secteur').then(G=>G.charge(h).then(t=>{if(ici!==k)return;const o=c.coin,T1=S[k].T;E.fond={R:G,o,a:t,lum:(c.lumFond||{})[h]||[1,1.05],trou:[o[0]+T1*.008,o[1]+T1*.008,o[0]+T1*.992,o[1]+T1*.992]};reveil()})).catch(()=>0)}
async function aller(k){if(ici===k&&E.terrain===S[k])return;attend(true);const R=await charger(k),c=D.terrains[k],h=c.images[voulu]?voulu:c.premiere,t=await R.charge(h);attend(false);ici=k;habit=h;E.terrain=R;E.a=t;E.b=null;E.melange=0;E.lum=[...LUM[h]];OB.length=PA.length=EV.length=MC.length=VO.length=0;T.delete('cam');T.delete('air');E.fond=null;E.air=k==='secteur'?0:c.air||1/9;E.cam.fov=30;$$('.habit button').forEach(b=>{b.hidden=!c.images[b.dataset.k];b.setAttribute('aria-pressed',b.dataset.k===h)});arriere();OBST=null}
/* pluie et ciel couvert ; planeurs déjà au sol */
const temps=(v,sec)=>{const p=$('.pluie');if(p)p.classList.toggle('on',v>=1);if(sec){T.delete('couvert');E.couvert=v}else vers('couvert',v,1600)},poses=L=>{POSE.clear();for(const k of L||[])POSE.add(k)};
/* ---------- onglets ---------- */
async function eclairer(k,ms){const l=D.lampes&&D.lampes[k];if(!l)return;lampe=k;E.fort=[...l.p];$$('[data-lampe]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lampe===k));$$('[data-pourlampe]').forEach(x=>{x.hidden=x.dataset.pourlampe!==k});await S.secteur.voir(k);reveil()}
async function ouvre(k,o={}){const avant=onglet,poste=regard;if(regard)quitter();onglet=k;if(!o.garde)sel=null;$$('.onglets [role=tab]').forEach(b=>{const s=b.dataset.o===k;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1;if(s&&b.parentNode.scrollWidth>b.parentNode.clientWidth)b.parentNode.scrollTo({left:b.offsetLeft-40,behavior:calme?'auto':'smooth'})});$$('.volet>section').forEach(s=>{s.hidden=s.id!=='o-'+k});if(avant!==k){volet.scrollTop=0;if(empile()){const o=$('.onglets'),t=scrollY+$('.corps').getBoundingClientRect().top-o.offsetHeight-(parseFloat(getComputedStyle(o).top)||0);if(scrollY>t)scrollTo({top:t,behavior:'instant'})}}
 scene.dataset.o=k;$('.jour').hidden=k==='vue';OBST=null;ET.forEach(e=>{e.k=e.k0});$('.bulle').hidden=true;E.curseur=null;if(avant!==k||o.debut)image0(k);const v=V[k]||{},icav=ici,but=k==='recit'?D.etapes[pas].ou||'secteur':v.ou||'secteur';
 try{await aller(but)}catch(e){console.error(e);panne();return}
 if(onglet!==k)return;const hb=D.terrains[ici].images[voulu]?voulu:D.terrains[ici].premiere;if(habit!==hb)vetir(hb);const neuf=icav!==ici||o.debut||!!poste;OB.length=PA.length=EV.length=MC.length=VO.length=0;if(k!=='recit'){lune=null;versN(0);versB(0,700);temps(0,neuf);poses(v.sol);if(ici!=='secteur')vers('air',D.terrains[ici].air||1/9,900)}
 {const t=$('.temps');if(t){t.hidden=!(D.temps||['recit']).includes(k);bas=pied();if(neuf){T.delete('pied');E.pied=bas}else vers('pied',bas,1400)}}
 if(neuf&&v.cam)Object.assign(E.cam,v.cam,{d:v.cam.d*large(v.cam.g)*1.25,az:v.cam.az-14,el:v.cam.el+8,fov:30});
 if(k==='coupe'){ouvrir(coupe,true);voler(D.coupes[coupe].cam,1900)}else ouvrir(coupe,false);
 if(k==='vue')await eclairer(lampe);vers('lampe',k==='vue'?1:0,1300);
 if(k==='recit')etape(pas,true,neuf);else{cesser();if(v.cam)voler(v.cam,neuf?1700:1500);if(v.h)heure(v.h)}reveil()}
/* ---------- récit ---------- */
function jouer(e){for(const[ms,quoi,...a]of e.suite||[]){const fn=()=>{if(quoi==='tir')tirer(a[0],a[1]||1,a[2]);else if(quoi==='feu'){const p=lieu(a[0]);for(let i=0;i<(a[2]||1);i++)EV.push({t:performance.now()+i*330,fn(){const q=[p[0]+al()*(a[3]||.3),p[1]+al()*(a[3]||.3)];eclat([...q,E.terrain.alt(...q)],a[1]||.6)}})}else if(quoi==='eclair'){const p=lieu(a[0]),s=(a[1]||1)*ech();PA.push({p:[p[0],p[1],p[2]+.05*s],r0:.12*s,r1:s,vie:1.2,v:0,c:[1,.45,.12],a:.95,g:1})}else if(quoi==='depart')lueur(lieu(a[0]),a[1]||1);else if(quoi==='rafale')rafale(...a);else if(quoi==='air')vers('air',a[0],a[1]||2500);else if(quoi==='marche')MC.push({k:a[0],a:a[1],b:a[2],t:performance.now(),ms:calme?1:a[3],f:0,...(a[4]||{})});else if(quoi==='vols')voldegroupe(a[0],a[1]);else if(quoi==='largage'){const p=lieu(a[0]),n=a[1]||120;for(let i=0;i<n;i++){const u=hasard(i,7),w=hasard(i,8),x=p[0]+(u-.5)*(a[2]||.4),y=p[1]+(w-.5)*(a[3]||1),z=E.terrain.alt(x,y),h=.26+hasard(i,9)*.10,v=.055+hasard(i,4)*.012;PA.push({p:[x,y,z+h],d:[.004,.012,-v],r0:.017,r1:.017,vie:h/v,v:-(w*2.6+hasard(i,3)*.8),c:[1,.98,.93],a:1.25,g:3})}}else if(quoi==='pluie')temps(a[0]);else if(quoi==='heure')heure(a[0],a[1]);else if(quoi==='nuit')versN(a[0],a[1]);else if(quoi==='brume')versB(a[0],a[1]);reveil()};if(calme){if(quoi==='marche'||quoi==='vols')fn()}else EV.push({t:performance.now()+ms,fn})}reveil()}
async function etape(i,force,neuf){i=borne(i,0,D.etapes.length-1);if(i===pas&&!force)return;pas=i;const e=D.etapes[i];$$('#o-recit .etape').forEach((d,j)=>{d.hidden=j!==i});$$('.frise button').forEach((b,j)=>{b.setAttribute('aria-current',j===i?'step':'false')});$('#prec').disabled=i===0;$('#suiv').disabled=i===D.etapes.length-1;if(empile()&&!force&&$('#o-recit').getBoundingClientRect().top<0)montre($('#o-recit'),0);
 if(!force)image0('recit');const ou=e.ou||'secteur';if(ici!==ou){neuf=true;try{await aller(ou)}catch(x){console.error(x);panne();return}if(onglet!=='recit'||pas!==i)return}
 OB.length=PA.length=EV.length=MC.length=VO.length=0;poses(e.sol);temps(e.pluie||0,neuf);if(neuf)Object.assign(E.cam,e.cam,{d:e.cam.d*large(e.cam.g)*1.3,az:e.cam.az-15,el:e.cam.el+7});lune=e.lune||null;if(ou!=='secteur'){const q=e.air||D.terrains[ou].air||1/9;if(neuf){T.delete('air');E.air=q}else vers('air',q,1600)}if(neuf){T.delete('sombre');E.sombre=e.sombre||0}else vers('sombre',e.sombre||0,1400);
 if(neuf){T.delete('h');T.delete('nuit');T.delete('nappe');E.heure=e.h;nuit=e.nuit||0;brume=e.brume||0;regle()}else{heure(e.h,1700);versN(e.nuit||0,1500);versB(e.brume||0,1500)}
 $('.jour').hidden=!!e.nuit;sel=null;$$('[data-pos]').forEach(b=>b.setAttribute('aria-expanded',false));$$('.fiche').forEach(f=>{f.hidden=true});OBST=null;for(const s of e.suite||[])if(s[0]<0)MC.push({k:s[2],a:s[3],b:s[4],t:0,ms:1,f:1,...(s[6]||{})});
 voler(e.cam,2000,()=>{if(onglet==='recit'&&pas===i)jouer({suite:(e.suite||[]).filter(s=>s[0]>=0)})})}
const volet=$('.volet'),empile=()=>getComputedStyle(volet).overflowY!=='auto';
function montre(e,marge=20){const mode=calme?'auto':'smooth';if(!empile()){const r=e.getBoundingClientRect(),q=volet.getBoundingClientRect();if(r.top<q.top||r.bottom>q.bottom-40)volet.scrollTo({top:volet.scrollTop+r.top-q.top-marge,behavior:mode});return}
 const q=getComputedStyle(scene),h=q.position==='sticky'?(parseFloat(q.top)||0)+scene.offsetHeight:(parseFloat(getComputedStyle($('.onglets')).top)||0)+$('.onglets').offsetHeight,r=e.getBoundingClientRect();if(r.top<h||r.bottom>innerHeight-30)scrollTo({top:Math.max(0,scrollY+r.top-h-marge),behavior:mode})}
/* ---------- choix d'une position ---------- */
function choisir(id,clic){const p=pt(id);if(!p||regard)return;if(clic)cesser();if(D.cumul&&onglet==='recit'&&p.et&&!p.et.includes(pas)){pas=p.et[0];etape(pas,true).then(()=>{sel=null;choisir(id,true)});return}sel=sel===id&&!clic?null:id;$$('[data-pos]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.pos===sel));$$('.fiche').forEach(f=>{f.hidden=f.dataset.f!==sel});
 if(clic&&sel){const s=$('#o-'+onglet),b=s&&s.querySelector(`[data-pos="${id}"]`);if(b)montre(b)}
 if(sel&&onglet!=='coupe'&&(p.ou||'secteur')===ici){const q=lieu(id),c=V[onglet]&&V[onglet].cam;voler({x:q[0],y:q[1],z:q[2],d:p.d||E.terrain.T*.52,az:p.az!=null?p.az:c?c.az:E.cam.az,el:p.el||30},1400)}else reveil()}
/* ---------- lecture en vol ---------- */
let hud=-1;function lecture(){const d=$('.vol'),o=OB.find(o=>!o.muet&&o.u>0&&o.u<1);if(!o){if(!d.hidden){d.hidden=true;OBST=null}return}const q=D.tirs[o.k],p=surArc(o.pts,o.u);if(d.hidden){d.hidden=false;OBST=null}const t=Math.round(o.u*q.t);if(t!==hud){hud=t;d.firstElementChild.textContent=t+' s';d.children[1].textContent=nb(Math.round(p[2]*100)*10)+' m d’altitude'}}
/* ---------- pointeur ---------- */
const ptr=new Map();let geste=null;
const pointe=e=>{const r=toile.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
toile.addEventListener('pointerdown',e=>{toile.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);geste={bouge:0,pan:e.button===2||e.shiftKey};T.delete('cam');if(ptr.size===2){const[a,b]=[...ptr.values()];geste.d=Math.hypot(a[0]-b[0],a[1]-b[1]);geste.m=[(a[0]+b[0])/2,(a[1]+b[1])/2]}});
toile.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p){if(e.pointerType==='mouse')sonde(e);return}const dx=e.clientX-p[0],dy=e.clientY-p[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);geste.bouge+=Math.abs(dx)+Math.abs(dy);
 if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];zoom(geste.d/d);if(regard)tourne(m[0]-geste.m[0],m[1]-geste.m[1]);else glisse(m[0]-geste.m[0],m[1]-geste.m[1]);geste.d=d;geste.m=m}
 else if(geste.pan&&!regard)glisse(dx,dy);else tourne(dx,dy);
 $('.bulle').hidden=true;reveil()});
const leve=e=>{if(!ptr.has(e.pointerId))return;ptr.delete(e.pointerId);if(geste&&geste.bouge<6&&e.type==='pointerup')sonde(e,true);if(ptr.size===1)geste={bouge:99,pan:false}};
toile.addEventListener('pointerup',leve);toile.addEventListener('pointercancel',leve);toile.addEventListener('contextmenu',e=>e.preventDefault());toile.addEventListener('pointerleave',()=>{if(!ptr.size){$('.bulle').hidden=true;if(E.curseur){E.curseur=null;reveil()}}});
function glisse(dx,dy){const c=E.cam,k=c.d*2*Math.tan(15*Math.PI/180)/toile.clientHeight,a=c.az*Math.PI/180,sx=-Math.cos(a),sy=Math.sin(a),fx=-Math.sin(a),fy=-Math.cos(a),s=1/Math.max(.25,Math.sin(c.el*Math.PI/180)),R=E.terrain;c.x=borne(c.x-dx*k*sx+dy*k*fx*s,0,R.T);c.y=borne(c.y-dx*k*sy+dy*k*fy*s,0,R.T)}
function zoom(f){if(regard)E.cam.fov=borne((E.cam.fov||30)*f,...(REG[regard].bord||[4,42]));else E.cam.d=borne(E.cam.d*f,petit(),grand())}
function tourne(dx,dy){const c=E.cam;if(regard){const k=(c.fov||30)/toile.clientHeight;c.az=(c.az-dx*k*1.1+360)%360;c.el=borne(c.el-dy*k*1.1,...(REG[regard].pente||[-24,24]));tenir()}else{c.az=(c.az+dx*.28+360)%360;c.el=borne(c.el+dy*.22,3,88)}}
toile.addEventListener('wheel',e=>{e.preventDefault();T.delete('cam');const f=Math.exp(borne(e.deltaY*(e.deltaMode?20:1),-120,120)*.0016),c=E.cam,R=E.terrain,h=f<1&&!regard&&M.touche(R,...pointe(e));zoom(f);if(h){const k=(1-f)*.8;c.x=mel(c.x,h[0],k);c.y=mel(c.y,h[1],k);c.z=mel(c.z,h[2],k)}reveil()},{passive:false});
toile.addEventListener('keydown',e=>{const k={ArrowLeft:()=>tourne(-22,0),ArrowRight:()=>tourne(22,0),ArrowUp:()=>tourne(0,18),ArrowDown:()=>tourne(0,-18),'+':()=>zoom(.88),'=':()=>zoom(.88),'-':()=>zoom(1.14)}[e.key];if(k){e.preventDefault();T.delete('cam');k();reveil()}});
let attS=0;function sonde(e,clic){if(!E.terrain)return;const go=()=>{attS=0;const[u,v]=pointe(e),h=M.touche(E.terrain,u,v),b=$('.bulle');if(!h||(E.plan&&h[0]*E.plan[0]+h[1]*E.plan[1]>E.plan[2])){b.hidden=true;if(E.curseur){E.curseur=null;reveil()}return}if(onglet!=='vue'&&!clic){b.hidden=true;return}
  b.innerHTML='';const s=document.createElement('b');s.textContent=nb(h[2]*1000/(D.terrains[ici].ex||1))+' m';b.append(s);const l=onglet==='vue'&&!regard&&D.lampes[lampe];if(l){b.append(document.createElement('br'),`à ${km(Math.hypot(h[0]-l.p[0],h[1]-l.p[1]))} ${l.du}`);const vu=E.terrain.vu(h[0],h[1]),i=document.createElement('em');i.className=vu?'vu':'ca';i.textContent=vu?'en vue '+l.du:'caché par le relief';b.append(document.createElement('br'),i)}
  b.hidden=false;const W=scene.clientWidth,x=u*toile.clientWidth,y=v*toile.clientHeight;b.style.left=borne(x+16,6,W-b.offsetWidth-6)+'px';b.style.top=borne(y-b.offsetHeight-12,6,toile.clientHeight-60)+'px';E.curseur=ici==='secteur'?[h[0],h[1]]:null;reveil()};if(clic)go();else if(!attS)attS=requestAnimationFrame(go)}
/* ---------- profil d'une montée : le pointeur sur la courbe montre le point sur le relief ---------- */
{const F=$('.profil'),Q=D.profil;if(F&&Q){const g=F.querySelector('svg'),X=F.querySelector('.rx'),b=F.querySelector('.bul'),W=+g.viewBox.baseVal.width,ax=[38,8,8],bas=+F.querySelector('.b').getAttribute('d').match(/ ([\d.]+)H/)[1],y=h=>bas-(bas-30)*(h-1200)/1700;
 const fin=()=>{X.setAttribute('hidden','');b.hidden=true;if(E.curseur){E.curseur=null;reveil()}};
 const suit=e=>{const r=g.getBoundingClientRect(),s=((e.clientX-r.left)/r.width*W-ax[0])/(W-ax[0]-ax[1])*ax[2];let i=0;while(i<Q.length-1&&Q[i+1][0]<=s)i++;const q=Q[i],x=ax[0]+(W-ax[0]-ax[1])*q[0]/ax[2];X.removeAttribute('hidden');X.firstChild.setAttribute('transform',`translate(${x.toFixed(1)} 0)`);X.lastChild.setAttribute('cx',x.toFixed(1));X.lastChild.setAttribute('cy',y(q[1]).toFixed(1));
  b.textContent='';const B=document.createElement('b');B.textContent=nb(q[1])+' m';b.append(B,` à ${km(q[0])} du départ`);b.hidden=false;const w=F.clientWidth;b.style.left=borne(x/W*w-b.offsetWidth/2,0,w-b.offsetWidth)+'px';if(ici==='secteur'){E.curseur=[q[2],q[3]];reveil()}};
 g.addEventListener('pointermove',suit);g.addEventListener('pointerdown',suit);g.addEventListener('pointerleave',fin);g.addEventListener('pointercancel',fin)}}
/* ---------- commandes ---------- */
const va=k=>{ouvre(k);try{history.replaceState(null,'','#'+k)}catch(e){}};
$$('.onglets [role=tab]').forEach((b,i,L)=>{b.addEventListener('click',()=>va(b.dataset.o));b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=L[(i+d+L.length)%L.length];n.focus();va(n.dataset.o)}})});
$$('.habit button').forEach(b=>b.addEventListener('click',()=>habiller(b.dataset.k)));
$('#heure').addEventListener('input',e=>{T.delete('h');E.heure=+e.target.value;$('#hlu').textContent=hm(E.heure);e.target.setAttribute('aria-valuetext',hm(E.heure));reveil()});
const pasZoom=g=>()=>{let avant=1;T.delete('cam');anime('zo',280,f=>{const x=Math.pow(g,f);zoom(x/avant);avant=x})};$('#plus').addEventListener('click',pasZoom(.72));$('#moins').addEventListener('click',pasZoom(1.38));
$('#recentrer').addEventListener('click',()=>{sel=null;$$('.fiche').forEach(f=>f.hidden=true);$$('[data-pos]').forEach(b=>b.setAttribute('aria-expanded',false));if(regard){voler({...vueReg,...cible(vueReg),brut:1},900,tenir);return}voler(onglet==='coupe'?D.coupes[coupe].cam:onglet==='recit'?D.etapes[pas].cam:V[onglet].cam,1100)});
$$('[data-pos]').forEach(b=>b.addEventListener('click',()=>{cesser();const o=b.getAttribute('aria-expanded')==='true';if(o){sel=null;$$('[data-pos]').forEach(x=>x.setAttribute('aria-expanded',false));$$('.fiche').forEach(f=>f.hidden=true);if(V[onglet])voler(V[onglet].cam,1100)}else choisir(b.dataset.pos,true)}));
$$('[data-coupe]').forEach(b=>b.addEventListener('click',()=>{coupe=b.dataset.coupe;$$('[data-coupe]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-pour]').forEach(x=>{x.hidden=x.dataset.pour!==coupe});OB.length=EV.length=0;reperes();ouvrir(coupe,true);voler(D.coupes[coupe].cam,1000)}));
$$('[data-lampe]').forEach(b=>b.addEventListener('click',async()=>{if(regard)await couper(()=>placer(null));eclairer(b.dataset.lampe)}));
$$('.feu').forEach(b=>b.addEventListener('click',()=>{if(OB.length<8)tirer(b.dataset.tir||D.coupes[coupe].tir,1,.9)}));
let enRoute=false;$$('.placer').forEach(b=>b.addEventListener('click',async()=>{if(enRoute)return;enRoute=true;const q=b.dataset.oeil===regard?null:b.dataset.oeil;try{if(q){attend(true);await S[REG[q].ou||'secteur'].charge(REG[q].habit||'photo');attend(false)}await couper(()=>placer(q))}catch(e){console.error(e);attend(false)}enRoute=false}));
$$('.tirvu').forEach(b=>b.addEventListener('click',()=>{if(regard&&REG[regard].vols){VO.length=0;POSE.clear();for(const[ms,k,o]of REG[regard].vols)EV.push({t:performance.now()+ms,fn(){voldegroupe(k,o)}});if(calme)for(const[,k]of REG[regard].vols)POSE.add(k)}if(regard)for(const[ms,k,n]of REG[regard].tirs||[])EV.push({t:performance.now()+ms,fn(){tirer(k,n||1,.7)}});reveil()}));
/* lecture continue des jours */
let joue=false,att=0;const lire=$('.lire'),dit=()=>{if(lire){lire.setAttribute('aria-pressed',joue);lire.setAttribute('aria-label',joue?'Arrêter':'Dérouler les jours');lire.title=joue?'Arrêter':'Dérouler les jours'}};function cesser(){joue=false;clearTimeout(att);dit()}
const suivre=()=>{if(!joue)return;if(pas>=D.etapes.length-1){cesser();return}etape(pas+1);att=setTimeout(suivre,D.pause||5600)};
lire&&lire.addEventListener('click',()=>{if(joue){cesser();return}joue=true;dit();if(onglet!=='recit')va('recit');if(pas>=D.etapes.length-1){etape(0,true);att=setTimeout(suivre,D.pause||5600)}else suivre()});dit();
$('#prec')&&$('#prec').addEventListener('click',()=>{cesser();etape(pas-1)});$('#suiv')&&$('#suiv').addEventListener('click',()=>{cesser();etape(pas+1)});$$('.frise button').forEach((b,i)=>b.addEventListener('click',()=>{cesser();if(onglet!=='recit'){pas=i;va('recit')}else etape(i,true)}));
$$('[data-vague]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.vague.split(' ');VO.length=0;poses([]);$$('[data-vague]').forEach(x=>x.setAttribute('aria-pressed',x===b));for(const g of k)calme?POSE.add(g):voldegroupe(g,{dt:120,ms:5200});reveil()}));
/* ---------- les noms, jour par jour ---------- */
const NO=D.noms;let jourN=-1;const compte=id=>{const L=NO.lieux[id];return jourN<0?L.reduce((a,b)=>a+b,0):L[jourN]};
function noms(){const q=scene.clientWidth<560?.66:1;let t=0;for(const e of ET){if(!NO.lieux[e.id])continue;const n=compte(e.id);t+=n;e.nb=n;e.pr=400-n;e.b.firstChild.innerHTML='<b></b> ';e.b.firstChild.firstChild.textContent=n;e.b.firstChild.append(D.pts[e.id].n);e.b.setAttribute('aria-label',D.pts[e.id].n+' : '+n);const d=Math.max(6,(7+2.3*Math.sqrt(n))*q);e.ray=d/2+3;e.b.style.setProperty('--d',d.toFixed(1)+'px');e.l=0}
 $$('[data-nb]').forEach(x=>{const n=compte(x.dataset.nb);x.textContent=n;x.closest('li').classList.toggle('zero',!n)});$$('[data-jour]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.jour===jourN));const p=$('.somme');if(p)p.textContent=jourN<0?NO.tout:`${NO.jours[jourN]} : ${nb(t)} mort${t>1?'s':''}`;const r=$('.tousjours');if(r)r.hidden=jourN<0;reveil()}
if(NO){$$('[data-jour]').forEach(b=>b.addEventListener('click',()=>{const j=+b.dataset.jour;jourN=j===jourN?-1:j;noms()}));const r=$('.tousjours');r&&r.addEventListener('click',()=>{jourN=-1;noms()})}
$$('[data-va]').forEach(b=>b.addEventListener('click',()=>va(b.dataset.va)));
$$('[data-src]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const i=a.dataset.src;va('sources');const l=$('#s'+i);$$('.src li').forEach(x=>x.classList.toggle('vise',x===l));requestAnimationFrame(()=>montre(l))}));
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(/^\w+$/.test(h)&&h!==onglet&&$('#o-'+h))ouvre(h)});
new ResizeObserver(()=>{OBST=null;ET.forEach(e=>{e.l=0});if(NO&&ET.length)noms();if($('.temps')){T.delete('pied');bas=E.pied=pied()}reveil()}).observe(scene);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{OBST=null;ET.forEach(e=>{e.l=0});reveil()});
new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)reveil()}).observe(scene);
toile.addEventListener('webglcontextlost',e=>{e.preventDefault();panne('Le dessin en relief s’est interrompu. Rechargez la page pour le relancer.')});
/* ---------- départ ---------- */
(async()=>{if(!M){panne();return}
 try{await charger('secteur')}catch(e){console.error(e);panne();return}
 for(const k in D.pts){const p=D.pts[k];if(!p.o)continue;const ou=p.ou||'secteur',R=S.secteur,z=ou==='secteur'?Math.max(p.p[2]||0,R.alt(p.p[0],p.p[1])):p.p[2],e=etiquette(k,[p.p[0],p.p[1],z+(p.h||.008)],p.n,p.c,p.r,p.o,ou);if(p.et){e.et=new Set(p.et);e.deb=Math.min(...p.et);e.lk=p.p[0].toFixed(1)+' '+p.p[1].toFixed(1)}if(p.cp)e.si=()=>onglet!=='coupe'||p.cp===coupe;if(p.rg)e.si=()=>!!regard&&p.rg.includes(regard);if(p.sa&&p.sa.length)e.si=()=>onglet!=='recit'||!p.sa.includes(pas);if(p.k0!=null)e.k=e.k0=p.k0}
 for(const e of ET)if(NO&&NO.lieux[e.id])e.si=()=>e.nb>0;if(NO)noms();reperes();const c=$('#heure');c.min=D.jour[0];c.max=D.jour[1];regle();const h=location.hash.slice(1);await ouvre(/^\w+$/.test(h)&&$('#o-'+h)?h:premier,{debut:1});document.documentElement.dataset.pret=1})();
window.__relief={M,E,ouvre,etape,choisir,habiller,tirer,placer,eclairer,voldegroupe,OB,PA,T,EV,MC,VO,POSE,S,peint,reveil,get ici(){return ici},get nuit(){return nuit}};
