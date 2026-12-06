(function(){
  var d=document.documentElement,K='folia2',mq=matchMedia('(prefers-color-scheme:dark)');
  var S=Object.assign({pref:'auto',tones:{day:0,night:0},size:0,font:'serif',depth:2},(function(){try{return JSON.parse(localStorage[K]||'{}')}catch(e){return{}}})());
  var NT={day:4,night:3};
  function save(){try{localStorage[K]=JSON.stringify(S)}catch(e){}}
  function mode(){return S.pref==='auto'?(mq.matches?'night':'day'):S.pref}
  function apply(){
    var m=mode();d.dataset.mode=m;d.dataset.tone=S.tones[m]<NT[m]?S.tones[m]:0;d.dataset.depth=S.depth;
    d.style.fontSize=(100+S.size*8)+'%';
    d.style.setProperty('--serif',S.font==='sans'?"'Space Grotesk',system-ui,sans-serif":"'Literata',Georgia,serif");
    paintPanel();
  }
  function pr(el,on){el.setAttribute('aria-pressed',on)}
  var SUN='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',MOON='<path d="M21 13A9 9 0 1111 3a7 7 0 0010 10z"/>';
  function paintPanel(){
    var ico=document.getElementById('ico');if(ico)ico.innerHTML=mode()==='night'?SUN:MOON;
    [].forEach.call(document.querySelectorAll('.aap [data-font]'),function(b){pr(b,b.dataset.font===S.font)});
    [].forEach.call(document.querySelectorAll('.aap [data-size]'),function(b){b.disabled=(+b.dataset.size<0&&S.size<=-2)||(+b.dataset.size>0&&S.size>=3)});
  }
  apply();mq.addEventListener&&mq.addEventListener('change',apply);
  addEventListener('DOMContentLoaded',function(){
    var btn=document.querySelector('.aab'),pan=document.getElementById('aap');
    if(btn&&pan){
      function open(o){pan.hidden=!o;btn.setAttribute('aria-expanded',o)}
      btn.onclick=function(e){e.stopPropagation();open(pan.hidden)};
      pan.onclick=function(e){e.stopPropagation()};
      document.addEventListener('click',function(){open(false)});
      document.addEventListener('keydown',function(e){if(e.key==='Escape'){open(false);btn.focus()}});
      pan.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
        if(b.dataset.size){S.size=Math.max(-2,Math.min(3,S.size+ +b.dataset.size))}
        else if(b.dataset.font){S.font=b.dataset.font}
        save();apply()});
      if(location.hash==='#aa')open(true);
    }
    var tb=document.getElementById('tone'),mb=document.getElementById('mode');
    if(tb)tb.onclick=function(){var m=mode();S.tones[m]=(S.tones[m]+1)%NT[m];save();apply()};
    if(mb)mb.onclick=function(){S.pref=mode()==='night'?'day':'night';save();apply()};
    paintPanel();
    var bs=[].slice.call(document.querySelectorAll('[data-level]'));
    function lv(n){S.depth=n;d.dataset.depth=n;bs.forEach(function(b){pr(b,b.dataset.level==n)});save()}
    bs.forEach(function(b){b.onclick=function(){lv(b.dataset.level)}});if(bs.length)lv(S.depth);
    var bar=document.querySelector('.bar'),y=0;
    if(bar)addEventListener('scroll',function(){var n=scrollY;bar.classList.toggle('away',n>y&&n>160&&pan&&pan.hidden);y=n},{passive:true});
    var links=[].slice.call(document.querySelectorAll('.rail a'));
    if(links.length&&'IntersectionObserver'in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.hash==='#'+e.target.id)})})},{rootMargin:'0px 0px -70% 0px'});
      links.forEach(function(a){var h=document.querySelector(a.hash);if(h)io.observe(h)});
    }
  });
})();
