
(function(){
  var d=document.querySelector('[data-drawer]'),b=document.querySelector('[data-burger]');
  function lock(on){document.documentElement.style.overflow=on?'hidden':'';}
  function closeD(){if(!d)return;d.classList.remove('is-open');lock(false);}
  if(b)b.addEventListener('click',function(){if(!d)return;var open=d.classList.toggle('is-open');lock(open);});
  if(d){d.addEventListener('click',function(e){if(e.target===d||e.target.closest('[data-close]'))closeD();});
    [].forEach.call(d.querySelectorAll('a'),function(a){a.addEventListener('click',closeD);});}
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeD();});

  var box=document.getElementById('stack');
  if(!box) return;
  function val(k){var el=box.querySelector('[data-q="'+k+'"] [aria-pressed="true"]');return el?parseFloat(el.getAttribute('data-v')):null;}
  function fmt(n){return String(Math.round(n*10)/10).replace('.',',');}
  function calc(){
    var L=val('l')||6, H=val('h')||1.5, S=val('s')||4, breed=box.querySelector('[data-q="b"] [aria-pressed="true"]').getAttribute('data-b')||'хвоя';
    var skl=Math.round(L*H*S*10)/10;
    var k=breed==='хвоя'?0.7:0.65;
    var plot=Math.round(skl*k*10)/10;
    var weight=Math.round(plot*(breed==='хвоя'?0.75:0.85)*10)/10;
    document.getElementById('st-skl').textContent=fmt(skl)+' м³';
    document.getElementById('st-plot').textContent=fmt(plot)+' м³';
    document.getElementById('st-w').textContent='≈ '+fmt(weight)+' т';
    document.getElementById('st-k').textContent='коэффициент '+String(k).replace('.',',')+' ('+breed.toLowerCase()+')';
    var bar=document.getElementById('st-bar');
    bar.style.width=Math.min(100,Math.round(plot/40*100))+'%';
  }
  box.addEventListener('click',function(e){
    var t=e.target.closest('[data-v]'); if(!t||!box.contains(t)) return;
    var g=t.parentNode; [].forEach.call(g.children,function(c){if(c.hasAttribute('data-v'))c.setAttribute('aria-pressed','false');});
    t.setAttribute('aria-pressed','true'); calc();
  });
  calc();
})();
