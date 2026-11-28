// Timing and lifecycle tests for animation races, without a browser dependency.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../docs/motion.js'),'utf8');

function fixture({reduce=false,api=true,storageBlocked=false}={}) {
  const animations=[];
  const events={};
  const mediaEvents={};
  const storage=new Map();
  const classes=()=>({items:new Set(),add(...xs){xs.forEach(x=>this.items.add(x));},toggle(x,enabled){if(enabled)this.items.add(x);else this.items.delete(x);},remove(...xs){xs.forEach(x=>this.items.delete(x));},contains(x){return this.items.has(x);}});
  class Element {
    constructor(id,rect={left:0,top:0,width:100,height:150}) {
      this.id=id;this.rect=rect;this.style={setProperty(k,v){this[k]=v;},removeProperty(k){delete this[k];}};this.attrs={};this.hidden=false;this.inert=false;this.disabled=false;this.classList=classes();this.listeners={};this.children=[];this.selectors={};
    }
    animate(frames,options) {
      let resolve;
      const animation={element:this,frames,options,done:false,finished:new Promise(r=>{resolve=r;}),finish(){if(!this.done){this.done=true;resolve();}},cancel(){this.finish();}};
      animations.push(animation);return animation;
    }
    setAttribute(k,v){this.attrs[k]=v;}
    removeAttribute(k){delete this.attrs[k];}
    getBoundingClientRect(){return {...this.rect,bottom:this.rect.top+this.rect.height};}
    querySelector(q){return this.selectors[q];}
    addEventListener(k,fn){this.listeners[k]=fn;}
    removeEventListener(k){delete this.listeners[k];}
    contains(el){return el===this;}
    focus(){document.activeElement=this;}
  }
  if(!api)Element.prototype.animate=undefined;
  const ids=Object.fromEntries(['footballIntro','wrapper','backToTopBtn','skipIntro','main-content','pitchWipe','quizStage','gameArea','restartRound','motionStatus','motionMode'].map(id=>[id,new Element(id)]));
  ids.motionMode.options=[{textContent:'跟隨系統'}];
  ids.footballIntro.hidden=true;
  ids.pitchWipe.hidden=true;
  const toolbar=new Element('toolbar');
  const topbar=new Element('topbar',{left:0,top:0,width:1440,height:86});
  const content=new Element('content',{left:0,top:86,width:1440,height:900});
  ids['page-content-wrapper']=content;
  const field=new Element('field');
  const ball=new Element('ball',{left:0,top:0,width:72,height:72});
  ids.pitchWipe.rect={left:0,top:86,width:1440,height:814};
  ids.pitchWipe.selectors={'.pitch-wipe-field':field,'.wipe-ball':ball};
  ids.quizStage.selectors={'.quiz-arch':new Element('arch'),'.deal-ball':new Element('dealBall')};
  ids.gameArea.rect={left:250,top:300,width:800,height:320};
  ids.gameArea.children=Array.from({length:10},(_,i)=>new Element('card'+i,{left:250+(i%5)*160,top:300+Math.floor(i/5)*165,width:140,height:150}));
  for(const q of ['.intro-logo','.intro-mark','.intro-boot','.intro-ball','.intro-inner','.intro-print'])ids.footballIntro.selectors[q]=new Element(q,{left:0,top:0,width:360,height:360});
  let active='home';
  const styles=new Set();
  const document={head:{append:style=>styles.add(style)},createElement:()=>({textContent:'',remove(){styles.delete(this);}}),body:new Element('body'),activeElement:null,hidden:false,getElementById:id=>ids[id],querySelector:q=>q==='.page-section.active'?{id:active}:q==='.quiz-toolbar'?toolbar:q==='.topbar'?topbar:q==='#page-content-wrapper'?content:undefined,addEventListener(k,fn){events[k]=fn;},removeEventListener(k){delete events[k];}};
  document.activeElement=document.body;
  const media={matches:reduce,addEventListener(k,fn){mediaEvents[k]=fn;}};
  const sessionStorage={getItem(k){if(storageBlocked)throw Error('blocked');return storage.get(k);},setItem(k,v){if(storageBlocked)throw Error('blocked');storage.set(k,v);}};
  const window={addEventListener(k,fn){events['window:'+k]=fn;}};
  const context={document,window,Element,localStorage:sessionStorage,matchMedia:()=>media,sessionStorage,innerWidth:1440,innerHeight:900,requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout:()=>1,clearTimeout(){},console};
  vm.runInNewContext(source,context);
  const flush=async()=>{for(let i=0;i<16;i++)await Promise.resolve();};
  const finish=async()=>{animations.filter(a=>!a.done).forEach(a=>a.finish());await flush();};
  return {motion:window.FootballMotion,ids,animations,events,media,mediaEvents,document,storage,styles,context,setActive:id=>active=id,get active(){return active;},flush,finish};
}

