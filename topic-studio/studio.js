(function startStudio(){
  'use strict';
  const main=document.querySelector('#main'),announce=document.querySelector('#announce');
  const localeKey='pte-kpvk-studio-language',draftKey='pte-kpvk-topic-studio-2026-v1';
  let savedLanguage;
  try{savedLanguage=localStorage.getItem(localeKey)}catch{}
  const explicit=new URL(location.href).searchParams.get('lang');
  const langValid=s=>s==='en'||s==='hu';
  let lang=langValid(explicit)?explicit:langValid(savedLanguage)?savedLanguage:/^hu\b/i.test(navigator.language||'')?'hu':'en';
  const l=(en,hu)=>lang==='hu'?hu:en;
  const e=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const en=window.KPVK_RESEARCH_TOPICS||[],hu=window.KPVK_RESEARCH_TOPICS_HU||[];
  const records=()=>l(en,hu),topic=id=>records().find(t=>t.id===Number(id));
  const neptun=()=>l('https://neptun.pte.hu/en/neptun','https://neptun.pte.hu/');
  const guide=()=>l('resources/KPVK-Student-Guide.docx','resources/KPVK-Hallgatoi-Utmutato-HU.docx');
  const bundle=()=>l('resources/KPVK-Student-Resources.zip','resources/KPVK-Hallgatoi-Csomag-HU.zip');
  const kit=t=>l(`resources/KPVK-Topic-${t.id}.docx`,`resources/KPVK-Tema-${t.id}-HU.docx`);
  const topicLink=t=>`#topic/${t.id}`;
  const accessLabels=()=>({desk:l('Public sources only','Nyilvános források'),people:l('Adult learner group','Felnőtt tanulócsoport'),site:l('Campus and adult users','Egyetemi helyszín és felnőtt használók')});
  const planFields=()=>[
    ['question',l('My research question','Kutatási kérdésem'),l('Name the setting, unit and comparison or time window.','Nevezd meg a helyszínt, az elemzési egységet és az összehasonlítást vagy időszakot.')],
    ['evidence',l('Evidence and access','Adatforrás és hozzáférés'),l('Name the source or group, your access and a fallback.','Nevezd meg a forrást vagy csoportot, a hozzáférés módját és egy tartalék lehetőséget.')],
    ['sample',l('Unit and sample','Elemzési egység és minta'),l('What is one observation and how will you select it?','Mi számít egy megfigyelésnek, és hogyan választod ki?')],
    ['method',l('Method and instrument','Módszer és eszköz'),l('Which tool will you use and what will one row contain?','Melyik eszközt használod, és mit tartalmaz majd egy adatsor?')],
    ['analysis',l('Analysis and output','Elemzés és várható eredmény'),l('Name a calculation or coding rule and one result you could show.','Adj meg egy számítást vagy kódolási szabályt és egy bemutatható eredményt.')],
    ['limits',l('Ethics and limits','Etika és korlátok'),l('State a safeguard and the strongest claim your data would support.','Nevezz meg egy óvintézkedést és azt a legerősebb állítást, amelyet az adataid alátámasztanak.')],
    ['reason',l('Why I chose this topic','Miért ezt a témát választom?'),l('Compare it with your next-best topic and name your first feasibility check.','Vesd össze a másik esélyes témával, és írd le, mit ellenőrzöl először a megvalósíthatósághoz.')]
  ];
  let filter='all',compare=[1,2],current=null,drafts={},storageOK=true;
  try{
    const saved=JSON.parse(localStorage.getItem(draftKey)||'{}');
    current=topic(saved?.current)?.id??null;
    if(Array.isArray(saved?.compare)&&saved.compare.length===2&&saved.compare.every(x=>topic(x))&&Number(saved.compare[0])!==Number(saved.compare[1]))compare=saved.compare.map(Number);
    for(const t of records()){
      const d=saved?.drafts?.[t.id];
      if(d&&typeof d==='object')drafts[t.id]=Object.fromEntries(planFields().map(([k])=>[k,typeof d[k]==='string'?d[k].slice(0,4000):'']));
    }
  }catch{storageOK=false}
  function save(){try{localStorage.setItem(draftKey,JSON.stringify({current,compare,drafts}));storageOK=true}catch{storageOK=false}}
  function feedback(message){announce.textContent=message}
  const btn=(href,label,style='')=>`<a class="btn ${style}" href="${e(href)}">${e(label)}</a>`;
  const section=(title,body)=>`<section class="panel"><h2>${e(title)}</h2>${body}</section>`;
  const detail=(label,body)=>`<details class="details"><summary>${e(label)}</summary>${body}</details>`;
  const list=items=>`<ol>${items.map(x=>`<li>${e(x)}</li>`).join('')}</ol>`;
  const links=sources=>`<ul class="resources">${sources.map(([label,url])=>`<li><a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a></li>`).join('')}</ul>`;
  const back=()=>`<p class="topline"><a href="#topics">${l('All five topics','Mind az öt téma')}</a></p>`;
  const wordGuide=()=>l('Student guide (Word)','Hallgatói útmutató (Word)');
  const compareTitle=()=>l('Compare two topics','Két téma összehasonlítása');
  const planTitle=()=>l('My research plan','Saját kutatási tervem');
  function deadline(){
    const portal=`<a href="${neptun()}">PTE Neptun</a>`;
    return `<p class="note">${l(`Record your official choice in ${portal} by <strong>1 December 2026</strong>. Check the listing for its closing time.`,`A hivatalos témaválasztást <strong>2026. december 1-jéig</strong> rögzítsd a ${portal} felületén. A zárás pontos idejét a kiírásban találod.`)}</p>`;
  }
  function table(headers,rows){
    return `<div class="tablewrap"><table><thead><tr>${headers.map(x=>`<th scope="col">${e(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((x,i)=>i?`<td>${e(x)}</td>`:`<th scope="row">${e(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function options(id,placeholder=false){
    return (placeholder?`<option value="">${l('Select a topic','Válassz témát')}</option>`:'')+records().map(t=>`<option value="${t.id}"${t.id===id?' selected':''}>${t.id}. ${e(t.label)}</option>`).join('');
  }
  function cards(){
    const items=records().filter(t=>filter==='all'||t.access===filter);
    return `<p class="meta" id="topic-count">${l(`${items.length} ${items.length===1?'topic':'topics'} shown`,`${items.length} téma látható`)}</p><div class="tlist">${items.map(t=>`<article class="trow"><div><h3><a href="${topicLink(t)}">${e(t.label)}</a></h3><p class="meta">${e(t.staff)}</p></div><div class="ev"><p class="method">${e(t.method)}</p><p class="meta">${e(t.sourceType)}</p></div>${btn(topicLink(t),l('Try method','Módszer kipróbálása'),'white')}</article>`).join('')}</div>`;
  }
  function explore(){
    const title=l('Choose your research topic','Válassz kutatási témát');
    return `<section class="hero"><div class="copy"><p class="eyebrow">${l('Research Methodology MA · 27 November workshop','Kutatásmódszertan MA · november 27-i műhely')}</p><h1>${title}</h1><p>${l('Try the evidence and methods behind five sustainability topics. Record your official choice in Neptun by <strong>1 December 2026</strong>.','Próbáld ki, milyen adatokkal és módszerekkel kutatható az öt fenntarthatósági téma. A hivatalos választásodat <strong>2026. december 1-jéig</strong> rögzítsd a Neptunban.')}</p><div class="ctas">${btn('#compare',compareTitle(),'lime')}<a class="hero-link" href="${guide()}">${wordGuide()}</a></div></div><img src="field-study.webp" width="760" height="507" alt="${l('A notebook and two types of drinking bottle on a classroom table','Jegyzetfüzet és két különböző ivópalack egy tantermi asztalon')}"></section>
    <div class="section-intro"><h2>${l('Which evidence can you access?','Milyen adatokhoz férsz hozzá?')}</h2><span class="meta">${l('Filter by access for the sample plan','Szűrés a mintaterv adatforrása szerint')}</span></div>
    <div class="filters" aria-label="${l('Filter by access','Szűrés hozzáférés szerint')}">${[['all',l('All topics','Összes téma')],...Object.entries(accessLabels())].map(([k,v])=>`<button class="chip" data-filter="${k}" aria-pressed="${filter===k}">${e(v)}</button>`).join('')}</div><div id="cards">${cards()}</div>
    <section class="utility"><div><h3>${l('Work on paper','Nyomtatható munkaanyagok')}</h3><p>${l('Student guide, five model plans, ten instruments and editable CSV sheets.','Hallgatói útmutató, öt mintaterv, tíz kutatási eszköz és szerkeszthető CSV-adatlapok.')}</p></div>${btn(bundle(),l('Download student pack','Hallgatói csomag letöltése'),'white')}</section>`;
  }
  function detailPage(t){
    const design=section(l('Model research plan','Minta kutatási terv'),
      `<h3>${l('Why this method fits','Miért illik ide ez a módszer?')}</h3><p>${e(t.why)}</p><h3>${l('Unit and sample','Elemzési egység és minta')}</h3><p>${e(t.unit)} ${e(t.sample)}</p>`+
      detail(l('Collection and pilot','Adatgyűjtés és próba'),list(t.collect)+`<p><strong>${l('Pilot.','Próba.')}</strong> ${e(t.pilot)}</p>`)+
      detail(l('Analysis and expected output','Elemzés és várható eredmény'),`<p>${e(t.analysis)}</p><p><strong>${l('Output.','Elkészülő munka.')}</strong> ${e(t.deliverable)}</p>`)+
      detail(l('Interpretation, access and ethics','Értelmezés, hozzáférés és etika'),`<p>${e(t.claim)}</p><p>${e(t.limit)}</p><p>${e(t.ethics)}</p>`)+
      detail(l('Work schedule and alternative design','Ütemezés és másik lehetséges terv'),`<p>${e(t.timeline)}</p><p><strong>${l('Alternative.','Másik lehetőség.')}</strong> ${e(t.alt)}</p>`));
    const instruments=section(l('Try the research instruments','Próbáld ki a kutatási eszközöket'),t.tools.map((s,i)=>detail(s.name,`<p>${e(s.use)}</p>${table(s.cols,s.rows)}<p>${e(s.instruction)}</p><div class="ctas"><button class="btn white" data-sheet="${t.id}/${i}">${l('Download recording sheet (CSV)','Adatfelvételi lap letöltése (CSV)')}</button></div>`)).join(''));
    const q=t.practice,practice=section(l('Check your interpretation','Próbáld ki az értelmezést'),`<form class="quiz" data-quiz="${t.id}"><fieldset><legend>${e(q.prompt)}</legend>${q.options.map((answer,i)=>`<label><input type="radio" name="answer" value="${i}" required><span>${e(answer)}</span></label>`).join('')}</fieldset><div class="ctas"><button class="btn" type="submit">${l('Check answer','Válasz ellenőrzése')}</button></div><div class="feedback" aria-live="polite"></div></form>`);
    return `${back()}<div class="titleblock"><p class="eyebrow">${l(`Neptun topic ${t.id}`,`${t.id}. Neptun-téma`)} · ${e(t.staff)}</p><h1>${e(t.label)}</h1><p>${e(t.title)}</p>${lang==='hu'?`<p class="meta">${l('','Angol cím a Neptunban')} · <span lang="en">${e(t.originalTitle)}</span></p>`:''}</div>
    <div class="grid"><div><section class="qbox"><p class="eyebrow">${l('Sample research question','Minta kutatási kérdés')}</p><p>${e(t.question)}</p></section>${design}${instruments}${practice}</div>
    <aside><div class="side"><h2>${l('Your method','A kutatási módszer')}</h2><p><strong>${e(t.method)}</strong></p><p>${e(accessLabels()[t.access])}</p><div class="ctas"><button class="btn" data-plan="${t.id}">${l('Draft my plan','Saját terv készítése')}</button><button class="btn white" data-compare="${t.id}">${l('Compare topic','Téma összehasonlítása')}</button></div><p class="test-shortcut"><a href="${topicLink(t)}/test" data-test-jump>${l('Go to the optional self-test','Ugrás az önellenőrző teszthez')}</a></p></div>
    <div class="panel"><h3>${l('Workshop files','Letölthető munkaanyagok')}</h3><p><a href="${kit(t)}">${l('Model plan and both instruments (Word)','Mintaterv és mindkét kutatási eszköz (Word)')}</a></p><p><a href="${guide()}">${wordGuide()}</a></p></div>
    <div class="panel"><h3>${l('Starting sources','Kiinduló források')}</h3>${links(t.sources)}</div>${deadline()}</aside></div>${window.KPVK_SELF_TEST.markup(t.id,lang)}`;
  }
  function compareTable(){
    const a=topic(compare[0]),b=topic(compare[1]);
    const rows=[[l('Neptun title','A Neptunban szereplő cím'),lang==='hu'?'originalTitle':'title'],[l('Listed supervisor(s)','Témavezető(k)'),'staff'],[l('Research question','Kutatási kérdés'),'question'],[l('Method','Módszer'),'method'],[l('Evidence','Adatforrás'),'sourceType'],[l('Unit','Elemzési egység'),'unit'],[l('Sample and access','Minta és hozzáférés'),'sample'],[l('Output','Elkészülő munka'),'deliverable'],[l('Main limitation','Fő korlát'),'limit'],[l('Alternative route','Másik lehetőség'),'alt']];
    return `<div class="tablewrap"><table class="comparetable"><thead><tr><th scope="col">${l('Compare','Szempont')}</th>${[a,b].map(t=>`<th scope="col"><a href="${topicLink(t)}">${e(t.label)}</a></th>`).join('')}</tr></thead><tbody>${rows.map(([k,v])=>`<tr><th scope="row">${e(k)}</th>${[a,b].map(t=>`<td${v==='originalTitle'?' lang="en"':''}>${e(t[v])}</td>`).join('')}</tr>`).join('')}<tr><th scope="row">${l('Next step','Következő lépés')}</th>${[a,b].map(t=>`<td><button class="btn white" data-plan="${t.id}">${l(`Draft topic ${t.id}`,`${t.id}. téma tervezése`)}</button></td>`).join('')}</tr></tbody></table></div>`;
  }
  function comparePage(){
    return `${back()}<div class="titleblock"><p class="eyebrow">${l('Topic choice','Témaválasztás')}</p><h1>${compareTitle()}</h1><p>${l('Read each question, then compare the evidence you can obtain and the claim each method supports.','Olvasd el a két kérdést. Melyikhez tudsz adatot szerezni, és mire következtethetsz belőle a választott módszerrel?')}</p></div><section class="panel"><div class="twocol">${[0,1].map(i=>`<label class="form-field"><span>${i===0?l('First topic','Első téma'):l('Second topic','Második téma')}</span><select data-compare-slot="${i}">${options(compare[i])}</select></label>`).join('')}</div><div id="comparison">${compareTable()}</div></section>${deadline()}`;
  }
  function persistLabel(){
    const d=drafts[current]||{},fields=planFields(),n=fields.filter(([k])=>d[k]?.trim()).length;
    return l(`${n} of ${fields.length} fields drafted.`,`${fields.length} mezőből ${n} kitöltve.`)+' '+(storageOK?l('Saved in this browser.','Mentve ebben a böngészőben.'):l('Browser storage unavailable. Download your draft before leaving.','A böngésző nem tud menteni. Kilépés előtt töltsd le a vázlatot.'));
  }
  function planPage(){
    const t=topic(current),d=drafts[current]||{};
    const chooser=`<label class="form-field"><span>${l('Working topic','A terv témája')}</span><select id="plan-topic">${options(current,true)}</select></label>`;
    const head=`${back()}<div class="titleblock"><p class="eyebrow">${l('Personal worksheet','Egyéni munkalap')}</p><h1>${planTitle()}</h1><p>${l('Draft in your own words. Use a separate draft for each topic. Keep names and participant data out of this worksheet.','Fogalmazd meg saját szavaiddal a tervedet. Mindegyik témához külön vázlatot menthetsz. A munkalapra ne írj neveket vagy résztvevői adatokat.')}</p></div>`;
    if(!t)return head+`<section class="picker">${chooser}<p>${l('Select a topic to open its worksheet.','A munkalap megnyitásához válassz témát.')}</p></section>${deadline()}`;
    return `${head}<div class="grid"><section class="panel">${chooser}<form id="draft">${planFields().map(([k,label,prompt])=>`<label class="form-field"><span>${e(label)}</span><small class="meta" id="hint-${k}">${e(prompt)}</small><textarea rows="2" maxlength="4000" data-draft="${k}" aria-describedby="hint-${k}">${e(d[k]||'')}</textarea></label>`).join('')}</form><p class="status" id="draft-status">${e(persistLabel())}</p><div class="ctas"><button class="btn" data-export>${l('Download my plan (.txt)','Saját terv letöltése (.txt)')}</button><a class="btn white" href="${topicLink(t)}">${l('Reopen model plan','Vissza a mintatervhez')}</a></div></section><aside><div class="side"><h2>${l('Official selection','Hivatalos témaválasztás')}</h2><p><strong>${l('Due 1 December 2026','Határidő 2026. december 1.')}</strong></p><p>${l('Use the full topic title and the listed supervisor(s) to find your choice in Neptun.','A teljes témacím és a témavezető neve alapján keresd meg a témát a Neptunban.')}</p><h3 lang="en">${e(t.originalTitle||t.title)}</h3><p>${e(t.staff)}</p><div class="ctas">${btn(neptun(),l('Open PTE Neptun','PTE Neptun megnyitása'))}</div><p class="status">${l('Verify the saved choice and closing time in Neptun. Your worksheet stays on this device.','Ellenőrizd a Neptunban a rögzített választást és a zárás időpontját. Ez a munkalap a saját eszközödön marad.')}</p></div><div class="panel"><h3>${l('For this topic','A témához')}</h3><p>${e(t.method)}</p><p><a href="${kit(t)}">${l('Download topic kit (Word)','Témacsomag letöltése (Word)')}</a></p></div></aside></div>`;
  }
  function chromeText(){
    document.documentElement.lang=lang;
    document.querySelector('.skip').textContent=l('Skip to content','Ugrás a tartalomra');
    document.querySelector('[data-brand]').textContent=l('Fieldnotes','Terepnapló');
    document.querySelector('nav').setAttribute('aria-label',l('Workshop navigation','Műhelynavigáció'));
    document.querySelector('[data-nav="topics"]').textContent=l('Topics','Témák');
    document.querySelector('[data-nav="compare"]').textContent=l('Compare','Összevetés');
    document.querySelector('[data-nav="plan"]').textContent=l('My plan','Tervem');
    document.querySelector('.languages').setAttribute('aria-label',l('Language','Nyelv'));
    document.querySelectorAll('[data-language]').forEach(a=>{
      const url=new URL(location.href);url.searchParams.set('lang',a.dataset.language);
      a.href=url.href;
      if(a.dataset.language===lang)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
    });
    document.querySelector('[data-footer]').textContent=l('Research Methodology MA · Environmental Education and Sustainability','Kutatásmódszertan MA · Környezeti nevelés és fenntarthatóság');
    document.querySelector('[data-course]').textContent=l('Course home','Kurzuskezdőlap');
  }
  function focusTest(){
    const heading=document.querySelector('#test-title');
    if(heading){heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'})}
  }
  function render(move=false){
    chromeText();
    if(records().length!==5){
      main.innerHTML=`<h1>${l('Workshop materials','Műhelyanyagok')}</h1><p>${l('The topic list could not be loaded.','A témalista nem töltődött be.')} <a href="${guide()}">${wordGuide()}</a> · <a href="${bundle()}">${l('Topic kits','Témacsomagok')}</a></p>`;return;
    }
    const hash=location.hash.slice(1),route=hash.match(/^topic\/([1-5])(\/test)?$/),t=topic(route?.[1]);
    let nav='topics',heading=l('Choose your research topic','Válassz kutatási témát');
    if(t){main.innerHTML=detailPage(t);heading=t.label}
    else if(hash==='compare'){main.innerHTML=comparePage();nav='compare';heading=compareTitle()}
    else if(hash==='plan'){main.innerHTML=planPage();nav='plan';heading=planTitle()}
    else{main.innerHTML=explore()}
    document.title=`${heading} · ${l('Research topic studio','Témaválasztó műhely')} · PTE KPVK`;
    document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    if(route?.[2])focusTest();
    else if(move){main.focus({preventScroll:true});window.scrollTo(0,0)}
  }
  function download(name,body,type){
    const url=URL.createObjectURL(new Blob([body],{type})),a=document.createElement('a');
    a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  document.querySelector('.languages').addEventListener('click',event=>{
    const a=event.target.closest('[data-language]');
    if(!a||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    const inTest=Boolean(main.querySelector('#self-test')?.getBoundingClientRect().top<window.innerHeight/2);
    lang=a.dataset.language;
    try{localStorage.setItem(localeKey,lang)}catch{}
    const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url.href);
    render();if(inTest){focusTest()}
    feedback(l('Language changed to English.','A magyar változat megnyílt.'));
  });
  main.addEventListener('click',event=>{
    const jump=event.target.closest('[data-test-jump]');
    if(jump&&jump.hash===location.hash){focusTest();return}
    const button=event.target.closest('button');
    if(!button)return;
    if(button.dataset.filter){filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));document.querySelector('#cards').innerHTML=cards();feedback(document.querySelector('#topic-count').textContent);return}
    if(button.dataset.plan){current=Number(button.dataset.plan);save();location.hash='plan';return}
    if(button.dataset.compare){const chosen=Number(button.dataset.compare);compare=[chosen,compare.find(x=>x!==chosen)||records().find(t=>t.id!==chosen).id];save();location.hash='compare';return}
    if(button.dataset.sheet){
      const [id,index]=button.dataset.sheet.split('/').map(Number),s=topic(id).tools[index];
      const lines=[s.fields,...s.blankRows].map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(','));
      download(`KPVK-${id}-${s.sheet}${l('','-HU')}.csv`,'\uFEFF'+lines.join('\r\n')+'\r\n','text/csv;charset=utf-8');return;
    }
    if(button.hasAttribute('data-export')&&topic(current)){
      const t=topic(current),d=drafts[current]||{};
      const lines=[l('KPVK Research Methodology MA | Topic choice worksheet','KPVK Kutatásmódszertan MA | Témaválasztási munkalap'),l('Official choice in Neptun by 1 December 2026','Hivatalos választás a Neptunban 2026. december 1-jéig'),t.title,...(lang==='hu'?[t.originalTitle]:[]),t.staff,'',...planFields().flatMap(([k,label])=>[label,d[k]?.trim()||l('[to complete]','[kitöltendő]'),'']),`Neptun · ${neptun()}`];
      download(l(`KPVK-my-plan-topic-${t.id}.txt`,`KPVK-sajat-terv-${t.id}.txt`),lines.join('\n'),'text/plain;charset=utf-8');feedback(l('Draft downloaded.','A vázlat letöltve.'));
    }
  });
  main.addEventListener('change',event=>{
    const target=event.target;
    if(target.hasAttribute('data-compare-slot')){
      const slot=Number(target.dataset.compareSlot),other=1-slot,old=compare[slot],next=Number(target.value);
      if(next===compare[other]){compare[other]=old;document.querySelector(`[data-compare-slot="${other}"]`).value=String(old)}
      compare[slot]=next;save();document.querySelector('#comparison').innerHTML=compareTable();feedback(l('Comparison updated.','Az összehasonlítás frissült.'));return;
    }
    if(target.id==='plan-topic'){current=topic(target.value)?.id??null;save();render();document.querySelector('#plan-topic').focus()}
  });
  main.addEventListener('input',event=>{
    const k=event.target.dataset.draft;
    if(!k||!topic(current))return;
    if(!drafts[current])drafts[current]={};
    drafts[current][k]=event.target.value;save();document.querySelector('#draft-status').textContent=persistLabel();
  });
  main.addEventListener('submit',event=>{
    event.preventDefault();const id=event.target.dataset.quiz;
    if(!id)return;
    const q=topic(id).practice,answer=new FormData(event.target).get('answer');if(answer===null)return;
    event.target.querySelector('.feedback').textContent=(Number(answer)===q.correct?l('Correct. ','Helyes. '):l('Recheck your answer. ','Gondold át újra. '))+q.feedback;
  });
  document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();main.focus()});
  window.KPVK_SELF_TEST.bind(main,()=>lang,feedback);
  window.addEventListener('hashchange',()=>render(true));
  render();
})();
