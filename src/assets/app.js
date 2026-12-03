/* PostiFissi — script leggero, nessun tracciamento */
(function(){
  var root=document.documentElement;
  // Tema chiaro/scuro: rispetta il sistema, salva solo la scelta esplicita (localStorage, non cookie)
  var btn=document.querySelector('[data-theme-toggle]');
  function current(){return root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');}
  if(btn){btn.addEventListener('click',function(){var n=current()==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('pf-theme',n)}catch(e){}btn.setAttribute('aria-pressed',n==='dark')});}

  var DAY=864e5, now=Date.now();
  function daysLeft(iso){return Math.ceil((new Date(iso).getTime()-now)/DAY);}
  function badge(el,iso){
    var d=daysLeft(iso), ms=new Date(iso).getTime()-now;
    el.classList.remove('ok','warn','danger','off');
    if(ms<=0){el.textContent='Scaduto';el.classList.add('off');return 'expired';}
    if(d<=1){el.textContent='Scade oggi o domani';el.classList.add('danger');}
    else if(d<=7){el.textContent='Scade tra '+d+' giorni';el.classList.add('danger');}
    else if(d<=30){el.textContent='Scade tra '+d+' giorni';el.classList.add('warn');}
    else{el.textContent='Aperto · '+d+' giorni';el.classList.add('ok');}
    return 'open';
  }
  // Pagina dettaglio: se il bando è scaduto dopo l'ultima pubblicazione, lo segnaliamo subito
  var detail=document.querySelector('[data-detail-scadenza]');
  if(detail){var b=detail.querySelector('[data-badge]');var st=badge(b,detail.getAttribute('data-detail-scadenza'));if(st==='expired')detail.classList.add('is-expired');}

  // Liste: badge aggiornati + nascondi i bandi scaduti dalle liste dei bandi aperti
  var lists=document.querySelectorAll('[data-list]');
  lists.forEach(function(list){
    var showExpired=list.getAttribute('data-list')==='archive';
    list.querySelectorAll('[data-card]').forEach(function(c){
      var st=badge(c.querySelector('[data-badge]'),c.getAttribute('data-scadenza'));
      if(st==='expired'&&!showExpired){c.classList.add('hidden');c.setAttribute('data-expired','1');}
    });
  });

  // Motore di ricerca con filtri immediati (solo home e /concorsi/)
  var form=document.querySelector('[data-search]');
  if(!form)return;
  var list=document.querySelector('[data-list="open"]');
  var cards=[].slice.call(list.querySelectorAll('[data-card]'));
  var count=document.querySelector('[data-count]');
  var empty=document.querySelector('[data-empty]');
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
  var params=new URLSearchParams(location.search);
  ['q','regione','titolo','settore','scadenza','ordina'].forEach(function(k){var el=form.elements[k];if(el&&params.get(k))el.value=params.get(k);});
  function apply(push){
    var q=norm(form.elements.q.value.trim()), reg=form.elements.regione.value, tit=form.elements.titolo.value,
        set=form.elements.settore.value, sc=form.elements.scadenza.value, ord=form.elements.ordina.value;
    var visible=[];
    cards.forEach(function(c){
      if(c.getAttribute('data-expired')){return;}
      var ok=true;
      if(q&&norm(c.getAttribute('data-text')).indexOf(q)<0)ok=false;
      if(reg&&(c.getAttribute('data-regioni')||'').split('|').indexOf(reg)<0)ok=false;
      if(tit&&c.getAttribute('data-titolo')!==tit)ok=false;
      if(set&&c.getAttribute('data-settore')!==set)ok=false;
      if(sc){var d=daysLeft(c.getAttribute('data-scadenza'));if(d>parseInt(sc,10))ok=false;}
      c.classList.toggle('hidden',!ok); if(ok)visible.push(c);
    });
    visible.sort(function(a,b){
      if(ord==='posti')return (+b.getAttribute('data-posti')||0)-(+a.getAttribute('data-posti')||0);
      return new Date(a.getAttribute('data-scadenza'))-new Date(b.getAttribute('data-scadenza'));
    }).forEach(function(c){list.appendChild(c)});
    count.textContent=visible.length===1?'1 concorso aperto':visible.length+' concorsi aperti';
    empty.classList.toggle('hidden',visible.length>0);
    if(push){var p=new URLSearchParams();['q','regione','titolo','settore','scadenza','ordina'].forEach(function(k){var v=form.elements[k].value;if(v&&!(k==='ordina'&&v==='scadenza'))p.set(k,v)});var s=p.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:''));}
  }
  form.addEventListener('input',function(){apply(true)});
  form.addEventListener('change',function(){apply(true)});
  form.addEventListener('submit',function(e){e.preventDefault();apply(true);list.scrollIntoView({behavior:'smooth',block:'start'})});
  document.querySelectorAll('[data-reset]').forEach(function(reset){
  reset.addEventListener('click',function(){form.reset();apply(true)});});
  apply(false);
})();
