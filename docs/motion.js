'use strict';

/* Each animation owns its cleanup. Navigation keeps only the latest pending
 * destination; no timer may replace the page after a newer choice. */
window.FootballMotion = (() => {
  const byId = id => document.getElementById(id);
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const scopes = new Map();
  const introKey = 'football-intro-mucha-20261128-v1';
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
    const keyframes = frames.map(({offset, transform, opacity}, index) => {
      const percent = (offset ?? index / (frames.length - 1)) * 100;
      const movement = transform === undefined ? '' : 'transform:' + transform + ';';
      const visibility = opacity === undefined ? '' : 'opacity:' + opacity + ';';
      return percent + '%{' + movement + visibility + '}';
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
    const watchdog = setTimeout(finishIntro, 3000);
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
    const duration = 2300;
    const logo = intro.querySelector('.intro-logo');
    const logoUnits = logo.viewBox?.baseVal?.width || 980;
    const exit = Math.round((innerWidth / 2 + 280) * logoUnits / logo.getBoundingClientRect().width);
    await Promise.all([
      play(intro.querySelector('.intro-mark'), [
        {opacity:0,transform:'translateY(10px)',offset:0},
        {opacity:1,transform:'translateY(0)',offset:.13},
        {opacity:1,transform:'translateY(0)',offset:1}
      ], {duration,easing:'ease-out'}, 'intro'),
      play(intro.querySelector('.intro-boot'), [
        {transform:'rotate(0deg)',offset:0},
        {transform:'rotate(0deg)',offset:.18},
        {transform:'rotate(-15deg)',offset:.29},
        {transform:'rotate(18deg)',offset:.43},
        {transform:'rotate(25deg)',offset:.49},
        {transform:'rotate(0deg)',offset:.68},
        {transform:'rotate(0deg)',offset:1}
      ], {duration,easing:'ease-in-out'}, 'intro'),
      play(intro.querySelector('.intro-ball'), [
        {transform:'translate(0px,0px) rotate(0deg)',opacity:1,offset:0},
        {transform:'translate(0px,0px) rotate(0deg)',opacity:1,offset:.43},
        {transform:`translate(${exit*.12}px,-60px) rotate(95deg)`,opacity:1,offset:.53},
        {transform:`translate(${exit*.46}px,-100px) rotate(340deg)`,opacity:1,offset:.66},
        {transform:`translate(${exit}px,-70px) rotate(760deg)`,opacity:1,offset:.82},
        {transform:`translate(${exit}px,-70px) rotate(760deg)`,opacity:0,offset:1}
      ], {duration,easing:'linear'}, 'intro'),
      play(intro.querySelector('.intro-inner'), [
        {opacity:1,offset:0},{opacity:1,offset:.7},{opacity:0,offset:.73},{opacity:0,offset:1}
      ], {duration}, 'intro'),
      play(intro.querySelector('.intro-turf'), [
        {transform:'translateX(-101%)',offset:0},
        {transform:'translateX(-101%)',offset:.48},
        {transform:'translateX(0)',offset:.7},
        {transform:'translateX(0)',offset:.76},
        {transform:'translateX(101%)',offset:1}
      ], {duration,easing:'cubic-bezier(.65,0,.35,1)'}, 'intro')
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
        wipe.hidden = false;
        const width = wipe.getBoundingClientRect().width;
        const ballSize = ball.getBoundingClientRect().width;
        await Promise.all([
          play(field,[{transform:'translateX(-101%)'},{transform:'translateX(0)'}],{duration:280,easing:'cubic-bezier(.65,0,.35,1)'},'navigation'),
          play(ball,[{transform:`translateX(${-ballSize-100}px) rotate(-150deg)`,opacity:0},{transform:`translateX(${width-ballSize*.2}px) rotate(230deg)`,opacity:1}],{duration:280,easing:'cubic-bezier(.65,0,.35,1)'},'navigation')
        ]);
        // The field's underlying style stays closed between its two animations.
        field.style.transform='translateX(0)';
        const request = pendingNavigation;
        pendingNavigation = null;
        if (request.id !== 'game') cancelGame();
        try {
          request.commit();
          await Promise.all([
            play(field,[{transform:'translateX(0)'},{transform:'translateX(101%)'}],{duration:320,easing:'cubic-bezier(.65,0,.35,1)'},'navigation'),
            play(ball,[{transform:`translateX(${width-ballSize*.2}px) rotate(230deg)`,opacity:1},{transform:`translateX(${width+100}px) rotate(500deg)`,opacity:0}],{duration:280,easing:'ease-out'},'navigation')
          ]);
          request.resolve(!pendingNavigation);
        } catch (error) { request.resolve(false); console.error(error); }
        field.style.transform='';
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

  return {startIntro,finishIntro,navigate,collectCards,dealCards,returnToGame,cancelGame,reduced,get gameBusy(){return gameBusy;}};
})();
