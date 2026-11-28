
const b=document.querySelector('.burger'),n=document.querySelector('.nav');
b&&b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const lb=document.querySelector('.lb');
if(lb){const L=[...document.querySelectorAll('.mosaic a')],im=lb.querySelector('img');let at=0;
 const show=i=>{at=(i+L.length)%L.length;im.src=L[at].href;im.alt=L[at].querySelector('img').alt};
 L.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();show(i);lb.classList.add('open')}));
 lb.querySelector('.x').onclick=()=>lb.classList.remove('open');lb.querySelector('.pv').onclick=()=>show(at-1);lb.querySelector('.nx').onclick=()=>show(at+1);
 lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('open')});
 document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});}
const f=document.getElementById('bf');
f&&f.addEventListener('submit',e=>{e.preventDefault();const g=k=>((f.elements[k]&&f.elements[k].value)||'').trim();
 const prog=[...f.querySelectorAll('input[name=prog]:checked')].map(x=>x.value).join(', ')||'Not sure yet, please advise';
 const t=['Hi The Dog Dean, I would like to book.','Programme: '+prog,'My name: '+g('name'),'Dog: '+g('dog')+(g('breed')?' ('+g('breed')+')':'')+(g('age')?', '+g('age'):''),'Area: '+g('area')].join('\n')+(g('msg')?'\nAbout my dog: '+g('msg'):'');
 window.open('https://wa.me/254740172785?text='+encodeURIComponent(t),'_blank')});
