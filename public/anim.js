{const H=document.documentElement,$$=(s,r=document)=>[...r.querySelectorAll(s)],calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Compte à rebours, en jours entiers de calendrier, comme dans le blog
const n=(d=>Math.round((Date.UTC(2027,7,2)-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5))(new Date);
if(n>0)$$('[data-jours]').forEach(p=>{const [a,b]=p.dataset.jours.split('|'),t=document.createElement('b');p.append(a,t,b);t.textContent=n;
 if(!calme){const d=performance.now(),m=x=>{const u=Math.min(1,(x-d)/1100);t.textContent=Math.round(n+(1-u)**3*60);u<1&&requestAnimationFrame(m)};requestAnimationFrame(m)}});
// Accueil : le petit logo du menu apparaît quand le grand sort de l'écran
const g=document.querySelector('.tete'),b=document.querySelector('.barre');
if(g&&b){b.classList.add('grand');new IntersectionObserver(([e])=>b.classList.toggle('grand',e.isIntersecting),{rootMargin:'-35% 0px 0px 0px'}).observe(g)}
// Apparition en descendant : seulement ce qui est encore sous l'écran, donc rien n'est caché sans script
if(!calme&&'IntersectionObserver'in window){const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 $$('main h2,main .in>p,main .in>ul,main .in>ol,main .tb tbody tr,main .programme li,main figure,main .duo>div,main .souvenir>div,main .jeu .in').forEach(x=>{if(x.closest('.jeu')&&!x.matches('.jeu .in'))return;if(x.getBoundingClientRect().top<innerHeight)return;
  x.classList.add('att');x.style.setProperty('--d',Math.min(5,[...x.parentNode.children].indexOf(x))*60+'ms');o.observe(x)})}
// Affiches : changer la langue des six images, sans quitter la page
$$('.langues button').forEach(b=>b.onclick=()=>{$$('.langues button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 $$('.aff article img').forEach((m,k)=>setTimeout(()=>{m.classList.add('change');const u=m.getAttribute('src').replace(/-(fr|en|es)\.webp/,'-'+b.dataset.l+'.webp'),p=new Image;p.onload=p.onerror=()=>setTimeout(()=>{m.src=u;m.classList.remove('change')},calme?0:200);p.src=u},calme?0:k*90))});
}
