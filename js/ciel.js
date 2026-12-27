/* Page « Vu du ciel » : onglets, curseurs et liens directs vers un lieu (vu-du-ciel.html#ciel-vassieux). */
{const T=$$('.tri[data-pan] button'),P=$$('.pan'),v=(id,f)=>{T.forEach(b=>{const o=b.getAttribute('aria-controls')===id;b.setAttribute('aria-selected',o);b.tabIndex=o?0:-1;if(o&&f)b.focus()});P.forEach(p=>p.hidden=p.id!==id)};
 T.forEach((b,i)=>{b.onclick=()=>v(b.getAttribute('aria-controls'));b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();v(T[(i+d+T.length)%T.length].getAttribute('aria-controls'),1)}}});
 $$('.cmp input[type=range]').forEach(i=>{const v=()=>i.parentElement.style.setProperty('--p',i.value+'%');i.addEventListener('input',v);v()})
 const lien=()=>{const f=location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1))),p=f&&f.closest('.pan');if(p){v(p.id);f.scrollIntoView()}};addEventListener('hashchange',lien);lien()}
