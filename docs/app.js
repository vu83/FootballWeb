'use strict';
const $=id=>document.getElementById(id);
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pages={home:'首頁',rules:'足球規則',history:'臺灣足球史',leagues:'五大聯賽',game:'情境式問答','position-details':'球員位置','history-details':'歷史年表'};
const ruleSource='https://www.theifab.com/laws/latest/';
const bookSource='https://www.cite.com.tw/book?id=94038';
let hasGameEntrance=false,roundChanging=false;
function shuffleArray(a){const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;}
function topFunction(){window.scrollTo({top:0,behavior:'auto'});}
function revealActiveNav() {
  const nav=$('primaryNav');
  const active=nav.querySelector('[aria-current="page"]');
  if (!active) return;
  const bounds=nav.getBoundingClientRect(), link=active.getBoundingClientRect();
  if (link.left<bounds.left) nav.scrollLeft-=bounds.left-link.left+6;
  else if (link.right>bounds.right) nav.scrollLeft+=link.right-bounds.right+6;
}
function syncHeaderLayout() {
  document.documentElement.style.setProperty('--site-header-height',$('siteHeader').getBoundingClientRect().height+'px');
  revealActiveNav();
}
syncHeaderLayout();
if ('ResizeObserver' in window) new ResizeObserver(syncHeaderLayout).observe($('siteHeader'));
else window.addEventListener('resize',syncHeaderLayout,{passive:true});
async function showPage(id,updateHash=true,options={}) {
  if (!pages[id]) id='home';
  const previous=document.querySelector('.page-section.active')?.id;
  const applied=await FootballMotion.navigate(id,()=>{
    document.querySelectorAll('.page-section').forEach(section=>{
      const active=section.id===id;
      section.style.display=active?'block':'none';
      section.classList.toggle('active',active);
      section.inert=!active;
    });
    const navPage=id==='position-details'?'rules':id==='history-details'?'history':id;
    document.querySelectorAll('#primaryNav .primary-link').forEach(link=>{
      const active=link.getAttribute('href')==='#'+navPage;
      link.classList.toggle('active-nav',active);
      if (active) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
    });
    revealActiveNav();
    $('pageLabel').textContent=pages[id];
    document.title=pages[id]+'｜「足」夠了解？';
    const routeHash=options.routeHash||'#'+id;
    if (updateHash && location.hash!==routeHash) history.pushState(null,'',routeHash);
    if (options.scroll!==false && (previous!==id || options.initial || options.forceTop)) topFunction();
    if (id==='game') {
      if (!FootballQuizGame.hasRound) resetGameRound();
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
    FootballQuizGame.finish();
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
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role="button"],.interactive-zone')){e.preventDefault();e.target.click();}});window.addEventListener('popstate',navigateHash);window.addEventListener('hashchange',navigateHash);$('backToTopBtn').onclick=topFunction;window.addEventListener('scroll',()=>{$('backToTopBtn').style.display=scrollY>400?'block':'none';},{passive:true});
const carousel=bootstrap.Carousel.getOrCreateInstance($('heroCarousel'),{interval:5500,ride:'carousel',pause:false});carousel.cycle();$('heroCarousel').addEventListener('slid.bs.carousel',e=>{document.querySelectorAll('.carousel-dots button').forEach((b,i)=>{b.classList.toggle('active',i===e.to);b.setAttribute('aria-current',i===e.to?'true':'false');});});
let videoOrigin='',videoSource;let lastVideoTrigger;let videoPlayer,videoApiPromise;
function loadVideoApi(){if(window.YT?.Player)return Promise.resolve(window.YT);if(videoApiPromise)return videoApiPromise;videoApiPromise=new Promise((resolve,reject)=>{window.onYouTubeIframeAPIReady=()=>resolve(window.YT);const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.onerror=()=>{videoApiPromise=undefined;reject(new Error('YouTube player API unavailable'));};document.head.append(script);});return videoApiPromise;}

function openVideoModal(title,id){if(!/^[a-zA-Z0-9_-]{11}$/.test(id))return;lastVideoTrigger=document.activeElement;$('videoModalTitle').textContent=title;$('videoModalBody').replaceChildren();const wrap=document.createElement('div');wrap.className='ratio ratio-16x9';const iframe=document.createElement('iframe');iframe.id='footballVideo';iframe.src='https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0&enablejsapi=1&origin='+encodeURIComponent(location.origin);iframe.title=title;iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';wrap.append(iframe);$('videoModalBody').append(wrap);const status=document.createElement('div');status.id='videoPlayerStatus';status.textContent='正在載入 YouTube 播放器…';$('videoModalBody').append(status);const fallback=document.createElement('div');fallback.className='video-fallback';const p=document.createElement('p');p.textContent='若播放器受瀏覽器設定或影片權限限制，可到 YouTube 觀看。';const a=document.createElement('a');a.href='https://www.youtube.com/watch?v='+id;a.target='_blank';a.rel='noopener noreferrer';a.textContent='在 YouTube 開啟';fallback.append(p,a);$('videoModalBody').append(fallback);iframe.addEventListener('load',()=>{status.textContent='點選播放器即可觀看；可切換全螢幕。';videoSource=iframe.contentWindow;videoOrigin='https://www.youtube.com';videoSource?.postMessage(JSON.stringify({event:'listening',id:'footballVideo'}),videoOrigin);});loadVideoApi().then(YT=>{if(!iframe.isConnected)return;videoPlayer=new YT.Player('footballVideo',{events:{onReady:e=>{if(status.isConnected)status.textContent='播放器已就緒，點選播放即可觀看。';e.target.playVideo();},onStateChange:e=>{if(status.isConnected&&e.data===1)status.textContent='影片播放中';},onError:e=>{if(status.isConnected)status.textContent='這支影片目前無法內嵌播放，請使用「在 YouTube 開啟」。';}}});}).catch(()=>{if(status.isConnected)status.textContent='播放器控制未載入，可直接點選影片或到 YouTube 觀看。';});bootstrap.Modal.getOrCreateInstance($('videoModal')).show();}
window.addEventListener('message',event=>{if(event.source!==videoSource||event.origin!==videoOrigin)return;let data;try{data=typeof event.data==='string'?JSON.parse(event.data):event.data;}catch{return;}const status=$('videoPlayerStatus');if(!status)return;if(data.event==='onError')status.textContent='這支影片目前無法內嵌播放，請使用「在 YouTube 開啟」。';else if(data.event==='onStateChange'&&data.info===1)status.textContent='影片播放中';});$('videoModal').addEventListener('hide.bs.modal',()=>{try{videoPlayer?.stopVideo();videoPlayer?.destroy();}catch{}videoPlayer=undefined;$('videoModalBody').replaceChildren();videoSource=undefined;videoOrigin='';});$('videoModal').addEventListener('hidden.bs.modal',()=>{lastVideoTrigger?.focus();});
function closeQuestionModal() {
  const element=$('questionModal');
  const instance=bootstrap.Modal.getInstance(element);
  if (!instance || (!element.classList.contains('show') && element.dataset.quizOpening!=='true')) return;
  // Bootstrap ignores hide() during its entrance transition. Queue the same
  // request for the shown event so a fast answer/continue click still closes.
  const hide=()=>instance.hide();
  element.addEventListener('shown.bs.modal',hide,{once:true});
  element.addEventListener('hidden.bs.modal',()=>element.removeEventListener('shown.bs.modal',hide),{once:true});
  hide();
}
function resetGameRound(mode) { FootballQuizGame.reset(mode); }
async function startNewGameRound(mode) {
  if (roundChanging || FootballMotion.gameBusy) return;
  roundChanging=true;
  FootballQuizGame.setBusy(true);
  try {
    if (FootballQuizGame.hasRound && $('game').classList.contains('active')) await FootballMotion.collectCards();
    resetGameRound(mode);
    if ($('game').classList.contains('active')) {
      hasGameEntrance=true;
      await FootballMotion.dealCards({short:true});
    }
  } finally { roundChanging=false; FootballQuizGame.setBusy(false); }
}
function checkAnswer(selected) { FootballQuizGame.submit(selected); }

let selectedPitchZone='center-circle';
function initPitchMap(){const zones=document.querySelectorAll('.interactive-zone');zones.forEach(zone=>{const id=zone.dataset.zone,data=pitchKnowledge[id];if(!data)return;zone.setAttribute('tabindex','0');zone.setAttribute('role','button');zone.setAttribute('aria-label',data.title);zone.onclick=()=>showPitchInfo(id);});const controls=document.createElement('div');controls.className='pitch-labels';Object.entries(pitchKnowledge).forEach(([id,data])=>{const b=document.createElement('button');b.textContent=data.title.split(' (')[0];b.dataset.zone=id;b.onclick=()=>showPitchInfo(id);controls.append(b);});document.querySelector('.pitch-container').after(controls);showPitchInfo('center-circle');}
function showPitchInfo(id){const data=pitchKnowledge[id];if(!data)return;selectedPitchZone=id;document.querySelectorAll('.interactive-zone,.pitch-labels button').forEach(z=>{const selected=z.dataset.zone===id;z.classList.toggle('active-zone',selected);z.setAttribute('aria-pressed',String(selected));});const info=$('pitchInfoCard');info.setAttribute('aria-live','polite');info.innerHTML='<span class="eyebrow">球場圖鑑</span><h4>'+escapeHtml(data.title)+'</h4><p>'+escapeHtml(data.desc)+'</p>';if(data.isPosition){const b=document.createElement('button');b.className='btn btn-outline-success mt-2';b.textContent='查看球員位置介紹';b.onclick=()=>showPositionDetails(id);info.append(b);}const videos=document.createElement('div');videos.className='d-flex flex-wrap gap-2 mt-3';data.relatedVideos?.forEach(v=>{if(v.id==='YOUR_YOUTUBE_ID'){const p=document.createElement('span');p.className='planned-video';p.textContent=v.title+' · 影片準備中';videos.append(p);}else{const b=document.createElement('button');b.className='btn btn-dark btn-sm';b.textContent='播放 '+v.title;b.onclick=()=>openVideoModal(v.title,v.id);videos.append(b);}});info.append(videos);}
function showPositionDetails(id,updateHash=true,options={}){const d=positionData[id];if(!d)return;if(selectedPitchZone!==id)showPitchInfo(id);$('posDetailTitle').textContent=d.title;$('posDetailDesc').textContent=d.desc;$('posDetailPlayers').textContent=d.players;$('posDetailImg').src=d.img;$('posDetailImg').alt=d.alt||d.title+'主題插畫';return showPage('position-details',updateHash,{...options,routeHash:'#rules/'+id});}
function returnToPitch(){return showPage('rules',true,{scroll:false,focus:false,afterShow(){ $('interactive-pitch').scrollIntoView({behavior:'auto',block:'start'}); },afterTransition(){ $('interactive-pitch').focus({preventScroll:true}); }});}
function showHistoryDetails(id,updateHash=true,options={}){const d=historyData[id];if(!d)return;$('histDetailTitle').textContent=d.title;$('histDetailIntro').textContent=d.intro||'';$('histDetailImg').src=d.img;$('histDetailImg').alt=d.alt||d.title+'主題插畫';$('histYearList').replaceChildren();function eventContent(e,btn){$('histYearList').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===btn));$('histEventContent').innerHTML='<h2>'+escapeHtml(e.year)+'</h2>'+e.desc;}d.events.forEach((e,i)=>{const b=document.createElement('button');b.className='list-group-item list-group-item-action';b.textContent=e.year;b.onclick=()=>eventContent(e,b);$('histYearList').append(b);if(i===0)eventContent(e,b);});return showPage('history-details',updateHash,{...options,routeHash:'#history/'+id});}
const notes=[['越位','先看隊友傳球瞬間的位置，再判斷是否參與比賽。站在越位位置本身不是犯規。'],['自由球','直接自由球可直接射入對方球門得分；間接自由球須先碰到另一名球員。'],['罰球點球','從距球門 11 公尺的罰球點踢出。其他球員須在禁區外、罰球點後方，並離球至少 9.15 公尺。'],['界外球','雙手持球，由頭後方經頭頂擲出；擲球時雙腳的一部分須在邊線上或線外地面。對手須離擲球點至少 2 公尺。'],['球門球','球放在球門區內任一位置；踢出且明顯移動即進入比賽。對手須在禁區外，直到球進入比賽。'],['角球','守方最後碰球，球完全越過本方球門線且未進球時，判角球。球放在最近的角球區內，踢出且明顯移動即進入比賽。']];
const noteSection=document.createElement('div');noteSection.className='rule-notes';noteSection.innerHTML='<h3>先記住這幾個判斷</h3><div class="rule-note-grid">'+notes.map(([title,desc])=>'<article class="rule-note"><h4>'+title+'</h4><p>'+desc+'</p></article>').join('')+'</div><p class="rule-reference">規則重點依 IFAB 足球規則整理；影片與各賽事的適用版本可能不同。<a href="https://www.theifab.com/laws/latest/" target="_blank" rel="noopener noreferrer">查看最新規則</a></p>';$('videoAccordion').after(noteSection);
document.querySelectorAll('.page-section h2').forEach(h=>h.setAttribute('tabindex','-1'));FootballQuizGame.init();initPitchMap();navigateHash({initial:true}).then(()=>FootballMotion.startIntro());
// Optional browser-native tools use the exact same page actions and state.
const modelContext=document.modelContext;
if(modelContext?.registerTool) {
  const lifecycle=new AbortController();
  const register=tool=>{try{Promise.resolve(modelContext.registerTool(tool,{signal:lifecycle.signal})).catch(()=>{});}catch{}};
  register({name:'read_football_quiz',title:'查看足球問答進度',description:'Read the current quiz mode, score and visible question without answering.',annotations:{readOnlyHint:true,untrustedContentHint:false},inputSchema:{type:'object',properties:{},additionalProperties:false},execute(){return FootballQuizGame.snapshot();}});
  register({name:'answer_football_quiz',title:'回答目前的足球問題',description:'Submit option 0, 1 or 2 for the currently open question. Uses the same first-answer scoring and timeout checks as the visible buttons.',annotations:{readOnlyHint:false,untrustedContentHint:false},inputSchema:{type:'object',properties:{option:{type:'integer',enum:[0,1,2]}},required:['option'],additionalProperties:false},execute(input){
    if(!input||!Number.isInteger(input.option)||![0,1,2].includes(input.option))throw new Error('option must be 0, 1 or 2');
    const state=FootballQuizGame.snapshot();
    if(!state.currentQuestion||state.currentQuestion.answered)throw new Error('Open an unanswered question first');
    checkAnswer(input.option);return {...FootballQuizGame.snapshot(),feedback:$('resultText').textContent,explanation:$('answerExplanation').textContent};
  }});
  window.addEventListener('pagehide',()=>lifecycle.abort(),{once:true});
}
