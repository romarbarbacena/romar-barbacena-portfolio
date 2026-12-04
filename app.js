(function(){
  var els=document.querySelectorAll('.rv,.bars,.cols');
  function show(el){
    el.classList.add('on');
    el.querySelectorAll('.f[data-w]').forEach(function(f){f.style.width=f.getAttribute('data-w')+'%';});
    el.querySelectorAll('i[data-h]').forEach(function(i){i.style.height=i.getAttribute('data-h')+'%';});
  }
  var nav=document.querySelector('nav'),links=nav&&nav.querySelector('.links');
  if(links){
    var mb=document.createElement('button');mb.className='menu-btn';mb.setAttribute('aria-label','Menu');mb.setAttribute('aria-expanded','false');
    mb.innerHTML='<span></span><span></span><span></span>';
    nav.querySelector('.wrap').appendChild(mb);
    function setMenu(o){nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);}
    mb.addEventListener('click',function(){setMenu(!nav.classList.contains('open'));});
    links.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false);});
    document.addEventListener('click',function(e){if(!nav.contains(e.target))setMenu(false);});
  }
  var lb=document.getElementById('lb');
  if(lb&&lb.showModal){
    var li=lb.querySelector('img');
    document.querySelectorAll('.cert[data-src]').forEach(function(c){c.addEventListener('click',function(){li.src=c.getAttribute('data-src');li.alt=c.querySelector('img').alt;lb.showModal();});});
    lb.addEventListener('click',function(){lb.close();});
  }
  if(!('IntersectionObserver' in window)){els.forEach(show);return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target);}});},{threshold:.15});
  els.forEach(function(el){io.observe(el);});
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
