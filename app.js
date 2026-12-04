(function(){
  var els=document.querySelectorAll('.rv,.bars,.cols');
  function show(el){
    el.classList.add('on');
    el.querySelectorAll('.f[data-w]').forEach(function(f){f.style.width=f.getAttribute('data-w')+'%';});
    el.querySelectorAll('i[data-h]').forEach(function(i){i.style.height=i.getAttribute('data-h')+'%';});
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
