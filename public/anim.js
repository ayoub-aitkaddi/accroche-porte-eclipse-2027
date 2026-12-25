{const H=document.documentElement,$$=(s,r=document)=>[...r.querySelectorAll(s)],calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Compte à rebours, en jours entiers de calendrier, comme dans le blog
const n=(d=>Math.round((Date.UTC(2027,7,2)-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5))(new Date);
if(n>0)$$('[data-jours]').forEach(p=>{const [a,b]=p.dataset.jours.split('|'),t=document.createElement('b');p.append(a,t,b);t.textContent=n;
 if(!calme){const d=performance.now(),m=x=>{const u=Math.min(1,(x-d)/1100);t.textContent=Math.round(n+(1-u)**3*60);u<1&&requestAnimationFrame(m)};requestAnimationFrame(m)}});
// Accueil : le petit logo du menu apparaît quand le grand sort de l'écran
const g=document.querySelector('.tete'),b=document.querySelector('.barre');
if(g&&b){b.classList.add('grand');new IntersectionObserver(([e])=>b.classList.toggle('grand',e.isIntersecting),{rootMargin:'-35% 0px 0px 0px'}).observe(g)}
// Apparition en descendant : seulement ce qui est encore sous l'écran, donc rien n'est caché sans script.
// Jamais masqués : le tableau des horaires (#horaires, souvent ouvert par son ancre), le haut de la page (un écran et demi) et ce qui est déjà visible.
// Marge nulle : un élément apparaît dès son premier pixel à l'écran, sans bande vide en bas.
if(!calme&&'IntersectionObserver'in window){const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');o.unobserve(e.target)}}),{rootMargin:'0px'}),haut=innerHeight*1.5-scrollY;
 addEventListener('beforeprint',()=>$$('.att').forEach(x=>x.classList.add('vu')));
 $$('main h2,main .in>p,main .in>ul,main .in>ol,main .tb tbody tr,main .programme li,main figure,main .duo>div,main .souvenir>div,main .jeu .in').forEach(x=>{if(x.closest('.jeu')&&!x.matches('.jeu .in')||x.closest('#horaires'))return;const t=x.getBoundingClientRect().top;if(t<innerHeight||t<haut)return;
  x.classList.add('att');x.style.setProperty('--d',Math.min(5,[...x.parentNode.children].indexOf(x))*60+'ms');o.observe(x)})}
// Affiches : changer la langue des six images, sans quitter la page
$$('.langues button').forEach(b=>b.onclick=()=>{$$('.langues button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 $$('.aff article img').forEach((m,k)=>setTimeout(()=>{m.classList.add('change');const L=x=>x&&x.replace(/-(fr|en|es)(?=(-\d+)?\.webp)/g,'-'+b.dataset.l),u=L(m.getAttribute('src')),j=L(m.getAttribute('srcset')),p=new Image;p.onload=p.onerror=()=>setTimeout(()=>{if(j)m.srcset=j;m.src=u;m.classList.remove('change')},calme?0:200);if(j){p.sizes=m.sizes;p.srcset=j}p.src=u},calme?0:k*90))});
}
