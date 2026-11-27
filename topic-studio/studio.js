(async function startStudio(){
  'use strict';
  const main=document.querySelector('#main');
  const announce=document.querySelector('#announce');
  const escapeText=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const E=escapeText;
  const neptun='https://neptun.pte.hu/en/neptun';
  const guide='resources/KPVK-Student-Guide.docx';
  const bundle='resources/KPVK-Student-Resources.zip';
  const accessLabels={desk:'Public sources only',people:'Adult learner group',site:'Campus and adult users'};
  const planFields=[
    ['question','My research question','Name the setting, unit and comparison or time window.'],
    ['evidence','Evidence and access','Name the source or group, your access and a fallback.'],
    ['sample','Unit and sample','What is one observation and how will you select it?'],
    ['method','Method and instrument','Which tool will you use and what will one row contain?'],
    ['analysis','Analysis and output','Name a calculation or coding rule and one result you could show.'],
    ['limits','Ethics and limits','State a safeguard and the strongest claim your data would support.'],
    ['reason','Why I chose this topic','Compare it with your next-best topic and name your first feasibility check.']
  ];
  const key='pte-kpvk-topic-studio-2026-v1';
  let records;
  try{
    records=window.KPVK_RESEARCH_TOPICS;
    if(!Array.isArray(records)||records.length!==5)throw Error('incomplete');
  }catch{
    main.innerHTML=`<h1>Workshop resources</h1><p>The topic list could not be loaded. <a href="">Retry</a> or download the <a href="${guide}">student guide</a> and <a href="${bundle}">five topic kits</a>. The official selection is in <a href="${neptun}">Neptun</a> by 1 December 2026.</p>`;
    return;
  }
  const topic=id=>records.find(t=>t.id===Number(id));
  const kit=t=>`resources/KPVK-Topic-${t.id}.docx`;
  const topicLink=t=>`#topic/${t.id}`;
  const btn=(href,label,style='')=>`<a class="btn ${style}" href="${E(href)}">${E(label)}</a>`;
  const methodAccess=t=>accessLabels[t.access];
  const list=items=>`<ol>${items.map(x=>`<li>${E(x)}</li>`).join('')}</ol>`;
  const links=sources=>`<ul class="resources">${sources.map(([label,url])=>`<li><a href="${E(url)}" target="_blank" rel="noopener noreferrer">${E(label)}</a></li>`).join('')}</ul>`;
  const sourcesNote=`<p class="note">Register your official choice in <a href="${neptun}">PTE Neptun</a> by <strong>1 December 2026</strong>. Check the listing for its closing time.</p>`;
  let filter='all', compare=[1,2], current=null, drafts={}, storageOK=true;
  try{
    const saved=JSON.parse(localStorage.getItem(key)||'{}');
    if(saved && typeof saved==='object'){
      current=topic(saved.current)?.id??null;
      if(Array.isArray(saved.compare) && saved.compare.length===2 && saved.compare.every(x=>topic(x)) && Number(saved.compare[0])!==Number(saved.compare[1]))compare=saved.compare.map(Number);
      for(const record of records){
        const d=saved.drafts?.[record.id];
        if(d && typeof d==='object') drafts[record.id]=Object.fromEntries(planFields.map(([k])=>[k,typeof d[k]==='string'?d[k].slice(0,4000):'']));
      }
    }
  }catch{storageOK=false}
  function save(){
    try{localStorage.setItem(key,JSON.stringify({current,compare,drafts}));storageOK=true}
    catch{storageOK=false}
  }
  function feedback(message){announce.textContent=message}
  function section(title,body){return `<section class="panel"><h2>${E(title)}</h2>${body}</section>`}
  function detail(label,body){return `<details class="details"><summary>${E(label)}</summary>${body}</details>`}
  function table(headers,rows){
    return `<div class="tablewrap"><table><thead><tr>${headers.map(h=>`<th scope="col">${E(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((x,i)=>i===0?`<th scope="row">${E(x)}</th>`:`<td>${E(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function opts(id,placeholder=false){return (placeholder?'<option value="">Select a topic</option>':'')+records.map(t=>`<option value="${t.id}"${t.id===id?' selected':''}>${t.id}. ${E(t.label)}</option>`).join('')}
  const back=`<p class="topline"><a href="#topics">All five topics</a></p>`;
  function cards(){
    const visible=records.filter(t=>filter==='all'||t.access===filter);
    return `<p class="meta" id="topic-count">${visible.length} ${visible.length===1?'topic':'topics'} shown</p><div class="tlist">${visible.map(t=>`<article class="trow"><div><h3><a href="${topicLink(t)}">${E(t.label)}</a></h3><p class="meta">${E(t.staff)}</p></div><div class="ev"><p class="method">${E(t.method)}</p><p class="meta">${E(t.sourceType)}</p></div>${btn(topicLink(t),'Try method','white')}</article>`).join('')}</div>`;
  }
  function explore(){
    return `<section class="hero"><div class="copy"><p class="eyebrow">Research Methodology MA · 27 November workshop</p><h1>Choose your research topic</h1><p>Try the evidence and methods behind five sustainability topics. Record your official choice in Neptun by <strong>1 December 2026</strong>.</p><div class="ctas">${btn('#compare','Compare two topics','lime')}<a class="hero-link" href="${guide}">Student guide (Word)</a></div></div><img src="field-study.webp" width="760" height="507" alt="A notebook and two types of drinking bottle on a classroom table"></section>
    <div class="section-intro"><h2>Which evidence can you access?</h2><span class="meta">Filter by access for the sample plan</span></div><div class="filters" aria-label="Filter by access">${[['all','All topics'],...Object.entries(accessLabels)].map(([k,v])=>`<button class="chip" data-filter="${k}" aria-pressed="${filter===k}">${E(v)}</button>`).join('')}</div><div id="cards">${cards()}</div>
    <section class="utility"><div><h3>Work on paper</h3><p>Student guide, five model plans, ten instruments and editable CSV sheets.</p></div>${btn(bundle,'Download student pack','white')}</section>`;
  }
  function detailPage(t){
    const design=section('Model research plan',
      `<h3>Why this method fits</h3><p>${E(t.why)}</p><h3>Unit and sample</h3><p>${E(t.unit)} ${E(t.sample)}</p>`+
      detail('Collection and pilot',list(t.collect)+`<p><strong>Pilot.</strong> ${E(t.pilot)}</p>`)+
      detail('Analysis and expected output',`<p>${E(t.analysis)}</p><p><strong>Output.</strong> ${E(t.deliverable)}</p>`)+
      detail('Interpretation, access and ethics',`<p>${E(t.claim)}</p><p>${E(t.limit)}</p><p>${E(t.ethics)}</p>`)+
      detail('Work schedule and alternative design',`<p>${E(t.timeline)}</p><p><strong>Alternative.</strong> ${E(t.alt)}</p>`));
    const instruments=section('Try the research instruments',t.tools.map((instrument,i)=>detail(instrument.name,`<p>${E(instrument.use)}</p>${table(instrument.cols,instrument.rows)}<p>${E(instrument.instruction)}</p><div class="ctas"><button class="btn white" data-sheet="${t.id}/${i}">Download recording sheet (CSV)</button></div>`)).join(''));
    const q=t.practice;
    const practice=section('Check your interpretation',`<form class="quiz" data-quiz="${t.id}"><fieldset><legend>${E(q.prompt)}</legend>${q.options.map((label,i)=>`<label><input type="radio" name="answer" value="${i}" required><span>${E(label)}</span></label>`).join('')}</fieldset><div class="ctas"><button class="btn" type="submit">Check answer</button></div><div class="feedback" aria-live="polite"></div></form>`);
    return `${back}<div class="titleblock"><p class="eyebrow">Neptun topic ${t.id} · ${E(t.staff)}</p><h1>${E(t.label)}</h1><p>${E(t.title)}</p></div><div class="grid"><div><section class="qbox"><p class="eyebrow">Sample research question</p><p>${E(t.question)}</p></section>${design}${instruments}${practice}</div><aside><div class="side"><h2>Your method</h2><p><strong>${E(t.method)}</strong></p><p>${E(methodAccess(t))}</p><div class="ctas"><button class="btn" data-plan="${t.id}">Draft my plan</button><button class="btn white" data-compare="${t.id}">Compare topic</button></div></div><div class="panel"><h3>Workshop files</h3><p><a href="${kit(t)}">Model plan and both instruments (Word)</a></p><p><a href="${guide}">Student guide (Word)</a></p></div><div class="panel"><h3>Starting sources</h3>${links(t.sources)}</div>${sourcesNote}</aside></div>`;
  }
  function compareTable(){
    const a=topic(compare[0]),b=topic(compare[1]);
    const rows=[['Neptun title','title'],['Listed supervisor(s)','staff'],['Research question','question'],['Method','method'],['Evidence','sourceType'],['Unit','unit'],['Sample and access','sample'],['Output','deliverable'],['Main limitation','limit'],['Alternative route','alt']];
    return `<div class="tablewrap"><table class="comparetable"><thead><tr><th scope="col">Compare</th><th scope="col"><a href="${topicLink(a)}">${E(a.label)}</a></th><th scope="col"><a href="${topicLink(b)}">${E(b.label)}</a></th></tr></thead><tbody>${rows.map(([k,v])=>`<tr><th scope="row">${E(k)}</th><td>${E(a[v])}</td><td>${E(b[v])}</td></tr>`).join('')}<tr><th scope="row">Next step</th>${[a,b].map(t=>`<td><button class="btn white" data-plan="${t.id}">Draft topic ${t.id}</button></td>`).join('')}</tr></tbody></table></div>`;
  }
  function comparePage(){
    return `${back}<div class="titleblock"><p class="eyebrow">Topic choice</p><h1>Compare two topics</h1><p>Read each question, then compare the evidence you can obtain and the claim each method supports.</p></div><section class="panel"><div class="twocol">${[0,1].map(i=>`<label class="form-field"><span>${i===0?'First topic':'Second topic'}</span><select data-compare-slot="${i}">${opts(compare[i])}</select></label>`).join('')}</div><div id="comparison">${compareTable()}</div></section>${sourcesNote}`;
  }
  function persistLabel(){
    const d=drafts[current]||{},n=planFields.filter(([k])=>d[k]?.trim()).length;
    return `${n} of ${planFields.length} fields drafted. ${storageOK?'Saved on this browser.':'Browser storage unavailable. Download your draft before leaving.'}`;
  }
  function planPage(){
    const t=topic(current),d=drafts[current]||{};
    const chooser=`<label class="form-field"><span>Working topic</span><select id="plan-topic">${opts(current,true)}</select></label>`;
    const head=`${back}<div class="titleblock"><p class="eyebrow">Personal worksheet</p><h1>My research plan</h1><p>Draft in your own words. Use a separate draft for each topic. Keep names and participant data out of this worksheet.</p></div>`;
    if(!t)return head+`<section class="picker">${chooser}<p>Select a topic to open its worksheet.</p></section>${sourcesNote}`;
    return `${head}<div class="grid"><section class="panel">${chooser}<form id="draft">${planFields.map(([k,label,prompt])=>`<label class="form-field"><span>${E(label)}</span><small class="meta" id="hint-${k}">${E(prompt)}</small><textarea rows="2" maxlength="4000" data-draft="${k}" aria-describedby="hint-${k}">${E(d[k]||'')}</textarea></label>`).join('')}</form><p class="status" id="draft-status">${E(persistLabel())}</p><div class="ctas"><button class="btn" data-export>Download my plan (.txt)</button><a class="btn white" href="${topicLink(t)}">Reopen model plan</a></div></section><aside><div class="side"><h2>Official selection</h2><p><strong>Due 1 December 2026</strong></p><p>Use the full topic title and the listed supervisor(s) to find your choice in Neptun.</p><h3>${E(t.title)}</h3><p>${E(t.staff)}</p><div class="ctas">${btn(neptun,'Open PTE Neptun')}</div><p class="status">Verify the saved choice and closing time in Neptun. Your worksheet stays on this device.</p></div><div class="panel"><h3>For this topic</h3><p>${E(t.method)}</p><p><a href="${kit(t)}">Download topic kit (Word)</a></p></div></aside></div>`;
  }
  function render(move=false){
    const hash=location.hash.replace(/^#/,'');
    
    const t=topic(hash.match(/^topic\/([1-5])$/)?.[1]);
    let nav='topics',heading='Choose your research topic';
    if(t){main.innerHTML=detailPage(t);heading=t.label}
    else if(hash==='compare'){main.innerHTML=comparePage();nav='compare';heading='Compare two topics'}
    else if(hash==='plan'){main.innerHTML=planPage();nav='plan';heading='My research plan'}
    else{main.innerHTML=explore()}
    document.title=`${heading} · Research topic studio · PTE KPVK`;
    document.querySelectorAll('[data-nav]').forEach(link=>{if(link.dataset.nav===nav)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')});
    if(move){main.focus({preventScroll:true});window.scrollTo(0,0)}
  }
  function download(name,body,type){
    const url=URL.createObjectURL(new Blob([body],{type}));
    const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  main.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.dataset.filter){
      filter=button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
      document.querySelector('#cards').innerHTML=cards();feedback(document.querySelector('#topic-count').textContent);return;
    }
    if(button.dataset.plan){current=Number(button.dataset.plan);save();location.hash='plan';return}
    if(button.dataset.compare){const chosen=Number(button.dataset.compare);compare=[chosen,compare.find(x=>x!==chosen)||records.find(t=>t.id!==chosen).id];save();location.hash='compare';return}
    if(button.dataset.sheet){
      const [id,i]=button.dataset.sheet.split('/').map(Number),t=topic(id),s=t.tools[i];
      const lines=[s.fields,...s.blankRows].map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(','));
      download(`KPVK-${id}-${s.sheet}.csv`,'\uFEFF'+lines.join('\r\n')+'\r\n','text/csv;charset=utf-8');return;
    }
    if(button.hasAttribute('data-export')&&topic(current)){
      const t=topic(current),d=drafts[current]||{};
      const lines=['KPVK Research Methodology MA | Topic choice worksheet','Official choice in Neptun by 1 December 2026',t.title,t.staff,'',...planFields.flatMap(([k,label])=>[label,d[k]?.trim()||'[to complete]','']),`Neptun: ${neptun}`];
      download(`KPVK-my-plan-topic-${t.id}.txt`,lines.join('\n'),'text/plain;charset=utf-8');feedback('Draft downloaded.');
    }
  });
  main.addEventListener('change',event=>{
    const target=event.target;
    if(target.hasAttribute('data-compare-slot')){
      const slot=Number(target.dataset.compareSlot),other=1-slot,old=compare[slot],next=Number(target.value);
      if(next===compare[other]){compare[other]=old;document.querySelector(`[data-compare-slot="${other}"]`).value=String(old)}
      compare[slot]=next;save();document.querySelector('#comparison').innerHTML=compareTable();feedback('Comparison updated.');return;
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
    const q=topic(id).practice,answer=new FormData(event.target).get('answer');
    if(answer===null)return;
    const ok=Number(answer)===q.correct;
    event.target.querySelector('.feedback').textContent=(ok?'Correct. ':'Recheck your answer. ')+q.feedback;
  });
  document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();main.focus();});
  window.addEventListener('hashchange',()=>render(true));
  render();
})();
