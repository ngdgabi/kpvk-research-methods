(function startStudio(){
  'use strict';
  const main=document.querySelector('#main'),announce=document.querySelector('#announce');
  const localeKey='pte-kpvk-studio-language',draftKey='pte-kpvk-topic-studio-2026-v1';
  let savedLanguage;
  try{savedLanguage=localStorage.getItem(localeKey)}catch{}
  const explicit=new URL(location.href).searchParams.get('lang');
  const langValid=s=>s==='en'||s==='hu'||s==='zh';
  const navLang=(navigator.language||'').toLowerCase();
  let lang=langValid(explicit)?explicit:langValid(savedLanguage)?savedLanguage:/^hu\b/.test(navLang)?'hu':/^zh\b/.test(navLang)?'zh':'en';
  const l=(en,hu,zh)=>lang==='hu'?hu:lang==='zh'?(zh!==undefined?zh:en):en;
  const e=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const en=window.KPVK_RESEARCH_TOPICS||[],hu=window.KPVK_RESEARCH_TOPICS_HU||[],zh=window.KPVK_RESEARCH_TOPICS_ZH||[];
  const records=()=>l(en,hu,zh.length?zh:en),topic=id=>records().find(t=>t.id===Number(id));
  const neptun=()=>l('https://neptun.pte.hu/en/neptun','https://neptun.pte.hu/','https://neptun.pte.hu/en/neptun');
  const guide=()=>l('resources/KPVK-Student-Guide.docx','resources/KPVK-Hallgatoi-Utmutato-HU.docx','resources/KPVK-Student-Guide.docx');
  const bundle=()=>l('resources/KPVK-Student-Resources.zip','resources/KPVK-Hallgatoi-Csomag-HU.zip','resources/KPVK-Student-Resources.zip');
  const kit=t=>l(`resources/KPVK-Topic-${t.id}.docx`,`resources/KPVK-Tema-${t.id}-HU.docx`,`resources/KPVK-Topic-${t.id}.docx`);
  const topicLink=t=>`#topic/${t.id}`;
  const accessLabels=()=>({
    desk:l('Public sources only','Nyilvános források','仅限公开数据来源'),
    people:l('Adult learner group','Felnőtt tanulócsoport','成人学习者群体'),
    site:l('Campus and adult users','Egyetemi helyszín és felnőtt használók','校园场地与成年受访者')
  });
  const planFields=()=>[
    ['question',l('My research question','Kutatási kérdésem','我的研究问题'),l('Name the setting, unit and comparison or time window.','Nevezd meg a helyszínt, az elemzési egységet és az összehasonlítást vagy időszakot.','请明确研究情境、分析单位以及比较维度或时间跨度。')],
    ['evidence',l('Evidence and access','Adatforrás és hozzáférés','数据来源与获取途径'),l('Name the source or group, your access and a fallback.','Nevezd meg a forrást vagy csoportot, a hozzáférés módját és egy tartalék lehetőséget.','写明数据来源或受访群体、获取方式及备选方案。')],
    ['sample',l('Unit and sample','Elemzési egység és minta','分析单位与样本'),l('What is one observation and how will you select it?','Mi számít egy megfigyelésnek, és hogyan választod ki?','一次观测记录是什么？你将如何抽取样本？')],
    ['method',l('Method and instrument','Módszer és eszköz','研究方法与工具'),l('Which tool will you use and what will one row contain?','Melyik eszközt használod, és mit tartalmaz majd egy adatsor?','你将使用哪个研究工具？数据表中的一行包含哪些字段？')],
    ['analysis',l('Analysis and output','Elemzés és várható eredmény','数据分析与预期成果'),l('Name a calculation or coding rule and one result you could show.','Adj meg egy számítást vagy kódolási szabályt és egy bemutatható eredményt.','写出具体的计算或编码规则，以及一项可展示的结果。')],
    ['limits',l('Ethics and limits','Etika és korlátok','研究伦理与局限性'),l('State a safeguard and the strongest claim your data would support.','Nevezz meg egy óvintézkedést és azt a legerősebb állítást, amelyet az adataid alátámasztanak.','说明一项伦理保护措施以及你的数据所能支持的最强结论。')],
    ['reason',l('Why I chose this topic','Miért ezt a témát választom?','为什么选择这个主题'),l('Compare it with your next-best topic and name your first feasibility check.','Vesd össze a másik esélyes témával, és írd le, mit ellenőrzöl először a megvalósíthatósághoz.','与备选主题对比，并写下你要做的第一项可行性检查。')]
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
  const back=()=>`<p class="topline"><a href="#topics">${l('All five topics','Mind az öt téma','全部五个选题')}</a></p>`;
  const wordGuide=()=>l('Student guide (Word)','Hallgatói útmutató (Word)','学生指南 (Word)');
  const compareTitle=()=>l('Compare two topics','Két téma összehasonlítása','对比两个选题');
  const planTitle=()=>l('My research plan','Saját kutatási tervem','我的研究方案');
  function deadline(){
    const portal=`<a href="${neptun()}">PTE Neptun</a>`;
    return `<p class="note">${l(
      `Record your official choice in ${portal} by <strong>1 December 2026</strong>. Check the listing for its closing time.`,
      `A hivatalos témaválasztást <strong>2026. december 1-jéig</strong> rögzítsd a ${portal} felületén. A zárás pontos idejét a kiírásban találod.`,
      `请于 <strong>2026 年 12 月 1 日</strong> 前在 ${portal} 系统中提交正式选题，并留意系统公告中的具体截止时间。`
    )}</p>`;
  }
  function table(headers,rows){
    return `<div class="tablewrap"><table><thead><tr>${headers.map(x=>`<th scope="col">${e(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((x,i)=>i?`<td>${e(x)}</td>`:`<th scope="row">${e(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function options(id,placeholder=false){
    return (placeholder?`<option value="">${l('Select a topic','Válassz témát','选择一个选题')}</option>`:'')+records().map(t=>`<option value="${t.id}"${t.id===id?' selected':''}>${t.id}. ${e(t.label)}</option>`).join('');
  }
  function cards(){
    const items=records().filter(t=>filter==='all'||t.access===filter);
    return `<p class="meta" id="topic-count">${l(`${items.length} ${items.length===1?'topic':'topics'} shown`,`${items.length} téma látható`,`已显示 ${items.length} 个选题`)}</p><div class="tlist">${items.map(t=>`<article class="trow"><div><h3><a href="${topicLink(t)}">${e(t.label)}</a></h3><p class="meta">${e(t.staff)}</p></div><div class="ev"><p class="method">${e(t.method)}</p><p class="meta">${e(t.sourceType)}</p></div>${btn(topicLink(t),l('Try method','Módszer kipróbálása','体验研究方法'),'white')}</article>`).join('')}</div>`;
  }
  function explore(){
    const title=l('Choose your research topic','Válassz kutatási témát','选择你的研究主题');
    return `<section class="hero"><div class="copy"><p class="eyebrow">${l('Research Methodology MA · 27 November workshop','Kutatásmódszertan MA · november 27-i műhely','研究方法论硕士课程 · 11 月 27 日专题工作坊')}</p><h1>${title}</h1><p>${l(
      'Try the evidence and methods behind five sustainability topics. Record your official choice in Neptun by <strong>1 December 2026</strong>.',
      'Próbáld ki, milyen adatokkal és módszerekkel kutatható az öt fenntarthatósági téma. A hivatalos választásodat <strong>2026. december 1-jéig</strong> rögzítsd a Neptunban.',
      '深入了解五个可持续发展研究主题背后的数据来源与研究方法。请于 <strong>2026 年 12 月 1 日</strong> 前在 Neptun 系统中完成正式选题登记。'
    )}</p><div class="ctas">${btn('#compare',compareTitle(),'lime')}<a class="hero-link" href="${guide()}">${wordGuide()}</a></div></div><img src="field-study.webp" width="760" height="507" alt="${l('A notebook and two types of drinking bottle on a classroom table','Jegyzetfüzet és két különböző ivópalack egy tantermi asztalon','教室桌上的笔记本和两种不同的饮水瓶')}"></section>
    <div class="section-intro"><h2>${l('Which evidence can you access?','Milyen adatokhoz férsz hozzá?','你能获取哪类研究数据？')}</h2><span class="meta">${l('Filter by access for the sample plan','Szűrés a mintaterv adatforrása szerint','按示范方案的数据获取条件筛选')}</span></div>
    <div class="filters" aria-label="${l('Filter by access','Szűrés hozzáférés szerint','按数据获取途径筛选')}">${[['all',l('All topics','Összes téma','全部选题')],...Object.entries(accessLabels())].map(([k,v])=>`<button class="chip" data-filter="${k}" aria-pressed="${filter===k}">${e(v)}</button>`).join('')}</div><div id="cards">${cards()}</div>
    <section class="utility"><div><h3>${l('Work on paper','Nyomtatható munkaanyagok','纸质与离线工作材料')}</h3><p>${l('Student guide, five model plans, ten instruments and editable CSV sheets.','Hallgatói útmutató, öt mintaterv, tíz kutatási eszköz és szerkeszthető CSV-adatlapok.','包含学生指南、五套示范研究方案、十个研究工具及可编辑 CSV 记录表。')}</p></div>${btn(bundle(),l('Download student pack','Hallgatói csomag letöltése','下载学生资料包'),'white')}</section>`;
  }
  function detailPage(t){
    const design=section(l('Model research plan','Minta kutatási terv','示范研究方案'),
      `<h3>${l('Why this method fits','Miért illik ide ez a módszer?','为何该方法适合本主题')}</h3><p>${e(t.why)}</p><h3>${l('Unit and sample','Elemzési egység és minta','分析单位与样本')}</h3><p>${e(t.unit)} ${e(t.sample)}</p>`+
      detail(l('Collection and pilot','Adatgyűjtés és próba','数据收集与预调研'),list(t.collect)+`<p><strong>${l('Pilot.','Próba.','预测试：')}</strong> ${e(t.pilot)}</p>`)+
      detail(l('Analysis and expected output','Elemzés és várható eredmény','数据分析与预期成果'),`<p>${e(t.analysis)}</p><p><strong>${l('Output.','Elkészülő munka.','预期产出：')}</strong> ${e(t.deliverable)}</p>`)+
      detail(l('Interpretation, access and ethics','Értelmezés, hozzáférés és etika','结论推断、数据获取与伦理'),`<p>${e(t.claim)}</p><p>${e(t.limit)}</p><p>${e(t.ethics)}</p>`)+
      detail(l('Work schedule and alternative design','Ütemezés és másik lehetséges terv','进度安排与替代设计'),`<p>${e(t.timeline)}</p><p><strong>${l('Alternative.','Másik lehetőség.','替代方案：')}</strong> ${e(t.alt)}</p>`));
    const instruments=section(l('Try the research instruments','Próbáld ki a kutatási eszközöket','试用研究工具'),t.tools.map((s,i)=>detail(s.name,`<p>${e(s.use)}</p>${table(s.cols,s.rows)}<p>${e(s.instruction)}</p><div class="ctas"><button class="btn white" data-sheet="${t.id}/${i}">${l('Download recording sheet (CSV)','Adatfelvételi lap letöltése (CSV)','下载记录表 (CSV)')}</button></div>`)).join(''));
    const q=t.practice,practice=section(l('Check your interpretation','Próbáld ki az értelmezést','检验你的理解'),`<form class="quiz" data-quiz="${t.id}"><fieldset><legend>${e(q.prompt)}</legend>${q.options.map((answer,i)=>`<label><input type="radio" name="answer" value="${i}" required><span>${e(answer)}</span></label>`).join('')}</fieldset><div class="ctas"><button class="btn" type="submit">${l('Check answer','Válasz ellenőrzése','检查答案')}</button></div><div class="feedback" aria-live="polite"></div></form>`);
    return `${back()}<div class="titleblock"><p class="eyebrow">${l(`Neptun topic ${t.id}`,`${t.id}. Neptun-téma`,`Neptun 选题 ${t.id}`)} · ${e(t.staff)}</p><h1>${e(t.label)}</h1><p>${e(t.title)}</p>${lang!=='en'&&t.originalTitle?`<p class="meta">${l('','Angol cím a Neptunban','Neptun 系统英文原标题')} · <span lang="en">${e(t.originalTitle)}</span></p>`:''}</div>
    <div class="grid"><div><section class="qbox"><p class="eyebrow">${l('Sample research question','Minta kutatási kérdés','示范研究问题')}</p><p>${e(t.question)}</p></section>${design}${instruments}${practice}</div>
    <aside><div class="side"><h2>${l('Your method','A kutatási módszer','研究方法')}</h2><p><strong>${e(t.method)}</strong></p><p>${e(accessLabels()[t.access])}</p><div class="ctas"><button class="btn" data-plan="${t.id}">${l('Draft my plan','Saját terv készítése','起草我的方案')}</button><button class="btn white" data-compare="${t.id}">${l('Compare topic','Téma összehasonlítása','对比此选题')}</button></div><p class="test-shortcut"><a href="${topicLink(t)}/test" data-test-jump>${l('Go to the optional self-test','Ugrás az önellenőrző teszthez','前往主题自测（20 题）')}</a></p></div>
    <div class="panel"><h3>${l('Workshop files','Letölthető munkaanyagok','工作坊下载文件')}</h3><p><a href="${kit(t)}">${l('Model plan and both instruments (Word)','Mintaterv és mindkét kutatási eszköz (Word)','示范方案与两套研究工具 (Word)')}</a></p><p><a href="${guide()}">${wordGuide()}</a></p></div>
    <div class="panel"><h3>${l('Starting sources','Kiinduló források','入门参考资料')}</h3>${links(t.sources)}</div>${deadline()}</aside></div>${window.KPVK_SELF_TEST.markup(t.id,lang)}`;
  }
  function compareTable(){
    const a=topic(compare[0]),b=topic(compare[1]);
    const rows=[
      [l('Neptun title','A Neptunban szereplő cím','Neptun 官方标题'),lang!=='en'?'originalTitle':'title'],
      [l('Listed supervisor(s)','Témavezető(k)','指导教师'),'staff'],
      [l('Research question','Kutatási kérdés','研究问题'),'question'],
      [l('Method','Módszer','研究方法'),'method'],
      [l('Evidence','Adatforrás','数据来源'),'sourceType'],
      [l('Unit','Elemzési egység','分析单位'),'unit'],
      [l('Sample and access','Minta és hozzáférés','样本与获取途径'),'sample'],
      [l('Output','Elkészülő munka','预期产出'),'deliverable'],
      [l('Main limitation','Fő korlát','主要局限性'),'limit'],
      [l('Alternative route','Másik lehetőség','替代路径'),'alt']
    ];
    return `<div class="tablewrap"><table class="comparetable"><thead><tr><th scope="col">${l('Compare','Szempont','对比维度')}</th>${[a,b].map(t=>`<th scope="col"><a href="${topicLink(t)}">${e(t.label)}</a></th>`).join('')}</tr></thead><tbody>${rows.map(([k,v])=>`<tr><th scope="row">${e(k)}</th>${[a,b].map(t=>`<td${v==='originalTitle'?' lang="en"':''}>${e(t[v]||t.title)}</td>`).join('')}</tr>`).join('')}<tr><th scope="row">${l('Next step','Következő lépés','下一步')}</th>${[a,b].map(t=>`<td><button class="btn white" data-plan="${t.id}">${l(`Draft topic ${t.id}`,`${t.id}. téma tervezése`,`起草选题 ${t.id}`)}</button></td>`).join('')}</tr></tbody></table></div>`;
  }
  function comparePage(){
    return `${back()}<div class="titleblock"><p class="eyebrow">${l('Topic choice','Témaválasztás','选题决策')}</p><h1>${compareTitle()}</h1><p>${l('Read each question, then compare the evidence you can obtain and the claim each method supports.','Olvasd el a két kérdést. Melyikhez tudsz adatot szerezni, és mire következtethetsz belőle a választott módszerrel?','阅读两个研究问题，比较你能获取的数据来源以及每种方法所能支持的结论强度。')}</p></div><section class="panel"><div class="twocol">${[0,1].map(i=>`<label class="form-field"><span>${i===0?l('First topic','Első téma','第一个选题'):l('Second topic','Második téma','第二个选题')}</span><select data-compare-slot="${i}">${options(compare[i])}</select></label>`).join('')}</div><div id="comparison">${compareTable()}</div></section>${deadline()}`;
  }
  function persistLabel(){
    const d=drafts[current]||{},fields=planFields(),n=fields.filter(([k])=>d[k]?.trim()).length;
    return l(`${n} of ${fields.length} fields drafted.`,`${fields.length} mezőből ${n} kitöltve.`,`已填写 ${n} / ${fields.length} 项。`)+' '+(storageOK?l('Saved in this browser.','Mentve ebben a böngészőben.','已自动保存在本浏览器中。'):l('Browser storage unavailable. Download your draft before leaving.','A böngésző nem tud menteni. Kilépés előtt töltsd le a vázlatot.','浏览器存储不可用，离开前请下载草稿。'));
  }
  function planPage(){
    const t=topic(current),d=drafts[current]||{};
    const chooser=`<label class="form-field"><span>${l('Working topic','A terv témája','当前规划的选题')}</span><select id="plan-topic">${options(current,true)}</select></label>`;
    const head=`${back()}<div class="titleblock"><p class="eyebrow">${l('Personal worksheet','Egyéni munkalap','个人研究工作表')}</p><h1>${planTitle()}</h1><p>${l('Draft in your own words. Use a separate draft for each topic. Keep names and participant data out of this worksheet.','Fogalmazd meg saját szavaiddal a tervedet. Mindegyik témához külön vázlatot menthetsz. A munkalapra ne írj neveket vagy résztvevői adatokat.','请用自己的语言起草研究方案。每个选题均可单独保存草稿，请勿在工作表中填写个人姓名或受访者隐私数据。')}</p></div>`;
    if(!t)return head+`<section class="picker">${chooser}<p>${l('Select a topic to open its worksheet.','A munkalap megnyitásához válassz témát.','请选择一个选题以打开对应的工作表。')}</p></section>${deadline()}`;
    return `${head}<div class="grid"><section class="panel">${chooser}<form id="draft">${planFields().map(([k,label,prompt])=>`<label class="form-field"><span>${e(label)}</span><small class="meta" id="hint-${k}">${e(prompt)}</small><textarea rows="2" maxlength="4000" data-draft="${k}" aria-describedby="hint-${k}">${e(d[k]||'')}</textarea></label>`).join('')}</form><p class="status" id="draft-status">${e(persistLabel())}</p><div class="ctas"><button class="btn" data-export>${l('Download my plan (.txt)','Saját terv letöltése (.txt)','下载我的方案 (.txt)')}</button><a class="btn white" href="${topicLink(t)}">${l('Reopen model plan','Vissza a mintatervhez','返回示范方案')}</a></div></section><aside><div class="side"><h2>${l('Official selection','Hivatalos témaválasztás','正式选题登记')}</h2><p><strong>${l('Due 1 December 2026','Határidő 2026. december 1.','截止日期：2026 年 12 月 1 日')}</strong></p><p>${l('Use the full topic title and the listed supervisor(s) to find your choice in Neptun.','A teljes témacím és a témavezető neve alapján keresd meg a témát a Neptunban.','请在 Neptun 系统中根据完整英文标题与指导教师姓名查找并确认所选主题。')}</p><h3 lang="en">${e(t.originalTitle||t.title)}</h3><p>${e(t.staff)}</p><div class="ctas">${btn(neptun(),l('Open PTE Neptun','PTE Neptun megnyitása','打开 PTE Neptun'))}</div><p class="status">${l('Verify the saved choice and closing time in Neptun. Your worksheet stays on this device.','Ellenőrizd a Neptunban a rögzített választást és a zárás időpontját. Ez a munkalap a saját eszközödön marad.','请在 Neptun 核实已保存的选择及截止时间。本工作表仅存于你的本地设备。')}</p></div><div class="panel"><h3>${l('For this topic','A témához','本选题资料')}</h3><p>${e(t.method)}</p><p><a href="${kit(t)}">${l('Download topic kit (Word)','Témacsomag letöltése (Word)','下载选题资料包 (Word)')}</a></p></div></aside></div>`;
  }
  function chromeText(){
    document.documentElement.lang=lang==='zh'?'zh-CN':lang;
    document.querySelector('.skip').textContent=l('Skip to content','Ugrás a tartalomra','跳至正文');
    document.querySelector('[data-brand]').textContent=l('Fieldnotes','Terepnapló','田野笔记');
    document.querySelector('nav').setAttribute('aria-label',l('Workshop navigation','Műhelynavigáció','工坊导航'));
    document.querySelector('[data-nav="topics"]').textContent=l('Topics','Témák','选题');
    document.querySelector('[data-nav="compare"]').textContent=l('Compare','Összevetés','对比');
    document.querySelector('[data-nav="plan"]').textContent=l('My plan','Tervem','我的方案');
    document.querySelector('.languages').setAttribute('aria-label',l('Language','Nyelv','语言'));
    document.querySelectorAll('[data-language]').forEach(a=>{
      const url=new URL(location.href);url.searchParams.set('lang',a.dataset.language);
      a.href=url.href;
      if(a.dataset.language===lang)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
    });
    document.querySelector('[data-footer]').textContent=l('Research Methodology MA · Environmental Education and Sustainability','Kutatásmódszertan MA · Környezeti nevelés és fenntarthatóság','研究方法论硕士 · 环境教育与可持续发展');
    document.querySelector('[data-course]').textContent=l('Course home','Kurzuskezdőlap','课程首页');
  }
  function focusTest(){
    const heading=document.querySelector('#test-title');
    if(heading){heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'})}
  }
  function render(move=false){
    chromeText();
    if(records().length!==5){
      main.innerHTML=`<h1>${l('Workshop materials','Műhelyanyagok','工作坊资料')}</h1><p>${l('The topic list could not be loaded.','A témalista nem töltődött be.','无法加载选题列表。')} <a href="${guide()}">${wordGuide()}</a> · <a href="${bundle()}">${l('Topic kits','Témacsomagok','选题资料包')}</a></p>`;return;
    }
    const hash=location.hash.slice(1),route=hash.match(/^topic\/([1-5])(\/test)?$/),t=topic(route?.[1]);
    let nav='topics',heading=l('Choose your research topic','Válassz kutatási témát','选择你的研究主题');
    if(t){main.innerHTML=detailPage(t);heading=t.label}
    else if(hash==='compare'){main.innerHTML=comparePage();nav='compare';heading=compareTitle()}
    else if(hash==='plan'){main.innerHTML=planPage();nav='plan';heading=planTitle()}
    else{main.innerHTML=explore()}
    document.title=`${heading} · ${l('Research topic studio','Témaválasztó műhely','研究选题工坊')} · PTE KPVK`;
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
    feedback(l('Language changed to English.','A magyar változat megnyílt.','已切换为简体中文界面。'));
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
      download(`KPVK-${id}-${s.sheet}${l('','-HU','-ZH')}.csv`,'\uFEFF'+lines.join('\r\n')+'\r\n','text/csv;charset=utf-8');return;
    }
    if(button.hasAttribute('data-export')&&topic(current)){
      const t=topic(current),d=drafts[current]||{};
      const lines=[
        l('KPVK Research Methodology MA | Topic choice worksheet','KPVK Kutatásmódszertan MA | Témaválasztási munkalap','KPVK 研究方法论硕士 | 选题规划工作表'),
        l('Official choice in Neptun by 1 December 2026','Hivatalos választás a Neptunban 2026. december 1-jéig','请于 2026 年 12 月 1 日前在 Neptun 完成正式选题'),
        t.title,...(lang!=='en'&&t.originalTitle?[t.originalTitle]:[]),t.staff,'',
        ...planFields().flatMap(([k,label])=>[label,d[k]?.trim()||l('[to complete]','[kitöltendő]','[待填写]'),'']),
        `Neptun · ${neptun()}`
      ];
      download(l(`KPVK-my-plan-topic-${t.id}.txt`,`KPVK-sajat-terv-${t.id}.txt`,`KPVK-plan-topic-${t.id}-ZH.txt`),lines.join('\n'),'text/plain;charset=utf-8');
      feedback(l('Draft downloaded.','A vázlat letöltve.','方案草稿已下载。'));
    }
  });
  main.addEventListener('change',event=>{
    const target=event.target;
    if(target.hasAttribute('data-compare-slot')){
      const slot=Number(target.dataset.compareSlot),other=1-slot,old=compare[slot],next=Number(target.value);
      if(next===compare[other]){compare[other]=old;document.querySelector(`[data-compare-slot="${other}"]`).value=String(old)}
      compare[slot]=next;save();document.querySelector('#comparison').innerHTML=compareTable();feedback(l('Comparison updated.','Az összehasonlítás frissült.','对比表已更新。'));return;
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
    event.target.querySelector('.feedback').textContent=(Number(answer)===q.correct?l('Correct. ','Helyes. ','回答正确。'):l('Recheck your answer. ','Gondold át újra. ','请再思考一下。'))+q.feedback;
  });
  document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();main.focus()});
  window.KPVK_SELF_TEST.bind(main,()=>lang,feedback);
  window.addEventListener('hashchange',()=>render(true));
  render();
})();
