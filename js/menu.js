/* Menu principal : le volet des chapitres s'ouvre au survol, au toucher ou au clavier. */
{const S=document.querySelector('.mn .sous'),f=S&&S.querySelector('.fl2');
 if(S){const ferme=()=>{S.classList.remove('ouv');f.setAttribute('aria-expanded','false')};
  f.addEventListener('click',()=>f.setAttribute('aria-expanded',String(S.classList.toggle('ouv'))));
  document.addEventListener('click',e=>{if(!S.contains(e.target))ferme()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')ferme()});
  S.addEventListener('focusout',e=>{if(!S.contains(e.relatedTarget))ferme()})}}
