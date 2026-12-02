(function () {
  'use strict';
  const {projects, profile} = window.BELOW;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const carrotMark = $('#brand-mark').outerHTML.replace(' id="brand-mark"', '');
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const storage = {
    get(key, fallback) {try {return JSON.parse(localStorage.getItem('below:' + key)) ?? fallback;} catch {return fallback;}},
    set(key, value) {try {localStorage.setItem('below:' + key, JSON.stringify(value));} catch {}}
  };
  const saved = storage.get('visited', []);
  const visited = new Set(Array.isArray(saved) ? saved.filter(id => projects.some(p => p.id === id)) : []);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let moving = !reduced.matches && storage.get('motion', true);
  let qcaData = window.BELOW_DATA.qca, cropData = window.BELOW_DATA.crops, activeProject = null;
  let openingFocus = null, projectRenderToken = 0, indexScroll = 0, indexFocus = null;
  const indexHash = '#field-index';
  let demoCleanup = () => {};
  const projectDialog = $('#project-dialog'), indexDialog = $('#index-dialog');

  function organism(kind) {
    const art={meal:0,crop:1,film:2,folder:3,wheel:4,carrot:5}[kind] ?? 5;
    if(kind==='city')return `<img class="artifact-icon city-icon civicflow-collector" src="assets/civicflow-collector-3d.webp" alt="" aria-hidden="true" loading="lazy" decoding="async">`;
    if(kind==='ledger')return `<svg class="artifact-icon ledger-icon" viewBox="0 0 220 220" fill="none" aria-hidden="true">
      <circle cx="110" cy="110" r="81" stroke="#e0c49c" stroke-opacity=".3" stroke-dasharray="2 8"/>
      <ellipse cx="107" cy="171" rx="72" ry="15" fill="#12373a" stroke="#cfb587" stroke-opacity=".5"/>
      <path d="M52 53 142 36 170 59 81 81Z" fill="#43635b" stroke="#f3d6a4" stroke-width="1.8"/>
      <path d="M52 53v89l29 22V81Zm29 28 89-22v85l-89 20Z" fill="#224e4c" stroke="#c0af83" stroke-width="1.7"/>
      <path d="m97 99 13-3v48l-13 3zm20-20 13-3v65l-13 3zm20 9 13-3v51l-13 3z" fill="#e6bc87" fill-opacity=".85"/>
      <path d="m90 153 65-16M90 87 158 70" stroke="#f4e8c8" stroke-opacity=".8"/>
      <rect x="34" y="131" width="32" height="41" rx="3" fill="#d1b382" stroke="#f7e0b4"/>
      <path d="M42 145h16m-16 7h16m-16 7h10" stroke="#244c4a" stroke-width="2"/>
      <path d="M137 43 169 26 190 41 161 59" fill="#f0c68f" fill-opacity=".62"/>
    </svg>`;
    return '<span class="artifact artifact-'+art+'" aria-hidden="true"></span>';
  }
  function featureMark(kind) {
    const paths={
      meal:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="4"/><path d="M2 4v7m-1-7v4m2-4v4M2 11v9M22 4v16m0-16q-4 5 0 8"/>',
      crop:'<path d="M5 20 18 7M5 17C1 4 12 3 21 3c0 10-4 18-14 15M10 14V8m0 6h6"/>',
      film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 8 6 4-6 4Z"/><path d="M6 4v3m0 10v3m12-16v3m0 10v3"/>',
      folder:'<path d="M2 7V4h7l3 3h10v13H2Zm0 4h20"/>',
      wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="m4 8 6 3m4 0 6-3m-8 6v7"/>',
      city:'<path d="M4 20V9l5-3v14m0-12 6-4v16m0-11 5-2v13M2 20h20"/><path d="M7 12h1m5-3h1m4 4h1"/>',
      ledger:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 17V11m4 6V7m4 10v-8M7 19h10"/>',
      circuit:'<rect x="5" y="5" width="14" height="14" rx="1"/><path d="M8 2v3m8-3v3M8 19v3m8-3v3M2 8h3m14 0h3M2 16h3m14 0h3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/>'
    };
    return '<svg class="feature-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[kind]||paths.circuit)+'</svg>';
  }

  function drawReef() {
    $('#reef-map').insertAdjacentHTML('beforeend', projects.filter(p => p.zone === 'reef').map((p,i) =>
      '<button class="specimen" data-project="'+p.id+'" style="--x:'+p.position[0]+'%;--y:'+p.position[1]+'%;--accent:'+p.accent+'" aria-label="Explore '+escape(p.title)+'">'+
      '<div class="specimen-art">'+organism(p.kind,i)+'</div><span class="specimen-number">SPECIMEN '+p.number+'</span><h3>'+escape(p.title)+'</h3><span class="specimen-category">'+escape(p.category)+'</span><span class="specimen-open">Open field note ↗</span></button>'
    ).join(''));
    $('.current-map').insertAdjacentHTML('beforeend',projects.filter(p=>p.zone==='reef').map(p=>{
      const x=p.position[0]*12,y=p.position[1]*5.4;
      return '<path class="current-branch" data-current="'+p.id+'" d="M'+(x-60)+' 300 Q'+(x+45)+' '+(y+30)+' '+x+' '+(y-45)+'"/>';
    }).join(''));
    $('#index-projects').innerHTML = projects.map(p =>
      '<button class="index-row" data-project="'+p.id+'"><span class="index-number">'+p.number+'</span><h3>'+escape(p.title)+'</h3><span class="index-category">'+escape(p.category)+'</span><span class="index-arrow" aria-hidden="true">↗</span></button>'
    ).join('');
    updateDiscoveries();
  }
  function updateDiscoveries() {
    $$('[data-project]').forEach(b => b.classList.toggle('is-explored',visited.has(b.dataset.project)));
    $$('[data-current]').forEach(p=>p.classList.toggle('discovered',visited.has(p.dataset.current)));
    $('#discovery-count').textContent=String(visited.size).padStart(2,'0')+' / '+String(projects.length).padStart(2,'0')+' DISCOVERED';
    $('#remembered-current').style.strokeDashoffset=String(2000*(1-visited.size/projects.length));
    $('#discovery-text').textContent=visited.size===projects.length?'Every branch, another way of thinking. You’ve explored the whole reef.':visited.size?'Your current is taking shape. There’s more to discover.':'The reef remembers what you explore.';
  }
  async function getQCA() {
    if(!qcaData)throw new Error('Circuit data is unavailable.');
    return qcaData;
  }
  const clocks=['#d3bc84','#92b8a0','#7ba4b2','#b9a4b6'];
  function circuitSVG(layout, interactive=false) {
    const b=layout.bounds;
    let shapes=layout.cells.map(c => {
      const color=c[3]==='input'?'#e8c39e':c[3]==='output'?'#ece8c9':clocks[c[2]%4];
      return '<rect x="'+(c[0]-9)+'" y="'+(c[1]-9)+'" width="18" height="18" rx="1" fill="'+color+'" fill-opacity="'+(c[3]==='normal'?'.15':'.5')+'" stroke="'+color+'" stroke-width="1.1"/>'+
      (layout.count<300?[-1,1].flatMap(dx=>[-1,1].map(dy=>'<circle cx="'+(c[0]+dx*4.5)+'" cy="'+(c[1]+dy*4.5)+'" r="2.5" fill="'+color+'" fill-opacity=".7"/>')).join(''):'');
    }).join('');
    return '<svg viewBox="'+b.join(' ')+'" xmlns="http://www.w3.org/2000/svg" '+(interactive?'role="img" aria-label="'+layout.multiple+' multiplier, '+layout.basis+'-cell XOR basis, '+layout.count+' cells. Actual supplied QCADesigner layout."':'aria-hidden="true"')+'>'+shapes+'</svg>';
  }
  async function initDeep() {
    try {
      const all=await getQCA();let basis=6, mode='xor';
      function paintGarden(){
        const l=all[(mode==='xor'?'xor':mode)+'-'+basis];
        if(!l)return;
        const old=$('#deep-circuit');
        if(old)old.outerHTML=circuitSVG(l).replace('<svg ','<svg id="deep-circuit" ');
        $('#garden-cells').innerHTML=l.count.toLocaleString()+' <span>cells</span>';
        $('#garden-caption').textContent=mode==='xor'?'Native standalone XOR · original '+basis+'-cell gate':'Native '+mode+' Xtime layout · '+basis+'-cell XOR basis';
        $$('[data-garden-basis]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.gardenBasis)===basis)));
        $$('[data-garden-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.gardenMode===mode)));
        const art=$('.deep-art');art.dataset.operation=mode;
      }
      $('.garden-gates').addEventListener('click',e=>{const b=e.target.closest('[data-garden-basis]');if(b){basis=Number(b.dataset.gardenBasis);paintGarden();}});
      $('.garden-operations').addEventListener('click',e=>{const b=e.target.closest('[data-garden-mode]');if(b){mode=b.dataset.gardenMode;paintGarden();}});
      paintGarden();
    }catch {$('#deep-circuit').innerHTML='<text x="250" y="220" text-anchor="middle" fill="#e4d8bf" font-size="50">6 / 7 XOR</text>';}
  }

  function setBodyLock(){document.body.classList.toggle('modal-open',projectDialog.open||indexDialog.open);}
  function showIndex() {
    if(indexDialog.open)return;
    indexDialog.showModal();setBodyLock();
    const row=indexFocus&&$$('#index-projects [data-project]').find(b=>b.dataset.project===indexFocus);
    (row||$('#index-close')).focus({preventScroll:true});
    indexDialog.scrollTop=indexScroll;
  }
  function hideIndex() {
    if(!indexDialog.open)return;
    indexScroll=indexDialog.scrollTop;
    indexDialog.close();setBodyLock();
  }
  function openIndex() {
    if(indexDialog.open)return;
    indexScroll=0;indexFocus=null;
    history.pushState({belowIndex:true},'',indexHash);
    route();
  }
  function closeIndex() {
    if(!indexDialog.open)return;
    if(history.state?.belowIndex)history.back();
    else {history.replaceState(null,'','#reef');route();}
  }
  $('#index-open').addEventListener('click',openIndex);
  $('#index-close').addEventListener('click',closeIndex);
  indexDialog.addEventListener('cancel',e=>{e.preventDefault();closeIndex();});
  // Unlock the page before the browser scrolls to a section anchor.
  $$('[data-index-anchor]').forEach(a=>a.addEventListener('click',hideIndex));
  document.addEventListener('click',e=>{
    const trigger=e.target.closest('[data-project]');
    if(trigger){openingFocus=trigger;openProject(trigger.dataset.project,true);}
  });

  function noteHTML(p) {
    const repository=p.repository||profile.github;
    return '<p class="project-category">'+escape(p.category)+'</p><h2 id="project-title">'+escape(p.title)+'</h2><p class="project-tagline">'+escape(p.tagline)+'</p>'+
      '<section class="question-block"><p class="eyebrow">THE QUESTION</p><h3>'+escape(p.question)+'</h3><p>'+escape(p.description)+'</p></section>'+
      (p.demo?'<section id="demo" class="demo-area" aria-label="Interactive project demonstration"></section>':'')+
      '<details class="note-details" open><summary><span>01</span>What I built<span aria-hidden="true">+</span></summary><div class="detail-body"><ul>'+p.features.map(f=>'<li>'+featureMark(p.kind)+'<span>'+escape(f)+'</span></li>').join('')+'</ul></div></details>'+
      '<details class="note-details"><summary><span>02</span>Under the surface<span aria-hidden="true">+</span></summary><div class="detail-body"><p>'+escape(p.engineering)+'</p><p>'+escape(p.decision)+'</p><div class="tech-list">'+p.technologies.map(escape).join(' · ')+'</div></div></details>'+
      '<div class="note-actions"><a class="repo-link" href="'+escape(repository)+'" target="_blank" rel="noopener">'+(p.repository?'View repository':'GitHub profile')+' ↗</a></div>'+
      (p.preview?'<a class="note-reference" href="'+escape(p.preview.url)+'" target="_blank" rel="noopener">'+escape(p.preview.label)+' ↗</a>':'')+
      (p.sourceNote?'<p class="source-note">'+escape(p.sourceNote)+'</p>':'')+
      (p.reference?'<a class="note-reference" href="'+escape(p.reference.url)+'" target="_blank" rel="noopener">'+escape(p.reference.label)+' ↗</a>':'')+
      '<p class="note-footer">'+carrotMark+' Built by Belindo · Copyrighted Carrot</p>';
  }
  async function openProject(id,push) {
    const p=projects.find(p=>p.id===id);if(!p)return;
    if(push){
      const returnHash=indexDialog.open?indexHash:location.hash;
      history.pushState({project:id,belowProject:true,returnHash},'', '#project-'+id);
    }
    if(indexDialog.open){indexFocus=id;hideIndex();}
    const fromIndex=history.state?.belowProject&&history.state.returnHash===indexHash;
    const back=$('#scene-back');
    back.lastChild.nodeValue=fromIndex?'Back to the field index':'Back to the reef';
    demoCleanup();demoCleanup=()=>{};
    activeProject=p;const token=++projectRenderToken;
    $('#scene-label').textContent='SPECIMEN '+p.number+' / '+p.category.toUpperCase();
    $('#note-number').textContent='FIELD NOTE '+p.number+' / SELECTED WORK';
    $('#project-content').innerHTML=noteHTML(p);
    $('.project-scene').dataset.kind=p.kind;
    $('#project-art').innerHTML=p.kind==='circuit'?'':organism(p.kind,projects.indexOf(p));
    $('#scene-caption').textContent=p.fullTitle||p.title;
    if(!projectDialog.open)projectDialog.showModal();
    setBodyLock();$('#field-note').scrollTop=0;projectDialog.scrollTop=0;
    $('#project-close').focus({preventScroll:true});
    visited.add(id);storage.set('visited',Array.from(visited));updateDiscoveries();
    if(p.demo==='meals')initMeals();
    if(p.demo==='stream')initStream();
    if(p.demo==='orderly')initOrderly();
    if(p.demo==='orbit')initOrbit();
    if(p.demo==='crops')await initCrops(token);
    if(p.demo==='qca')await initQCA(token);
    if(p.demo==='civic')initCivic();
    if(p.demo==='retail')initRetail();
  }
  function hideProject() {
    if(!projectDialog.open)return;
    const previousId=activeProject?.id;
    demoCleanup();demoCleanup=()=>{};
    projectDialog.close();activeProject=null;++projectRenderToken;setBodyLock();
    if(location.hash===indexHash){indexFocus=previousId;return;}
    if(openingFocus && openingFocus.isConnected && openingFocus.dataset.project===previousId && !openingFocus.closest('dialog'))openingFocus.focus({preventScroll:true});
    else $('#index-open').focus({preventScroll:true});
  }
  function closeProject() {
    if(!projectDialog.open)return;
    if(history.state?.belowProject && history.state.project===activeProject?.id){history.back();}
    else {
      history.replaceState(null,'','#reef');
      route();
      $('#reef').scrollIntoView({behavior:moving?'smooth':'instant'});
    }
  }
  $('#project-close').addEventListener('click',closeProject);
  $('#scene-back').addEventListener('click',closeProject);
  projectDialog.addEventListener('cancel',e=>{e.preventDefault();closeProject();});
  function route() {
    const id=location.hash.startsWith('#project-')?location.hash.slice(9):null;
    if(id && projects.some(p=>p.id===id)){
      if(!activeProject||activeProject.id!==id)openProject(id,false);
    }else if(location.hash===indexHash){
      hideProject();showIndex();
    }else{
      hideProject();
      if(indexDialog.open){hideIndex();$('#index-open').focus({preventScroll:true});}
    }
  }
  window.addEventListener('popstate',route);
  window.addEventListener('hashchange',route);
  let toastTimer;
  function toast(message){const t=$('#toast');t.textContent=message;t.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('visible'),2800);}

  function initMeals() {
    const meals=[
      {name:'Dosa',detail:'Crisp dosa, coconut chutney & sambar',ingredients:['Rice','Urad dal','Coconut','Toor dal']},
      {name:'Idli',detail:'Soft idli, coconut chutney & sambar',ingredients:['Rice','Urad dal','Coconut','Toor dal']},
      {name:'Vegetable biryani',detail:'Fragrant rice, vegetables & cooling raita',ingredients:['Basmati rice','Mixed vegetables','Curd','Whole spices']},
      {name:'Ven pongal',detail:'Rice & moong dal, cashews and pepper',ingredients:['Rice','Moong dal','Cashews','Black pepper']},
      {name:'Uttapam',detail:'Onion & tomato uttapam with chutney',ingredients:['Rice','Urad dal','Onion','Tomato','Coconut']},
      {name:'Curd rice',detail:'Curd rice, curry leaves & a little pickle',ingredients:['Rice','Curd','Mustard seeds','Curry leaves']}
    ];
    const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];let week=[0,1,2,3,4,5,0],selected=0;
    const host=$('#demo');
    const photo=(m,classes='')=>'<span class="meal-photo meal-'+m+' '+classes+'" role="img" aria-label="'+escape(meals[m].detail)+'"></span>';
    host.innerHTML='<div class="demo-heading"><span>THIS WEEK, SOUTH INDIAN</span><span>TRY THE PLANNER</span></div><div class="meal-focus" id="meal-focus"></div><div class="week" id="sample-week" role="group" aria-label="Choose a day"></div><div class="meal-choices" id="meal-choices" role="group" aria-label="Choose a dish"></div><div class="demo-button-row"><button class="demo-action" id="fill-week">Shuffle the week ↻</button><button class="demo-action" id="grocery-toggle" aria-expanded="false" aria-controls="sample-groceries">Make a grocery list +</button></div><div id="sample-groceries" class="sample-groceries" hidden></div><p class="demo-caption">Choose a day, then a dish. This local sketch uses sample meals and illustrative food photography. The full app adds saved recipes, editable groceries, and exports.</p>';
    function groceries(){const items=[...new Set(week.flatMap(m=>meals[m].ingredients))];$('#sample-groceries').innerHTML='<p class="small-label">Core ingredients for this sample week · quantities depend on portions</p><div>'+items.map(i=>'<span>'+escape(i)+'</span>').join('')+'</div>';}
    function render(){
      $('#meal-focus').innerHTML=photo(week[selected],'meal-photo-large')+'<div><span class="eyebrow">'+days[selected].toUpperCase()+' / ON THE MENU</span><h4>'+escape(meals[week[selected]].name)+'</h4><p>'+escape(meals[week[selected]].detail)+'</p></div>';
      $('#sample-week').innerHTML=week.map((m,i)=>'<button class="day" data-day="'+i+'" aria-pressed="'+(selected===i)+'" aria-label="'+days[i]+': '+escape(meals[m].name)+'"><span class="day-name">'+days[i]+'</span>'+photo(m)+'<span class="meal-name">'+escape(meals[m].name)+'</span></button>').join('');
      $('#meal-choices').innerHTML=meals.map((m,i)=>'<button class="meal-choice" data-meal="'+i+'" aria-pressed="'+(week[selected]===i)+'">'+escape(m.name)+'</button>').join('');
      groceries();
    }
    host.addEventListener('click',e=>{
      const day=e.target.closest('[data-day]'),meal=e.target.closest('[data-meal]');
      if(day){selected=Number(day.dataset.day);render();}
      if(meal){week[selected]=Number(meal.dataset.meal);render();}
    });
    $('#fill-week').addEventListener('click',()=>{week=week.map(m=>(m+1)%meals.length);render();});
    $('#grocery-toggle').addEventListener('click',e=>{const list=$('#sample-groceries');list.hidden=!list.hidden;e.currentTarget.setAttribute('aria-expanded',String(!list.hidden));e.currentTarget.textContent=list.hidden?'Make a grocery list +':'Hide grocery list -';});
    render();
  }

  function selectRendition(bandwidth,ladder){let selected=-1;ladder.forEach((r,i)=>{if(r[1]<=bandwidth*.75)selected=i;});return selected;}
  function streamStep(buffer,bandwidth,bitrate,playing){
    const available=Math.min(12,buffer+bandwidth/bitrate);
    const consumed=playing?Math.min(1,available):0;
    return {buffer:available-consumed,consumed,stalled:playing&&consumed<1};
  }
  function initStream() {
    const ladder=[['360p',.8],['480p',1.4],['720p',2.8],['1080p',5],['1440p',8],['2160p',14]];
    let buffer=6,playing=!reduced.matches,stalled=false,loaded=false,waiting=true,blocked=false,failed=false,disposed=false;
    let quality=-1,resumeAt=0,playPending=false,detailView=true;
    const host=$('#demo');
    host.innerHTML='<div class="demo-heading"><span>KEEP THE STORY MOVING</span><span>TRY THE STREAM</span></div><div class="stream-screen"><video id="stream-video" muted loop playsinline preload="auto" aria-label="An eight-second reef film with fish swimming through the water"></video><div class="stream-screen-top"><span id="stream-badge">720p</span><span>SAMPLE REEF FILM / 00:08</span></div><div class="stream-screen-bottom"><span id="stream-time">00:00</span><span id="playback-state" role="status">Loading film</span></div></div><div class="network-presets" role="group" aria-label="Try a network"><button data-network="0.5">Weak signal</button><button data-network="5">Steady connection</button><button data-network="20">Fast connection</button></div><div class="stream-controls"><label class="bandwidth-label" for="bandwidth">Available bandwidth</label><output class="bandwidth-value" id="bandwidth-value" for="bandwidth"></output></div><div class="stream-ladder" role="group" aria-label="Choose a quality to set its required bandwidth">'+ladder.map((q,i)=>'<button class="rendition" style="--height:'+(25+i*14)+'px" data-rendition="'+i+'" aria-label="Try '+q[0]+' quality" aria-pressed="false"><span>'+q[0]+'</span></button>').join('')+'</div><input class="range-input" id="bandwidth" type="range" min="0" max="20" step="0.1" value="5" aria-label="Available bandwidth in megabits per second"><p class="stream-status" id="stream-status" aria-live="polite"></p><div class="buffer-row"><label for="buffer-meter">Simulated buffer</label><output id="buffer-value" aria-live="off">6.0 s</output></div><meter id="buffer-meter" min="0" max="12" low="2" optimum="10" value="6">6 seconds</meter><div class="demo-button-row"><button id="stream-pause" class="demo-action" aria-pressed="false">Pause film Ⅱ</button><button id="stream-reset" class="demo-action">Reset ↻</button></div><p class="demo-caption">Inspect the same moving film at six resolutions.</p>';
    const video=$('#stream-video');video.muted=true;
    $('.stream-screen',host).insertAdjacentHTML('afterend','<div class="stream-inspect"><div class="stream-view-buttons" role="group" aria-label="Video detail view"><button id="stream-detail" aria-pressed="true">4× detail</button><button id="stream-scene" aria-pressed="false">Full scene</button></div><span id="stream-dimensions">1280 × 720</span></div>');
    $('.demo-caption',host).textContent='Real resolution and compression changes, shown at 4× magnification so you can inspect the fine scales and fin edges. Switch to Full scene for the whole film. Network speed and buffering are simulated using the project’s ladder and 25% headroom.';
    function setQuality(index,reset=false){
      if(index===quality&&!reset)return;
      resumeAt=reset?0:(loaded?video.currentTime||0:resumeAt);
      quality=index;loaded=false;waiting=true;failed=false;blocked=false;playPending=false;
      video.pause();video.src='assets/video/reef-'+ladder[index][0].slice(0,-1)+'.mp4?v=4';video.load();
    }
    function syncPlayback(){
      if(disposed)return;
      const shouldPlay=playing&&loaded&&!stalled&&!blocked&&!failed&&!document.hidden;
      if(!shouldPlay){video.pause();return;}
      if(video.paused&&!playPending){
        playPending=true;
        const pendingQuality=quality;
        Promise.resolve(video.play()).catch(error=>{
          if(disposed||pendingQuality!==quality||error.name==='AbortError')return;
          blocked=true;
        }).finally(()=>{if(!disposed&&pendingQuality===quality){playPending=false;render();}});
      }
    }
    function render(){
      if(disposed)return;
      const bw=Number($('#bandwidth').value),selected=selectRendition(bw,ladder);
      $('#bandwidth-value').textContent=bw.toFixed(1)+' Mb/s';
      $$('.rendition',host).forEach((el,i)=>{el.classList.toggle('active',i===selected);el.setAttribute('aria-pressed',String(i===selected));});
      $$('[data-network]',host).forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.network)===bw)));
      const status=selected<0?'Below the safe budget for 360p. <strong>Using the buffer.</strong>':'Selected rendition: <strong>'+ladder[selected][0]+'</strong> · '+ladder[selected][1]+' Mb/s';
      if($('#stream-status').innerHTML!==status)$('#stream-status').innerHTML=status;
      $('#stream-badge').textContent=ladder[Math.max(0,selected)][0];
      $('#stream-dimensions').textContent=[[640,360],[854,480],[1280,720],[1920,1080],[2560,1440],[3840,2160]][Math.max(0,selected)].join(' × ');
      $('.stream-screen',host).classList.toggle('detail-view',detailView);
      $('.stream-screen',host).classList.toggle('media-ready',loaded&&!failed);
      $('#stream-detail').setAttribute('aria-pressed',String(detailView));$('#stream-scene').setAttribute('aria-pressed',String(!detailView));
      $('#buffer-value').textContent=buffer.toFixed(1)+' s';$('#buffer-meter').value=buffer;
      const elapsed=video.currentTime||0;
      $('#stream-time').textContent=String(Math.floor(elapsed/60)).padStart(2,'0')+':'+String(Math.floor(elapsed)%60).padStart(2,'0');
      const state=failed?'Film could not load':!playing?'Paused':blocked?'Press Play to begin':!loaded?'Loading film':stalled?'Buffering':waiting||video.paused?'Loading film':'Playing';
      if($('#playback-state').textContent!==state)$('#playback-state').textContent=state;
      $('.stream-screen',host).classList.toggle('paused',!playing||stalled||blocked);
      $('#stream-pause').textContent=failed?'Retry film ↻':blocked?'Play film ▷':playing?'Pause film Ⅱ':'Play film ▷';$('#stream-pause').setAttribute('aria-pressed',String(!playing||blocked));
    }
    function tick(){
      if(document.hidden)return;
      const bw=Number($('#bandwidth').value),selected=Math.max(0,selectRendition(bw,ladder));
      const next=streamStep(buffer,bw,ladder[selected][1],playing&&loaded&&!blocked&&!failed);buffer=next.buffer;stalled=next.stalled;syncPlayback();render();
    }
    function changeBandwidth(){setQuality(Math.max(0,selectRendition(Number($('#bandwidth').value),ladder)));syncPlayback();render();}
    video.addEventListener('loadedmetadata',()=>{if(disposed)return;video.currentTime=Math.min(resumeAt,Math.max(0,(video.duration||8)-.05));});
    const ready=()=>{if(disposed)return;loaded=true;waiting=false;syncPlayback();render();};
    video.addEventListener('loadeddata',ready);video.addEventListener('canplay',ready);
    video.addEventListener('playing',()=>{waiting=false;render();});
    video.addEventListener('waiting',()=>{waiting=true;render();});
    video.addEventListener('pause',render);video.addEventListener('timeupdate',render);
    video.addEventListener('error',()=>{if(disposed)return;failed=true;loaded=false;render();});
    const onVisibility=()=>{syncPlayback();render();};document.addEventListener('visibilitychange',onVisibility);
    const timer=setInterval(tick,1000);demoCleanup=()=>{disposed=true;clearInterval(timer);document.removeEventListener('visibilitychange',onVisibility);video.pause();video.removeAttribute('src');video.load();};
    $('#bandwidth').addEventListener('input',changeBandwidth);
    $('#stream-detail').addEventListener('click',()=>{detailView=true;render();});$('#stream-scene').addEventListener('click',()=>{detailView=false;render();});
    host.addEventListener('click',e=>{const b=e.target.closest('[data-network]'),q=e.target.closest('[data-rendition]');if(b||q){$('#bandwidth').value=b?b.dataset.network:String(Math.ceil(ladder[Number(q.dataset.rendition)][1]/.75*10)/10);changeBandwidth();}});
    $('#stream-pause').addEventListener('click',()=>{if(failed){playing=true;setQuality(quality,true);}else if(blocked){blocked=false;playing=true;}else playing=!playing;syncPlayback();render();});
    $('#stream-reset').addEventListener('click',()=>{buffer=6;playing=true;stalled=false;$('#bandwidth').value='5';setQuality(2,true);render();});changeBandwidth();
  }

  function initCrops() {
    const host=$('#demo');
    host.innerHTML='<div class="demo-heading"><span>READ THE SOIL</span><span>REAL DATASET SAMPLES</span></div><div class="crop-tabs" role="group" aria-label="Choose a field sample">'+cropData.map((r,i)=>'<button class="crop-tab" data-crop="'+i+'" aria-pressed="'+(i===0)+'">'+escape(r.label)+'</button>').join('')+'</div><div class="crop-readings" id="crop-readings" aria-live="polite"></div><p class="demo-caption">Real sample rows from the project’s crop-recommendation dataset. These are recorded examples, not live model predictions or agricultural advice.</p>';
    function select(i) {
      const r=cropData[i];$$('[data-crop]',host).forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.crop)===i)));
      const readings=[['N / P / K',r.N+' / '+r.P+' / '+r.K,'dataset values'],['Temperature',Number(r.temperature).toFixed(1),'°C'],['Humidity',Number(r.humidity).toFixed(1),'%'],['Soil pH',Number(r.ph).toFixed(2),''],['Rainfall',Number(r.rainfall).toFixed(1),'mm'],['Crop label',r.label,'']];
      $('#crop-readings').innerHTML=readings.map(x=>'<div class="crop-reading"><span>'+escape(x[0])+'</span><strong>'+escape(x[1])+'</strong> <small>'+escape(x[2])+'</small></div>').join('');
    }
    host.addEventListener('click',e=>{const b=e.target.closest('[data-crop]');if(b)select(Number(b.dataset.crop));});select(0);
  }

  function planOrderlyMoves(files,rules,existing){
    const used=new Set(existing.map(f=>f.toLowerCase()));
    return files.map(name=>{
      const dot=name.lastIndexOf('.'),ext=dot>0?name.slice(dot):'',base=ext?name.slice(0,dot):name;
      const group=Object.entries(rules).find(([,extensions])=>extensions.includes(ext.toLowerCase()))?.[0]||'Miscellaneous';
      let target=group+'/'+name,counter=1;
      while(used.has(target.toLowerCase()))target=group+'/'+base+'_'+(counter++)+ext;
      used.add(target.toLowerCase());return {name,target,group,renamed:target!==group+'/'+name};
    });
  }
  function initOrderly() {
    const files=['reef.jpg','notes.pdf','scene.png','sources.zip','cv.docx','archive.zip'];let sorted=false;
    const rules=window.BELOW_DATA.orderlyRules,existing=[];
    const host=$('#demo');
    host.innerHTML='<div class="demo-heading"><span>A LITTLE ORDER</span><span>SAMPLE FILES ONLY</span></div><form id="sample-file-form" class="sample-file-form"><label class="sr-only" for="sample-filename">Sample filename</label><input id="sample-filename" placeholder="Try a filename, e.g. project.py" maxlength="60" autocomplete="off"><button type="submit" class="demo-action">Add +</button></form><p id="file-error" class="qca-error" role="status"></p><div class="file-demo" id="file-demo"></div><div class="sort-actions"><button class="demo-action" id="sort-files">Apply sample sort ↗</button><button class="demo-action" id="undo-sort" disabled>Undo</button></div><p class="demo-state" id="sort-state" aria-live="polite"></p><p class="demo-caption">Add a filename and give it a home. The extension rules come from Orderly. Duplicate names receive a suffix; undo restores the original sample list. Your actual files are never accessed.</p>';
    function render(){
      const moves=planOrderlyMoves(files,rules,existing),markup=f=>'<span class="file-token">'+escape(f)+'</span>';
      if(!sorted)$('#file-demo').innerHTML=files.map(markup).join('');
      else{
        const groups={};moves.forEach(f=>{(groups[f.group]??=[]).push(f.target.slice(f.group.length+1));});
        $('#file-demo').innerHTML=Object.entries(groups).map(([k,v])=>'<div class="file-group"><h4>'+escape(k)+'</h4>'+v.map(markup).join('')+'</div>').join('');
      }
      $('#undo-sort').disabled=!sorted;$('#sort-files').disabled=sorted;
      $('#sample-filename').disabled=sorted;$('#sample-file-form button').disabled=sorted;
      $('#sort-state').textContent=sorted?files.length+' sample files, neatly arranged.':'Original order · '+files.length+' sample files';
    }
    $('#sample-file-form').addEventListener('submit',e=>{
      e.preventDefault();const input=$('#sample-filename'),name=input.value.trim(),error=$('#file-error');
      if(sorted)return;
      if(!name||/[\\/:*?"<>|\x00-\x1f]/.test(name)||name==='.'||name==='..'){error.textContent='Enter a filename without path characters.';return;}
      if(files.some(f=>f.toLowerCase()===name.toLowerCase())){error.textContent='That sample name is already here. Try another.';return;}
      if(files.length>=12){error.textContent='This sketch holds up to 12 sample files.';return;}
      files.push(name);input.value='';error.textContent='';render();
    });
    $('#sort-files').addEventListener('click',()=>{sorted=true;render();});
    $('#undo-sort').addEventListener('click',()=>{sorted=false;render();});render();
  }
  function tripEstimate(distance,toll,days,rate,fuel){
    const assumptions={petrol:[102,14],diesel:[94,18],electric:[10,6]},[price,efficiency]=assumptions[fuel];
    const energy=Math.round(distance*2/efficiency*price),rental=days*rate,tolls=toll*2;
    return {energy,rental,tolls,total:energy+rental+tolls,price,efficiency};
  }
  function initOrbit(){
    const routes=[['Coimbatore','Ooty',86,120],['Chennai','Pondicherry',151,260],['Bangalore','Coorg',248,380],['Kochi','Munnar',126,90],['Coimbatore','Kodaikanal',172,180]];
    let fuel='petrol';const host=$('#demo'),money=n=>'₹'+n.toLocaleString('en-IN');
    host.innerHTML='<div class="demo-heading"><span>BEFORE THE OPEN ROAD</span><span>SAMPLE TRIP ESTIMATOR</span></div><div class="orbit-photo"><div class="orbit-image" role="img" aria-label="A BMW on a forest road, from the Orbit Rides project"></div><span>ORBIT RIDES / THE PLANNING DESK</span></div><label class="orbit-route-label" for="trip-route">Choose a sample route</label><select id="trip-route" class="orbit-select">'+routes.map((r,i)=>'<option value="'+i+'"'+(i===0?' selected':'')+'>'+r[0]+' → '+r[1]+'</option>').join('')+'</select><div class="orbit-controls"><label for="trip-days">Rental duration <output id="trip-days-value">2 days</output><input class="range-input" id="trip-days" type="range" min="1" max="10" value="2"></label><label for="trip-rate">Sample daily rate<select id="trip-rate" class="orbit-select"><option value="2500">₹2,500 / day</option><option value="3500" selected>₹3,500 / day</option><option value="5500">₹5,500 / day</option></select></label></div><div class="trip-fuel" role="group" aria-label="Energy type"><button data-fuel="petrol" aria-pressed="true">Petrol</button><button data-fuel="diesel" aria-pressed="false">Diesel</button><button data-fuel="electric" aria-pressed="false">Electric</button></div><div class="trip-result" aria-live="polite"><div><span id="trip-distance"></span><strong id="trip-total"></strong><small>Sample round-trip total</small></div><dl id="trip-breakdown"></dl></div><p class="demo-caption" id="trip-assumptions"></p><p class="demo-caption">Adapted from the project’s calculator. Routes, tolls, and prices are fixed sample assumptions from its source, not current quotes or live route data. Vehicle image is illustrative.</p>';
    function render(){
      const r=routes[Number($('#trip-route').value)],days=Number($('#trip-days').value),rate=Number($('#trip-rate').value),cost=tripEstimate(r[2],r[3],days,rate,fuel);
      $('#trip-days-value').textContent=days+(days===1?' day':' days');$('#trip-distance').textContent=r[2]*2+' km / ROUND TRIP';$('#trip-total').textContent=money(cost.total);
      $('#trip-breakdown').innerHTML=[['Rental',cost.rental],[fuel==='electric'?'Charging':'Fuel',cost.energy],['Tolls',cost.tolls]].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+money(v)+'</dd></div>').join('');
      const unit=fuel==='electric'?'kWh':'L';$('#trip-assumptions').textContent='Calculation assumptions: '+money(cost.price)+'/'+unit+' · '+cost.efficiency+' km/'+unit+' · '+money(rate)+'/day.';
      $$('[data-fuel]',host).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.fuel===fuel)));
    }
    ['#trip-route','#trip-rate'].forEach(id=>$(id).addEventListener('change',render));$('#trip-days').addEventListener('input',render);
    host.addEventListener('click',e=>{const b=e.target.closest('[data-fuel]');if(b){fuel=b.dataset.fuel;render();}});render();
  }

  function xtime(byte){return ((byte<<1)^((byte&128)?0x1b:0))&255;}
  function gfMultiply(byte,multiple){let result=byte;for(let i=0;i<(multiple===4?2:3);i++)result=xtime(result);return result;}
  const hex=b=>b.toString(16).toUpperCase().padStart(2,'0');
  async function initQCA(token) {
    const host=$('#demo');host.innerHTML='<p class="demo-caption">Opening the native circuit collection…</p>';
    try {
      const all=await getQCA();if(token!==projectRenderToken)return;
      let byte=0x57,basis=6,operation='04',inputA=1,inputB=0;
      const chartOrder=[6,7,8,9,15];
      host.innerHTML='<div class="demo-heading"><span>THE QUANTUM GARDEN / SOURCE-EXACT CIRCUITS</span><span>GF(2⁸) / AES</span></div>'+
        '<div class="qca-lab-intro"><span class="qca-original-tag">OUR ORIGINAL GATES</span><strong>6 cells <em>and</em> 7 cells.</strong><p>Pick a gate. Then follow it into a multiplier. Each change redraws the native cell coordinates in the viewing chamber.</p></div>'+
        '<div class="qca-options"><div class="multiplier-switch" role="group" aria-label="Choose arithmetic operation"><button data-operation="xor" aria-pressed="false">XOR gate</button><button data-operation="04" aria-pressed="true">×04</button><button data-operation="08" aria-pressed="false">×08</button></div><label class="qca-select">XOR basis <select id="xor-basis"><option value="6">6 cells · ours</option><option value="7">7 cells · ours</option><option value="8">8 cells · reference</option><option value="9">9 cells · reference</option><option value="15">15 cells · reference</option></select></label></div>'+
        '<div id="qca-gate-panel" hidden><p class="small-label">TWO INPUTS, ONE OUTPUT</p><div class="gate-truth"><button class="gate-toggle" id="qca-input-a" aria-pressed="true">A = 1</button><span class="gate-symbol">⊕</span><button class="gate-toggle" id="qca-input-b" aria-pressed="false">B = 0</button><span class="gate-equal">=</span><strong id="qca-gate-out">1</strong></div><p class="demo-caption">The mathematical XOR truth table: 00 → 0 · 01 → 1 · 10 → 1 · 11 → 0.</p></div>'+
        '<div id="qca-byte-panel"><div class="byte-input"><label for="byte-hex">Input byte · hexadecimal</label><input id="byte-hex" type="text" value="57" maxlength="2" pattern="[0-9a-fA-F]{1,2}" spellcheck="false" autocomplete="off" aria-describedby="byte-error"></div><div class="bit-row" id="byte-bits" role="group" aria-label="Input byte bits, most significant first"></div><div id="byte-error" class="qca-error" aria-live="polite"></div><div class="gf-result"><output id="gf-equation" class="gf-equation" aria-live="polite"></output><output id="gf-binary" class="gf-binary"></output></div><p id="gf-steps" class="gf-steps"></p></div>'+
        '<div class="qca-compare"><div class="demo-heading"><span>NATIVE LAYOUT CELL COUNTS</span><span id="qca-compare-title">×04 MULTIPLIER</span></div><div id="qca-chart"></div><p class="qca-compare-note" id="qca-chart-note"></p></div>'+
        '<p class="demo-caption">The geometry is source-exact. Logic outputs are calculated mathematically; no physical QCA switching is simulated in this page. Reference layouts belong to prior literature.</p>';
      function update(layoutChanged=true,normalizeInput=true){
        const isGate=operation==='xor';
        if(isGate&&basis===15){basis=7;$('#xor-basis').value='7';}
        $('#xor-basis').querySelector('option[value="15"]').disabled=isGate;
        $('#qca-gate-panel').hidden=!isGate;$('#qca-byte-panel').hidden=isGate;
        $$('[data-operation]',host).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.operation===operation)));
        $('#qca-input-a').textContent='A = '+inputA;$('#qca-input-a').setAttribute('aria-pressed',String(Boolean(inputA)));
        $('#qca-input-b').textContent='B = '+inputB;$('#qca-input-b').setAttribute('aria-pressed',String(Boolean(inputB)));
        $('#qca-gate-out').textContent=String(inputA^inputB);
        if(normalizeInput)$('#byte-hex').value=hex(byte);
        $('#byte-error').textContent='';$('#byte-hex').removeAttribute('aria-invalid');
        $('#byte-bits').innerHTML=Array.from({length:8},(_,i)=>{const bit=7-i,on=Boolean(byte&(1<<bit));return '<button class="bit" data-bit="'+bit+'" aria-pressed="'+on+'" aria-label="Bit '+bit+', '+(on?'one':'zero')+'">'+(on?'1':'0')+'</button>';}).join('');
        const mult=Number(operation);const result=gfMultiply(byte,mult===8?8:4);
        $('#gf-equation').textContent=hex(byte)+' × '+operation+' = '+hex(result);
        $('#gf-binary').textContent=result.toString(2).padStart(8,'0');
        const stages=[hex(byte)];let curr=byte;for(let i=0;i<(mult===8?3:2);i++){curr=xtime(curr);stages.push(hex(curr));}
        $('#gf-steps').textContent='Repeated xtime: '+stages.join(' → ')+' · modulo 0x11B';
        if(layoutChanged){
          const layout=all[(isGate?'xor':operation)+'-'+basis];
          if(!layout){$('#project-art').innerHTML='<p>Layout unavailable.</p>';return;}
          $('#project-art').innerHTML=circuitSVG(layout,true);
          const original=basis===6||basis===7;
          $('#scene-caption').innerHTML='<div>'+layout.count.toLocaleString()+' cells · '+basis+'-cell XOR '+(original?'· original':'· reference')+'</div><div class="scene-clock-legend">'+clocks.map((c,i)=>'<span style="--clock-color:'+c+'">Clock '+i+'</span>').join('')+'</div><div class="scene-io-legend">Peach: input · Ivory: output<br>Source clock-zone colours, not measured timing.</div>';
          const counts=chartOrder.filter(b=>!isGate||b!==15).map(b=>({basis:b,count:all[(isGate?'xor':operation)+'-'+b].count}));
          const max=Math.max(...counts.map(c=>c.count));
          $('#qca-compare-title').textContent=isGate?'STANDALONE XOR':('×'+operation+' MULTIPLIER');
          $('#qca-chart').innerHTML=counts.map(r=>'<div class="qca-bar-row '+((r.basis===6||r.basis===7)?'proposed':'')+(r.basis===basis?' selected':'')+'"><span>'+r.basis+' CELL '+(r.basis<8?'◈':'')+'</span><div class="qca-bar-track"><i style="width:'+Math.max(3,r.count/max*100).toFixed(2)+'%"></i></div><strong>'+r.count.toLocaleString()+'</strong></div>').join('');
          $('#qca-chart-note').textContent='◈ Original 6-/7-cell designs; other bases are comparisons. Structural cell counts only, not verified energy or speed.';
        }
      }
      host.addEventListener('click',e=>{
        const bit=e.target.closest('[data-bit]');if(bit){byte^=1<<Number(bit.dataset.bit);update(false);}
        const op=e.target.closest('[data-operation]');if(op){operation=op.dataset.operation;update();}
        if(e.target.closest('#qca-input-a')){inputA^=1;update(false);}
        if(e.target.closest('#qca-input-b')){inputB^=1;update(false);}
      });
      $('#xor-basis').addEventListener('change',e=>{basis=Number(e.target.value);update();});
      $('#byte-hex').addEventListener('input',e=>{
        const value=e.target.value.trim();
        if(/^[0-9a-fA-F]{1,2}$/.test(value)){byte=parseInt(value,16);update(false,false);}
        else{$('#byte-error').textContent='Enter a hexadecimal byte from 00 to FF.';e.target.setAttribute('aria-invalid','true');$('#gf-equation').textContent='Awaiting a valid byte';$('#gf-binary').textContent='';$('#gf-steps').textContent='';}
      });
      $('#byte-hex').addEventListener('change',e=>{if(/^[0-9a-fA-F]{1,2}$/.test(e.target.value.trim()))update(false);});
      update();
    }catch(e){console.error('QCA study:',e);if(token===projectRenderToken)host.innerHTML='<p class="demo-caption">The circuit archive could not load. Please reopen this field note.</p>';}
  }

  // CivicFlow dashboard lightbox: in-page, accessible, and swipe-friendly.
  const lightbox = document.createElement('dialog');
  lightbox.id='image-lightbox'; lightbox.className='image-lightbox';
  lightbox.setAttribute('aria-label','Enlarged dashboard image');
  lightbox.innerHTML='<div class="lightbox-shell"><div class="lightbox-top"><span id="lightbox-counter">01 / 03</span><div class="lightbox-tools"><button type="button" id="lightbox-zoom" aria-pressed="false">Zoom +</button><button type="button" id="lightbox-close" aria-label="Close enlarged image">Close ×</button></div></div><div class="lightbox-stage"><button type="button" id="lightbox-prev" aria-label="Previous dashboard image">←</button><div class="lightbox-viewport" id="lightbox-viewport"><img id="lightbox-img" alt="" draggable="false"></div><button type="button" id="lightbox-next" aria-label="Next dashboard image">→</button></div><p id="lightbox-caption"></p></div>';
  document.body.append(lightbox);
  let lightboxItems=[], lightboxIndex=0, lightboxOrigin=null, touchStartX=null;
  function paintLightbox(){
    lightbox.classList.remove('is-zoomed');$('#lightbox-zoom').textContent='Zoom +';$('#lightbox-zoom').setAttribute('aria-pressed','false');
    const item=lightboxItems[lightboxIndex];if(!item)return;
    $('#lightbox-img').src=item.href;$('#lightbox-img').alt=item.alt;
    $('#lightbox-caption').textContent=item.caption;
    $('#lightbox-counter').textContent=String(lightboxIndex+1).padStart(2,'0')+' / '+String(lightboxItems.length).padStart(2,'0');
    $('#lightbox-prev').disabled=lightboxItems.length<2;$('#lightbox-next').disabled=lightboxItems.length<2;
  }
  function stepLightbox(step){lightboxIndex=(lightboxIndex+step+lightboxItems.length)%lightboxItems.length;paintLightbox();}
  document.addEventListener('click',event=>{
    const link=event.target.closest('[data-lightbox-image]');if(!link)return;
    event.preventDefault();lightboxOrigin=link;
    lightboxItems=$$('[data-lightbox-image]',link.closest('.civic-gallery')).map(anchor=>({
      href:anchor.getAttribute('href'),caption:anchor.dataset.lightboxCaption,alt:anchor.querySelector('img')?.alt||'CivicFlow dashboard'
    }));
    lightboxIndex=lightboxItems.findIndex(item=>item.href===link.getAttribute('href'));
    if(lightboxIndex<0)lightboxIndex=0;
    paintLightbox();lightbox.showModal();$('#lightbox-close').focus();
  });
  function toggleLightboxZoom(){
    const zoom=lightbox.classList.toggle('is-zoomed');
    $('#lightbox-zoom').textContent=zoom?'Fit −':'Zoom +';
    $('#lightbox-zoom').setAttribute('aria-pressed',String(zoom));
    $('#lightbox-viewport').scrollTo({left:0,top:0});
  }
  $('#lightbox-zoom').addEventListener('click',toggleLightboxZoom);
  $('#lightbox-img').addEventListener('dblclick',toggleLightboxZoom);
  $('#lightbox-close').addEventListener('click',()=>lightbox.close());
  $('#lightbox-prev').addEventListener('click',()=>stepLightbox(-1));
  $('#lightbox-next').addEventListener('click',()=>stepLightbox(1));
  lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close();});
  lightbox.addEventListener('close',()=>{if(lightboxOrigin?.isConnected)lightboxOrigin.focus({preventScroll:true});});
  lightbox.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'){event.preventDefault();stepLightbox(-1);}
    if(event.key==='ArrowRight'){event.preventDefault();stepLightbox(1);}
  });
  $('#lightbox-img').addEventListener('touchstart',event=>{touchStartX=event.touches[0]?.clientX??null;},{passive:true});
  $('#lightbox-img').addEventListener('touchend',event=>{
    if(touchStartX===null)return;const delta=(event.changedTouches[0]?.clientX??touchStartX)-touchStartX;touchStartX=null;
    if(Math.abs(delta)>50&&!lightbox.classList.contains('is-zoomed'))stepLightbox(delta>0?-1:1);
  },{passive:true});

  function initCivic(){
    const host=$('#demo');
    const zones=[{name:'Gandhipuram',traffic:.96,pop:92000,rec:.48},{name:'RS Puram',traffic:.82,pop:74200,rec:.31},{name:'Peelamedu',traffic:.88,pop:89400,rec:.37},{name:'Vadavalli',traffic:.65,pop:61400,rec:.28}];
    const categories=[['pothole','Pothole',48],['streetlight','Street light',28],['water_leakage','Water leakage',36],['drainage','Drainage',34],['garbage','Garbage',30],['traffic_signal','Traffic signal',18],['damaged_road','Damaged road',56],['stray_animals','Stray animals',32]];
    host.innerHTML='<div class="demo-heading"><span>THE CIVIC SIGNAL / PRIORITY LAB</span><span>PRIORITY ENGINE</span></div><div class="civic-map-ornament" aria-hidden="true"><span>COIMBATORE / CIVICFLOW</span><div class="civic-streets"><i></i><i></i><i></i><i></i><b></b><b></b><b></b></div></div>'+
      '<div class="civic-fields"><label>Issue type<select id="civic-type">'+categories.map(([id,name])=>'<option value="'+id+'">'+name+'</option>').join('')+'</select></label><label>Example zone<select id="civic-zone">'+zones.map((z,i)=>'<option value="'+i+'">'+z.name+'</option>').join('')+'</select></label></div>'+
      '<div class="civic-control"><label for="civic-severity">Reported severity <strong id="civic-severity-label">7 / 10</strong></label><input id="civic-severity" type="range" min="1" max="10" value="7" step="1"></div>'+
      '<div class="civic-control"><label for="civic-nearby">Nearby reports <strong id="civic-nearby-label">4</strong></label><input id="civic-nearby" type="range" min="0" max="20" value="4" step="1"></div>'+
      '<div class="civic-control"><label for="civic-age">Hours since report <strong id="civic-age-label">24 h</strong></label><input id="civic-age" type="range" min="0" max="96" value="24" step="4"></div>'+
      '<div class="civic-result"><div><small>PRIORITY SCORE</small><strong id="civic-score">-</strong></div><div><span id="civic-band"></span><p id="civic-sla"></p></div></div><div class="civic-factors" id="civic-factors"></div>'+
      '<div class="civic-previews"><p class="small-label">CIVICFLOW / ANALYTICS DASHBOARD</p><div class="civic-gallery"><a href="assets/previews/civicflow-page1_executive_overview.png" data-lightbox-image="assets/previews/civicflow-page1_executive_overview.png" data-lightbox-caption="01 / Executive overview"><img src="assets/previews/civicflow-page1_executive_overview.png" alt="CivicFlow executive overview analytics preview" loading="lazy"><span>01 / Executive</span></a><a href="assets/previews/civicflow-page2_problem_heatmap.png" data-lightbox-image="assets/previews/civicflow-page2_problem_heatmap.png" data-lightbox-caption="02 / Problem heatmap"><img src="assets/previews/civicflow-page2_problem_heatmap.png" alt="CivicFlow problem heatmap dashboard" loading="lazy"><span>02 / Map</span></a><a href="assets/previews/civicflow-page3_sla_analytics.png" data-lightbox-image="assets/previews/civicflow-page3_sla_analytics.png" data-lightbox-caption="03 / SLA analytics"><img src="assets/previews/civicflow-page3_sla_analytics.png" alt="CivicFlow SLA analytics preview" loading="lazy"><span>03 / SLA</span></a></div><p class="gallery-hint">Select any dashboard to view it full screen · swipe or use arrows to explore.</p></div><p class="demo-caption">Six-factor prioritization across issue severity, nearby reports, traffic, report age, population and recurrence.</p>';
    const round2=x=>Math.round((x+Number.EPSILON)*100)/100;
    const limit=(x,a,b)=>Math.max(a,Math.min(b,x));
    function render(){
      const severity=Number($('#civic-severity').value),nearby=Number($('#civic-nearby').value),age=Number($('#civic-age').value),z=zones[Number($('#civic-zone').value)],cat=categories.find(c=>c[0]===$('#civic-type').value);
      $('#civic-severity-label').textContent=severity+' / 10';$('#civic-nearby-label').textContent=nearby;$('#civic-age-label').textContent=age+' h';
      const factors=[['Severity',round2(severity/10*32),32],['Nearby reports',round2(Math.min(Math.log1p(nearby)/Math.log1p(20),1)*22),22],['Zone traffic',round2(z.traffic*16),16],['Age',round2(limit(age/96,0,1)*12),12],['Population',round2(limit(z.pop/100000,0,1)*10),10],['Recurrence',round2(z.rec*8),8]];
      const score=Math.round(limit(factors.reduce((s,x)=>s+x[1],0),5,100)*10)/10,band=score>=80?'CRITICAL':score>=60?'HIGH':score>=40?'MEDIUM':'LOW';
      $('#civic-score').textContent=score.toFixed(1)+'/100';$('#civic-band').textContent=band+' PRIORITY';$('#civic-band').dataset.band=band;
      $('#civic-sla').textContent='Example SLA: '+(score>=80?cat[2]/2:cat[2])+' hours · '+cat[1];
      $('#civic-factors').innerHTML=factors.map(([label,value,max])=>'<div class="civic-factor"><span>'+escape(label)+'</span><div><i style="width:'+(value/max*100).toFixed(2)+'%"></i></div><strong>'+value.toFixed(1)+'</strong></div>').join('');
    }
    host.querySelectorAll('select,input').forEach(el=>el.addEventListener('input',render));render();
  }

  function initRetail(){
    const host=$('#demo');
    const source=window.BELOW_DATA.retail;
    if(!source){host.innerHTML='<p class="demo-caption">No retail snapshot data is available.</p>';return;}
    const regions=source.regions;let index=regions.findIndex(r=>r.region_name==='West');if(index<0)index=0;
    host.innerHTML='<div class="demo-heading"><span>THE OPERATIONS DESK / SQL-DERIVED SNAPSHOT</span><span>DATA ENGINEERING / BI</span></div><div class="retail-ribbon"><span class="retail-ribbon-dot"></span>13 marts · 8 dimensions · 7 facts</div><p class="retail-intro">Select a region to explore revenue, margin movements, discounts, and management actions from the Retail Ops SQL reporting marts.</p><div class="retail-tabs" role="group" aria-label="Retail region">'+regions.map((r,i)=>'<button data-retail-region="'+i+'" aria-pressed="false">'+escape(r.region_name)+'</button>').join('')+'</div><div class="retail-kpis"><div><small>RECENT REVENUE</small><strong id="retail-revenue">-</strong></div><div><small>GROSS MARGIN</small><strong id="retail-margin">-</strong></div><div><small>MARGIN CHANGE</small><strong id="retail-delta">-</strong></div><div><small>DISCOUNTS</small><strong id="retail-discount">-</strong></div></div><div class="retail-regions"><p class="small-label">RECENT REVENUE BY REGION</p><div id="retail-region-bars"></div></div><div class="retail-action"><p class="small-label">MANAGEMENT ACTION / EXECUTED SQL VIEW</p><div id="retail-action-story"></div></div><p class="demo-caption">Regional comparisons, gross margin trends, and prioritized management actions - brought together in one operational view.</p>';
    const money=v=>'₹'+(v/1e6).toFixed(2)+'m';
    function render(){
      const r=regions[index];
      $$('[data-retail-region]',host).forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.retailRegion)===index)));
      $('#retail-revenue').textContent=money(r.current_revenue);$('#retail-margin').textContent=r.current_margin_pct.toFixed(2)+'%';
      $('#retail-delta').textContent=(r.margin_change_pp>0?'+':'')+r.margin_change_pp.toFixed(2)+' pp';
      $('#retail-delta').classList.toggle('negative',r.margin_change_pp<0);
      $('#retail-discount').textContent=money(r.current_discounts);
      const max=Math.max(...regions.map(x=>x.current_revenue));
      $('#retail-region-bars').innerHTML=regions.map((region,i)=>'<button data-retail-region="'+i+'" aria-pressed="'+(i===index)+'"><span>'+escape(region.region_name)+'</span><i class="retail-track"><i style="width:'+(region.current_revenue/max*100).toFixed(1)+'%"></i></i><strong>'+money(region.current_revenue)+'</strong></button>').join('');
      const story=source.actions.find(a=>a.entity_name===r.region_name+' region')||source.actions.find(a=>a.action_area==='Supplier');
      $('#retail-action-story').innerHTML='<span>'+escape(story.priority)+' / '+escape(story.action_area)+'</span><strong>'+escape(story.entity_name)+'</strong><p>'+escape(story.evidence)+'</p><small>'+escape(story.recommended_action)+'</small>';
    }
    host.addEventListener('click',e=>{const b=e.target.closest('[data-retail-region]');if(b){index=Number(b.dataset.retailRegion);render();}});render();
  }

  // A single looping HTML audio element retains its playback position across toggles.
  // The visitor begins with sound enabled; restricted autoplay starts on first interaction.
  const soundtrack=document.createElement('audio');
  soundtrack.id='below-soundtrack';
  soundtrack.src='assets/audio/below-soundtrack.mp3';
  soundtrack.loop=true; soundtrack.preload='auto'; soundtrack.volume=.72;
  soundtrack.setAttribute('playsinline','');
  document.body.append(soundtrack);
  const soundButton=$('#sound-toggle');
  let soundOn=true, soundStarted=false;
  function updateSoundButton(){
    // 'waiting' = sound is wanted but the browser has not allowed it yet (needs one click/tap/key).
    const waiting=soundOn&&soundtrack.paused&&!soundStarted;
    soundButton.classList.toggle('needs-gesture',waiting);
    soundButton.textContent=!soundOn?'Sound off':waiting?'Tap for sound':'Sound on';
    soundButton.setAttribute('aria-pressed',String(soundOn&&!waiting));
    soundButton.setAttribute('aria-label',waiting?'Start background soundtrack':soundOn?'Pause background soundtrack':'Resume background soundtrack');
    soundButton.title=waiting?'Start soundtrack':soundOn?'Pause soundtrack':'Resume soundtrack';
  }
  // Browsers only allow audible playback after a real user activation (click, tap, key press).
  // Scroll/wheel/mouse-move do NOT count, so we keep retrying on every kind of input and
  // stop as soon as playback has actually begun.
  const unlockEvents=['pointerdown','pointerup','mousedown','mouseup','click','touchstart','touchend','keydown','wheel','scroll','mousemove','touchmove'];
  function removeUnlockListeners(){
    unlockEvents.forEach(type=>{
      document.removeEventListener(type,tryStart,true);
      window.removeEventListener(type,tryStart,true);
    });
  }
  function startSound(){
    if(!soundOn||!soundtrack.paused)return;
    const playPromise=soundtrack.play();
    if(playPromise?.then)playPromise.then(()=>{soundStarted=true;removeUnlockListeners();updateSoundButton();}).catch(()=>{
      // Blocked until a user gesture; the listeners below keep retrying.
    });
  }
  function tryStart(e){if(e&&e.target&&e.target.closest&&e.target.closest('#sound-toggle'))return;if(soundOn&&soundtrack.paused)startSound();}
  soundtrack.addEventListener('playing',()=>{soundStarted=true;removeUnlockListeners();updateSoundButton();});
  soundButton.addEventListener('click',e=>{
    // Sound is 'on' but the browser blocked it so far: this click is the gesture that starts it.
    if(soundOn&&soundtrack.paused&&!soundStarted){startSound();return;}
    soundOn=!soundOn;
    if(soundOn){startSound();} else {soundtrack.pause();}
    updateSoundButton();
  });
  unlockEvents.forEach(type=>{
    document.addEventListener(type,tryStart,{capture:true,passive:true});
    window.addEventListener(type,tryStart,{capture:true,passive:true});
  });
  // Also retry once the audio is buffered and when the tab becomes visible again.
  soundtrack.addEventListener('canplaythrough',tryStart,{once:true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tryStart();});
  window.addEventListener('load',tryStart);
  window.addEventListener('pageshow',tryStart);
  updateSoundButton();
  startSound();
  function applyMotion(){
    document.body.classList.toggle('still',!moving);
    const b=$('#motion-toggle');b.textContent=moving?'Motion on':'Motion off';b.setAttribute('aria-pressed',String(moving));b.setAttribute('aria-label',moving?'Pause ambient motion':'Enable ambient motion');
  }
  $('#motion-toggle').addEventListener('click',()=>{moving=!moving;storage.set('motion',moving);applyMotion();onScroll();requestPaint();});
  reduced.addEventListener('change',()=>{if(reduced.matches){moving=false;applyMotion();onScroll();requestPaint();}});

  const canvas=$('#ocean'),ctx=canvas.getContext('2d');
  // A native CSS scroll timeline keeps the fixed reef in lockstep with the
  // browser's scrolling compositor. Safari/Firefox versions without support
  // still get the original parallax via a direct (no extra rAF) fallback.
  const environment=$('.environment');
  const nativeReefScroll=typeof CSS!=='undefined' && CSS.supports('animation-timeline: scroll(root block)') && CSS.supports('animation-range: 0% 20%');
  let width=0,height=0,canvasDpr=0,raf=0,lastFrame=0,ambientTime=0,scrollableDistance=1;
  let pointer={x:.5,y:.5},scrollProgress=0;
  const particles=Array.from({length:48},(_,i)=>({x:((i*173.71)%997)/997,y:((i*231.73)%991)/991,r:.4+(i%4)*.28,velocity:.02+(i%5)*.009}));
  const marineSpecies={},fishArt=JSON.parse($('#embedded-fish').textContent);
  for(const species of ['butterflyfish','clownfish','blue-tang']){
    const image=document.createElement('img'),asset={image,atlas:null};marineSpecies[species]=asset;
    image.decoding='async';
    image.addEventListener('load',()=>{
      requestPaint();
      if(ctx&&window.BELOW_MARINE?.finMotion){
        window.BELOW_MARINE.loadSprite('assets/'+species+'-swim.webp?v=4').then(sheet=>{if(sheet){asset.atlas={sheet,frameWidth:240,frameHeight:160,count:24,columns:6};requestPaint();}});
      }
    });
    image.src=fishArt[species];
  }
  const fish=[
    {species:'butterflyfish',x:.78,y:.62,size:136,speed:.006,d:1,alpha:.94,beat:12},
    {species:'blue-tang',x:.92,y:.33,size:123,speed:.004,d:-1,alpha:.84,beat:10},
    {species:'clownfish',x:.57,y:.82,size:106,speed:.0034,d:1,alpha:.88,beat:17},
    {species:'butterflyfish',x:.99,y:.16,size:58,speed:.0023,d:-1,alpha:.96,beat:11}
  ];
  const bubbles=Array.from({length:9},(_,i)=>({x:.68+(i%4)*.08,y:i/9,r:1.1+(i%3)*.7}));
  function syncScrollMetrics(){
    // Recalculate the percentage stops only when layout dimensions change.
    // These stops reproduce the former min(scrollY * .12, 80) and
    // min(scrollY / viewportHeight * .13, .42) curves exactly.
    scrollableDistance=Math.max(1,document.documentElement.scrollHeight-document.documentElement.clientHeight);
    if(nativeReefScroll){
      const driftEnd=Math.min(scrollableDistance,80/.12);
      const darknessEnd=Math.min(scrollableDistance,height*.42/.13);
      environment.style.setProperty('--reef-drift-end',(driftEnd/scrollableDistance*100).toFixed(6)+'%');
      environment.style.setProperty('--reef-darkness-end',(darknessEnd/scrollableDistance*100).toFixed(6)+'%');
      environment.style.setProperty('--reef-drift-distance',(-Math.min(80,scrollableDistance*.12))+'px');
      environment.style.setProperty('--reef-darkness-maximum',Math.min(.42,scrollableDistance/Math.max(height,1)*.13).toFixed(6));
    }
    onScroll();
  }
  function resize(){
    const nextWidth=window.innerWidth,nextHeight=window.innerHeight;
    const dpr=Math.min(window.devicePixelRatio||1,1.5);
    // Android browser chrome expands/collapses while scrolling. Do not
    // repeatedly reallocate the full-DPR canvas for those height-only changes.
    // A true layout resize still redraws at the original full quality.
    if(nextWidth===width&&nextWidth<=760&&Math.abs(nextHeight-height)<160&&dpr===canvasDpr){syncScrollMetrics();return;}
    if(nextWidth===width&&nextHeight===height&&dpr===canvasDpr){syncScrollMetrics();return;}
    width=nextWidth;height=nextHeight;canvasDpr=dpr;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);
    requestPaint();syncScrollMetrics();
  }
  function paint(time) {
    raf=0;if(!ctx)return;
    if(document.hidden)return;
    // Paint at the display's own refresh cadence; the old 32ms limiter
    // made moving fish visibly jump between frames during a fast scroll.
    const delta=Math.min((time-lastFrame)/1000,.1);lastFrame=time;if(moving)ambientTime+=delta;
    ctx.clearRect(0,0,width,height);
    particles.forEach(p=>{
      const x=(p.x*width+Math.sin(ambientTime*.13+p.y*6)*9+pointer.x*4)%width;
      const y=((p.y-ambientTime*p.velocity*.011)%1+1)%1*height;
      ctx.fillStyle='rgba(228,235,201,'+(.13+p.r*.11)+')';ctx.beginPath();ctx.arc(x,y,p.r,0,Math.PI*2);ctx.fill();
    });
    bubbles.forEach((bubble,i)=>{
      const x=bubble.x*width+Math.sin(ambientTime*.5+i)*12,y=((bubble.y-ambientTime*.025)%1+1)%1*height;
      ctx.beginPath();ctx.arc(x,y,bubble.r,0,Math.PI*2);ctx.strokeStyle='rgba(220,236,211,.24)';ctx.lineWidth=.6;ctx.stroke();
      ctx.beginPath();ctx.arc(x-bubble.r*.28,y-bubble.r*.3,.45,0,Math.PI*2);ctx.fillStyle='rgba(249,244,221,.55)';ctx.fill();
    });
    fish.forEach((f,i)=>{
      const asset=marineSpecies[f.species];if(!asset.image.complete||!asset.image.naturalWidth)return;
      const x=(((f.x+ambientTime*f.speed*f.d)%1.4+1.4)%1.4-.14)*width;
      const y=f.y*height+Math.sin(ambientTime*.32+i*2)*9-scrollProgress*height*.06;
      const size=f.size*Math.min(1,width/750+.35);
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(ambientTime*.35+i)*.025);ctx.scale(f.d,1);ctx.globalAlpha=f.alpha;
      if(asset.atlas){const a=asset.atlas,frame=Math.floor(ambientTime*f.beat+i*8)%a.count;ctx.drawImage(a.sheet,frame%a.columns*a.frameWidth,Math.floor(frame/a.columns)*a.frameHeight,a.frameWidth,a.frameHeight,-size/2,-size/3,size,size*2/3);}
      else ctx.drawImage(asset.image,-size/2,-size/3,size,size*2/3);
      ctx.restore();
    });
    if(moving)raf=requestAnimationFrame(paint);
  }
  function requestPaint(){if(!raf)raf=requestAnimationFrame(paint);}
  function onScroll(){
    scrollProgress=Math.max(0,Math.min(1,window.scrollY/scrollableDistance));
    if(!nativeReefScroll){
      // Compatibility fallback: update within this scroll event instead of
      // queueing an extra frame behind the native scroll movement.
      environment.style.setProperty('--bg-y',moving?(-Math.min(window.scrollY*.12,80))+'px':'0px');
      environment.style.setProperty('--ocean-darkness',Math.min(window.scrollY/Math.max(height,1)*.13,.42).toFixed(3));
    }
  }
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',resize);
  // Fonts and dynamically loaded content can change the total scroll range.
  // Only dimension changes trigger recalculation, never each scroll frame.
  if('ResizeObserver' in window){
    const metricsObserver=new ResizeObserver(syncScrollMetrics);
    metricsObserver.observe($('main'));
  }
  document.fonts?.ready.then(syncScrollMetrics);
  window.addEventListener('load',syncScrollMetrics,{once:true});
  window.addEventListener('pointermove',e=>{pointer={x:e.clientX/width,y:e.clientY/height};},{passive:true});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){cancelAnimationFrame(raf);raf=0;}
    else{lastFrame=performance.now();requestPaint();}
  });
  if('IntersectionObserver' in window){
    const sections=$$('.chapter');
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){const id=entry.target.id;document.body.dataset.chapter=id;$$('[data-section]').forEach(a=>{const active=a.dataset.section===id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});$('#depth-value').textContent=({surface:'SURFACE',reef:'THE REEF',deep:'DEEP WATER',maker:'THE MAKER',contact:'A NEW CURRENT'})[id];}});
    },{rootMargin:'-25% 0px -55% 0px',threshold:0});sections.forEach(s=>observer.observe(s));
  }
  applyMotion();drawReef();initDeep();resize();route();
})();
