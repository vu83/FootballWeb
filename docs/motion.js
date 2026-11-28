'use strict';

/* Each animation owns its cleanup. Navigation keeps only the latest pending
 * destination; no timer may replace the page after a newer choice. */
window.FootballMotion = (() => {
  const byId = id => document.getElementById(id);
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const scopes = new Map();
  const introKey = 'football-intro-mucha-20261128-v3';
  const modeKey = 'football-motion-mode';
  let motionMode = 'system';
  try {
    if (localStorage.getItem(modeKey) === 'full') motionMode = 'full';
  } catch { /* The setting still works for the open page. */ }
  let nextKeyframe = 0;
  let introCleanup = null;
  let pendingNavigation = null;
  let navigating = false;
  let gameRun = 0;
  let gameBusy = false;
  let seenInMemory = false;

  const reduced = () => motionMode === 'system' && preference.matches;

  function cssAnimation(element, frames, {duration, delay=0, easing='linear'}) {
    const name = 'football-motion-' + (++nextKeyframe);
    const stylesheet = document.createElement('style');
    const keyframes = frames.map(({offset, transform, opacity, easing}, index) => {
      const percent = (offset ?? index / (frames.length - 1)) * 100;
      const movement = transform === undefined ? '' : 'transform:' + transform + ';';
      const visibility = opacity === undefined ? '' : 'opacity:' + opacity + ';';
      const timing = easing === undefined ? '' : 'animation-timing-function:' + easing + ';';
      return percent + '%{' + movement + visibility + timing + '}';
    }).join('');
    stylesheet.textContent = '@keyframes ' + name + '{' + keyframes + '}';
    document.head.append(stylesheet);
    let resolve;
    const finished = new Promise(done => { resolve = done; });
    const timeout = setTimeout(resolve, duration + delay + 34);
    const onEnd = event => {
      if (event.target === element && event.animationName === name) resolve();
    };
    element.addEventListener('animationend', onEnd);
    element.style.setProperty('animation', [name, duration+'ms', easing, delay+'ms', 'both'].join(' '), 'important');
    return {
      finished,
      finish: resolve,
      cancel() {
        clearTimeout(timeout);
        element.removeEventListener('animationend', onEnd);
        element.style.removeProperty('animation');
        stylesheet.remove();
      }
    };
  }

  function play(element, frames, options, scope) {
    if (!element) return Promise.resolve();
    let animation;
    try {
      animation = element.animate?.(frames, {...options, fill:'both'});
      if (!animation?.finished) {
        animation?.cancel();
        animation = null;
      }
    } catch { animation = null; }
    animation ??= cssAnimation(element, frames, options);
    if (!scopes.has(scope)) scopes.set(scope, new Set());
    const active = scopes.get(scope);
    active.add(animation);
    return animation.finished.catch(() => {}).finally(() => {
      active.delete(animation);
      animation.cancel();
    });
  }

  function finishScope(scope) {
    for (const animation of scopes.get(scope) || []) {
      try { animation.finish(); } catch { animation.cancel(); }
    }
  }

  function rememberIntro() {
    seenInMemory = true;
    try { sessionStorage.setItem(introKey, '1'); } catch { /* memory fallback */ }
  }

  function sawIntro() {
    if (seenInMemory) return true;
    try { return sessionStorage.getItem(introKey) === '1'; } catch { return false; }
  }

  function finishIntro() { introCleanup?.(); }

  function kickFrames(travel, rise) {
    // Connected cubic arcs share tangents. Resampling by distance avoids the
    // speed jumps caused by giving every control point its own CSS easing.
    const arcs = [
      [[0,0],[.16,-.86],[.39,-1.15],[.58,-.72]],
      [[.58,-.72],[.77,-.29],[.76,-.02],[.84,-.08]],
      [[.84,-.08],[.92,-.14],[.93,-.55],[1,-.44]]
    ];
    const samples = [{x:0,y:0,distance:0}];
    let distance = 0;
    for (const arc of arcs) {
      for (let i=1; i<=80; i++) {
        const t=i/80, u=1-t;
        const weights=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];
        const x=arc.reduce((sum,p,j)=>sum+p[0]*weights[j],0)*travel;
        const y=arc.reduce((sum,p,j)=>sum+p[1]*weights[j],0)*rise;
        const previous=samples.at(-1);
        distance+=Math.hypot(x-previous.x,y-previous.y);
        samples.push({x,y,distance});
      }
    }
    const frames = [
      {transform:'translate(0px,0px) rotate(0deg) scale(1)',opacity:1,offset:0},
      {transform:'translate(0px,0px) rotate(0deg) scale(1)',opacity:1,offset:.43}
    ];
    let index=1;
    for (let i=1; i<=96; i++) {
      const t=i/96;
      const travelled=distance*(1-Math.pow(1-t,1.12));
      while (index<samples.length-1 && samples[index].distance<travelled) index++;
      const a=samples[index-1], b=samples[index];
      const between=(travelled-a.distance)/Math.max(.001,b.distance-a.distance);
      const x=a.x+(b.x-a.x)*between, y=a.y+(b.y-a.y)*between;
      const rotation=travelled/68.4*180/Math.PI;
      frames.push({
        transform:`translate(${x.toFixed(3)}px,${y.toFixed(3)}px) rotate(${rotation.toFixed(3)}deg) scale(${(1-.12*t).toFixed(4)})`,
        opacity:t<.82?1:Math.max(0,(1-t)/.18),
        offset:.43+t*.49
      });
    }
    frames.push({...frames.at(-1),offset:1});
    return frames;
  }

  async function startIntro({force=false}={}) {
    const intro = byId('footballIntro');
    if (!intro || document.querySelector('.page-section.active')?.id !== 'home') return;
    if ((!force && sawIntro()) || introCleanup) return;
    if (document.hidden) {
      document.addEventListener('visibilitychange', () => startIntro({force}), {once:true});
      return;
    }
    const gentle = reduced();
    rememberIntro();
    const wrapper = byId('wrapper');
    const previousFocus = document.activeElement;
    const wasInert = wrapper.inert;
    const previousTopButtonInert = byId('backToTopBtn').inert;
    wrapper.inert = true;
    byId('backToTopBtn').inert = true;
    intro.hidden = false;
    document.body.classList.add('intro-playing');
    const skip = byId('skipIntro');
    skip.focus({preventScroll:true});
    const onKey = event => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); finishIntro(); }
      if (event.key === 'Tab') { event.preventDefault(); skip.focus({preventScroll:true}); }
    };
    const watchdog = setTimeout(finishIntro, 4700);
    const cleanup = () => {
      if (introCleanup !== cleanup) return;
      introCleanup = null;
      clearTimeout(watchdog);
      finishScope('intro');
      const restoreFocus = intro.contains(document.activeElement);
      intro.hidden = true;
      document.body.classList.remove('intro-playing');
      wrapper.inert = wasInert;
      byId('backToTopBtn').inert = previousTopButtonInert;
      document.removeEventListener('keydown', onKey, true);
      skip.removeEventListener('click', finishIntro);
      if (restoreFocus) {
        const focusTarget = previousFocus && previousFocus !== document.body ? previousFocus : byId('main-content');
        focusTarget?.focus({preventScroll:true});
      }
    };
    introCleanup = cleanup;
    document.addEventListener('keydown', onKey, true);
    skip.addEventListener('click', finishIntro);
    if (gentle) {
      await play(intro, [
        {opacity:0,offset:0},{opacity:1,offset:.22},
        {opacity:1,offset:.78},{opacity:0,offset:1}
      ], {duration:1250,easing:'ease-in-out'}, 'intro');
      cleanup();
      return;
    }
    const duration = 3800;
    const logo = intro.querySelector('.intro-logo');
    const print = intro.querySelector('.intro-print');
    const logoWidth = logo.getBoundingClientRect().width;
    const printBounds = print?.getBoundingClientRect();
    const printWidth = printBounds?.width ?? innerWidth;
    const logoUnits = logo.viewBox?.baseVal?.width || 500;
    const travel = Math.round(Math.min(printWidth * .29, 280) * logoUnits / Math.max(1,logoWidth));
    const rise = Math.min((printBounds?.height ?? innerHeight)*.22,printWidth*.16,120)*logoUnits/Math.max(1,logoWidth);
    const easeOut = 'cubic-bezier(.22,.63,.36,1)';
    await Promise.all([
      play(intro, [
        {opacity:1,offset:0},{opacity:1,offset:.78},{opacity:0,offset:1}
      ], {duration,easing:'ease-in-out'}, 'intro'),
      play(print, [
        {opacity:.35,transform:'scale(.975)',offset:0},
        {opacity:1,transform:'scale(1)',offset:.21},
        {opacity:1,transform:'scale(1)',offset:1}
      ], {duration,easing:easeOut}, 'intro'),
      play(intro.querySelector('.intro-mark'), [
        {opacity:0,transform:'translateY(16px)',offset:0},
        {opacity:1,transform:'translateY(0)',offset:.16},
        {opacity:1,transform:'translateY(0)',offset:1}
      ], {duration,easing:'linear'}, 'intro'),
      play(intro.querySelector('.intro-boot'), [
        {transform:'rotate(0deg)',offset:0},
        {transform:'rotate(0deg)',offset:.18,easing:'ease-in-out'},
        {transform:'rotate(-14deg)',offset:.32,easing:'cubic-bezier(.58,0,.68,1)'},
        {transform:'rotate(22deg)',offset:.44,easing:easeOut},
        {transform:'rotate(9deg)',offset:.57,easing:'ease-out'},
        {transform:'rotate(0deg)',offset:.71},
        {transform:'rotate(0deg)',offset:1}
      ], {duration}, 'intro'),
      play(intro.querySelector('.intro-ball'), kickFrames(travel,rise), {duration,easing:'linear'}, 'intro')
    ]);
    cleanup();
  }

  function updateWipeBounds() {
    const wipe = byId('pitchWipe');
    const content = byId('page-content-wrapper').getBoundingClientRect();
    const topbar = document.querySelector('.topbar').getBoundingClientRect();
    const left = Math.max(0, content.left);
    const top = Math.max(0, topbar.bottom);
    Object.assign(wipe.style, {left:`${left}px`,top:`${top}px`,width:`${Math.max(0,innerWidth-left)}px`,height:`${Math.max(0,innerHeight-top)}px`});
  }

  function navigate(id, commit, {immediate=false}={}) {
    finishIntro();
    const current = document.querySelector('.page-section.active')?.id;
    if (!navigating && (immediate || current === id)) {
      if (id !== 'game') cancelGame();
      commit();
      return Promise.resolve(true);
    }
    return new Promise(resolve => {
      if (pendingNavigation) pendingNavigation.resolve(false);
      pendingNavigation = {id,commit,resolve};
      if (!navigating) drainNavigation();
    });
  }

  async function drainNavigation() {
    navigating = true;
    const main = byId('main-content');
    const wipe = byId('pitchWipe');
    const field = wipe.querySelector('.pitch-wipe-field');
    const ball = wipe.querySelector('.wipe-ball');
    const wasInert = main.inert;
    main.inert = true;
    main.setAttribute('aria-busy','true');
    let boundsFrame;
    const followBounds = () => { updateWipeBounds(); boundsFrame=requestAnimationFrame(followBounds); };
    followBounds();
    try {
      while (pendingNavigation) {
        const gentle = reduced();
        if (gentle) {
          const request = pendingNavigation;
          pendingNavigation = null;
          if (request.id !== 'game') cancelGame();
          try {
            request.commit();
            await play(main,[{opacity:.35},{opacity:1}],{duration:300,easing:'ease-out'},'navigation');
            request.resolve(!pendingNavigation);
          } catch (error) { request.resolve(false); console.error(error); }
          continue;
        }
        const enteringGame = pendingNavigation.id === 'game';
        const cover = enteringGame ? 680 : 560;
        const reveal = enteringGame ? 650 : 590;
        wipe.classList.toggle('pitch-wipe--game', enteringGame);
        wipe.hidden = false;
        const width = wipe.getBoundingClientRect().width;
        const ballSize = ball.getBoundingClientRect().width;
        const arc = Math.min(120, Math.max(32, width * .09));
        const rolling = enteringGame ? Promise.resolve() : play(ball, [
          {transform:`translate(${-ballSize}px, ${arc*.5}px) rotate(-60deg)`,opacity:0,offset:0},
          {transform:`translate(${width*.18}px, ${-arc*.48}px) rotate(28deg)`,opacity:1,offset:.25},
          {transform:`translate(${width*.58}px, ${-arc}px) rotate(155deg)`,opacity:1,offset:.55},
          {transform:`translate(${width-ballSize*1.2}px, ${-arc*.34}px) rotate(248deg)`,opacity:1,offset:.81},
          {transform:`translate(${width+ballSize*.25}px, ${arc*.12}px) rotate(315deg)`,opacity:0,offset:1}
        ], {duration:cover+reveal,easing:'cubic-bezier(.37,.07,.5,1)'}, 'navigation');
        await play(field,[
          {opacity:0,transform:enteringGame?'scale(.94)':'translateX(-3%) scale(1.07)'},
          {opacity:1,transform:'translateX(0) scale(1)'}
        ],{duration:cover,easing:'cubic-bezier(.45,0,.24,1)'},'navigation');
        // Keep the illustration opaque while changing pages, then dissolve it in place.
        field.style.opacity='1';
        const request = pendingNavigation;
        pendingNavigation = null;
        if (request.id !== 'game') cancelGame();
        try {
          request.commit();
          await Promise.all([
            rolling,
            play(field,[
              {opacity:1,transform:'scale(1)'},
              {opacity:.9,transform:'scale(1.005)',offset:.26},
              {opacity:0,transform:'scale(1.025)',offset:1}
            ],{duration:reveal,easing:'cubic-bezier(.42,0,.38,1)'},'navigation')
          ]);
          request.resolve(!pendingNavigation);
        } catch (error) { request.resolve(false); console.error(error); }
        field.style.opacity='';
        wipe.hidden = true;
      }
    } finally {
      cancelAnimationFrame(boundsFrame);
      wipe.hidden = true;
      main.inert = wasInert;
      main.removeAttribute('aria-busy');
      navigating = false;
    }
  }

  function cancelGame() {
    gameRun++;
    finishScope('game');
    clearAnswer();
    finishScope('celebration');
    gameBusy = false;
    const stage = byId('quizStage');
    stage?.classList.remove('is-preparing','is-dealing');
    byId('game')?.classList.remove('game-preparing');
    if (byId('gameArea')) byId('gameArea').inert = false;
    byId('gameArea')?.removeAttribute('aria-busy');
    document.querySelector('.quiz-toolbar')?.removeAttribute('aria-busy');
    const restart = byId('restartRound');
    if (restart) restart.disabled = false;
  }

  function lockGame() {
    gameBusy = true;
    byId('gameArea').inert = true;
    byId('gameArea').setAttribute('aria-busy','true');
    document.querySelector('.quiz-toolbar').setAttribute('aria-busy','true');
    byId('restartRound').disabled = true;
  }

  async function collectCards() {
    cancelGame();
    lockGame();
    const area = byId('gameArea');
    if (reduced()) {
      await play(area,[{opacity:1},{opacity:0}],{duration:180,easing:'ease-in'},'game');
      return;
    }
    const bounds = area.getBoundingClientRect();
    const centerX = bounds.left + bounds.width/2;
    const centerY = bounds.top + Math.min(bounds.height/2,180);
    await Promise.all([...area.children].map(card => {
      const rect = card.getBoundingClientRect();
      return play(card,[
        {transform:'translate(0,0) scale(1)',opacity:1},
        {transform:`translate(${centerX-rect.left-rect.width/2}px,${centerY-rect.top-rect.height/2}px) scale(.82)`,opacity:0}
      ],{duration:180,easing:'ease-in'},'game');
    }));
  }

  async function dealCards({short=false}={}) {
    cancelGame();
    const stage = byId('quizStage');
    const gentle = reduced();
    const run = gameRun;
    lockGame();
    stage.classList.add('is-dealing');
    const area = byId('gameArea');
    const bounds = area.getBoundingClientRect();
    const centerX = bounds.left + bounds.width/2;
    const centerY = bounds.top + Math.min(bounds.height/2,Math.max(90,(innerHeight-bounds.top)/2));
    const lead = short ? 100 : 350;
    const interval = short ? 35 : 50;
    const cardDuration = short ? 400 : 500;
    const tasks = [...area.children].map((card,index) => {
      if (gentle) {
        return play(card,[{opacity:0},{opacity:1}],{
          duration:320,delay:80+index*35,easing:'ease-out'
        },'game');
      }
      const rect = card.getBoundingClientRect();
      const dx = centerX-rect.left-rect.width/2;
      const dy = centerY-rect.top-rect.height/2;
      const angle = (index-4.5)*2.1;
      return play(card,[
        {transform:`translate(${dx}px,${dy}px) rotate(${angle}deg) scale(.87)`,opacity:0,offset:0},
        {transform:`translate(${dx}px,${dy}px) rotate(${angle}deg) scale(.87)`,opacity:1,offset:.08},
        {transform:'translate(0px,-4px) rotate(-1deg) scale(1.015)',opacity:1,offset:.84},
        {transform:'translate(0px,0px) rotate(0deg) scale(1)',opacity:1,offset:1}
      ],{duration:cardDuration,delay:lead+index*interval,easing:'cubic-bezier(.2,.7,.25,1)'},'game');
    });
    const fade = [{opacity:0},{opacity:1}];
    tasks.push(play(stage.querySelector('.quiz-arch'),gentle ? fade : [
      {transform:'scaleX(.3)',opacity:0},{transform:'scaleX(1)',opacity:1}
    ],{duration:short?200:300,easing:'ease-out'},'game'));
    tasks.push(play(stage.querySelector('.deal-ball'),gentle ? fade : [
      {transform:'translateX(-150px) rotate(-260deg)',opacity:0},
      {transform:'translateX(0px) rotate(0deg)',opacity:1}
    ],{duration:short?240:300,easing:'ease-out'},'game'));
    tasks.push(play(document.querySelector('.quiz-toolbar'),gentle ? fade : [
      {transform:'translateY(-16px)',opacity:0},{transform:'translateY(0px)',opacity:1}
    ],{duration:300,delay:short?0:200,easing:'ease-out'},'game'));
    stage.classList.remove('is-preparing');
    await Promise.all(tasks);
    if (run === gameRun) {
      cancelGame();
      byId('motionStatus').textContent='十張題卡已就位，可以抽題了。';
    }
  }

  function returnToGame() {
    cancelGame();
    return play(byId('quizStage'),[{opacity:.4},{opacity:1}],{duration:180,easing:'ease-out'},'game');
  }

  function clearAnswer() {
    finishScope('answer');
    const feedback = byId('answerMotion');
    if (feedback) feedback.hidden = true;
  }

  function showAnswer(correct) {
    clearAnswer();
    const feedback = byId('answerMotion');
    feedback.dataset.outcome = correct ? 'goal' : 'miss';
    feedback.hidden = false;
    const icon = feedback.querySelector('.answer-motion-icon');
    icon.classList.toggle('fa-check', correct);
    icon.classList.toggle('fa-rotate-left', !correct);
    const ball = feedback.querySelector('.answer-motion-ball');
    const goal = feedback.querySelector('.answer-motion-goal');
    const width = feedback.getBoundingClientRect().width;
    const gentle = reduced();
    const fade = [{opacity:0},{opacity:1}];
    const trajectory = correct ? [
      {transform:`translateX(${-width*.49}px) rotate(-130deg)`,opacity:0,offset:0},
      {transform:`translate(${-width*.23}px,-6px) rotate(-60deg)`,opacity:1,offset:.42},
      {transform:`translateX(${width*.045}px) rotate(8deg)`,opacity:1,offset:.81},
      {transform:'translateX(0) rotate(0deg)',opacity:1,offset:1}
    ] : [
      {transform:`translateX(${-width*.29}px) rotate(-135deg)`,opacity:0,offset:0},
      {transform:`translate(${width*.20}px,-6px) rotate(82deg)`,opacity:1,offset:.56},
      {transform:`translate(${width*.09}px,4px) rotate(48deg)`,opacity:1,offset:.78},
      {transform:'translateX(0) rotate(0deg)',opacity:1,offset:1}
    ];
    play(ball,gentle ? fade : trajectory,{duration:gentle?300:860,easing:'ease-out'},'answer');
    if (correct && !gentle) {
      play(goal,[{transform:'scaleX(1)'},{transform:'scaleX(.9)'},{transform:'scaleX(1)'}],
        {duration:330,delay:575,easing:'ease-out'},'answer');
    }
    play(icon,fade,{duration:280,delay:gentle?90:570,easing:'ease-out'},'answer');
  }

  function celebrate(award) {
    if (!award) return;
    finishScope('celebration');
    const gentle = reduced();
    play(award.querySelector('.quiz-award-icon'),gentle ? [{opacity:0},{opacity:1}] : [
      {opacity:0,transform:'translateY(16px) scale(.8)'},
      {opacity:1,transform:'translateY(-3px) scale(1.045)',offset:.7},
      {opacity:1,transform:'translateY(0) scale(1)'}
    ],{duration:gentle?330:870,easing:'cubic-bezier(.2,.62,.3,1)'},'celebration');
    if (gentle) return;
    const drift = Math.min(290,award.getBoundingClientRect().width*.44);
    award.querySelectorAll('.quiz-award-petals span').forEach((petal,index) => {
      const direction = index % 2 ? 1 : -1;
      const x = direction * drift * (.34 + Math.floor(index/2)*.12);
      const y = -35 - (index % 4)*12;
      play(petal,[
        {opacity:0,transform:'translate(0,0) rotate(0deg)',offset:0},
        {opacity:.95,transform:`translate(${x*.57}px,${y}px) rotate(${direction*60}deg)`,offset:.42},
        {opacity:0,transform:`translate(${x}px,52px) rotate(${direction*175}deg)`,offset:1}
      ],{duration:1080,delay:100+index*25,easing:'ease-out'},'celebration');
    });
  }

  function resetRunningAnimations() {
    finishIntro();
    finishScope('navigation');
    cancelGame();
  }
  function updateMotionControl() {
    const control = byId('motionMode');
    if (!control) return;
    control.value = motionMode;
    control.options[0].textContent = preference.matches ? '跟隨系統（柔和淡入）' : '跟隨系統';
  }
  byId('motionMode')?.addEventListener('change', event => {
    motionMode = event.target.value === 'full' ? 'full' : 'system';
    try { localStorage.setItem(modeKey, motionMode); } catch { /* Keep the in-page value. */ }
    resetRunningAnimations();
  });
  updateMotionControl();
  const onPreferenceChange = () => {
    updateMotionControl();
    if (motionMode === 'system') resetRunningAnimations();
  };
  if (preference.addEventListener) preference.addEventListener('change', onPreferenceChange);
  else preference.addListener?.(onPreferenceChange);
  window.addEventListener('pagehide', resetRunningAnimations);
  let viewportWidth = innerWidth;
  window.addEventListener('resize', () => {
    // The address bar can change the viewport height during mobile scrolling.
    if (innerWidth === viewportWidth) return;
    viewportWidth = innerWidth;
    cancelGame();
  });

  return {startIntro,finishIntro,navigate,collectCards,dealCards,returnToGame,cancelGame,clearAnswer,showAnswer,celebrate,reduced,get gameBusy(){return gameBusy;}};
})();
