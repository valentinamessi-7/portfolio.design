(function(){
  var root=document.documentElement;
  function setLang(l){
    root.setAttribute('data-lang',l);root.setAttribute('lang',l);
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===l?'true':'false')});
    try{localStorage.setItem('vm-lang',l)}catch(e){}
  }
  var saved=null;try{saved=localStorage.getItem('vm-lang')}catch(e){}
  if(location.hash==='#en')saved='en';
  if(saved==='en'||saved==='es')setLang(saved);
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.set)})});

  var bar=document.getElementById('progress');
  function onScroll(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%'}
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('pre');io.unobserve(e.target)}})},{threshold:.1});
    document.querySelectorAll('.rv').forEach(function(el){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pre');io.observe(el)}});
  }

  var fb=document.querySelectorAll('.filters button');
  fb.forEach(function(b){b.addEventListener('click',function(){
    var f=b.dataset.f;
    fb.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    document.querySelectorAll('.proj').forEach(function(p){p.classList.toggle('hidden',f!=='all'&&p.dataset.c!==f)});
  })});

  var lbEl=document.getElementById('lb');
  var items=!lbEl?[]:[].slice.call(document.querySelectorAll('.app,.hero,.zoom')),lb=document.getElementById('lb'),li=document.getElementById('lb-img'),lc=document.getElementById('lb-cap'),cur=0;
  function show(i){
    cur=(i+items.length)%items.length;
    var m=items[cur],img=m.querySelector('img');
    li.innerHTML='<img src="'+img.getAttribute('src')+'" alt="'+(img.alt||'')+'">';
    var cap=(m.dataset.cap||'').split(' / ');
    lc.textContent=root.getAttribute('data-lang')==='en'&&cap[1]?cap[1]:cap[0];
    lb.classList.add('open');
  }
  items.forEach(function(m,i){m.tabIndex=0;m.addEventListener('click',function(){show(i)});m.addEventListener('keydown',function(e){if(e.key==='Enter')show(i)})});
  if(lbEl){document.getElementById('lb-prev').onclick=function(){show(cur-1)};
  document.getElementById('lb-next').onclick=function(){show(cur+1)};
  document.getElementById('lb-close').onclick=function(){lb.classList.remove('open')};
  lb.addEventListener('click',function(e){if(e.target===lb)lb.classList.remove('open')});}
  document.addEventListener('keydown',function(e){if(!lb||!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});

  var cp=document.getElementById('copy'),t=document.getElementById('toast');
  if(cp)cp.addEventListener('click',function(){
    var m=cp.dataset.mail,en=root.getAttribute('data-lang')==='en';
    try{navigator.clipboard.writeText(m).then(function(){t.textContent=en?'Email copied ✓':'Mail copiado ✓'},function(){t.textContent=(en?'Copy it by hand: ':'Copialo a mano: ')+m})}
    catch(e){t.textContent=(en?'Copy it by hand: ':'Copialo a mano: ')+m}
  });
})();
