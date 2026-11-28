(function(){
  'use strict';
  var WA='244953261877';
  var wa=function(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)};
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Carregamento
  window.addEventListener('load',function(){
    setTimeout(function(){$('#loader').classList.add('off');document.body.classList.add('ready')},reduce?0:500);
  });
  setTimeout(function(){$('#loader').classList.add('off');document.body.classList.add('ready')},3000);

  // Links WhatsApp (data-wa)
  $$('[data-wa]').forEach(function(a){
    a.href=wa(a.getAttribute('data-wa'));a.target='_blank';a.rel='noopener';
  });

  // Cabeçalho
  var header=$('#header');
  var onScroll=function(){header.classList.toggle('solid',window.scrollY>40);parallax()};

  // Menu mobile
  var burger=$('#burger'),nav=$('#nav');
  var setMenu=function(o){nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');document.body.style.overflow=o?'hidden':''};
  burger.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  $$('a',nav).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});

  // Parallax subtil
  var pars=$$('[data-parallax]');
  function parallax(){
    if(reduce)return;
    pars.forEach(function(el){
      var host=el.closest('section,figure'),r=host.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight)return;
      var y=(r.top+r.height/2-innerHeight/2)*-.06;
      el.style.transform='translate3d(0,'+y.toFixed(1)+'px,0)';
    });
  }
  var tick=false;
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){onScroll();tick=false})}},{passive:true});
  onScroll();

  // Revelar ao fazer scroll
  var rv=$$('.rv');
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
    rv.forEach(function(el,i){el.style.transitionDelay=(i%4)*60+'ms';io.observe(el)});
  }else rv.forEach(function(el){el.classList.add('in')});

  // Filtros da galeria
  var items=$$('.g');
  $$('.filters button').forEach(function(b){
    b.addEventListener('click',function(){
      $$('.filters button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
      var f=b.dataset.f;
      items.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.dataset.cat!==f)});
    });
  });

  // Lightbox
  var lb=$('#lb'),img=$('#lb-img'),idx=0,last=null;
  var vis=function(){return items.filter(function(g){return !g.classList.contains('hide')})};
  function show(i){
    var v=vis();if(!v.length)return;
    idx=(i+v.length)%v.length;
    var im=$('img',v[idx]);img.style.animation='none';void img.offsetWidth;img.style.animation='';
    img.src=im.src;img.alt=im.alt;
  }
  function open(g){last=g;lb.hidden=false;document.body.style.overflow='hidden';show(vis().indexOf(g));$('#lb-x').focus()}
  function close(){lb.hidden=true;document.body.style.overflow='';if(last)last.focus()}
  items.forEach(function(g){g.addEventListener('click',function(){open(g)})});
  $('#lb-x').addEventListener('click',close);
  $('#lb-p').addEventListener('click',function(){show(idx-1)});
  $('#lb-n').addEventListener('click',function(){show(idx+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){if(!lb.hidden)close();else setMenu(false)}
    if(lb.hidden)return;
    if(e.key==='ArrowLeft')show(idx-1);
    if(e.key==='ArrowRight')show(idx+1);
  });

  // Formulário -> WhatsApp
  var form=$('#form');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var f={nome:$('#f-nome'),serv:$('#f-serv'),data:$('#f-data'),msg:$('#f-msg')},ok=true,today=new Date().toISOString().slice(0,10);
    Object.keys(f).forEach(function(k){
      var el=f[k],v=el.value.trim(),err='';
      if(!v)err='Preencha este campo.';
      else if(k==='nome'&&v.length<2)err='Indique o seu nome.';
      else if(k==='data'&&v<today)err='Escolha uma data a partir de hoje.';
      el.parentNode.querySelector('small').textContent=err;
      el.setAttribute('aria-invalid',!!err);
      if(err&&ok){ok=false;el.focus()}
    });
    if(!ok)return;
    var d=f.data.value.split('-').reverse().join('/');
    var t='Olá! Gostaria de fazer um pedido na E M Empire\'s.\n\n*Nome:* '+f.nome.value.trim()+'\n*Serviço:* '+f.serv.value+'\n*Data pretendida:* '+d+'\n*Mensagem:* '+f.msg.value.trim();
    window.open(wa(t),'_blank','noopener');
  });
  var dt=$('#f-data');dt.min=new Date().toISOString().slice(0,10);
})();
