(function (root) {
  'use strict';
  function shuffle(values, random=Math.random) {
    const result=values.slice();
    for (let i=result.length-1;i>0;i--) {
      const j=Math.floor(random()*(i+1));
      [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  }
  function sample(bank, count=10, random=Math.random) {
    if (bank.length<count || new Set(bank.map(q=>q.id)).size!==bank.length) throw new Error('Invalid question bank');
    return shuffle(bank,random).slice(0,count).map(q=>{
      const options=shuffle(q.opts.map((text,index)=>({text,correct:index===q.ans})),random);
      return {...q,opts:options.map(o=>o.text),ans:options.findIndex(o=>o.correct)};
    });
  }
  class Round {
    constructor(bank,{mode='normal',limitMs=30000,count=10,random=Math.random}={}) {
      if (!['normal','challenge'].includes(mode)) throw new Error('Invalid mode');
      this.mode=mode;
      this.limitMs=limitMs;
      this.questions=sample(bank,count,random);
      this.answers=new Map();
      this.hinted=new Set();
      this.remaining=this.questions.map(()=>limitMs);
      this.activeIndex=-1;
      this.deadline=null;
    }
    get score() { return [...this.answers].reduce((score,[i,answer])=>score+(answer===this.questions[i].ans?10:0),0); }
    get complete() { return this.answers.size===this.questions.length; }
    open(index,now) {
      if (!Number.isInteger(index) || !this.questions[index] || this.answers.has(index)) return false;
      this.pause(now);
      this.activeIndex=index;
      this.deadline=this.mode==='challenge'?now+this.remaining[index]:null;
      return true;
    }
    timeLeft(now,index=this.activeIndex) {
      if (index<0 || !this.questions[index]) return 0;
      if (this.mode!=='challenge') return Infinity;
      return Math.max(0,index===this.activeIndex && this.deadline!==null?this.deadline-now:this.remaining[index]);
    }
    pause(now) {
      const index=this.activeIndex;
      if (index<0) return null;
      const result=this.timeout(now);
      if (!result && !this.answers.has(index)) this.remaining[index]=this.timeLeft(now,index);
      this.deadline=null;
      this.activeIndex=-1;
      return result;
    }
    timeout(now) {
      const index=this.activeIndex;
      if (this.mode!=='challenge' || index<0 || this.answers.has(index) || this.timeLeft(now)>0) return null;
      return this.commit(-1,now);
    }
    answer(selected,now) {
      const index=this.activeIndex;
      if (index<0 || this.answers.has(index) || !Number.isInteger(selected) || selected<0 || selected>=this.questions[index].opts.length) return null;
      return this.timeout(now) || this.commit(selected,now);
    }
    commit(selected,now) {
      const index=this.activeIndex;
      if (index<0 || this.answers.has(index)) return null;
      this.remaining[index]=selected===-1?0:this.timeLeft(now);
      this.answers.set(index,selected);
      this.deadline=null;
      return {index,selected,correct:selected===this.questions[index].ans,timeout:selected===-1,score:this.score};
    }
    markHint(index=this.activeIndex) { if (this.questions[index]) this.hinted.add(index); }
    mistakes() { return [...this.answers.keys()].filter(i=>this.answers.get(i)!==this.questions[i].ans); }
    breakdown() {
      return ['rules','history','leagues'].map(domain=>{
        const indices=this.questions.map((q,i)=>q.domain===domain?i:-1).filter(i=>i>=0);
        return {domain,total:indices.length,correct:indices.filter(i=>this.answers.get(i)===this.questions[i].ans).length};
      });
    }
  }
  const api={shuffle,sample,Round};
  root.FootballQuizCore=api;
  if (typeof module!=='undefined' && module.exports) module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
