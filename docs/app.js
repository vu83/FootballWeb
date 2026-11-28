'use strict';
const $=id=>document.getElementById(id);
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pages={home:'首頁',rules:'足球規則',history:'臺灣足球史',leagues:'五大聯賽',game:'情境式問答','position-details':'球員位置','history-details':'歷史年表'};
const ruleSource='https://www.theifab.com/laws/latest/';
const bookSource='https://www.cite.com.tw/book?id=94038';
const questionBank=[
{category:'比賽場地',q:'你正準備畫線迎接國際賽。球場長度只有 80 公尺，符合標準嗎？',opts:['不符合，國際賽長度須為 100–110 公尺','符合，只要超過 50 公尺即可'],ans:0,explain:'國際賽球場的長度須為 100–110 公尺，寬度為 64–75 公尺。一般比賽的長度範圍則為 90–120 公尺。',source:ruleSource+'the-field-of-play/'},
{category:'球員人數',q:'因為多名球員被紅牌罰下，你的球隊連守門員只剩 6 人。比賽可以繼續嗎？',opts:['不能繼續；每隊至少須有 7 人','可以，只要還有守門員'],ans:0,explain:'每隊最多 11 人，其中一人須為守門員。因紅牌導致人數少於 7 人時，比賽不得繼續，後續結果依賽事規程處理。',source:ruleSource+'the-players/'},
{category:'手球',q:'後衛在禁區外故意用雙手抱住球。裁判應如何重啟比賽？',opts:['對手獲得直接自由球','對手獲得罰球點球'],ans:0,explain:'外場球員故意用手抱球構成手球，判直接自由球。若犯規發生在本方禁區內，才通常改判罰球點球。是否出牌還要看有沒有阻止進攻或進球機會。',source:ruleSource+'fouls-and-misconduct/'},
{category:'紅黃牌',q:'一名球員以過度力量飛鏟對手，危及對方安全。裁判應出哪一張牌？',opts:['紅牌，將球員罰下','綠牌，提醒注意安全'],ans:0,explain:'爭球時以過度力量或危及對手安全的動作，可能構成嚴重犯規，應被紅牌罰下。正式足球規則沒有作為此類警告的綠牌。',source:ruleSource+'fouls-and-misconduct/'},
{category:'越位',q:'你直接接到隊友的界外球，即使站得比倒數第二名對手更靠近球門，會判越位嗎？',opts:['不會，直接接界外球沒有越位犯規','會，只要站在前面就算越位'],ans:0,explain:'直接接球門球、界外球或角球，不判越位犯規。但球再由隊友傳出時，須重新依一般越位規則判斷。',source:ruleSource+'offside/'},
{category:'越位',q:'隊友傳球時，你在對方半場，比球與倒數第二名對手更靠近球門，但沒有參與攻勢或干擾對手。只因站在那裡就犯規嗎？',opts:['不會，越位位置本身不是犯規','會，處於越位位置一定要吹哨'],ans:0,explain:'越位位置本身不是犯規。通常還要在隊友傳球時處於該位置，並參與比賽、干擾對手或從該位置獲利，才會被判越位犯規。',source:ruleSource+'offside/'},
{category:'裁判',q:'採用 VAR 的比賽中，禁區內發生可能的罰球點球事件。VAR 可以協助檢查嗎？',opts:['可以，但仍由主裁判作最終決定','不可以，VAR 只能看球是否出界'],ans:0,explain:'罰球點球是否成立屬於 VAR 可協助檢查的事件。VAR 並非用來重看每一次判決，場上最終決定仍由主裁判作出。',source:ruleSource+'the-referee/'},
{category:'臺灣足球史',q:'早期臺南的校園足球，「臺南德比」常指哪兩所學校交手？',opts:['長榮中學與臺南一中','建國中學與師大附中'],ans:0,explain:'長榮中學與臺南一中的競爭，是早期臺南足球的重要記憶。學校比賽讓足球逐漸成為地方生活的一部分。',source:bookSource},
{category:'臺灣足球史',q:'1914 年，將足球帶進臺南長老教中學校園的重要人物是誰？',opts:['萬榮華','李惠堂'],ans:0,explain:'萬榮華在臺南長老教中學（今長榮中學）推廣英式足球，是臺灣足球發展的重要人物。臺灣各地的足球發展也有其他教師與學校參與。',source:bookSource},
{category:'臺灣足球史',q:'中華代表隊在 1954、1958 年奪得亞運足球金牌。當時陣中許多主力球員來自哪裡？',opts:['香港','臺灣的大學校隊'],ans:0,explain:'當時代表隊徵召許多香港華人球員，常被稱為「港腳」。兩面亞運金牌也反映了那個年代的組隊方式。',source:bookSource},
{category:'臺灣足球史',q:'早期華人足球史上，被稱為「亞洲球王」的是誰？',opts:['李惠堂','萬榮華'],ans:0,explain:'李惠堂是早期華人足球的重要球員，常被稱為「亞洲球王」。萬榮華則是臺灣校園足球的推廣者。',source:bookSource},
{category:'臺灣足球史',q:'臺灣在 1970 年代成軍、後來連續奪得三屆亞洲盃冠軍的女子代表隊，常被稱為什麼？',opts:['梅花女足','木蘭女足'],ans:1,explain:'「木蘭女足」在 1977、1979、1981 年奪得亞洲盃冠軍，成為臺灣足球的重要歷史。',source:bookSource},
{category:'界外球',q:'球越過邊線前，最後碰到藍隊球員。由哪一隊擲界外球？',opts:['紅隊','藍隊'],ans:0,explain:'界外球由最後觸球者的對手擲出，位置在球越過邊線處。',source:ruleSource+'the-throw-in/'},
{category:'五大聯賽',q:'朋友問「五大聯賽」是哪些國家的頂級男子聯賽，哪一組正確？',opts:['英格蘭、西班牙、德國、義大利、法國','日本、韓國、泰國、澳洲、臺灣'],ans:0,explain:'一般所稱的歐洲五大聯賽，是英超、西甲、德甲、義甲與法甲。',source:'https://www.uefa.com/nationalassociations/'},
{category:'五大聯賽',q:'朋友說週末要看「英超」。這是在哪個地區舉辦的頂級男子聯賽？',opts:['英格蘭','法國'],ans:0,explain:'Premier League 是英格蘭超級聯賽，中文常簡稱英超。',source:'https://www.premierleague.com/'},
{category:'五大聯賽',q:'你想看皇家馬德里和巴塞隆納在國內聯賽交手，應找哪個聯賽？',opts:['德甲','西甲'],ans:1,explain:'兩隊參加西班牙頂級聯賽 La Liga，彼此交手常被稱為「國家德比」。',source:'https://www.laliga.com/'},
{category:'五大聯賽',q:'你想看拜仁慕尼黑與多特蒙德的國內聯賽比賽，應找哪個聯賽？',opts:['德甲','義甲'],ans:0,explain:'拜仁慕尼黑與多特蒙德都參加德國頂級男子聯賽 Bundesliga。',source:'https://www.bundesliga.com/'},
{category:'五大聯賽',q:'你要找 AC 米蘭、國際米蘭的國內頂級聯賽，應找哪個名稱？',opts:['Premier League','Serie A'],ans:1,explain:'Serie A 是義大利甲級聯賽，中文常稱義甲。',source:'https://www.legaseriea.it/'},
{category:'五大聯賽',q:'朋友提到巴黎聖日耳曼與馬賽的國內聯賽，通常是在說哪個聯賽？',opts:['法甲','西甲'],ans:0,explain:'Ligue 1 是法國頂級男子聯賽，中文常稱法甲。',source:'https://ligue1.com/'},
{category:'罰球點球',q:'守方在自己禁區內絆倒正在帶球的對手，裁判認定是應判直接自由球的犯規。如何重啟？',opts:['判罰球點球（12 碼）','從中圈開球'],ans:0,explain:'在本方禁區內對對手犯應判直接自由球的犯規，通常判罰球點球。是否出牌另依犯規方式與當時的進攻情況決定。',source:ruleSource+'fouls-and-misconduct/'}
];
let roundQuestions=[],answers=new Map(),currentScore=0,activeIndex=-1,questionAnswered=false;
let hasGameEntrance=false,roundChanging=false;
function shuffleArray(a){const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;}
function topFunction(){window.scrollTo({top:0,behavior:'auto'});}
const compactMenu=window.matchMedia('(max-width:900px)');
function menuIsOpen(){return compactMenu.matches?$('wrapper').classList.contains('toggled'):!$('wrapper').classList.contains('sidebar-closed');}
function setMenuOpen(open){
  $('wrapper').classList.toggle('toggled',compactMenu.matches&&open);
  $('wrapper').classList.toggle('sidebar-closed',!compactMenu.matches&&!open);
  $('menu-toggle').setAttribute('aria-expanded',String(open));
  $('menu-toggle').setAttribute('aria-label',open?'收合選單':'展開選單');
  $('sidebar-wrapper').inert=!open;
  $('sidebar-wrapper').setAttribute('aria-hidden',String(!open));
  $('menuBackdrop').hidden=!compactMenu.matches||!open;
  if(!open&&$('sidebar-wrapper').contains(document.activeElement))$('menu-toggle').focus();
}
function closeMenu(){setMenuOpen(false);}
setMenuOpen(!compactMenu.matches);
compactMenu.addEventListener('change',()=>setMenuOpen(!compactMenu.matches));
async function showPage(id,updateHash=true,options={}) {
  if (!pages[id]) id='home';
  const previous=document.querySelector('.page-section.active')?.id;
  if (compactMenu.matches && !options.initial) closeMenu();
  const applied=await FootballMotion.navigate(id,()=>{
    document.querySelectorAll('.page-section').forEach(section=>{
      const active=section.id===id;
      section.style.display=active?'block':'none';
      section.classList.toggle('active',active);
      section.inert=!active;
    });
    const navPage=id==='position-details'?'rules':id==='history-details'?'history':id;
    document.querySelectorAll('#sidebar-wrapper .list-group-item').forEach(link=>{
      const active=link.getAttribute('href')==='#'+navPage;
      link.classList.toggle('active-nav',active);
      if (active) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
    });
    $('pageLabel').textContent=pages[id];
    document.title=pages[id]+'｜「足」夠了解？';
    const routeHash=options.routeHash||'#'+id;
    if (updateHash && location.hash!==routeHash) history.pushState(null,'',routeHash);
    if (options.scroll!==false && (previous!==id || options.initial || options.forceTop)) topFunction();
    if (id==='game') {
      if (!roundQuestions.length) resetGameRound();
      const preparing=!hasGameEntrance;
      $('quizStage').classList.toggle('is-preparing',preparing);
      $('game').classList.toggle('game-preparing',preparing);
    }
    options.afterShow?.();
  },{immediate:!!(options.initial || options.immediate)});
  if (!applied || document.querySelector('.page-section.active')?.id!==id) return;
  options.afterTransition?.();
  if (id!=='home' && options.focus!==false && !options.initial) document.querySelector('#'+id+' h2')?.focus({preventScroll:true});
  if (id==='game') {
    if (!hasGameEntrance) {
      hasGameEntrance=true;
      await FootballMotion.dealCards();
    } else if (previous!=='game') await FootballMotion.returnToGame();
  }
}
function navigateHash(options={}) {
  const [page,detail]=location.hash.slice(1).split('/');
  if (page==='history' && historyData[detail]) return showHistoryDetails(detail,false,options);
  if (page==='rules' && positionData[detail]) return showPositionDetails(detail,false,options);
  return showPage(pages[page]?page:'home',false,options);
}
// Handle each route link once; its inline handler and default hash navigation
// must not start duplicate transitions or erase a deep-link scroll target.
document.addEventListener('click',event=>{
  if (event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link=event.target.closest('a[href]');
  if (!link || link.target || link.hasAttribute('download')) return;
  const href=link.getAttribute('href');
  if (!href?.startsWith('#') || !pages[href.slice(1)]) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  showPage(href.slice(1));
},true);
$('menu-toggle').addEventListener('click',()=>{const open=!menuIsOpen();setMenuOpen(open);if(open&&compactMenu.matches)document.querySelector('#sidebar-wrapper .active-nav')?.focus();});$('menuBackdrop').addEventListener('click',closeMenu);document.addEventListener('keydown',e=>{if(e.key==='Tab'&&compactMenu.matches&&menuIsOpen()){const links=[...document.querySelectorAll('#sidebar-wrapper a')];const first=links[0],last=links.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}if(e.key==='Escape'&&!e.defaultPrevented&&!e.target.closest('.modal')&&menuIsOpen()){closeMenu();$('menu-toggle').focus();}if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role="button"],.interactive-zone')){e.preventDefault();e.target.click();}});window.addEventListener('popstate',navigateHash);window.addEventListener('hashchange',navigateHash);$('backToTopBtn').onclick=topFunction;window.addEventListener('scroll',()=>{$('backToTopBtn').style.display=scrollY>400?'block':'none';},{passive:true});
const carousel=bootstrap.Carousel.getOrCreateInstance($('heroCarousel'),{interval:5500,ride:'carousel',pause:false});carousel.cycle();$('heroCarousel').addEventListener('slid.bs.carousel',e=>{document.querySelectorAll('.carousel-dots button').forEach((b,i)=>{b.classList.toggle('active',i===e.to);b.setAttribute('aria-current',i===e.to?'true':'false');});});
let videoOrigin='',videoSource;let lastVideoTrigger;let videoPlayer,videoApiPromise;
function loadVideoApi(){if(window.YT?.Player)return Promise.resolve(window.YT);if(videoApiPromise)return videoApiPromise;videoApiPromise=new Promise((resolve,reject)=>{window.onYouTubeIframeAPIReady=()=>resolve(window.YT);const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.onerror=()=>{videoApiPromise=undefined;reject(new Error('YouTube player API unavailable'));};document.head.append(script);});return videoApiPromise;}

function openVideoModal(title,id){if(!/^[a-zA-Z0-9_-]{11}$/.test(id))return;lastVideoTrigger=document.activeElement;$('videoModalTitle').textContent=title;$('videoModalBody').replaceChildren();const wrap=document.createElement('div');wrap.className='ratio ratio-16x9';const iframe=document.createElement('iframe');iframe.id='footballVideo';iframe.src='https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0&enablejsapi=1&origin='+encodeURIComponent(location.origin);iframe.title=title;iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';wrap.append(iframe);$('videoModalBody').append(wrap);const status=document.createElement('div');status.id='videoPlayerStatus';status.textContent='正在載入 YouTube 播放器…';$('videoModalBody').append(status);const fallback=document.createElement('div');fallback.className='video-fallback';const p=document.createElement('p');p.textContent='若播放器受瀏覽器設定或影片權限限制，可到 YouTube 觀看。';const a=document.createElement('a');a.href='https://www.youtube.com/watch?v='+id;a.target='_blank';a.rel='noopener noreferrer';a.textContent='在 YouTube 開啟';fallback.append(p,a);$('videoModalBody').append(fallback);iframe.addEventListener('load',()=>{status.textContent='點選播放器即可觀看；可切換全螢幕。';videoSource=iframe.contentWindow;videoOrigin='https://www.youtube.com';videoSource?.postMessage(JSON.stringify({event:'listening',id:'footballVideo'}),videoOrigin);});loadVideoApi().then(YT=>{if(!iframe.isConnected)return;videoPlayer=new YT.Player('footballVideo',{events:{onReady:e=>{if(status.isConnected)status.textContent='播放器已就緒，點選播放即可觀看。';e.target.playVideo();},onStateChange:e=>{if(status.isConnected&&e.data===1)status.textContent='影片播放中';},onError:e=>{if(status.isConnected)status.textContent='這支影片目前無法內嵌播放，請使用「在 YouTube 開啟」。';}}});}).catch(()=>{if(status.isConnected)status.textContent='播放器控制未載入，可直接點選影片或到 YouTube 觀看。';});bootstrap.Modal.getOrCreateInstance($('videoModal')).show();}
window.addEventListener('message',event=>{if(event.source!==videoSource||event.origin!==videoOrigin)return;let data;try{data=typeof event.data==='string'?JSON.parse(event.data):event.data;}catch{return;}const status=$('videoPlayerStatus');if(!status)return;if(data.event==='onError')status.textContent='這支影片目前無法內嵌播放，請使用「在 YouTube 開啟」。';else if(data.event==='onStateChange'&&data.info===1)status.textContent='影片播放中';});$('videoModal').addEventListener('hide.bs.modal',()=>{try{videoPlayer?.stopVideo();videoPlayer?.destroy();}catch{}videoPlayer=undefined;$('videoModalBody').replaceChildren();videoSource=undefined;videoOrigin='';});$('videoModal').addEventListener('hidden.bs.modal',()=>{lastVideoTrigger?.focus();});
function closeQuestionModal() {
  const element=$('questionModal');
  const instance=bootstrap.Modal.getInstance(element);
  if (!instance || !element.classList.contains('show')) return;
  // Bootstrap ignores hide() during its entrance transition. Queue the same
  // request for the shown event so a fast answer/continue click still closes.
  const hide=()=>instance.hide();
  element.addEventListener('shown.bs.modal',hide,{once:true});
  element.addEventListener('hidden.bs.modal',()=>element.removeEventListener('shown.bs.modal',hide),{once:true});
  hide();
}
let questionClosing=false;
let queuedQuestion=null;

function resetGameRound(){queuedQuestion=null;closeQuestionModal();FootballMotion.clearAnswer();roundQuestions=shuffleArray(questionBank).slice(0,10);answers=new Map();currentScore=0;activeIndex=-1;questionAnswered=false;$('quizSummary').hidden=true;$('quizSummary').replaceChildren();renderCards();updateScoreBoard();}
async function startNewGameRound() {
  if (roundChanging || FootballMotion.gameBusy) return;
  roundChanging=true;
  try {
    if (roundQuestions.length && $('game').classList.contains('active')) await FootballMotion.collectCards();
    resetGameRound();
    if ($('game').classList.contains('active')) {
      hasGameEntrance=true;
      await FootballMotion.dealCards({short:true});
    }
  } finally { roundChanging=false; }
}
function updateScoreBoard(){$('currentRoundText').textContent=answers.size+' / 10';$('currentScoreText').textContent=currentScore;$('quizProgress').value=answers.size;}
function renderCards(){const container=$('gameArea');container.replaceChildren();roundQuestions.forEach((q,i)=>{const b=document.createElement('button');const answered=answers.has(i);b.className='draw-card'+(answered?(answers.get(i)===q.ans?' correct':' incorrect'):'');b.disabled=answered;b.setAttribute('aria-label',answered?'第 '+(i+1)+' 張：已作答':'抽第 '+(i+1)+' 張題卡');b.innerHTML='<span class="card-number">'+String(i+1).padStart(2,'0')+'</span><span class="card-ball" aria-hidden="true">'+(answered?(answers.get(i)===q.ans?'✓':'○'):'<i class="fa-solid fa-futbol" aria-hidden="true"></i>')+'</span><span class="card-caption">'+(answered?'已作答':'抽一題')+'</span>';b.onclick=()=>setupQuestionModal(q,i);container.append(b);});}
function setupQuestionModal(q,i){
  if (answers.has(i) || FootballMotion.gameBusy || roundChanging) return;
  if (questionClosing) {
    queuedQuestion={q,i};
    return;
  }
  activeIndex=i;questionAnswered=false;$('questionCategory').textContent=q.category+' · 第 '+(answers.size+1)+' 題';$('questionText').textContent=q.q;$('resultFeedback').hidden=true;FootballMotion.clearAnswer();$('nextQuestion').hidden=true;['btnOptionA','btnOptionB'].forEach((id,k)=>{const b=$(id);b.textContent=(k?'B. ':'A. ')+q.opts[k];b.disabled=false;b.className='btn btn-outline-success';b.onclick=()=>checkAnswer(k);});bootstrap.Modal.getOrCreateInstance($('questionModal')).show();}
function checkAnswer(selected){if(questionAnswered||activeIndex<0||answers.has(activeIndex))return;if(selected!==0&&selected!==1)return;const q=roundQuestions[activeIndex];questionAnswered=true;answers.set(activeIndex,selected);const correct=selected===q.ans;if(correct)currentScore+=10;['btnOptionA','btnOptionB'].forEach((id,k)=>{const b=$(id);b.disabled=true;if(k===q.ans)b.classList.add('correct-answer');if(k===selected&&!correct)b.classList.add('wrong-answer');});$('resultText').textContent=correct?'答對了 · +10 分':'再看一次這個判斷';$('answerExplanation').textContent=q.explain;$('answerSource').href=q.source;$('resultFeedback').classList.toggle('is-wrong',!correct);$('resultFeedback').hidden=false;$('nextQuestion').hidden=false;$('nextQuestion').textContent=answers.size===10?'查看這回合結果':'繼續抽題';updateScoreBoard();renderCards();FootballMotion.showAnswer(correct);}
$('nextQuestion').onclick=closeQuestionModal;
$('questionModal').addEventListener('hide.bs.modal',()=>{questionClosing=true;});
$('questionModal').addEventListener('hidden.bs.modal',()=>{
  FootballMotion.clearAnswer();
  questionClosing=false;
  activeIndex=-1;
  const next=queuedQuestion;
  queuedQuestion=null;
  if (!$('game').classList.contains('active')) return;
  if (answers.size===10) showFinalScore();
  else if (next && roundQuestions[next.i]===next.q) setupQuestionModal(next.q,next.i);
  else document.querySelector('.draw-card:not(:disabled)')?.focus();
});
function showFinalScore() {
  const summary=$('quizSummary');
  if (!summary.hidden) return;
  const title=currentScore>=90?'規則判斷很熟練':currentScore>=60?'掌握了不少足球知識':'再看一次，慢慢熟悉';
  summary.className='quiz-summary';
  summary.innerHTML=`
    <div class="quiz-award">
      <span class="quiz-award-petals" aria-hidden="true">${'<span></span>'.repeat(12)}</span>
      <span class="quiz-award-icon" aria-hidden="true"><i class="fa-solid fa-trophy"></i></span>
      <span class="eyebrow">十題完賽</span>
    </div>
    <h3>${title}</h3>
    <div class="score-large">${currentScore} <small>分 / 100</small></div>
    <p>答對 ${currentScore/10} 題，共 10 題。展開下方題目，複習剛剛的判斷。</p>
    ${roundQuestions.map((q,i)=>`<details>
      <summary>${answers.get(i)===q.ans?'✓ 答對':'○ 待複習'} · ${escapeHtml(q.q)}</summary>
      <p><strong>正確答案：</strong>${escapeHtml(q.opts[q.ans])}</p>
      <p>${escapeHtml(q.explain)}</p>
      <a href="${q.source}" target="_blank" rel="noopener noreferrer">查看相關資料</a>
    </details>`).join('')}
    <button class="btn btn-success mt-3" onclick="startNewGameRound()">再玩一次</button>`;
  summary.hidden=false;
  summary.scrollIntoView({behavior:'auto',block:'start'});
  FootballMotion.celebrate(summary.querySelector('.quiz-award'));
}

let selectedPitchZone='center-circle';
function initPitchMap(){const zones=document.querySelectorAll('.interactive-zone');zones.forEach(zone=>{const id=zone.dataset.zone,data=pitchKnowledge[id];if(!data)return;zone.setAttribute('tabindex','0');zone.setAttribute('role','button');zone.setAttribute('aria-label',data.title);zone.onclick=()=>showPitchInfo(id);});const controls=document.createElement('div');controls.className='pitch-labels';Object.entries(pitchKnowledge).forEach(([id,data])=>{const b=document.createElement('button');b.textContent=data.title.split(' (')[0];b.dataset.zone=id;b.onclick=()=>showPitchInfo(id);controls.append(b);});document.querySelector('.pitch-container').after(controls);showPitchInfo('center-circle');}
function showPitchInfo(id){const data=pitchKnowledge[id];if(!data)return;selectedPitchZone=id;document.querySelectorAll('.interactive-zone,.pitch-labels button').forEach(z=>{const selected=z.dataset.zone===id;z.classList.toggle('active-zone',selected);z.setAttribute('aria-pressed',String(selected));});const info=$('pitchInfoCard');info.setAttribute('aria-live','polite');info.innerHTML='<span class="eyebrow">球場圖鑑</span><h4>'+escapeHtml(data.title)+'</h4><p>'+escapeHtml(data.desc)+'</p>';if(data.isPosition){const b=document.createElement('button');b.className='btn btn-outline-success mt-2';b.textContent='查看球員位置介紹';b.onclick=()=>showPositionDetails(id);info.append(b);}const videos=document.createElement('div');videos.className='d-flex flex-wrap gap-2 mt-3';data.relatedVideos?.forEach(v=>{if(v.id==='YOUR_YOUTUBE_ID'){const p=document.createElement('span');p.className='planned-video';p.textContent=v.title+' · 影片準備中';videos.append(p);}else{const b=document.createElement('button');b.className='btn btn-dark btn-sm';b.textContent='播放 '+v.title;b.onclick=()=>openVideoModal(v.title,v.id);videos.append(b);}});info.append(videos);}
function showPositionDetails(id,updateHash=true,options={}){const d=positionData[id];if(!d)return;if(selectedPitchZone!==id)showPitchInfo(id);$('posDetailTitle').textContent=d.title;$('posDetailDesc').textContent=d.desc;$('posDetailPlayers').textContent=d.players;$('posDetailImg').src=d.img;$('posDetailImg').alt=d.alt||d.title+'主題插畫';return showPage('position-details',updateHash,{...options,routeHash:'#rules/'+id});}
function returnToPitch(){return showPage('rules',true,{scroll:false,focus:false,afterShow(){ $('interactive-pitch').scrollIntoView({behavior:'auto',block:'start'}); },afterTransition(){ $('interactive-pitch').focus({preventScroll:true}); }});}
function showHistoryDetails(id,updateHash=true,options={}){const d=historyData[id];if(!d)return;$('histDetailTitle').textContent=d.title;$('histDetailIntro').textContent=d.intro||'';$('histDetailImg').src=d.img;$('histDetailImg').alt=d.alt||d.title+'主題插畫';$('histYearList').replaceChildren();function eventContent(e,btn){$('histYearList').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===btn));$('histEventContent').innerHTML='<h2>'+escapeHtml(e.year)+'</h2>'+e.desc;}d.events.forEach((e,i)=>{const b=document.createElement('button');b.className='list-group-item list-group-item-action';b.textContent=e.year;b.onclick=()=>eventContent(e,b);$('histYearList').append(b);if(i===0)eventContent(e,b);});return showPage('history-details',updateHash,{...options,routeHash:'#history/'+id});}
const notes=[['越位','先看隊友傳球瞬間的位置，再判斷是否參與比賽。站在越位位置本身不是犯規。'],['自由球','直接自由球可直接射入對方球門得分；間接自由球須先碰到另一名球員。'],['罰球點球','從距球門 11 公尺的罰球點踢出。其他球員須在禁區外、罰球點後方，並離球至少 9.15 公尺。'],['界外球','雙手持球，由頭後方經頭頂擲出；擲球時雙腳的一部分須在邊線上或線外地面。對手須離擲球點至少 2 公尺。'],['球門球','球放在球門區內任一位置；踢出且明顯移動即進入比賽。對手須在禁區外，直到球進入比賽。'],['角球','守方最後碰球，球完全越過本方球門線且未進球時，判角球。球放在最近的角球區內，踢出且明顯移動即進入比賽。']];
const noteSection=document.createElement('div');noteSection.className='rule-notes';noteSection.innerHTML='<h3>先記住這幾個判斷</h3><div class="rule-note-grid">'+notes.map(([title,desc])=>'<article class="rule-note"><h4>'+title+'</h4><p>'+desc+'</p></article>').join('')+'</div><p class="rule-reference">規則重點依 IFAB 足球規則整理；影片與各賽事的適用版本可能不同。<a href="https://www.theifab.com/laws/latest/" target="_blank" rel="noopener noreferrer">查看最新規則</a></p>';$('videoAccordion').after(noteSection);
document.querySelectorAll('.page-section h2').forEach(h=>h.setAttribute('tabindex','-1'));initPitchMap();navigateHash({initial:true}).then(()=>FootballMotion.startIntro());
// Optional browser-native tools use the exact same page actions and state.
const modelContext=document.modelContext;
if(modelContext?.registerTool){const lifecycle=new AbortController();const register=tool=>{try{Promise.resolve(modelContext.registerTool(tool,{signal:lifecycle.signal})).catch(()=>{});}catch{}};register({name:'read_football_quiz',title:'查看足球問答進度',description:'Read the active round and question without answering it.',annotations:{readOnlyHint:true,untrustedContentHint:false},inputSchema:{type:'object',properties:{},additionalProperties:false},execute(){return{answered:answers.size,score:currentScore,currentQuestion:activeIndex>=0?{question:roundQuestions[activeIndex].q,options:roundQuestions[activeIndex].opts}:null};}});register({name:'answer_football_quiz',title:'回答目前的足球問題',description:'Submit option 0 or 1 for the currently open question; updates the same feedback and score as the visible buttons.',annotations:{readOnlyHint:false,untrustedContentHint:false},inputSchema:{type:'object',properties:{option:{type:'integer',enum:[0,1]}},required:['option'],additionalProperties:false},execute(input){if(!input||!Number.isInteger(input.option)||![0,1].includes(input.option))throw new Error('option must be 0 or 1');if(activeIndex<0||questionAnswered)throw new Error('Open an unanswered question first');checkAnswer(input.option);return{answered:answers.size,score:currentScore,feedback:$('resultText').textContent,explanation:$('answerExplanation').textContent};}});window.addEventListener('pagehide',()=>lifecycle.abort(),{once:true});}

// Explicit replay keeps the once-per-visit entrance easy to review.
async function replayOpening() {
  await showPage('home',true,{focus:false,forceTop:true,immediate:true});
  await FootballMotion.startIntro({force:true});
}
