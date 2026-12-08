(function(){
  var B = window.SITE_BASE || '', q = document.getElementById('q'), box = document.getElementById('results');
  if(!q) return; var idx = null, sel = -1, items = [];
  var T = {e:['Employer','/employer/'], t:['Job title','/title/'], c:['City','/city/']};
  function load(){ if(idx) return Promise.resolve(idx);
    return fetch(B + '/assets/search-index.json').then(function(r){return r.json()}).then(function(d){
      idx = d.map(function(r){return {k:r[0], n:r[1], s:r[2], c:r[3], m:r[4], l:r[1].toLowerCase()}}); return idx; }); }
  function fmt(n){ return '$' + Math.round(n/1000) + 'k'; }
  function esc(s){ return s.replace(/[&<>"]/g, function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}); }
  function run(){ var v = q.value.trim().toLowerCase(); if(!v){ box.style.display='none'; return; }
    load().then(function(d){ var terms = v.split(/\s+/), pre = [], sub = [];
      for (var i=0;i<d.length && pre.length<12;i++){ var r=d[i], ok=true;
        for (var j=0;j<terms.length;j++){ if(r.l.indexOf(terms[j])<0){ok=false;break;} }
        if(!ok) continue; (r.l.indexOf(v)===0 ? pre : sub).push(r); }
      items = pre.concat(sub).slice(0,12); sel=-1;
      box.innerHTML = items.length ? items.map(function(r,i){ return '<a href="'+B+T[r.k][1]+r.s+'/" data-i="'+i+'"><span><span class="tag">'+T[r.k][0]+'</span>'+esc(r.n)+'</span><span class="rm">'+r.c.toLocaleString()+' LCAs · '+(r.m?fmt(r.m):'—')+'</span></a>'; }).join('')
        : '<a href="#" onclick="return false"><span class="muted">No pages match. Try a shorter name.</span></a>';
      box.style.display='block'; }); }
  q.addEventListener('input', run); q.addEventListener('focus', function(){ load(); if(q.value) run(); });
  q.addEventListener('keydown', function(e){ var a = box.querySelectorAll('a[data-i]'); if(!a.length) return;
    if(e.key==='ArrowDown'){sel=Math.min(sel+1,a.length-1);e.preventDefault();} else if(e.key==='ArrowUp'){sel=Math.max(sel-1,0);e.preventDefault();}
    else if(e.key==='Enter'){ (a[sel<0?0:sel]).click(); return; } else return;
    a.forEach(function(x,i){x.classList.toggle('on',i===sel)}); });
  document.addEventListener('click', function(e){ if(!box.contains(e.target) && e.target!==q) box.style.display='none'; });
})();
