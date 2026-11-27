(function setupSelfTest(){
  'use strict';
  const attempts=new Map();
  const prefix='pte-kpvk-self-test-v1-';
  let storageAvailable=true;
  const e=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function questions(id){return window.KPVK_TEST_BANK?.[id]||[]}
  function valid(a,total){
    return a && ['active','paused','finished'].includes(a.status) && Number.isInteger(a.at) && a.at>=0 && a.at<total
      && Array.isArray(a.answers) && a.answers.length===total && a.answers.every(v=>v===null || (Number.isInteger(v)&&v>=0&&v<3))
      && (a.status!=='finished'||a.answers.every(v=>v!==null));
  }
  function attempt(id){
    if(attempts.has(id))return attempts.get(id);
    let a=null;
    try{const saved=JSON.parse(localStorage.getItem(prefix+id));if(valid(saved,questions(id).length))a=saved}
    catch{/* A damaged or unavailable saved attempt can be started again. */}
    attempts.set(id,a);return a;
  }
  function save(id,a){
    attempts.set(id,a);
    try{localStorage.setItem(prefix+id,JSON.stringify(a));storageAvailable=true}
    catch{storageAvailable=false}
  }
  function totalCorrect(id,a){return questions(id).reduce((n,q,i)=>n+(a.answers[i]===q.correct?1:0),0)}
  function markup(id,lang){
    const hu=lang==='hu',l=(en,magyar)=>hu?magyar:en;
    const qs=questions(id),n=qs.length,a=attempt(id);
    const answered=a?a.answers.filter(x=>x!==null).length:0;
    const button=(action,label,secondary=false,disabled=false)=>`<button type="button" class="btn${secondary?' white':''}" data-test-action="${action}"${disabled?' disabled':''}>${e(label)}</button>`;
    const title=`<h2 id="test-title" tabindex="-1">${l('Topic self-test','Témaköri önellenőrző teszt')}</h2>`;
    const privacy=storageAvailable?l('Your answers and score stay in this browser.','A válaszaidat és az eredményedet ez a böngésző őrzi meg.'):l('Browser storage is unavailable. Your answers last until you close or reload this page.','A böngésző nem tud menteni. A válaszaid az oldal bezárásáig vagy újratöltéséig maradnak meg.');
    let content;
    if(n!==20){
      content=`<p>${l('The questions could not be loaded. Reload the page to try again.','A kérdések nem töltődtek be. Frissítsd az oldalt, és próbáld újra.')}</p>`;
    }else if(!a||a.status==='paused'){
      content=`<p>${l('Try 20 questions about the research plan, instruments and conclusions. Each correct answer earns 5%. After the last question, review your score and the reasoning behind each answer.','Húsz kérdésben próbálhatod ki, mennyire érted a kutatási tervet, az eszközöket és a levonható következtetéseket. Minden helyes válasz 5%-ot ér. A végén megkapod az eredményt és a válaszok indoklását.')}</p>
      ${a?`<p class="test-count">${l(`${answered} of ${n} answered.`,`${answered} / ${n} kérdésre válaszoltál.`)}</p>`:''}
      <div class="ctas">${button(a?'resume':'start',a?l('Continue self-test','Teszt folytatása'):l('Start optional self-test','Önellenőrző teszt indítása'))}</div><p class="status">${privacy}</p>`;
    }else if(a.status==='finished'){
      const correct=totalCorrect(id,a),pct=Math.round(100*correct/n);
      content=`<div class="score-summary"><p class="result-number">${pct}%</p><div><h3 id="test-step" tabindex="-1">${l('Your result','Eredményed')}</h3><p>${l(`${correct} correct answers out of ${n}.`,`${n} kérdésből ${correct} helyes válasz.`)}</p></div></div>
      <details class="test-review"><summary>${l('Review all 20 answers and explanations','A 20 válasz és az indoklások megtekintése')}</summary><ol>${qs.map((q,i)=>{
        const item=q[lang],chosen=a.answers[i],right=chosen===q.correct;
        return `<li><p class="review-question">${e(item.question)}</p><p class="answer-mark ${right?'right':'wrong'}">${right?l('Correct','Helyes válasz'):l('Incorrect','Hibás válasz')}</p><p>${l('Your answer','Válaszod')} <strong>${e(item.options[chosen])}</strong></p>${right?'':`<p>${l('Correct answer','Helyes megoldás')} <strong>${e(item.options[q.correct])}</strong></p>`}<p class="rationale">${e(item.explanation)}</p></li>`;
      }).join('')}</ol></details><div class="ctas">${button('restart',l('Try again','Új próbálkozás'),true)}</div><p class="status">${privacy}</p>`;
    }else{
      const item=qs[a.at][lang],last=a.at===n-1;
      content=`<div class="test-progress"><span>${l(`Question ${a.at+1} of ${n}`,`${a.at+1}. kérdés a ${n}-ból`)}</span><span class="meta" data-test-count>${l(`${answered} answered`,`${answered} megválaszolva`)}</span></div>
      <progress max="${n}" value="${answered}" aria-label="${l('Questions answered','Megválaszolt kérdések')}"></progress>
      <fieldset class="test-options"><legend id="test-step" tabindex="-1">${e(item.question)}</legend>${item.options.map((s,i)=>`<label><input type="radio" name="topic-test-answer" data-test-choice value="${i}"${a.answers[a.at]===i?' checked':''}><span>${e(s)}</span></label>`).join('')}</fieldset>
      <div class="test-actions">${button('back',l('Previous','Előző'),true,a.at===0)}${button(last?'finish':'next',last?l('See my score','Eredmény megtekintése'):l('Next question','Következő kérdés'),false,a.answers[a.at]===null||last&&answered!==n)}${button('pause',l('Pause self-test','Teszt szüneteltetése'),true)}</div><p class="status">${l('You can revise an earlier answer before scoring.','Az eredmény kiszámítása előtt a korábbi válaszaidat is módosíthatod.')}</p>`;
    }
    return `<section class="panel self-test" id="self-test" data-test-id="${id}" aria-labelledby="test-title">${title}${content}</section>`;
  }
  function bind(main,getLang,announce){
    function refresh(panel,id,focus=true){
      panel.outerHTML=markup(id,getLang());
      if(focus){const next=main.querySelector('#test-step')||main.querySelector('#test-title');next?.focus();}
    }
    main.addEventListener('change',event=>{
      const input=event.target;
      if(!input.hasAttribute('data-test-choice'))return;
      const panel=input.closest('[data-test-id]'),id=Number(panel.dataset.testId),a=attempt(id),choice=Number(input.value);
      if(a?.status!=='active'||!Number.isInteger(choice)||choice<0||choice>2)return;
      a.answers[a.at]=choice;save(id,a);
      const answered=a.answers.filter(v=>v!==null).length,n=a.answers.length;
      panel.querySelector('progress').value=answered;
      panel.querySelector('[data-test-count]').textContent=getLang()==='hu'?`${answered} megválaszolva`:`${answered} answered`;
      const next=panel.querySelector('[data-test-action="next"]');
      if(next)next.disabled=false;
      const finish=panel.querySelector('[data-test-action="finish"]');
      if(finish)finish.disabled=answered!==n;
    });
    main.addEventListener('click',event=>{
      const target=event.target.closest('[data-test-action]');
      if(!target||target.disabled)return;
      const panel=target.closest('[data-test-id]'),id=Number(panel.dataset.testId),n=questions(id).length;
      let a=attempt(id);
      const action=target.dataset.testAction;
      if(action==='start'||action==='restart'){a={at:0,status:'active',answers:Array(n).fill(null)}}
      else if(!a)return;
      else if(action==='resume'&&a.status==='paused'){a.status='active'}
      else if(action==='pause'&&a.status==='active'){a.status='paused'}
      else if(a.status!=='active')return;
      else if(action==='next'&&a.answers[a.at]!==null&&a.at<n-1){a.at++}
      else if(action==='back'&&a.at>0){a.at--}
      else if(action==='finish'&&a.answers.every(v=>v!==null)){a.status='finished'}
      else{return}
      save(id,a);refresh(panel,id);
      if(a.status==='finished'){const pct=Math.round(totalCorrect(id,a)*100/n);announce(getLang()==='hu'?`Eredményed ${pct}%.`:`Your score is ${pct}%.`)}
    });
  }
  window.KPVK_SELF_TEST={markup,bind};
})();