test('rapid navigation commits only the latest destination while fully covered',async()=>{
  const f=fixture();const commits=[];
  const route=id=>f.motion.navigate(id,()=>{commits.push(id);f.setActive(id);});
  const first=route('rules'),second=route('history'),last=route('leagues');
  assert.equal(f.ids['main-content'].inert,true);
  assert.deepEqual(commits,[]);
  await f.finish();
  assert.deepEqual(commits,['leagues']);
  assert.equal(f.ids['main-content'].inert,true);
  await f.finish();
  assert.deepEqual(await Promise.all([first,second,last]),[false,false,true]);
  assert.equal(f.ids['main-content'].inert,false);
  assert.equal(f.ids.pitchWipe.hidden,true);
});

test('a new choice during reveal replaces pending choices and releases navigation lock',async()=>{
  const f=fixture();
  const route=id=>f.motion.navigate(id,()=>f.setActive(id));
  const first=route('rules');await f.finish();
  assert.equal(f.active,'rules');
  const superseded=route('game'),last=route('home');
  await f.finish();await f.finish();await f.finish();
  assert.deepEqual(await Promise.all([first,superseded,last]),[false,false,true]);
  assert.equal(f.active,'home');
  assert.equal(f.ids['main-content'].attrs['aria-busy'],undefined);
});

test('same-page navigation stays immediate',async()=>{
  const f=fixture();
  assert.equal(await f.motion.navigate('home',()=>{}),true);
  assert.equal(f.animations.length,0);
});

test('the transition fills the page below the measured top navigation at either width',async()=>{
  for (const [width,headerHeight] of [[1440,86],[390,108]]) {
    const f=fixture();
    f.context.innerWidth=width;
    f.document.querySelector('.topbar').rect={left:0,top:0,width,height:headerHeight};
    const task=f.motion.navigate('rules',()=>f.setActive('rules'));
    assert.equal(f.ids.pitchWipe.style.left,'0px');
    assert.equal(f.ids.pitchWipe.style.top,headerHeight+'px');
    assert.equal(f.ids.pitchWipe.style.width,width+'px');
    assert.equal(f.ids.pitchWipe.style.height,(900-headerHeight)+'px');
    await f.finish();await f.finish();await task;
  }
});

test('reduced motion fades on navigation without a pitch sweep',async()=>{
  const f=fixture({reduce:true});
  const navigation=f.motion.navigate('rules',()=>f.setActive('rules'));
  assert.equal(f.active,'rules');
  assert.equal(f.ids.pitchWipe.hidden,true);
  assert.equal(f.animations.length,1);
  assert.ok(f.animations[0].frames.every(frame=>frame.transform===undefined));
  await f.finish();
  assert.equal(await navigation,true);
});

test('navigation uses CSS keyframes when the native animation API is absent',async()=>{
  const f=fixture({api:false});
  const navigation=f.motion.navigate('rules',()=>f.setActive('rules'));
  assert.equal(f.ids.pitchWipe.hidden,false);
  assert.equal(f.styles.size,2);
  assert.ok([...f.styles].some(style=>style.textContent.includes('translateX(-3%)')));
  f.events['window:pagehide']();
  await f.flush();
  assert.equal(f.active,'rules');
  f.events['window:pagehide']();
  await f.flush();
  assert.equal(await navigation,true);
  assert.equal(f.styles.size,0);
});

