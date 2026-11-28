(function(root){
  'use strict';
  const $=id=>document.getElementById(id);
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labels={rules:'規則與位置',history:'臺灣足球史',leagues:'五大聯賽'};
  const levels={easy:'入門',medium:'中等',hard:'進階'};
  let round=null,mode='normal',activeSlot=-1,currentQuestion=null,answered=false;
  let closing=false,queued=null,destination=null,interval=null,generation=0;
  let review=false,reviewQueue=[],reviewAt=0,advanceReview=false;
  const now=()=>performance.now();
  const announce=text=>{$('quizStatus').textContent=text;};
  function stopClock(){if(interval!==null)clearInterval(interval);interval=null;}
  function refreshClock(){
    if(!round || activeSlot<0 || review || answered || mode!=='challenge')return;
    const remaining=round.timeLeft(now(),activeSlot);
    $('questionSeconds').textContent=Math.ceil(remaining/1000);
    $('questionTimeBar').value=Math.max(0,remaining/1000);
    $('questionClock').classList.toggle('is-urgent',remaining<=10000);
    const expired=round.timeout(now());
    if(expired)showResult(expired);
  }
  function startClock(){
    stopClock();
    if(mode!=='challenge'||review||answered)return;
    const run=generation;
    refreshClock();
    if(!answered)interval=setInterval(()=>{if(run!==generation){stopClock();return;}refreshClock();},100);
  }
  function updateBoard(){
    $('currentRoundText').textContent=round.answers.size+' / 10';
    $('currentScoreText').textContent=round.score;
    $('quizProgress').value=round.answers.size;
    $('quizModeLabel').textContent=mode==='challenge'?'挑戰模式 · 每題 30 秒':'一般模式 · 不限時';
    document.querySelectorAll('[data-quiz-mode]').forEach(button=>{
      const selected=button.dataset.quizMode===mode;
      button.classList.toggle('is-selected',selected);
      button.setAttribute('aria-pressed',String(selected));
    });
  }
  function renderCards(){
    $('gameArea').replaceChildren();
    round.questions.forEach((q,i)=>{
      const done=round.answers.has(i),correct=round.answers.get(i)===q.ans;
      const button=document.createElement('button');
      button.type='button';
      button.className='draw-card'+(done?(correct?' correct':' incorrect'):'');
      button.disabled=done;
      button.setAttribute('aria-label',done?`第 ${i+1} 張：${correct?'答對':round.answers.get(i)===-1?'時間到':'待複習'}`:`抽第 ${i+1} 張題卡`);
      button.innerHTML=`<span class="card-number">${String(i+1).padStart(2,'0')}</span><span class="card-ball" aria-hidden="true">${done?(correct?'✓':'○'):'<i class="fa-solid fa-futbol"></i>'}</span><span class="card-caption">${done?(correct?'答對':round.answers.get(i)===-1?'時間到':'待複習'):'抽一題'}</span>`;
      button.onclick=()=>open(i);
      $('gameArea').append(button);
    });
  }
  function reset(nextMode=mode){
    generation++;stopClock();queued=null;destination=null;review=false;reviewQueue=[];advanceReview=false;
    root.closeQuestionModal();
    root.FootballMotion.clearAnswer();
    mode=['normal','challenge'].includes(nextMode)?nextMode:mode;
    round=new root.FootballQuizCore.Round(root.FootballQuizData,{mode});
    activeSlot=-1;currentQuestion=null;answered=false;
    $('quizSummary').hidden=true;$('quizSummary').replaceChildren();
    updateBoard();renderCards();
    announce(`已準備${mode==='challenge'?'挑戰':'一般'}模式，從 50 題隨機抽出 10 題。`);
  }
  function open(index,{practice=false}={}){
    if(!round || !round.questions[index] || (!practice&&round.answers.has(index)) || root.FootballMotion.gameBusy)return;
    if(closing){queued={index,practice};return;}
    review=practice;activeSlot=index;currentQuestion=round.questions[index];answered=false;advanceReview=false;
    const q=currentQuestion;
    $('questionModalLabel').textContent=review?'錯題再練':'情境式問答';
    $('questionCategory').textContent=`${labels[q.domain]} · ${q.category}`;
    $('questionDifficulty').textContent=levels[q.difficulty];
    $('questionRound').textContent=review?`再練 ${reviewAt+1} / ${reviewQueue.length} · 不改原始分數`:`本輪第 ${round.answers.size+1} 題 / 10`;
    $('questionText').textContent=q.q;
    $('questionDiagram').innerHTML=root.FootballQuizDiagrams.render(q.diagram);
    $('questionDiagram').hidden=!q.diagram;
    $('questionHint').textContent=q.hint;
    $('questionHint').hidden=!round.hinted.has(index);
    $('showQuestionHint').setAttribute('aria-expanded',String(round.hinted.has(index)));
    $('showQuestionHint').textContent=round.hinted.has(index)?'收起提示':'給我一點提示';
    $('questionClock').hidden=mode!=='challenge'||review;
    $('resultFeedback').hidden=true;
    $('nextQuestion').hidden=true;$('quizModalFooter').hidden=true;
    root.FootballMotion.clearAnswer();
    $('optionsContainer').replaceChildren();
    q.opts.forEach((option,i)=>{
      const button=document.createElement('button');
      button.id='btnOption'+String.fromCharCode(65+i);
      button.type='button';button.className='btn btn-outline-success quiz-choice';button.disabled=true;
      button.dataset.option=String(i);
      const letter=document.createElement('span');letter.className='choice-letter';letter.textContent=String.fromCharCode(65+i);
      const text=document.createElement('span');text.textContent=option;
      button.append(letter,text);button.onclick=()=>submit(i);
      $('optionsContainer').append(button);
    });
    $('questionModal').querySelector('.modal-body').scrollTop=0;
    $('questionModal').dataset.quizOpening='true';
    bootstrap.Modal.getOrCreateInstance($('questionModal')).show();
  }
  function submit(selected){
    if(answered || activeSlot<0 || !currentQuestion || !Number.isInteger(selected) || selected<0 || selected>=currentQuestion.opts.length)return;
    if(review){showResult({index:activeSlot,selected,correct:selected===currentQuestion.ans,timeout:false});return;}
    const result=round.answer(selected,now());
    if(result)showResult(result);
  }
  function siteButton(q){
    const button=document.createElement('button');
    button.type='button';button.className='btn btn-outline-success';button.textContent=q.site.videoId?'複習對應影片':'回網站看這個主題';
    button.onclick=()=>{destination=q.site;root.closeQuestionModal();};
    return button;
  }
  function showResult(result){
    if(answered||!currentQuestion)return;
    answered=true;stopClock();
    const q=currentQuestion;
    $('optionsContainer').querySelectorAll('button').forEach((button,i)=>{
      button.disabled=true;
      if(i===q.ans){button.classList.add('correct-answer');button.setAttribute('aria-label','正確答案：'+q.opts[i]);}
      else if(i===result.selected)button.classList.add('wrong-answer');
    });
    $('resultText').textContent=result.timeout?'時間到 · 這題留待複習':result.correct?(review?'答對了 · 再練完成':'答對了 · +10 分'):'再看一次這個判斷';
    $('answerExplanation').textContent=q.explain;
    $('answerSource').hidden=!q.source;
    if(q.source)$('answerSource').href=q.source;
    $('answerSiteLink').replaceChildren(siteButton(q));
    $('resultFeedback').classList.toggle('is-wrong',!result.correct);
    $('resultFeedback').hidden=false;
    $('nextQuestion').hidden=false;$('quizModalFooter').hidden=false;
    $('nextQuestion').textContent=review?(reviewAt+1<reviewQueue.length?'下一題錯題':'回到本輪結果'):(round.complete?'查看這回合結果':'繼續抽題');
    if(!review){updateBoard();renderCards();}
    $('questionClock').hidden=true;
    root.FootballMotion.showAnswer(result.correct);
    const questionId=q.id;
    requestAnimationFrame(()=>{
      if(currentQuestion?.id===questionId && answered && $('questionModal').classList.contains('show')) $('resultFeedback').scrollIntoView({block:'nearest',behavior:'auto'});
    });
    if(result.timeout)announce('這題時間到，已記錄為零分。可以慢慢閱讀解析。');
  }
  function goToSite(site){
    if(site.videoId)return root.showPage(site.page,true,{afterTransition(){
      if(site.page==='leagues'&&site.tab){
        const tab=document.querySelector(`[data-bs-target="#${site.tab}"]`);
        if(tab)bootstrap.Tab.getOrCreateInstance(tab).show();
      }
      root.openVideoModal(site.videoTitle,site.videoId);
    }});
    if(site.page==='history')return root.showHistoryDetails(site.era,true,{afterShow(){
      const button=[...$('histYearList').querySelectorAll('button')].find(b=>b.textContent===site.year);
      button?.click();
      $('histEventContent').scrollIntoView({block:'start'});
    }});
    if(site.position)return root.showPositionDetails(site.position);
    return root.showPage(site.page,true,{afterShow(){
      if(site.page==='leagues')document.querySelector(`[data-bs-target="#${site.tab}"]`) && bootstrap.Tab.getOrCreateInstance(document.querySelector(`[data-bs-target="#${site.tab}"]`)).show();
      if(site.zone){root.showPitchInfo(site.zone);$('interactive-pitch').scrollIntoView({block:'start'});}
      else if(site.note){const heading=[...document.querySelectorAll('.rule-note h4')].find(h=>h.textContent===site.note);heading?.scrollIntoView({block:'center'});}
      else if(site.page==='rules')$('videoAccordion').scrollIntoView({block:'start'});
    }});
  }
  function finish(){
    if(!round?.complete || !$('quizSummary').hidden)return;
    const summary=$('quizSummary');
    summary.className='quiz-summary';summary.tabIndex=-1;
    const correct=round.score/10,mistakes=round.mistakes();
    const title=correct===10?'十題全數答對':correct>=6?'帶著這些判斷，繼續看球':'再看幾個例子，就更熟悉';
    summary.innerHTML=`<div class="quiz-award"><span class="quiz-award-petals" aria-hidden="true">${'<span></span>'.repeat(12)}</span><span class="quiz-award-icon" aria-hidden="true"><i class="fa-solid fa-trophy"></i></span><span class="eyebrow">十題完賽 · ${mode==='challenge'?'挑戰模式':'一般模式'}</span></div><h3>${title}</h3><div class="score-large">${round.score} <small>分 / 100</small></div><p>本輪答對 ${correct} / 10 題。以下整理這次抽到的主題與需要複習的判斷。</p><div class="quiz-breakdown">${round.breakdown().map(row=>`<div><span>${labels[row.domain]}</span><strong>${row.correct} / ${row.total}</strong><small>${row.total?'本輪答對／出題數':'本輪未抽到'}</small></div>`).join('')}</div><div id="quizSummaryActions" class="quiz-summary-actions"></div><h4 class="quiz-review-title">這回合的十個判斷</h4>`;
    const actions=$('quizSummaryActions');
    if(mistakes.length){const practice=document.createElement('button');practice.type='button';practice.className='btn btn-success';practice.textContent=`錯題再練（${mistakes.length} 題）`;practice.onclick=startPractice;actions.append(practice);}
    const restart=document.createElement('button');restart.type='button';restart.className='btn btn-outline-success';restart.textContent='再抽十題';restart.onclick=()=>root.startNewGameRound();actions.append(restart);
    round.questions.forEach((q,i)=>{
      const value=round.answers.get(i),right=value===q.ans;
      const details=document.createElement('details');
      details.innerHTML=`<summary>${right?'✓ 答對':value===-1?'○ 時間到':'○ 待複習'} · ${escape(q.q)}</summary><p class="review-topic">${labels[q.domain]} · ${q.category}</p><p><strong>你的回答：</strong>${value===-1?'時間內未作答':escape(q.opts[value])}</p><p><strong>正確答案：</strong>${escape(q.opts[q.ans])}</p><p>${escape(q.explain)}</p>`;
      const links=document.createElement('div');links.className='review-source-links';
      const site=siteButton(q);site.onclick=()=>goToSite(q.site);links.append(site);
      if(q.source){const source=document.createElement('a');source.href=q.source;source.target='_blank';source.rel='noopener noreferrer';source.textContent='查看參考資料';links.append(source);}
      details.append(links);summary.append(details);
    });
    summary.hidden=false;summary.scrollIntoView({behavior:'auto',block:'start'});summary.focus({preventScroll:true});
    root.FootballMotion.celebrate(summary.querySelector('.quiz-award'));
    announce(`本回合完成，答對 ${correct} 題，得到 ${round.score} 分。`);
  }
  function startPractice(){
    reviewQueue=round.mistakes();reviewAt=0;
    if(reviewQueue.length)open(reviewQueue[0],{practice:true});
  }
  function setBusy(busy){document.querySelectorAll('[data-quiz-mode]').forEach(b=>b.disabled=busy);}
  function init(){
    document.querySelectorAll('[data-quiz-mode]').forEach(button=>button.onclick=()=>{if(mode!==button.dataset.quizMode)root.startNewGameRound(button.dataset.quizMode);});
    $('showQuestionHint').onclick=()=>{
      if(activeSlot<0)return;
      const show=$('questionHint').hidden;
      if(show)round.markHint(activeSlot);
      $('questionHint').hidden=!show;
      $('showQuestionHint').setAttribute('aria-expanded',String(show));
      $('showQuestionHint').textContent=show?'收起提示':'給我一點提示';
    };
    $('nextQuestion').onclick=()=>{advanceReview=review;root.closeQuestionModal();};
    $('questionModal').addEventListener('shown.bs.modal',()=>{
      $('questionModal').dataset.quizOpening='false';
      if(activeSlot>=0 && !answered){
        if(!review)round.open(activeSlot,now());
        $('optionsContainer').querySelectorAll('button').forEach(button=>button.disabled=false);
        startClock();
      }
      $('questionText').focus({preventScroll:true});
    });
    $('questionModal').addEventListener('hide.bs.modal',()=>{
      closing=true;stopClock();
      if(!review&&round){const result=round.pause(now());if(result&&!answered)showResult(result);}
    });
    $('questionModal').addEventListener('hidden.bs.modal',()=>{
      $('questionModal').dataset.quizOpening='false';root.FootballMotion.clearAnswer();closing=false;activeSlot=-1;currentQuestion=null;
      const pending=queued;queued=null;
      const target=destination;destination=null;
      if(target){review=false;goToSite(target);return;}
      if(!$('game').classList.contains('active'))return;
      if(review){
        if(advanceReview&&reviewAt+1<reviewQueue.length){reviewAt++;open(reviewQueue[reviewAt],{practice:true});return;}
        if(advanceReview)announce(`錯題再練完成，本回合原始分數仍為 ${round.score} 分。`);
        review=false;advanceReview=false;$('quizSummary').focus({preventScroll:true});return;
      }
      if(round.complete)finish();
      else if(pending)open(pending.index,{practice:pending.practice});
      else document.querySelector('.draw-card:not(:disabled)')?.focus();
    });
    window.addEventListener('pagehide',()=>{stopClock();round?.pause(now());});
  }
  root.FootballQuizGame={init,reset,submit,setBusy,renderCards,finish,
    get hasRound(){return !!round;},
    snapshot(){return {mode,answered:round?.answers.size||0,score:round?.score||0,review,
      currentQuestion:currentQuestion?{question:currentQuestion.q,options:currentQuestion.opts.slice(),answered}:null};}
  };
})(window);
