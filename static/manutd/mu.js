// Shared bits for the Manchester United hub pages.
window.MU=(function(){
  var TEAM=33;
  // five sections; "own" = the page names (MU.nav's argument) that light each one
  var NAV=[["/manutd/","Matches",["Hub","Trips"]],["/manutd/season/","Season",["Season"]],["/manutd/squad/","Players",["Squad","Academy"]],["/manutd/history/","Archive",["History","Highlights"]],["/manutd/kits/","Shirts",["Shirts"]]];
  // the row of links under the masthead, one list a section (Season has tabs of its own); second item = other addresses that light the link
  var SUB=[[["/manutd/news/","News"],["/manutd/trips/","Plan a trip"],["/manutd/grounds/","Ground guides"],["/manutd/highlights/","Highlights"]],[],
    [["/manutd/squad/","Squad"],["/manutd/youth/","Academy and loans"],["/manutd/numbers/","Squad numbers"],["/manutd/where/","Where did they go?"]],
    [["/manutd/history/seasons/","Seasons",["/manutd/history/season/"]],["/manutd/history/records/","Records"],["/manutd/rivalry/","Rivalries"],["/manutd/comebacks/","Comebacks"],["/manutd/find/","Find a match"]],
    [["/manutd/kits/","Shirt museum"],["/manutd/shelf/","Bookshelf"]]];
  // everyday short names, for headlines
  var SHORTN={"Manchester United":"United","Manchester City":"City","Nottingham Forest":"Forest","Crystal Palace":"Palace","Wolverhampton Wanderers":"Wolves","West Ham United":"West Ham","Tottenham Hotspur":"Tottenham","Brighton & Hove Albion":"Brighton","Newcastle United":"Newcastle","Leeds United":"Leeds","Ipswich Town":"Ipswich","Hull City":"Hull","Coventry City":"Coventry","Leicester City":"Leicester","AFC Bournemouth":"Bournemouth","Bayern München":"Bayern","Paris Saint Germain":"PSG"};
  function short(n){return SHORTN[n]||n}
  // Wide tables scroll sideways on narrow screens instead of being clipped: every table.mu gets a scroll wrapper, including ones rendered later.
  function wrapTables(root){(root||document).querySelectorAll("table.mu").forEach(function(t){if(t.parentElement&&t.parentElement.classList.contains("tw"))return; var w=document.createElement("div"); w.className="tw"; t.parentNode.insertBefore(w,t); w.appendChild(t)})}
  if(window.MutationObserver){new MutationObserver(function(ms){var hit=false; ms.forEach(function(m){if(m.addedNodes.length)hit=true}); if(hit)wrapTables()}).observe(document.documentElement,{childList:true,subtree:true})}
  document.addEventListener("DOMContentLoaded",function(){wrapTables()});
  // Installed app: a short crest splash on the first page of a session, carrying on from the iOS launch image.
  (function(){try{var sa=window.navigator.standalone===true||matchMedia("(display-mode: standalone)").matches; if(!sa||sessionStorage.getItem("mu:splash"))return; sessionStorage.setItem("mu:splash","1");
    var d=document.createElement("div"); d.className="splash"; d.innerHTML='<img src="/manutd/assets/crest.png" alt="">'; (document.body||document.documentElement).appendChild(d);
    setTimeout(function(){d.classList.add("out"); setTimeout(function(){d.remove()},500)},900)}catch(e){}})();
  // Appearance: auto (device) / light / dark, remembered on this device; the switch sits in the footer of every page.
  function theme(mode){try{if(mode==="auto")localStorage.removeItem("mu:theme"); else localStorage.setItem("mu:theme",mode)}catch(e){} if(mode==="auto")document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme",mode);
    var m=document.querySelector('meta[name="theme-color"]'); if(m)m.setAttribute("content",getComputedStyle(document.documentElement).getPropertyValue("--mastbg").trim()||"#da020e");
    document.querySelectorAll(".themesw button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.m===mode)})}
  (function(){try{var t=localStorage.getItem("mu:theme"); if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}})();
  function themeSwitch(){var f=document.querySelector("footer.mu"); if(!f||f.querySelector(".themesw"))return; var cur="auto"; try{cur=localStorage.getItem("mu:theme")||"auto"}catch(e){}
    var d=document.createElement("span"); d.className="themesw"; d.setAttribute("role","group"); d.setAttribute("aria-label","Appearance"); d.innerHTML=["auto","light","dark"].map(function(m){return '<button type="button" data-m="'+m+'" aria-pressed="'+(m===cur)+'">'+m+'</button>'}).join("");
    d.addEventListener("click",function(e){var b=e.target.closest("button"); if(b)theme(b.dataset.m)}); f.appendChild(document.createTextNode(" Appearance:")); f.appendChild(d)}
  // Site footer: who we are, official links and Richard's other sites; the page's own source note,
  // appearance, language and cookie controls follow underneath as before.
  function siteFooter(){var f=document.querySelector("footer.mu"); if(!f||f.querySelector(".sitefoot"))return;
    function col(h,links){return '<div class="fcol"><h2>'+h+'</h2><ul>'+links.map(function(l){return '<li><a href="'+l[0]+'"'+(/^https?:/.test(l[0])?' target="_blank" rel="noopener"':'')+'>'+l[1]+'</a></li>'}).join("")+'</ul></div>'}
    var sis=[["https://irelandfootball.wiki/","Ireland Football","irelandfootball.wiki","irelandfootball"],["https://irelandrugby.wiki/","Ireland Rugby","irelandrugby.wiki","irelandrugby"],["https://limerickhurling.wiki/","Limerick Hurling","limerickhurling.wiki","limerickhurling"],["https://footballclub.wiki/","Football Club Wiki","footballclub.wiki","footballclub"]];
    var d=document.createElement("div"); d.className="sitefoot";
    d.innerHTML='<div class="fbrand"><a class="fname" href="/manutd/"><img src="/manutd/assets/crest-44.webp" alt="" width="36" height="36"><span translate="no">Manchester United</span></a><p class="fdata">Data: API-Football, Wikipedia (CC BY-SA), Wikimedia Commons.</p></div>'+
      '<div class="fcols" id="more">'+col("Official",[["https://www.manutd.com/","manutd.com"],["https://tickets.manutd.com/","Tickets"],["/manutd/links/","More links"],["/manutd/accessibility/","Accessibility"]])+'</div>'+
      '<div class="fsis"><h2>Other sites</h2><ul>'+sis.map(function(x){return '<li><a href="'+x[0]+'" target="_blank" rel="noopener"><img src="/manutd/assets/sites/'+x[3]+'.png" alt="" width="40" height="40" loading="lazy" decoding="async"><span><b translate="no">'+x[1]+'</b><small translate="no">'+x[2]+'</small></span></a></li>'}).join("")+'</ul></div>';
    f.insertBefore(d,f.firstChild); f.classList.add("big")}
  document.addEventListener("DOMContentLoaded",siteFooter);
  document.addEventListener("DOMContentLoaded",themeSwitch);
  // Cookie consent for analytics (Consent Mode v2). Nothing is stored or sent to Google until "Accept"; "No thanks" keeps
  // the denied default and remembers that. A "Cookies" control in the footer reopens the choice.
  function consentGet(){try{return localStorage.getItem("mu:consent")||""}catch(e){return ""}}
  function consentSet(v){try{localStorage.setItem("mu:consent",v)}catch(e){} if(window.gtag)gtag("consent","update",{analytics_storage:v==="granted"?"granted":"denied"}); var b=document.getElementById("consent"); if(b)b.remove()}
  function consentBar(){if(document.getElementById("consent"))return; var d=document.createElement("div"); d.id="consent"; d.className="consent"; d.setAttribute("role","region"); d.setAttribute("aria-label","Cookies");
    d.innerHTML='<p>This site uses Google Analytics to count visits. No ads, nothing personal — just which pages get read. <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener">How Google uses the data</a>.</p><div class="acts"><button type="button" class="btn" data-c="granted">Accept</button><button type="button" class="btn ghost" data-c="denied">No thanks</button></div>';
    d.addEventListener("click",function(e){var b=e.target.closest("button"); if(b)consentSet(b.dataset.c)}); document.body.appendChild(d)}
  var EEA="AT,BE,BG,HR,CY,CZ,DK,EE,FI,FR,DE,GR,HU,IE,IT,LV,LT,LU,MT,NL,PL,PT,RO,SK,SI,ES,SE,IS,LI,NO,GB,CH".split(",");
  function consentNeeded(){var m=document.querySelector('meta[name="mu-country"]'), cc=m?m.content:""; return !cc||EEA.indexOf(cc)>=0}
  document.addEventListener("DOMContentLoaded",function(){if(consentNeeded()&&!consentGet())consentBar(); var f=document.querySelector("footer.mu"); if(f&&!f.querySelector(".cookies")){var a=document.createElement("button"); a.type="button"; a.className="cookies"; a.textContent="Cookies"; a.addEventListener("click",function(){consentBar()}); f.appendChild(document.createTextNode(" · ")); f.appendChild(a)}});

  function nav(active){
    var el=document.querySelector("nav.munav"); if(!el)return;
    document.querySelectorAll("header.mu h1 br").forEach(function(br){br.replaceWith(" ")});   // the wordmark sits on one line now
    var HERE=location.pathname.replace(/^(?!\/manutd\/)\//,"/manutd/");
    // where we are: a page in one of the link rows belongs to that section, whatever name it passed
    var sec=-1, at=function(l){return HERE.indexOf(l[0])===0||(l[2]||[]).some(function(u){return HERE.indexOf(u)===0})};
    SUB.forEach(function(L,i){if(L.some(at))sec=i}); if(sec<0)NAV.forEach(function(n,i){if(n[2].indexOf(active)>=0)sec=i});
    el.innerHTML=NAV.map(function(n,i){return '<a href="'+n[0]+'"'+(i===sec?' aria-current="'+(HERE===n[0]?"page":"true")+'"':'')+'>'+n[1]+'</a>'}).join("")+'<form class="musearch" role="search" action="/manutd/search/"><input type="search" name="q" placeholder="Search" aria-label="Search the site" autocomplete="off"><div class="hits" hidden></div></form>';
    searchBox(el.querySelector(".musearch"));
    // phone tab bar: the same five sections, the current one lit
    var ICON=['<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/>','<path d="M4 6h16M4 12h16M4 18h10"/>','<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>','<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>','<path d="M8 4 4 7l2 4 2-1v10h8V10l2 1 2-4-4-3a4 4 0 0 1-8 0Z"/>'];
    // sticky masthead: the red header and section bar travel together; --mast tells sticky tabs and anchors how tall it is
    (function(){var h=document.querySelector("header.mu"), n=document.querySelector("nav.munav"); if(!h||h.parentNode.classList.contains("mast"))return;
      var m=document.createElement("div"); m.className="mast"; h.parentNode.insertBefore(m,h); m.appendChild(h); if(n)m.appendChild(n); askFab(m);
      if(sec>=0&&SUB[sec].length){var sn=document.createElement("nav"); sn.className="subnav"; sn.setAttribute("aria-label","In this section"); sn.innerHTML='<div>'+SUB[sec].map(function(l){return '<a href="'+l[0]+'"'+(at(l)?' aria-current="'+(HERE===l[0]?"page":"true")+'"':'')+'>'+l[1]+'</a>'}).join("")+'</div>'; m.parentNode.insertBefore(sn,m.nextSibling);
        var cur=sn.querySelector("[aria-current]"); if(cur)sn.firstChild.scrollLeft=cur.offsetLeft-20}
      // the wordmark; the page's own heading text moves into a title band under the masthead (the full-width pages have their own)
      var br=h.querySelector(".brand"), h1=br&&br.querySelector("h1"), fr=h.querySelector(".from");
      if(br&&!br.querySelector(".bname")){var w=document.createElement("span"); w.className="bname"; w.setAttribute("translate","no"); w.textContent="Manchester United"; br.appendChild(w)}
      if(h1){var ph=document.createElement("div"); ph.className="pagehead"+(/\/(club|player|manager|rivalry|where|history\/(season|seasons|records|managers|opponents|timeline))\//.test(location.pathname)?" detail":""); h1.className="sr"; ph.appendChild(h1); if(fr)ph.appendChild(fr); var sb0=m.parentNode.querySelector(".subnav")||m; sb0.parentNode.insertBefore(ph,sb0.nextSibling)}
      // phones: the search opens from the magnifier
      if(n&&!n.classList.contains("nosearch")){var sb=document.createElement("button"); sb.type="button"; sb.className="sbtn"; sb.setAttribute("aria-label","Search"); sb.setAttribute("aria-expanded","false"); sb.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg>'; h.appendChild(sb);
        sb.addEventListener("click",function(){var on=n.classList.toggle("open"); sb.setAttribute("aria-expanded",on); if(on)n.querySelector("input").focus()})}
      // 0 when the masthead isn't pinned (short screens, see mu.css), so sticky pills and anchors don't leave a gap for it
      function set(){document.documentElement.style.setProperty("--mast",(getComputedStyle(m).position==="sticky"?m.offsetHeight:0)+"px")} set(); if(window.ResizeObserver)new ResizeObserver(set).observe(m); window.addEventListener("resize",set,{passive:true})})();
    var old=document.querySelector("nav.mutabs"); if(old)old.remove();
    var t=document.createElement("nav"); t.className="mutabs"; t.setAttribute("aria-label","Sections");
    t.innerHTML=NAV.map(function(x,i){return '<a href="'+x[0]+'"'+(i===sec?' aria-current="'+(HERE===x[0]?"page":"true")+'"':'')+'><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">'+ICON[i]+'</svg>'+x[1]+'</a>'}).join("");
    document.body.appendChild(t);
  }
  // ---- Site search: /manutd/search.json is [title, kind, url, subtitle, aliases]; loaded on first keystroke, matched client-side.
  var IDX=null, GROUP={player:"Players",manager:"Managers",club:"Clubs",season:"Seasons",match:"Matches",kit:"Kits",ground:"Grounds",book:"Media",doc:"Media",film:"Media",pod:"Media",page:"Sections"}, GORDER=["Players","Managers","Clubs","Seasons","Matches","Media","Kits","Grounds","Sections"], KIND={player:"Player",manager:"Manager",club:"Club",season:"Season",kit:"Kit",ground:"Ground",book:"Book",doc:"Documentary",film:"Film",pod:"Podcast",match:"Match",page:"Section"};
  function fold(t){return String(t||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/æ/g,"ae").replace(/ø/g,"o").replace(/ß/g,"ss").replace(/[đð]/g,"d").replace(/ł/g,"l").replace(/þ/g,"th").replace(/[’']/g,"").replace(/[–—]/g,"-")}
  function loadIndex(){return IDX||(IDX=fetch("/manutd/search.json").then(function(r){return r.json()}).then(function(j){return j.map(function(e){return {t:e[0],k:e[1],u:e[2],s:e[3]||"",a:e[4]||[],f:fold(e[0]),fa:(e[4]||[]).map(fold),fs:fold(e[3]||"")}})}))}
  function search(q,n){
    var terms=fold(q).split(/\s+/).filter(Boolean); if(!terms.length)return Promise.resolve([]);
    return loadIndex().then(function(ix){
      var out=[];
      ix.forEach(function(e){
        var sc=0;
        for(var i=0;i<terms.length;i++){var t=terms[i], w=0;
          if(e.f===t)w=100; else if(e.f.split(/[\s,]+/).indexOf(t)>=0)w=70; else if(e.f.indexOf(t)===0)w=60; else if(e.f.indexOf(" "+t)>=0)w=50; else if(e.f.indexOf(t)>=0)w=30;
          else if(e.fa.some(function(a){return a===t}))w=80; else if(e.fa.some(function(a){return a.indexOf(t)>=0}))w=35;
          else if(e.fs.indexOf(t)>=0)w=10;
          if(!w){sc=0;break} sc+=w}
        if(sc){ var person=e.k==="player"||e.k==="manager";
          // a person's surname typed on its own is as good as an exact title ("rooney" → Wayne Rooney before the documentary)
          if(person&&terms.length===1&&e.f.split(/[\s,]+/).indexOf(terms[0])>=0)sc=Math.max(sc,100);
          if(person)sc+=35; else if(e.k==="club")sc+=15; else if(e.k==="season"||e.k==="ground")sc+=8; else if(e.k==="kit")sc-=8; else if(/^(book|doc|film|pod)$/.test(e.k))sc-=10;
          out.push({e:e,sc:sc}) }
      });
      out.sort(function(a,b){return b.sc-a.sc||a.e.t.length-b.e.t.length||a.e.t.localeCompare(b.e.t)});
      return out.slice(0,n||8).map(function(x){return x.e});
    });
  }
  function hit(e,q){var re=q?new RegExp("("+fold(q).split(/\s+/).filter(Boolean).map(function(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}).join("|")+")","ig"):null;
    var t=esc(e.t); if(re)t=t.replace(re,"<mark>$1</mark>");
    return '<a href="'+e.u+'"><span class="k">'+(KIND[e.k]||e.k)+'</span><span class="t">'+t+(e.s?'<small>'+esc(e.s)+'</small>':'')+'</span></a>'}
  function searchBox(form){
    if(!form)return; var inp=form.querySelector("input"), box=form.querySelector(".hits"), sel=-1, last="";
    function render(list,q){box.innerHTML=list.map(function(e){return hit(e,q)}).join("")+(list.length?'<a class="all" href="/manutd/search/?q='+encodeURIComponent(q)+'">All results for “'+esc(q)+'” →</a>':'<span class="none">Nothing matches “'+esc(q)+'”</span>'); box.hidden=false; sel=-1}
    inp.addEventListener("input",function(){var q=inp.value.trim(); last=q; if(q.length<2){box.hidden=true;return} search(q,8).then(function(l){if(q===last)render(l,q)})});
    inp.addEventListener("focus",function(){if(inp.value.trim().length>=2&&box.innerHTML)box.hidden=false});
    inp.addEventListener("keydown",function(ev){var as=box.querySelectorAll("a"); if(ev.key==="ArrowDown"||ev.key==="ArrowUp"){ev.preventDefault(); if(!as.length)return; sel=(sel+(ev.key==="ArrowDown"?1:-1)+as.length)%as.length; as.forEach(function(a,i){a.classList.toggle("sel",i===sel)}); as[sel].scrollIntoView({block:"nearest"})}
      else if(ev.key==="Enter"&&sel>=0&&as[sel]){ev.preventDefault(); location.href=as[sel].href} else if(ev.key==="Escape"){box.hidden=true}});
    box.addEventListener("keydown",function(ev){if(ev.key==="Escape"){ev.preventDefault(); inp.focus(); box.hidden=true}});   // Escape from a focused suggestion closes the list and returns to the field
    form.addEventListener("focusout",function(){setTimeout(function(){if(!form.contains(document.activeElement))box.hidden=true},0)});   // tabbing out of the form closes it
    var live=document.createElement("div"); live.className="sr"; live.setAttribute("role","status"); live.setAttribute("aria-live","polite"); form.appendChild(live);
    var _render=render; render=function(list,q){_render(list,q); live.textContent=list.length?list.length+" suggestion"+(list.length===1?"":"s")+" for "+q:"No matches for "+q};
    document.addEventListener("click",function(ev){if(!form.contains(ev.target))box.hidden=true});
    document.addEventListener("keydown",function(ev){if(ev.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ev.preventDefault(); inp.focus()}});
  }
  // A Home Screen app (and Safari's back/forward cache) resumes the page exactly as it was, so a hub opened before a match
  // still shows the old result days later. Coming back after 10+ minutes away: drop the cached API answers and reload.
  (function(){var hid=0, T=6e5; function fresh(){try{Object.keys(sessionStorage).forEach(function(k){if(k.indexOf("mu:/api/")===0)sessionStorage.removeItem(k)})}catch(e){} location.reload()}
    if(/^\/(manutd\/)?ask\//.test(location.pathname))return;   // keep a typed question and its answer
    document.addEventListener("visibilitychange",function(){if(document.hidden)hid=Date.now(); else if(hid&&Date.now()-hid>T)fresh()});
    window.addEventListener("pageshow",function(e){if(e.persisted&&hid&&Date.now()-hid>T)fresh()});
    window.addEventListener("pagehide",function(){hid=Date.now()})})();
  // GET /api/<name>?..., cached in sessionStorage for 30 min so page hops don't re-hit the Worker.
  function api(name,params){
    params=Object.assign({},params||{},{v:"3"});   // bumps the URL so browsers drop copies cached by earlier Worker builds
    if(/wiki/.test(name)&&window.MU_LANG&&MU_LANG!=="en")params.lang=MU_LANG;   // that language's Wikipedia lead where an article exists
    var q="?"+Object.keys(params).map(function(k){return k+"="+encodeURIComponent(params[k])}).join("&");
    var url="/api/"+name+q, key="mu:"+url;
    try{var c=JSON.parse(sessionStorage.getItem(key)||"null"); if(c&&Date.now()-c.t<18e5)return Promise.resolve(c.v)}catch(e){}
    if(api._inflight[url])return api._inflight[url];
    return api._inflight[url]=fetch(url).then(function(r){var age=parseInt(r.headers.get("x-age")||"0",10)||0; return r.json().then(function(j){if(j&&typeof j==="object")j._fetched=Date.now()-age*1000; return j})}).then(function(j){
      if(j.errors&&Object.keys(j.errors).length){var e=new Error(JSON.stringify(j.errors)); e.api=true; throw e}
      if(j.message)throw Object.assign(new Error(j.message),{api:true});
      try{sessionStorage.setItem(key,JSON.stringify({t:Date.now(),v:j}))}catch(e){}
      return j;
    }).finally(function(){delete api._inflight[url]});
  }
  api._inflight={};
  function apiDown(el,err){
    if(!el)return;
    el.innerHTML='<div class="empty"><b>Live data not connected yet.</b> This section fills from API-Football once the Worker key is active'+(err&&err.message?' <span style="opacity:.7">('+String(err.message).slice(0,120)+')</span>':'')+'.</div>';
  }
  var ISO={"England":"gb-eng","Scotland":"gb-sct","Wales":"gb-wls","Northern Ireland":"gb-nir","Portugal":"pt","Brazil":"br","Netherlands":"nl","Argentina":"ar","Morocco":"ma","Turkey":"tr","Türkiye":"tr","Denmark":"dk","France":"fr","Cameroon":"cm","Uruguay":"uy","Slovenia":"si","Belgium":"be","Paraguay":"py","Cote d'Ivoire":"ci","Ivory Coast":"ci","Spain":"es","Germany":"de","Italy":"it","Sweden":"se","Norway":"no","Republic of Ireland":"ie","Ireland":"ie","Nigeria":"ng","Ghana":"gh","Senegal":"sn","Croatia":"hr","Serbia":"rs","Poland":"pl","Austria":"at","Switzerland":"ch","USA":"us","United States":"us","Canada":"ca","Mexico":"mx","Colombia":"co","Chile":"cl","Ecuador":"ec","Japan":"jp","Korea Republic":"kr","South Korea":"kr","Australia":"au","Egypt":"eg","Algeria":"dz","Tunisia":"tn","Mali":"ml","Guinea":"gn","DR Congo":"cd","Congo DR":"cd","Angola":"ao","Ukraine":"ua","Czech Republic":"cz","Czechia":"cz","Slovakia":"sk","Hungary":"hu","Romania":"ro","Greece":"gr","Finland":"fi","Iceland":"is","Jamaica":"jm","Venezuela":"ve","Peru":"pe","Bosnia and Herzegovina":"ba","Albania":"al","Kosovo":"xk","North Macedonia":"mk","Montenegro":"me","Georgia":"ge","Israel":"il","Iran":"ir","Saudi Arabia":"sa","New Zealand":"nz","Gabon":"ga","Burkina Faso":"bf","Zambia":"zm","Zimbabwe":"zw","South Africa":"za","Uganda":"ug","Kenya":"ke","Luxembourg":"lu","Cyprus":"cy","Malta":"mt","Lithuania":"lt","Latvia":"lv","Estonia":"ee","Bulgaria":"bg","Moldova":"md","Belarus":"by","Russia":"ru","Armenia":"am","Azerbaijan":"az","Kazakhstan":"kz","Uzbekistan":"uz","China PR":"cn","China":"cn","India":"in","Pakistan":"pk","Bangladesh":"bd","Indonesia":"id","Malaysia":"my","Philippines":"ph","Thailand":"th","Vietnam":"vn","Costa Rica":"cr","Panama":"pa","Honduras":"hn","Guatemala":"gt","El Salvador":"sv","Trinidad and Tobago":"tt","Haiti":"ht","Dominican Republic":"do","Cuba":"cu","Bolivia":"bo","Suriname":"sr","Curacao":"cw","Curaçao":"cw","Cape Verde Islands":"cv","Cabo Verde":"cv","Guinea-Bissau":"gw","Sierra Leone":"sl","Liberia":"lr","Togo":"tg","Benin":"bj","Niger":"ne","Chad":"td","Sudan":"sd","Ethiopia":"et","Tanzania":"tz","Mozambique":"mz","Madagascar":"mg","Comoros":"km","Mauritania":"mr","Libya":"ly","Equatorial Guinea":"gq","Central African Republic":"cf","Congo":"cg","Rwanda":"rw","Burundi":"bi","Eritrea":"er","Djibouti":"dj","Somalia":"so","Namibia":"na","Botswana":"bw","Eswatini":"sz","Lesotho":"ls","Malawi":"mw","Gambia":"gm"};
  // Club crest files (assets/crests/*.png, Richard's uploads). Keys cover both the API's spellings and the site's own.
  var CRESTS={"Manchester United":"manchester-united","Arsenal":"arsenal-fc","Aston Villa":"aston-villa-fc","Bournemouth":"afc-bournemouth","AFC Bournemouth":"afc-bournemouth","Brentford":"brentford","Brighton":"brighton-hove-albion","Brighton & Hove Albion":"brighton-hove-albion","Chelsea":"chelsea-fc","Coventry":"coventry-city","Coventry City":"coventry-city","Crystal Palace":"crystal-palace-fc","Everton":"everton-fc","Fulham":"fulham-fc","Hull City":"hull-city","Ipswich":"ipswich-town","Ipswich Town":"ipswich-town","Leeds":"leeds-united-fc","Leeds United":"leeds-united-fc","Liverpool":"liverpool","Manchester City":"manchester-city-fc","Newcastle":"newcastle-united-fc","Newcastle United":"newcastle-united-fc","Nottingham Forest":"nottingham-forest","Sunderland":"sunderland","Tottenham":"tottenham-hotspur-fc","Tottenham Hotspur":"tottenham-hotspur-fc","AEK Athens FC":"aek-athens","AS Roma":"as-roma","Roma":"as-roma","Atletico Madrid":"atletico-madrid","Barcelona":"fc-barcelona","Bayern München":"fc-bayern-munchen","Bayern Munich":"fc-bayern-munchen","Bodo/Glimt":"fk-bodo-glimt","Borussia Dortmund":"borussia-dortmund","Club Brugge KV":"club-brugge","Como":"como-1907","FC Porto":"fc-porto","Fenerbahçe":"fenerbahce","Feyenoord":"feyenoord","Galatasaray":"galatasaray","Inter":"inter-milan","Lask Linz":"lask","Lens":"rc-lens","Lille":"losc-lille","Napoli":"napoli","PSV Eindhoven":"psv-eindhoven","Paris Saint Germain":"paris-saint-germain-psg","RB Leipzig":"rasenballsport-leipzig","Real Betis":"real-betis-balompie","Real Madrid":"real-madrid","Sabah FA":"sabah-fk","Shakhtar Donetsk":"shakhtar-donetsk","Slavia Praha":"slavia-praha","Slovan Bratislava":"sk-slovan-bratislava","Sporting CP":"sporting-clube-de-portugal","VfB Stuttgart":"vfb-stuttgart","Viking":"viking-fk","Villarreal":"villarreal-cf","Birmingham":"birmingham-city","Birmingham City":"birmingham-city","Blackburn":"blackburn-rovers","Blackburn Rovers":"blackburn-rovers","Blackpool":"blackpool","Bolton":"bolton-wanderers","Bolton Wanderers":"bolton-wanderers","Bradford City":"bradford-city","Bristol City":"bristol-city","Burnley":"burnley","Bury":"bury","Cardiff":"cardiff-city","Cardiff City":"cardiff-city","Charlton":"charlton-athletic","Charlton Athletic":"charlton-athletic","Derby":"derby-county","Derby County":"derby-county","Grimsby Town":"grimsby-town","Huddersfield":"huddersfield-town","Huddersfield Town":"huddersfield-town","Leicester":"leicester-city","Leicester City":"leicester-city","Leyton Orient":"leyton-orient","Luton":"luton-town","Luton Town":"luton-town","Middlesbrough":"middlesbrough","Millwall":"millwall","Norwich":"norwich-city","Norwich City":"norwich-city","Notts County":"notts-county","Oldham Athletic":"oldham-athletic","Portsmouth":"portsmouth","Preston North End":"preston-north-end","QPR":"queens-park-rangers","Queens Park Rangers":"queens-park-rangers","Reading":"reading","Sheffield United":"sheffield-united","Sheffield Utd":"sheffield-united","Sheffield Wednesday":"sheffield-wednesday","Southampton":"southampton","Stoke":"stoke-city","Stoke City":"stoke-city","Swansea":"swansea-city","Swansea City":"swansea-city","Swindon Town":"swindon-town","Watford":"watford","West Brom":"west-bromwich-albion","West Bromwich Albion":"west-bromwich-albion","West Ham":"west-ham-united","West Ham United":"west-ham-united","Wigan":"wigan-athletic","Wigan Athletic":"wigan-athletic","Wimbledon":"wimbledon","Wolverhampton Wanderers":"wolverhampton-wanderers","Wolves":"wolverhampton-wanderers","Accrington F.C.":"accrington-fc","Darwen":"darwen","Burton Wanderers":"burton-wanderers","Burton Swifts":"burton-swifts","Rotherham Town":"rotherham-town","Lincoln City":"lincoln-city","Walsall":"walsall","Port Vale":"port-vale","Crewe Alexandra":"crewe-alexandra","Loughborough":"loughborough","Kettering":"kettering","Gainsborough Trinity":"gainsborough-trinity","Glossop North End":"glossop-north-end","New Brighton Tower":"new-brighton-tower","Barnsley":"barnsley","Chesterfield":"chesterfield","Stockport County":"stockport-county","Doncaster Rovers":"doncaster-rovers","Burton United":"burton-united","Leeds City":"leeds-city","Staple Hill":"staple-hill","Plymouth Argyle":"plymouth-argyle","Bradford Park Avenue":"bradford-park-avenue","South Shields":"south-shields","Rotherham County":"rotherham-county","Nelson":"nelson","Bristol Rovers":"bristol-rovers","Yeovil":"yeovil","Weymouth":"weymouth","Walthamstow Avenue":"walthamstow-avenue","Hereford United":"hereford-united","Wrexham":"wrexham","Workington":"workington","Chester City":"chester-city","Northampton Town":"northampton-town","Rotherham United":"rotherham-united","Exeter City":"exeter-city","Oxford United":"oxford-united","York City":"york-city","Peterborough United":"peterborough-united","Carlisle United":"carlisle-united","Colchester United":"colchester-united","Rochdale":"rochdale","Burton Albion":"burton-albion","Crawley Town":"crawley-town","Cambridge United":"cambridge-united","Shrewsbury Town":"shrewsbury-town"};
  function crest(name,size){var c=CRESTS[name]; size=size||22; return c?'<img class="crest" src="/manutd/assets/crests/'+c+'.png" alt="" onerror="this.style.visibility=\'hidden\'" width="'+size+'" height="'+size+'" style="width:'+size+'px;height:'+size+'px;object-fit:contain;vertical-align:-6px;margin-right:6px">':''}
  var COMPS={"Premier League":"premier-league","UEFA Champions League":"champions-league","Champions League":"champions-league","FA Cup":"fa-cup","League Cup":"league-cup-carabao","EFL Cup":"league-cup-carabao","Carabao Cup":"league-cup-carabao"};
  // Crest plus the club's name linked to its biography page (United itself links to the hub).
  function club(name,size,cls){var href=name==="Manchester United"?"/manutd/":"/manutd/club/?c="+encodeURIComponent(name); return crest(name,size)+'<a class="cl'+(cls?' '+cls:'')+'" href="'+href+'">'+esc(name)+'</a>'}
  function comp(name,size){var c=COMPS[name]; size=size||18; return c?'<img class="comp" src="/manutd/assets/comps/'+c+'.png" alt="'+name+'" title="'+name+'" width="'+size+'" height="'+size+'" style="width:'+size+'px;height:'+size+'px;object-fit:contain;vertical-align:-4px;margin-right:4px">':''}
  function flag(nat){var c=ISO[nat]; return c?'<img class="flag" src="https://flagcdn.com/w40/'+c+'.png" srcset="https://flagcdn.com/w80/'+c+'.png 2x" alt="'+nat+'" title="'+nat+'">':''}
  // Times default to the viewer's own time zone; UK time is added alongside when the viewer is elsewhere.
  var TZ=(function(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||"Europe/London"}catch(e){return "Europe/London"}})(), IN_UK=TZ==="Europe/London";
  function fmtDate(iso,opt){return new Date(iso).toLocaleDateString("en-GB",Object.assign({weekday:"short",day:"numeric",month:"short",timeZone:TZ},opt||{}))}
  function fmtUK(iso){return new Date(iso).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/London"})}
  function fmtLocal(iso){return new Date(iso).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:TZ})}
  function tzLabel(iso){try{var p=new Intl.DateTimeFormat(navigator.language||"en-GB",{timeZone:TZ,timeZoneName:"short"}).formatToParts(new Date(iso)).filter(function(x){return x.type==="timeZoneName"})[0]; return p?p.value:"local"}catch(e){return "local"}}
  // Kick-off in the viewer's zone, with the UK (match) time as a small sub-value beneath — or beside, inline — unless the viewer is in the UK.
  // Plain-text form for canvases and titles.
  function fmtKOText(iso){return IN_UK?fmtUK(iso)+" UK":fmtLocal(iso)+" "+tzLabel(iso)+" (" +fmtUK(iso)+" UK)"}
  function fmtKO(iso,inline){return IN_UK?fmtUK(iso)+" UK":fmtLocal(iso)+" "+esc(tzLabel(iso))+'<small class="tz'+(inline?' inl':'')+'">'+(inline?'· ':'')+fmtUK(iso)+' UK</small>'}
  function fmtSE(iso){return fmtLocal(iso)}
  // ---- single fixture source: fixtures.js wins over the API for kick-off date/time; the API supplies ids, scores, status.
  function nrm(n){return String(n||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z]/g,"")}
  function fixFor(opp,home,iso){var L=window.MU_FIXTURES||[], a=nrm(opp), t=iso?new Date(iso).getTime():0;
    return L.filter(function(f){if(!!f.home!==!!home)return false; var b=nrm(f.opp); if(!(a===b||(Math.min(a.length,b.length)>=4&&(a.indexOf(b)>=0||b.indexOf(a)>=0))))return false; return !t||Math.abs(new Date(f.ko).getTime()-t)<5*864e5})[0]||null}
  // ko(m): for an API match object → {ko, conf, src}. ko(f) for a fixtures.js entry works too.
  function ko(m){ if(m&&m.fixture){var home=m.teams.home.id===TEAM, opp=(home?m.teams.away:m.teams.home).name, f=fixFor(opp,home,m.fixture.date);
      if(f)return {ko:f.ko,conf:!!f.conf,src:"site"}; return {ko:m.fixture.date,conf:m.fixture.status.short!=="TBD",src:"api"} }
    return {ko:m.ko,conf:!!m.conf,src:"site"} }
  // Calendar: the same stable id the Worker's /calendar.ics uses (season-comp-opponent-h/a), so a downloaded match and the subscription are one event.
  function fxSlug(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
  function fxUid(f){var d=new Date(f.ko), y=d.getUTCMonth()>=6?d.getUTCFullYear():d.getUTCFullYear()-1; return [y+"-"+String(y+1).slice(2),fxSlug(f.comp),fxSlug(f.opp),f.home?"h":"a"].join("-")}
  function calLink(f){return f?'<a class="calbtn" href="/manutd/calendar.ics?m='+fxUid(f)+'" download title="Add this match to your calendar'+(f.conf?'':' (provisional — a downloaded copy will not update; subscribe for that)')+'">+ Calendar</a>':''}
  function calFeed(q){var h=location.host||"manutd.wiki", path=(/manutd\.wiki$/.test(h)?"":"/manutd")+"/calendar.ics"+(q||""); return {webcal:"webcal://"+h+path, https:location.protocol+"//"+h+path, google:"https://calendar.google.com/calendar/r?cid="+encodeURIComponent("webcal://"+h+path)}}
  function confTag(x){return x&&x.conf?'<span class="conftag" title="Kick-off confirmed">Confirmed</span>':''}
  function prov(x){var c=x&&typeof x==="object"?x.conf:x; return c?"":'<span class="prov" title="Original Premier League slot — may move when that month\'s TV picks are announced">Provisional</span>'}
  // "Last checked" stamps from status.json, written by the build scripts and the weekly scheduled task.
  function checked(key,el,label){ if(!el)return; (checked._p=checked._p||fetch("/manutd/status.json").then(function(r){return r.json()}).catch(function(){return {}})).then(function(s){var x=s[key]; if(!x)return; var d=new Date(x.date+"T12:00:00Z"), age=Math.round((Date.now()-d)/864e5); el.innerHTML='<span class="stamp'+(age>35?' old':'')+'" title="'+esc(x.note||"")+'">'+(label||"Last checked")+' '+d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})+(age>35?' · '+age+' days ago':'')+'</span>'}) }
  // Match report from a full /api/match payload: timeline, who stood out (by rating), comeback tags — same rules as the collection.
  function tagsFor(f){var home=f.teams.home.id===TEAM, gf=home?f.goals.home:f.goals.away, ga=home?f.goals.away:f.goals.home, won=gf>ga, drew=gf===ga, st=f.fixture.status.short;
    var goals=(f.events||[]).filter(function(e){return e.type==="Goal"&&e.detail!=="Missed Penalty"&&e.time.elapsed!=null}).sort(function(a,b){return (a.time.elapsed+(a.time.extra||0))-(b.time.elapsed+(b.time.extra||0))});
    var us=0,them=0,maxdef=0,last=null; goals.forEach(function(e){var mine=e.team.id===TEAM; if(mine)us++; else them++; if(them-us>maxdef)maxdef=them-us; last={mine:mine,t:e.time.elapsed,lead:us-them}});
    var reds=(f.events||[]).filter(function(e){return e.type==="Card"&&/Red/.test(e.detail)&&e.team.id===TEAM&&e.time.elapsed!=null}), tags=[];
    if(maxdef>=2&&(won||drew))tags.push("two-down"); else if(maxdef>=1&&won)tags.push("from-behind");
    if(last&&last.mine&&won&&last.lead===1&&last.t>=90)tags.push("injury-time-winner"); else if(last&&last.mine&&won&&last.lead===1&&last.t>=85)tags.push("late-winner");
    if(last&&last.mine&&drew&&last.t>=89)tags.push("late-equaliser");
    if(reds.length&&(won||drew)&&Math.min.apply(null,reds.map(function(e){return e.time.elapsed}))<=75)tags.push("ten-men");
    if(st==="PEN"&&(home?f.teams.home.winner:f.teams.away.winner))tags.push("penalties");
    if(gf>=4&&ga>=3)tags.push("thriller");
    return tags}
  var TAGLABEL={"two-down":"Two goals down","from-behind":"Came from behind","injury-time-winner":"Injury-time winner","late-winner":"Late winner","late-equaliser":"Late equaliser","ten-men":"Down to ten men","penalties":"Won on penalties","thriller":"Goal thriller"};
  function report(f,opt){opt=opt||{}; var home=f.teams.home.id===TEAM, us=home?f.teams.home:f.teams.away, opp=home?f.teams.away:f.teams.home, gf=home?f.goals.home:f.goals.away, ga=home?f.goals.away:f.goals.home, res=gf>ga?"W":gf<ga?"L":"D";
    var ev=(f.events||[]).filter(function(e){return e.time.elapsed!=null&&(e.type==="Goal"||(e.type==="Card"&&/Red/.test(e.detail)))}).sort(function(a,b){return (a.time.elapsed+(a.time.extra||0))-(b.time.elapsed+(b.time.extra||0))});
    var h=0,a=0; var tl=ev.map(function(e){var mine=e.team.id===TEAM; if(e.type==="Goal"){if(e.team.id===f.teams.home.id)h++; else a++} var t=e.time.elapsed+(e.time.extra?"+"+e.time.extra:"")+"′";
      return '<li class="'+(mine?"us":"them")+'"><span class="t">'+t+'</span><span>'+face(e.player)+(e.type==="Goal"?(e.detail==="Own Goal"?"(og) ":e.detail==="Penalty"?"(pen) ":"⚽ ")+(mine?'<a class="pl" href="/manutd/player/?q='+encodeURIComponent(e.player.name)+'">'+esc(e.player.name)+'</a>':esc(e.player.name))+(e.assist&&e.assist.name?' <small>('+esc(e.assist.name)+')</small>':''):'🟥 '+esc(e.player.name))+'</span><span class="sc">'+h+'–'+a+'</span></li>'}).join("");
    var side=(f.players||[]).filter(function(t){return t.team.id===TEAM})[0], stars=side?side.players.filter(function(p){var g=p.statistics[0].games; return g.rating&&g.minutes>=30}).sort(function(x,y){return +y.statistics[0].games.rating-+x.statistics[0].games.rating}).slice(0,3):[];
    var tags=tagsFor(f), sentence=(function(){var o=esc(opp.name); if(res==="W")return (gf-ga>=3?"A comfortable ":tags.indexOf("injury-time-winner")>=0?"A stoppage-time ":tags.indexOf("two-down")>=0?"A comeback ":"A ")+gf+"–"+ga+" win "+(home?"over ":"at ")+o+"."; if(res==="D")return gf+"–"+ga+" "+(home?"with ":"at ")+o+(tags.indexOf("late-equaliser")>=0?", rescued late.":"."); return (ga-gf>=3?"A heavy ":"A ")+gf+"–"+ga+" defeat "+(home?"to ":"at ")+o+"."})();
    return '<div class="report">'+(opt.photo?'<div class="rph"></div>':'')+'<div class="rh"><h2 class="k">'+(opt.label||"Match report")+' · '+fmtDate(f.fixture.date,{year:"numeric"})+' · '+comp(f.league.name,16)+esc(f.league.name)+(f.fixture.venue&&f.fixture.venue.name?' · '+esc(f.fixture.venue.name):'')+'</h2><div class="sb">'+[f.teams.home,f.teams.away].map(function(t,k){return (k?'<div class="sbs"><b>'+f.goals.home+'–'+f.goals.away+'</b><span class="rs '+res+'">'+({W:"Win",D:"Draw",L:"Defeat"})[res]+'</span></div>':'')+'<div class="sbt">'+(crest(t.name,48)||'<img src="'+esc(t.logo||"")+'" alt="" width="48" height="48">')+'<span>'+esc(t.name)+'</span></div>'}).join("")+'</div><p class="sent">'+sentence+(tags.length?' '+tags.map(function(t){return '<a class="tag" href="/manutd/comebacks/">'+(t==="thriller"?(gf+ga)+"-goal thriller":TAGLABEL[t]||t)+'</a>'}).join(" "):'')+'</p></div>'+
      '<div class="rg"><div><h3>How it went</h3>'+(tl?'<ul class="tl">'+tl+'</ul>':'<p class="sub">No goals.</p>')+'</div><div><h3>Stood out</h3>'+(stars.length?'<ul class="stars">'+stars.map(function(p){var g=p.statistics[0]; return '<li><img src="/img/player/'+p.player.id+'.png" alt="" onerror="this.style.visibility=\'hidden\'"><span><a class="pl" href="/manutd/player/?q='+encodeURIComponent(p.player.name)+'">'+esc(p.player.name)+'</a><small>'+g.games.minutes+'′'+(g.goals.total?' · '+g.goals.total+' goal'+(g.goals.total>1?'s':''):'')+(g.goals.assists?' · '+g.goals.assists+' assist'+(g.goals.assists>1?'s':''):'')+(g.goals.saves?' · '+g.goals.saves+' saves':'')+'</small></span><b>'+(+g.games.rating).toFixed(1)+'</b></li>'}).join("")+'</ul>':'<p class="sub">Ratings not published for this match.</p>')+'</div></div>'+(opt.highlights!==false?'<div class="rhl" hidden></div>':'')+(opt.link!==false?'<p class="sub" style="margin-top:8px"><a href="/manutd/match/?id='+f.fixture.id+'">Full match centre →</a></p>':'')+'</div>'}
  // scorers from the archive: [[name, article title, goals, flags]] -> "Beckham, Cole 2 (pen), Dunk (og)" with player links
  // Goal events reconciled against the official score: the feed logs a goal the moment the ball goes in, and if VAR
  // rules it out the event can stay (usually with no scorer) while f.goals never moves. Returns the goal events
  // (penalty misses excluded) with e.ok=true for the ones the score counts and e.ok=false for the ones ruled out;
  // when a team has more goal events than goals, the extras are the ones without a scorer first, then the latest.
  function goalEvents(f){var ev=(f&&f.events||[]).filter(function(e){return e.type==="Goal"&&e.detail!=="Missed Penalty"&&e.time&&e.time.elapsed!=null}); if(!f||!f.goals||!f.teams)return ev.map(function(e){e.ok=true;return e});
    [f.teams.home,f.teams.away].forEach(function(t,i){var mine=ev.filter(function(e){return e.team.id===t.id}), allowed=i?f.goals.away:f.goals.home; if(allowed==null)allowed=mine.length; var extra=mine.length-allowed; mine.forEach(function(e){e.ok=true});
      if(extra>0){var pool=mine.filter(function(e){return !(e.player&&e.player.name)}).concat(mine.filter(function(e){return e.player&&e.player.name}).reverse()); pool.slice(0,extra).forEach(function(e){e.ok=false})}});
    return ev}
  // Section pills. pills(el, items) renders [{id,label,count}] as jump links and highlights the section in view;
  // tabs(el, items, def) does the same but on phones (≤640px) shows only the chosen section, remembers it, and honours #hash.
  function pills(el,items){el.innerHTML=items.map(function(i){return '<a href="#'+i.id+'">'+esc(i.label)+(i.count!=null?' <small>'+i.count+'</small>':'')+'</a>'}).join(""); if(!items.length){el.hidden=true;return} el.hidden=false;
    var links=[].slice.call(el.querySelectorAll("a")), secs=items.map(function(i){return document.getElementById(i.id)});
    function mark(){var y=window.scrollY+90, on=0, best=-Infinity; secs.forEach(function(s,i){if(!s||s.offsetParent===null)return; var t=s.getBoundingClientRect().top+window.scrollY; if(t<=y&&t>best){best=t;on=i}}); links.forEach(function(a,i){a.classList.toggle("on",i===on)})}
    window.addEventListener("scroll",mark,{passive:true}); mark()}
  function tabs(el,items,def,opt){var always=!!(opt&&opt.always), phone=function(){return always||window.matchMedia("(max-width:640px)").matches}, wrap=el.parentNode, key="tab:"+location.pathname+(always?":v2":"");
    var tabHtml=items.map(function(i){return '<a href="#'+i.id+'" data-t="'+i.id+'"'+(always?' role="tab"':'')+'>'+(i.icon||"")+esc(i.label)+'</a>'}).join(""), cur=null;
    el.innerHTML=tabHtml; wrap.classList.add("tabbed"); if(always){wrap.classList.add("always"); el.setAttribute("role","tablist")}
    function show(id,push){cur=id; items.forEach(function(i){var s=document.querySelector('[data-tab="'+i.id+'"]'); if(s)s.classList.toggle("on",i.id===id)}); [].slice.call(el.querySelectorAll("a")).forEach(function(a){var on=a.getAttribute("data-t")===id; a.classList.toggle("on",on); if(always)a.setAttribute("aria-selected",on)}); if(always)document.dispatchEvent(new CustomEvent("mu:tab",{detail:id})); try{localStorage.setItem(key,id)}catch(e){} if(push)history.replaceState(null,"","#"+id)}
    var start=(location.hash||"").slice(1); if(!items.some(function(i){return i.id===start})){try{start=localStorage.getItem(key)}catch(e){} if(!items.some(function(i){return i.id===start}))start=def||items[0].id}
    show(start,false);
    el.addEventListener("click",function(ev){var a=ev.target.closest("a"); if(!a)return; var id=a.getAttribute("data-t"); if(phone()){ev.preventDefault(); show(id,true); window.scrollTo({top:0,behavior:"smooth"})} else show(id,false)});
    window.addEventListener("hashchange",function(){var id=location.hash.slice(1); if(items.some(function(i){return i.id===id}))show(id,false)});
    if(!phone())pills(el,items);
    // The width can change without a reload (a foldable opened or closed, a window resized, Split View): rebuild the
    // control for the new width — tabs at phone width, jump links above it — keeping the section that was showing.
    if(!always&&window.matchMedia){var mq=window.matchMedia("(max-width:640px)"), re=function(){if(mq.matches){el.innerHTML=tabHtml; el.hidden=false; show(cur||start,false)} else pills(el,items)};
      if(mq.addEventListener)mq.addEventListener("change",re); else if(mq.addListener)mq.addListener(re)}
    return {show:show}}
  // Team news from the injuries feed, reconciled. The feed lists a player once per fixture he was flagged for and the order is
  // not by date, so the newest flag per player wins; a player who then started or came on in a match played on or after his
  // flag is "back" (with the minute), not injured. Returns {list, out, doubts, back, asOf, fetched}.
  // Absences the feed hasn't picked up yet, from the club or the manager. Each one lapses on `until`, or as soon as he
  // plays again (the same "back" check as feed entries). Update here when news changes.
  var MANUAL_OUT=[{id:356041,name:"C. Baleba",type:"Missing Fixture",reason:"Hamstring Injury",from:"2026-11-04",until:"2026-11-30"},
    {id:2467,name:"L. Martínez",type:"Missing Fixture",reason:"Suspended",from:"2026-11-04",until:"2026-11-08"}];   // red card v Chelsea, 31 Oct: one Premier League game (Villa)
  function injuries(j,matches){var rows=(j&&j.response||[]).filter(function(x){return x.player&&x.fixture&&x.fixture.date}).sort(function(a,b){return b.fixture.date.localeCompare(a.fixture.date)});
    var today=new Date().toISOString().slice(0,10);
    MANUAL_OUT.forEach(function(m){if(today>m.until||rows.some(function(x){return x.player.id===m.id&&x.fixture.date.slice(0,10)>=m.from}))return;
      rows.unshift({manual:true,player:{id:m.id,name:m.name,type:m.type,reason:m.reason},fixture:{date:m.from+"T00:00:00+00:00"}})});
    var seen={}, list=[]; rows.forEach(function(x){if(seen[x.player.id])return; seen[x.player.id]=1; list.push(x)});
    var cut=Date.now()-7*864e5; list=list.filter(function(x){return x.manual||new Date(x.fixture.date)>cut});
    (matches||[]).forEach(function(f){if(!f||!f.fixture)return; var d=f.fixture.date, on={};
      (f.lineups||[]).forEach(function(l){if(l.team.id!==TEAM)return; (l.startXI||[]).forEach(function(p){on[p.player.id]="started"})});
      (f.events||[]).forEach(function(e){if(e.type==="subst"&&e.team.id===TEAM&&e.assist&&e.assist.id)on[e.assist.id]="came on "+e.time.elapsed+"'"});
      list.forEach(function(x){if(on[x.player.id]&&d>=x.fixture.date.slice(0,10)){var opp=f.teams.home.id===TEAM?f.teams.away.name:f.teams.home.name; x.back={what:on[x.player.id],opp:opp,date:d}}})});
    var out=list.filter(function(x){return !x.back&&/Missing/i.test(x.player.type||"")}), doubts=list.filter(function(x){return !x.back&&!/Missing/i.test(x.player.type||"")}), back=list.filter(function(x){return x.back});
    return {list:list.filter(function(x){return !x.back}),out:out,doubts:doubts,back:back,asOf:(list.filter(function(x){return !x.manual})[0]||{fixture:{}}).fixture.date||null,fetched:j&&j._fetched||null}}
  function ago(t){if(!t)return ""; var m=Math.round((Date.now()-t)/60000); if(m<1)return "just now"; if(m<60)return m+" min ago"; var h=Math.round(m/60); if(h<48)return h+" h ago"; return Math.round(h/24)+" days ago"}
  // Lead portrait from a Wikipedia REST summary: the 330px thumbnail with 2x/3x variants at Wikimedia's standard widths (330/500/960 — it no longer renders other widths on demand, so 440/660 broke new photos on retina screens); falls back to 330 if a variant fails,
  // intrinsic size set so the box is reserved, high fetch priority since it is the largest thing above the fold.
  function portrait(j,alt,cls){var th=j&&j.thumbnail, t=typeof th==="string"?th:th&&th.source; if(!t)return ""; var tb=j.thumb||th||{}, m=t.match(/\/(\d+)px-/), w=m?+m[1]:0, W=tb.w||tb.width||w||330, H=tb.h||tb.height||Math.round(W*1.25), ow=tb.ow||0;
    var at=function(n){return t.replace(/\/\d+px-/,"/"+n+"px-")}, ws=w?[330,500,960].filter(function(n){return ow?n<=ow:n<=500}):[], ss=ws.map(function(n){return at(n)+" "+n+"w"}).join(", ");
    return '<img class="'+(cls||"photo")+'" src="'+(ws.length?at(ws[0]):t)+'"'+(ss?' srcset="'+ss+'" sizes="220px"':'')+' width="'+W+'" height="'+H+'" fetchpriority="high" decoding="async"'+(ss?' onerror="if(this.srcset){this.removeAttribute(\'srcset\');this.src=\''+(ws.length?at(ws[0]):t)+'\'}"':'')+' alt="'+esc(alt||"")+'">'}
  // Ask the archive: POST the question to the Worker, render the answer with the pages it drew on.
  function ask(q){return fetch("/manutd/ask",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({q:q,lang:window.MU_LANG||"en"})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||("HTTP "+r.status)); return j})})}
  // "Ask" on every page (not on /ask/ itself), in the masthead, or floating on a page without one: opens a sheet with the question box; Escape or the backdrop closes it.
  function askFab(mast){if(/\/ask\/?$/.test(location.pathname.replace(/^\/manutd/,"")))return; if(document.getElementById("askFab"))return;
    // hide the Ask button while typing, so it never sits on top of the on-screen keyboard or a search box
    document.addEventListener("focusin",function(e){if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&e.target.type!=="checkbox"&&e.target.type!=="radio")document.body.classList.add("kbd")});
    document.addEventListener("focusout",function(){setTimeout(function(){var a=document.activeElement; if(!a||!/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))document.body.classList.remove("kbd")},50)});
    var b=document.createElement("button"); b.type="button"; b.id="askFab"; b.className=mast?"askbtn":"askfab"; b.setAttribute("aria-haspopup","dialog"); b.innerHTML='<img src="/manutd/assets/crest-44.webp" srcset="/manutd/assets/crest-88.webp 2x, /manutd/assets/crest-132.webp 3x" alt="" width="22" height="22" decoding="async"><span>Ask</span>'; if(mast)b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 4h16v13h-8l-5 4v-4H4Z"/><path d="M9.8 8.6a2.3 2.3 0 1 1 3.3 2.1c-.8.4-1.1.8-1.1 1.5M12 14.3v.1"/></svg><span>Ask</span>'; (mast||document.body).appendChild(b);
    var m=null, last=null;
    function open(){if(!m){m=document.createElement("div"); m.id="askModal"; m.className="askmodal"; m.innerHTML='<div class="askbd"></div><div class="asksheet" role="dialog" aria-modal="true" aria-labelledby="askTitle"><div class="askhd"><img class="askcrest" src="/manutd/assets/crest-88.webp" srcset="/manutd/assets/crest-132.webp 1.5x" alt="" width="40" height="41" decoding="async"><div class="asktt"><h2 id="askTitle">Ask the archive</h2><small>Manchester United · manutd.wiki</small></div><button type="button" class="askx" aria-label="Close">×</button></div><p class="sub" style="margin:0 0 10px">A question about United, answered from this site\'s data — players, seasons, opponents, managers, records, this season.</p><div id="askModalBox"></div><p class="sub" style="margin:12px 0 0"><a href="/manutd/ask/">Full page →</a></p></div>'; document.body.appendChild(m);
        askBox(m.querySelector("#askModalBox"),{examples:4}); m.querySelector(".askbd").addEventListener("click",close); m.querySelector(".askx").addEventListener("click",close); m.addEventListener("keydown",function(e){if(e.key==="Escape")close()})}
      last=document.activeElement; m.classList.add("on"); document.body.classList.add("askopen"); setTimeout(function(){var i=m.querySelector("input"); if(i)i.focus()},50); try{if(window.gtag)gtag("event","ask_open")}catch(e){}}
    function close(){if(!m)return; if(window.speechSynthesis)speechSynthesis.cancel(); m.classList.remove("on"); document.body.classList.remove("askopen"); if(last&&last.focus)last.focus()}
    b.addEventListener("click",open); document.addEventListener("keydown",function(e){if(e.key==="?"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault(); open()}})}
  document.addEventListener("DOMContentLoaded",function(){askFab()});
  var SPEECH_LANG={en:"en-GB",ga:"ga-IE",es:"es-ES",fr:"fr-FR",de:"de-DE",sv:"sv-SE",da:"da-DK"};
  var MIC='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  var SPK='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>';
  function readAloud(text,btn){var S=window.speechSynthesis; if(!S)return;
    if(btn.getAttribute("aria-pressed")==="true"){S.cancel(); return}
    S.cancel(); var L=SPEECH_LANG[window.MU_LANG||"en"]||"en-GB", u=new SpeechSynthesisUtterance(String(text||"").replace(/\s+/g," ")); u.lang=L;
    var vs=S.getVoices(), v=vs.filter(function(x){return x.lang===L})[0]||vs.filter(function(x){return x.lang&&x.lang.slice(0,2)===L.slice(0,2)})[0]; if(v)u.voice=v;
    var lab=btn.querySelector("span"); function done(){btn.setAttribute("aria-pressed","false"); lab.textContent="Read aloud"}
    u.onend=done; u.onerror=done; btn.setAttribute("aria-pressed","true"); lab.textContent="Stop reading"; S.speak(u)}
  function askBox(root,opts){opts=opts||{}; var EX=["How many goals did Rooney score for United?","What was the score in the 1999 Champions League final?","Our record against Liverpool at Anfield?","Who scored the most hat-tricks?","How did the 1998-99 season go?","Who is injured for the next match?"];
    var SR=window.SpeechRecognition||window.webkitSpeechRecognition, TTS=window.speechSynthesis&&window.SpeechSynthesisUtterance;
    root.innerHTML='<form class="askf" role="search"><input type="text" name="q" maxlength="300" placeholder="Ask anything about the club…" aria-label="Ask the archive" autocomplete="off">'+(SR?'<button type="button" class="askmic" aria-label="Speak your question" title="Speak your question">'+MIC+'</button>':'')+'<button type="submit" class="btn">Ask</button></form><div class="askex">'+EX.slice(0,opts.examples||3).map(function(x){return '<button type="button">'+esc(x)+'</button>'}).join("")+'</div>'+(SR?'<p class="sub askvoice">The microphone uses your browser’s speech recognition: Chrome sends the recording to Google, Safari to Apple.</p>':'')+'<div class="askout" aria-live="polite"></div>';
    var f=root.querySelector("form"), inp=f.querySelector("input"), out=root.querySelector(".askout");
    function go(q){q=(q||inp.value).trim(); if(q.length<3)return; inp.value=q; if(TTS)speechSynthesis.cancel(); out.innerHTML='<p class="sub">Reading the archive…</p>'; root.classList.add("busy");
      ask(q).then(function(j){out.innerHTML='<div class="askans"><p>'+esc(j.answer).replace(/\n+/g,"</p><p>")+'</p>'+(j.sources&&j.sources.length?'<p class="src">From: '+j.sources.map(function(s){return /^https?:/.test(s.u)?'<a href="'+esc(s.u)+'" target="_blank" rel="noopener">'+esc(s.t)+'</a>':'<a href="/manutd'+s.u.replace(/^\/manutd/,"")+'">'+esc(s.t)+'</a>'}).join(" · ")+'</p>':'')+'<p class="sub">Answered from this site\'s own data by Claude; check the linked pages before you quote it.</p>'+(TTS?'<button type="button" class="tlink askread" aria-pressed="false">'+SPK+'<span>Read aloud</span></button>':'')+'</div>'; var rb=out.querySelector(".askread"); if(rb)rb.addEventListener("click",function(){readAloud(j.answer,rb)}); try{if(window.gtag)gtag("event","ask",{q:q.slice(0,100),cached:!!j.cached})}catch(e){}})
      .catch(function(e){out.innerHTML='<p class="sub">'+esc(e.message)+'</p>'}).finally(function(){root.classList.remove("busy")})}
    // voice: speak the question (browser speech recognition, in the site language) and hear the answer (device voices)
    var mic=root.querySelector(".askmic"), rec=null;
    if(mic)mic.addEventListener("click",function(){if(rec){rec.stop();return}
      rec=new SR(); rec.lang=SPEECH_LANG[window.MU_LANG||"en"]||"en-GB"; rec.interimResults=true; rec.maxAlternatives=1; var said="";
      rec.onresult=function(e){var t=""; for(var i=0;i<e.results.length;i++)t+=e.results[i][0].transcript; inp.value=t; said=t};
      rec.onerror=function(e){out.innerHTML='<p class="sub">'+(e.error==="not-allowed"||e.error==="service-not-allowed"?"Microphone access is blocked for this site. Allow it in your browser settings, or type the question.":e.error==="no-speech"?"Didn’t catch that. Tap the microphone and try again.":"Voice input stopped. Type the question instead.")+'</p>'};
      rec.onend=function(){rec=null; mic.classList.remove("on"); mic.setAttribute("aria-label","Speak your question"); if(said.trim().length>=3)go(said)};
      if(TTS)speechSynthesis.cancel(); mic.classList.add("on"); mic.setAttribute("aria-label","Listening… tap to stop"); inp.value=""; inp.placeholder="Listening…";
      try{rec.start()}catch(e){rec=null; mic.classList.remove("on")}
      setTimeout(function(){inp.placeholder="Ask anything about the club…"},8000)});
    f.addEventListener("submit",function(e){e.preventDefault(); go()}); root.querySelector(".askex").addEventListener("click",function(e){var b=e.target.closest("button"); if(b)go(b.textContent)});
    var q0=new URLSearchParams(location.search).get("ask"); if(q0&&opts.fromUrl)go(q0)}
  function scorers(sc){if(!sc||!sc.length)return ""; return sc.map(function(x){var fl=x[3]||"", og=fl.indexOf("o")>=0; return (x[1]&&!og?'<a class="pl" href="/manutd/player/?p='+encodeURIComponent(x[1])+'">'+esc(x[0])+'</a>':esc(x[0]))+(x[2]>1?' '+x[2]:'')+(fl.indexOf("p")>=0?' <i>pen</i>':'')+(og?' <i>og</i>':'')}).join(", ")}
  // links for an archived match row: the site's match centre (feed id, 2010/11 on), the match report the season article cites, else the season article itself
  function mlinks(m){var out=[]; if(m.id)out.push('<a class="chip" href="/manutd/match/?id='+m.id+'">Match centre</a>');
    if(m.rep)out.push('<a class="chip" href="'+esc(m.rep)+'" target="_blank" rel="noopener" title="'+esc(m.rep.replace(/^https?:\/\/(www\.)?([^\/]+).*$/,"$2"))+'">Report ↗</a>');
    else if(m.s){var y=parseInt(m.s,10), t=y+"–"+(y%100===99?String(y+1):String(y+1).slice(2))+" "+(y<1902?"Newton Heath":"Manchester United")+" F.C. season"; out.push('<a class="chip" href="https://en.wikipedia.org/wiki/'+encodeURIComponent(t.replace(/ /g,"_"))+'" target="_blank" rel="noopener" title="Wikipedia season article">Season ↗</a>')}
    return out.join("")}
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function formHtml(str){return '<span class="form">'+String(str||"").split("").map(function(c){return '<b class="'+c+'">'+c+'</b>'}).join("")+'</span>'}
  // ---- Match images. Ground photos are Wikimedia Commons files stored on the site (credited, licence linked);
  // player photos come from the feed's portraits through /img/player/<id>.png; highlights are the official channels' videos.
  var OT={club:"Manchester United",ground:"Old Trafford",photo:{src:"/manutd/photos/old-trafford-pitchside.webp",thumb:"/manutd/photos/old-trafford-pitchside-s.webp",credit:"Richard McAllister",own:true,pos:"50% 42%"}}, GROUNDS=null;
  function nrm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"")}
  // the ground a fixture is played at, with its photo, or null when the site has none
  function groundFor(f){var v=nrm(f.fixture&&f.fixture.venue&&f.fixture.venue.name), home=f.teams.home;
    if(v==="oldtrafford"||(home.id===TEAM&&!v))return Promise.resolve(OT);
    GROUNDS=GROUNDS||fetch("/manutd/grounds/grounds.json").then(function(r){return r.ok?r.json():[]}).catch(function(){return []});
    return GROUNDS.then(function(list){var c=nrm(home.name), ok=(list||[]).filter(function(g){return g.photo}), same=function(a,b){return a&&b&&(a===b||a.indexOf(b)===0||b.indexOf(a)===0)};
      return ok.filter(function(g){return v&&same(nrm(g.ground),v)})[0]||ok.filter(function(g){return same(nrm(g.club),c)})[0]||null})}
  function groundPhoto(g,cls){if(!g||!g.photo)return ""; var p=g.photo;
    var by=p.own?'<span>Photo:</span> <span translate="no">'+esc(p.credit)+'</span>':'Photo: <a href="'+esc(p.page)+'" target="_blank" rel="noopener">'+esc(p.credit)+'</a> · <a href="'+esc(p.license_url)+'" target="_blank" rel="noopener">'+esc(p.license)+'</a>, via Wikimedia Commons';
    return '<figure class="gph'+(cls?" "+cls:"")+'"><img src="'+esc(p.thumb)+'" srcset="'+esc(p.thumb)+' 480w, '+esc(p.src)+' 1200w" sizes="(min-width:1100px) 1100px, 100vw" alt="'+esc(g.ground)+'" loading="lazy" decoding="async" width="1200" height="675"'+(p.pos?' style="object-position:'+esc(p.pos)+'"':'')+' onerror="var f=this.closest(\'figure\'),v=f&&f.parentNode;if(f)f.remove();if(v&&v.id===\'venue\')v.hidden=true"><figcaption>'+esc(g.ground)+' · '+by+'</figcaption></figure>'}
  // Richard's own photographs (photos/photos.json): a figure for one, and the "From the stands" strip for a match
  var PHOTOS=null;
  function photos(){PHOTOS=PHOTOS||fetch("/manutd/photos/photos.json").then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}); return PHOTOS}
  function shot(p,credit,sizes){var u="/manutd/photos/"+p.f, sw=Math.round(p.w*480/Math.max(p.w,p.h));
    return '<figure><a href="'+u+'.webp"><img src="'+u+'-s.webp" srcset="'+u+'-s.webp '+sw+'w, '+u+'.webp '+p.w+'w" sizes="'+sizes+'" alt="'+esc(p.cap)+'" width="'+p.w+'" height="'+p.h+'" loading="lazy" decoding="async" onerror="this.closest(\'figure\').remove()"></a><figcaption><span>'+esc(p.cap)+'</span>'+(credit?' · <span>Photo:</span> <span translate="no">'+esc(credit)+'</span>':'')+'</figcaption></figure>'}
  function stands(el,id){return photos().then(function(j){var l=(j.matches||{})[id]; if(!el||!l||!l.length)return false;
    el.innerHTML='<div class="sth"><h2>From the stands</h2><span class="stc"><span>Photos:</span> <span translate="no">'+esc(j.credit||"")+'</span></span></div><div class="stands">'+l.map(function(p){return shot(p,"","(max-width:640px) 62vw, 260px")}).join("")+'</div>'; return true})}
  // a round player photo for an event row; hides itself when the feed has no portrait
  function face(p){return p&&p.id?'<img class="face" src="/img/player/'+p.id+'.png" alt="" width="28" height="28" loading="lazy" decoding="async" onerror="this.remove()">':""}
  // Official highlights for a finished match: the newest video on the Premier League or United channel whose title says
  // "highlights" and names both sides, posted from kick-off to ten days after. Resolves {video,title,link} or null.
  var NICK={"manchester united":["man utd","man united","manchester united","united"],"manchester city":["man city","manchester city"],"tottenham":["spurs","tottenham"],"wolves":["wolves","wolverhampton"],"nottingham forest":["forest","nottingham"],"brighton":["brighton"],"west ham":["west ham"],"newcastle":["newcastle"],"crystal palace":["palace"],"aston villa":["villa"],"leeds":["leeds"],"sporting cp":["sporting"]};
  function nicks(n){var k=String(n||"").toLowerCase(); return NICK[k]||[k.replace(/ (fc|afc|cf)$/,"").split(" ")[0]]}
  function highlights(f){var ko=new Date(f.fixture.date).getTime(), hn=nicks(f.teams.home.name), an=nicks(f.teams.away.name);
    var has=function(t,list){return list.some(function(w){return t.indexOf(w)>=0})};
    return Promise.all(["yt-pl","yt-manutd"].map(function(id){return api("../feed",{id:id}).catch(function(){return {items:[]}})})).then(function(js){
      var all=[].concat.apply([],js.map(function(j){return j&&j.items||[]}));
      return all.filter(function(e){var t=String(e.title||"").toLowerCase(), d=new Date(e.date).getTime(); return /highlight/.test(t)&&has(t,hn)&&has(t,an)&&d>=ko&&d<=ko+10*864e5&&(e.video||/v=/.test(e.link||""))})
        .sort(function(a,b){return new Date(b.date)-new Date(a.date)}).map(function(e){return {video:e.video||(e.link.match(/v=([\w-]+)/)||[])[1],title:e.title,link:e.link}})[0]||null})}
  // fills the highlights slot: a thumbnail that becomes the YouTube player on tap, or a search link while none is found
  function highlightsBox(el,f){if(!el)return; var q=f.teams.home.name+" v "+f.teams.away.name+" highlights "+String(f.fixture.date).slice(0,4);
    var link='<a class="btn" href="https://www.youtube.com/results?search_query='+encodeURIComponent(q)+'" target="_blank" rel="noopener">Find the highlights on YouTube</a>';
    el.innerHTML='<h3>Highlights</h3>'+link; el.hidden=false;
    highlights(f).then(function(h){if(!h||!h.video)return;
      el.innerHTML='<h3>Highlights</h3><button class="hlv" type="button" aria-label="Play: '+esc(h.title)+'"><img src="https://i.ytimg.com/vi/'+esc(h.video)+'/hqdefault.jpg" alt="" loading="lazy" decoding="async"><span class="play" aria-hidden="true"></span></button><p class="sub">'+esc(h.title)+' · official video on YouTube</p>';
      el.querySelector(".hlv").addEventListener("click",function(){var fr=document.createElement("iframe"); fr.src="https://www.youtube.com/embed/"+encodeURIComponent(h.video)+"?autoplay=1&rel=0"; fr.title=h.title; fr.allow="autoplay; encrypted-media; picture-in-picture; fullscreen"; fr.allowFullscreen=true; fr.className="hlf"; this.replaceWith(fr)})}).catch(function(){})}
  // after MU.report(f) is in the page: ground photo at the top (opt.photo) and the highlights slot
  function fillReport(root,f,opt){opt=opt||{}; if(!root)return; var ph=root.querySelector(".rph"), hl=root.querySelector(".rhl");
    if(ph&&opt.photo!==false)groundFor(f).then(function(g){if(g)ph.innerHTML=groundPhoto(g)}).catch(function(){});
    if(hl)highlightsBox(hl,f)}
  // One "Add to calendar" control: this match as a one-off download, or a subscription that updates itself
  var CALSVG='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/></svg>';
  function calMenu(f,o){o=o||{}; var c=calFeed(o.q||"");
    return '<details class="calmenu'+(o.icon?' ic':'')+'"><summary class="'+(o.icon?'calic':'btn ghost')+'" aria-label="Add to calendar'+(o.what?': '+esc(o.what):'')+'">'+(o.icon?CALSVG:CALSVG+'<span>Add to calendar</span>')+'</summary><div class="calpop">'+
      (f?'<a href="/manutd/calendar.ics?m='+fxUid(f)+'" download>This match only<small>A one-off download'+(f.conf?'':' · the provisional time won’t update')+'</small></a>':'')+
      '<a href="'+c.webcal+'">'+(o.q?'Subscribe to these games':'Subscribe to every fixture')+'<small>Updates itself when kick-offs move</small></a>'+
      '<a href="'+c.google+'" target="_blank" rel="noopener">Subscribe in Google Calendar<small>Opens Google Calendar</small></a>'+
      (o.dl?'<a href="'+c.https+'" download>'+(o.q?'Download these games':'Download every fixture')+'<small>A one-off .ics file</small></a>':'')+'</div></details>'}
  // Structured data. Every page ships a static WebSite/SportsTeam/WebPage block in <head>; pages that are one template
  // for many people or games (player, manager, match) add their own entity here once the data is in. dev.* is noindex.
  var SITE="https://manutd.wiki", TEAM_LD={"@id":SITE+"/#team"};
  if(/^dev\./.test(location.hostname)){var rb=document.createElement("meta"); rb.name="robots"; rb.content="noindex, nofollow"; document.head.appendChild(rb)}
  function pageUrl(){return SITE+location.pathname.replace(/^\/manutd(?=\/)/,"")+location.search}
  function ld(o){if(!o)return; var el=document.getElementById("ld-page"); if(!el){el=document.createElement("script"); el.type="application/ld+json"; el.id="ld-page"; document.head.appendChild(el)}
    o["@context"]="https://schema.org"; if(!o.url&&o["@type"]!=="ItemList")o.url=pageUrl(); el.textContent=JSON.stringify(o).replace(/</g,"\\u003c")}
  function desc(t){if(!t)return; var m=document.querySelector('meta[name="description"]'); if(!m){m=document.createElement("meta"); m.name="description"; document.head.appendChild(m)} m.content=String(t).slice(0,300)}
  document.addEventListener("click",function(e){document.querySelectorAll("details.calmenu[open]").forEach(function(d){if(!d.contains(e.target))d.removeAttribute("open")})});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")document.querySelectorAll("details.calmenu[open]").forEach(function(d){d.removeAttribute("open"); var s=d.querySelector("summary"); if(s)s.focus()})});
  return {short:short,calMenu:calMenu,groundFor:groundFor,groundPhoto:groundPhoto,photos:photos,shot:shot,stands:stands,face:face,highlights:highlights,highlightsBox:highlightsBox,fillReport:fillReport,fxUid:fxUid,calLink:calLink,calFeed:calFeed,confTag:confTag,TEAM:TEAM,nav:nav,theme:theme,ask:ask,askBox:askBox,portrait:portrait,injuries:injuries,ago:ago,GROUP:GROUP,GORDER:GORDER,pills:pills,tabs:tabs,scorers:scorers,goalEvents:goalEvents,mlinks:mlinks,search:search,hit:hit,KIND:KIND,checked:checked,report:report,tagsFor:tagsFor,TAGLABEL:TAGLABEL,fixFor:fixFor,ko:ko,prov:prov,crest:crest,club:club,comp:comp,api:api,apiDown:apiDown,flag:flag,fmtDate:fmtDate,fmtUK:fmtUK,fmtSE:fmtSE,fmtLocal:fmtLocal,fmtKO:fmtKO,fmtKOText:fmtKOText,TZ:TZ,IN_UK:IN_UK,esc:esc,form:formHtml,ld:ld,desc:desc,pageUrl:pageUrl,TEAM_LD:TEAM_LD,SITE:SITE};
})();