test('initial deal uses ten actual cards, 50ms spacing, and unlocks after the last card',async()=>{
  const f=fixture();f.setActive('game');
  const task=f.motion.dealCards();
  assert.equal(f.motion.gameBusy,true);assert.equal(f.ids.gameArea.inert,true);assert.equal(f.ids.restartRound.disabled,true);
  const cards=f.animations.filter(a=>a.element.id.startsWith('card'));
  assert.equal(cards.length,10);
  assert.deepEqual(cards.map(a=>a.options.delay),Array.from({length:10},(_,i)=>350+i*50));
  assert.equal(cards.at(-1).options.delay+cards.at(-1).options.duration,1300);
  await f.finish();await task;
  assert.equal(f.motion.gameBusy,false);assert.equal(f.ids.gameArea.inert,false);assert.equal(f.ids.restartRound.disabled,false);
});

test('leaving or resizing during a deal settles cards and cancels stale cleanup',async()=>{
  const f=fixture();const old=f.motion.dealCards();
  f.motion.cancelGame();
  const next=f.motion.dealCards({short:true});
  await f.flush();
  assert.equal(f.motion.gameBusy,true);
  assert.equal(f.ids.restartRound.disabled,true);
  f.context.innerHeight=820;f.events['window:resize']();
  assert.equal(f.motion.gameBusy,true);
  f.context.innerWidth=390;f.events['window:resize']();await f.flush();await Promise.all([old,next]);
  assert.equal(f.motion.gameBusy,false);assert.equal(f.ids.gameArea.inert,false);
  assert.equal(f.ids.quizStage.classList.contains('is-dealing'),false);
});

test('restart gathers cards before a shorter redeal',async()=>{
  const f=fixture();const gathering=f.motion.collectCards();
  assert.equal(f.motion.gameBusy,true);
  assert.ok(f.animations.every(a=>a.options.duration===180));
  await f.finish();await gathering;
  const dealing=f.motion.dealCards({short:true});
  const cards=f.animations.filter(a=>!a.done&&a.element.id.startsWith('card'));
  assert.equal(Math.max(...cards.map(a=>a.options.delay+a.options.duration)),815);
  await f.finish();await dealing;assert.equal(f.motion.gameBusy,false);
});

for(const storageBlocked of [false,true])test('intro can be skipped and plays once, storage blocked='+storageBlocked,async()=>{
  const f=fixture({storageBlocked});const task=f.motion.startIntro();
  assert.equal(f.ids.footballIntro.hidden,false);assert.equal(f.ids.wrapper.inert,true);
  assert.equal(f.animations.length,5);assert.ok(f.animations.every(a=>a.options.duration===3800));
  f.motion.finishIntro();await f.flush();await task;
  assert.equal(f.ids.footballIntro.hidden,true);assert.equal(f.ids.wrapper.inert,false);
  await f.motion.startIntro();assert.equal(f.animations.length,5);
});

test('direct links skip the full-screen intro',async()=>{
  const f=fixture();f.setActive('game');await f.motion.startIntro();
  assert.equal(f.animations.length,0);
  assert.equal(f.ids.footballIntro.hidden,true);
});

test('the kicked ball keeps moving smoothly through both arcs on small and large frames',async()=>{
  for (const [width,height,logoWidth] of [[350,600,190],[1040,660,199]]) {
    const f=fixture();
    f.ids.footballIntro.selectors['.intro-print'].rect={left:0,top:0,width,height};
    f.ids.footballIntro.selectors['.intro-logo'].rect.width=logoWidth;
    const task=f.motion.startIntro();
    const flight=f.animations.find(a=>a.element.id==='.intro-ball').frames.filter(a=>a.offset>=.43&&a.offset<=.92);
    const points=flight.map(frame=>frame.transform.match(/translate\(([-\d.]+)px,([-\d.]+)px\)/).slice(1).map(Number));
    const steps=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));
    assert.ok(steps.every(step=>step>0),'no held frames inside the flight');
    assert.ok(steps.slice(1).every((step,i)=>step/steps[i]>.65&&step/steps[i]<1.2),'no abrupt speed change at an arc join');
    const vertical=points.slice(1).map((p,i)=>p[1]-points[i][1]);
    assert.ok(vertical.some(d=>d>0)&&vertical.slice(-12).some(d=>d<0),'the low second arc follows the main flight');
    assert.ok(points.every(p=>p[0]>=0&&p[0]<=Math.min(width*.29,280)*500/logoWidth+1));
    f.motion.finishIntro();await f.flush();await task;
  }
});

test('replay fades under reduced motion and plays the kick with explicit full motion',async()=>{
  const f=fixture({reduce:true});
  const first=f.motion.startIntro();
  await f.finish();await first;
  const replay=f.motion.startIntro({force:true});
  assert.equal(f.ids.footballIntro.hidden,false);
  assert.equal(f.animations.length,2);
  assert.ok(f.animations[1].frames.every(frame=>frame.transform===undefined));
  await f.finish();await replay;
  f.ids.motionMode.listeners.change({target:{value:'full'}});
  const fullReplay=f.motion.startIntro({force:true});
  assert.equal(f.animations.length,7);
  assert.ok(f.animations.some(animation=>animation.element.id==='.intro-boot'));
  await f.finish();await fullReplay;
  assert.equal(f.ids.wrapper.inert,false);
});

test('ten cards fade into their positions under reduced motion',async()=>{
  const f=fixture({reduce:true});
  const deal=f.motion.dealCards();
  const cards=f.animations.filter(a=>a.element.id.startsWith('card'));
  assert.equal(cards.length,10);
  assert.ok(cards.every(a=>a.frames.every(frame=>frame.transform===undefined)));
  assert.ok(cards[9].options.delay>cards[0].options.delay);
  await f.finish();await deal;
  assert.equal(f.ids.gameArea.inert,false);
});

test('preference changes finish in-progress animation and restore input',async()=>{
  const f=fixture();const task=f.motion.dealCards();
  f.media.matches=true;f.mediaEvents.change();await f.flush();await task;
  assert.equal(f.motion.gameBusy,false);assert.equal(f.ids.gameArea.inert,false);
});

test('a fast continue click closes after the modal entrance finishes',()=>{
  const appSource=fs.readFileSync(path.join(__dirname,'../docs/app.js'),'utf8');
  const closeSource=appSource.match(/function closeQuestionModal\(\) \{[\s\S]*?\n\}/)[0];
  const modal=new EventTarget();let shown=true,transitioning=true,closes=0;
  modal.dataset={};
  modal.classList={contains:()=>shown};
  const instance={hide(){if(!transitioning&&shown){closes++;shown=false;modal.dispatchEvent(new Event('hidden.bs.modal'));}}};
  const context={$:()=>modal,bootstrap:{Modal:{getInstance:()=>instance}}};
  vm.runInNewContext(closeSource,context);
  context.closeQuestionModal();assert.equal(closes,0);
  transitioning=false;modal.dispatchEvent(new Event('shown.bs.modal'));assert.equal(closes,1);
  // A round reset while the modal is hidden must not queue a hide for next time.
  context.closeQuestionModal();shown=true;modal.dispatchEvent(new Event('shown.bs.modal'));assert.equal(closes,1);
});

test('manual replay bypasses the once-per-visit flag',async()=>{
 const f=fixture();const first=f.motion.startIntro();f.motion.finishIntro();await f.flush();await first;
 const replay=f.motion.startIntro({force:true});assert.equal(f.ids.footballIntro.hidden,false);assert.equal(f.animations.length,10);
 f.motion.finishIntro();await f.flush();await replay;assert.equal(f.ids.wrapper.inert,false);
});
