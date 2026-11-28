const test=require('node:test');
const assert=require('node:assert/strict');
const bank=require('../docs/quiz-data.js');
const {Round,sample}=require('../docs/quiz-core.js');
function seeded(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
test('the complete bank meets the agreed scope, difficulty and diagram counts',()=>{
  assert.equal(bank.length,50);
  assert.equal(new Set(bank.map(q=>q.id)).size,50);
  assert.equal(new Set(bank.map(q=>q.q)).size,50);
  assert.deepEqual(bank.reduce((out,q)=>(out[q.domain]=(out[q.domain]||0)+1,out),{}),{rules:25,history:15,leagues:10});
  assert.deepEqual(bank.reduce((out,q)=>(out[q.difficulty]=(out[q.difficulty]||0)+1,out),{}),{easy:30,medium:15,hard:5});
  assert.equal(bank.filter(q=>q.diagram).length,8);
  for(const q of bank){
    assert.equal(q.opts.length,3);assert.equal(new Set(q.opts).size,3);
    assert.ok(Number.isInteger(q.ans)&&q.ans>=0&&q.ans<3);
    assert.ok(q.q&&q.explain&&q.hint&&q.site.page&&q.checked);
    if(q.source)assert.equal(new URL(q.source).protocol,'https:');
  }
});
test('sampling has no per-round repeats, reaches the full bank and varies category counts',()=>{
  const random=seeded(27),seen=new Set(),ruleCounts=new Set(),answerSlots=new Set();
  for(let n=0;n<300;n++){
    const questions=sample(bank,10,random);
    assert.equal(questions.length,10);assert.equal(new Set(questions.map(q=>q.id)).size,10);
    questions.forEach(q=>{seen.add(q.id);answerSlots.add(q.ans);const original=bank.find(item=>item.id===q.id);assert.equal(q.opts[q.ans],original.opts[original.ans]);});
    ruleCounts.add(questions.filter(q=>q.domain==='rules').length);
  }
  assert.equal(seen.size,50);assert.equal(answerSlots.size,3);assert.ok(ruleCounts.size>3);
});
test('every diagram and review destination exists in the current website',()=>{
  const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
  const read=file=>fs.readFileSync(path.join(__dirname,'../docs',file),'utf8');
  const data=vm.runInNewContext(read('data.js')+';({positionData,historyData})');
  const pitch=vm.runInNewContext(read('pitch-data.js')+';pitchKnowledge');
  const diagrams=vm.createContext({});vm.runInContext(read('quiz-diagrams.js'),diagrams);
  const html=read('index.html');
  for(const q of bank){
    if(q.diagram)assert.ok(diagrams.FootballQuizDiagrams.names.includes(q.diagram),q.id+' diagram');
    if(q.site.page==='history')assert.ok(data.historyData[q.site.era]?.events.some(e=>e.year===q.site.year),q.id+' year');
    if(q.site.position)assert.ok(data.positionData[q.site.position],q.id+' position');
    if(q.site.zone)assert.ok(pitch[q.site.zone],q.id+' pitch zone');
    if(q.site.tab)assert.ok(html.includes('id="'+q.site.tab+'"'),q.id+' league tab');
  }
});
test('sampling does not mutate the authored choices',()=>{
  const original=JSON.stringify(bank);sample(bank,10,seeded(19));assert.equal(JSON.stringify(bank),original);
});
test('every answer cites supplied narration or an existing website lesson',()=>{
  const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
  const read=file=>fs.readFileSync(path.join(__dirname,'../docs',file),'utf8');
  const data=vm.runInNewContext(read('data.js')+';({positionData,historyData})');
  const pitch=vm.runInNewContext(read('pitch-data.js')+';pitchKnowledge');
  const notes=Object.fromEntries(vm.runInNewContext('('+read('app.js').match(/const notes=(\[.*?\]);/s)[1]+')'));
  const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../notes/quiz-script-sources.json'),'utf8'));
  const plain=s=>s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
  for(const q of bank){
    for(const evidence of [q.evidence,...q.alsoEvidence]){
      assert.ok(evidence?.location&&evidence.quote,q.id+' missing lesson evidence');
      if(evidence.kind==='script'){
        const original=catalog.sources.find(s=>s.key===evidence.key);
        assert.ok(original,q.id+' missing narration record');
        assert.equal(original.quote,evidence.quote,q.id+' narration quote changed');
        assert.equal(original.time,evidence.time);
        assert.equal(original.videoId,evidence.videoId);
        assert.match(evidence.time,/^\d{2}-\d{2}s$/);
        assert.ok(read('index.html').includes("'"+evidence.videoId+"'"),q.id+' clip missing from website');
        continue;
      }
      assert.equal(evidence.kind,'site',q.id+' unsupported evidence kind');
      assert.ok(['docs/data.js','docs/pitch-data.js','docs/app.js','docs/index.html'].includes(evidence.file),q.id+' evidence must precede the quiz');
      const site=evidence.lesson;let text;
      if(site.page==='history')text=data.historyData[site.era].events.find(e=>e.year===site.year).desc;
      else if(site.position)text=data.positionData[site.position].desc;
      else if(site.zone)text=pitch[site.zone].desc;
      else if(site.note)text=notes[site.note];
      else if(site.tab)text=read('index.html').split('id="'+site.tab+'" role="tabpanel">')[1].split('</button>')[0];
      assert.ok(plain(text||'').includes(plain(evidence.quote)),q.id+' evidence missing from the linked lesson');
    }
    if(q.site.videoId){
      assert.match(q.site.videoId,/^[\w-]{11}$/);
      assert.ok(read('index.html').includes("openVideoModal('"+q.site.videoTitle+"', '"+q.site.videoId+"')"),q.id+' clip title mismatch');
    }
  }
});
test('the question sources cover all seventeen complete rule scripts and six league scripts',()=>{
  const rules=new Set(),leagues=new Set();
  for(const q of bank)for(const e of [q.evidence,...q.alsoEvidence])if(e.kind==='script'){
    (e.file==='足球規則腳本.docx'?rules:leagues).add(e.section);
  }
  assert.deepEqual([...rules].sort((a,b)=>a-b),Array.from({length:17},(_,i)=>i+1));
  assert.deepEqual([...leagues].sort((a,b)=>a-b),[1,2,3,4,5,6]);
});
test('the browser receives the same bank used by the game',()=>{
  const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
  const context=vm.createContext({window:{}});
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../docs/quiz-data.js'),'utf8'),context);
  assert.equal(context.window.FootballQuizData.length,50);
  assert.equal(context.window.FootballQuizData[0].id,bank[0].id);
});
test('normal mode never times out and first answers alone determine the score',()=>{
  const round=new Round(bank,{random:seeded(17)});
  round.open(0,0);assert.equal(round.timeLeft(100000),Infinity);
  assert.equal(round.timeout(100000),null);
  const correct=round.questions[0].ans;
  assert.equal(round.answer(correct,100000).correct,true);assert.equal(round.score,10);
  assert.equal(round.answer(correct,100001),null);assert.equal(round.score,10);
});
test('a wrong answer cannot be changed into a scored correct answer',()=>{
  const round=new Round(bank);round.open(0,0);
  const wrong=(round.questions[0].ans+1)%3;
  assert.equal(round.answer(wrong,10).correct,false);
  assert.equal(round.answer(round.questions[0].ans,20),null);
  assert.equal(round.score,0);assert.deepEqual(round.mistakes(),[0]);
  assert.equal(round.open(0,30),false);
});
test('the third choice is supported and invalid indices are rejected',()=>{
  const round=new Round(bank);round.open(0,0);
  for(const invalid of [-1,3,NaN,1.5,'1'])assert.equal(round.answer(invalid,5),null);
  assert.ok(round.answer(2,6));assert.equal(round.answers.get(0),2);
});
test('challenge timers retain the remainder when cards are closed and reopened',()=>{
  const round=new Round(bank,{mode:'challenge'});round.open(0,1000);
  assert.equal(round.timeLeft(6000),25000);
  round.pause(6000);assert.equal(round.activeIndex,-1);assert.equal(round.timeLeft(900000,0),25000);
  round.open(0,900000);assert.equal(round.timeLeft(905000),20000);
});
test('an answer at the deadline times out even if the interval callback was delayed',()=>{
  const round=new Round(bank,{mode:'challenge'});round.open(0,0);
  const result=round.answer(round.questions[0].ans,30000);
  assert.equal(result.timeout,true);assert.equal(round.answers.get(0),-1);assert.equal(round.score,0);
  assert.equal(round.timeout(50000),null);assert.equal(round.answers.size,1);
});
test('a final click before the deadline is valid, and explanation time is free',()=>{
  const round=new Round(bank,{mode:'challenge'});round.open(0,0);
  assert.equal(round.answer(round.questions[0].ans,29999).correct,true);
  assert.equal(round.timeout(999999),null);assert.equal(round.score,10);
});
test('closing at expiry records the timeout without a repeated score event',()=>{
  const round=new Round(bank,{mode:'challenge'});round.open(0,0);
  assert.equal(round.pause(31000).timeout,true);assert.equal(round.answers.size,1);
  assert.equal(round.pause(32000),null);assert.equal(round.open(0,40000),false);
});
test('hint viewing never awards points or replaces an answer',()=>{
  const round=new Round(bank);round.open(0,0);round.markHint();round.markHint();
  assert.equal(round.hinted.size,1);assert.equal(round.answers.size,0);assert.equal(round.score,0);
  round.answer(round.questions[0].ans,100);assert.equal(round.score,10);
});
test('ten correct answers complete a 100 point round and report actual denominators',()=>{
  const round=new Round(bank,{random:seeded(75)});
  for(let i=0;i<10;i++){round.open(i,i*100);round.answer(round.questions[i].ans,i*100+1);}
  assert.equal(round.complete,true);assert.equal(round.score,100);assert.deepEqual(round.mistakes(),[]);
  const rows=round.breakdown();assert.equal(rows.reduce((n,r)=>n+r.total,0),10);assert.equal(rows.reduce((n,r)=>n+r.correct,0),10);
});
test('new rounds cannot inherit the previous round clock, hint or answers',()=>{
  const first=new Round(bank,{mode:'challenge'});first.open(0,0);first.markHint();first.answer(first.questions[0].ans,1);
  const second=new Round(bank,{mode:'normal'});
  assert.equal(second.answers.size,0);assert.equal(second.hinted.size,0);assert.equal(second.activeIndex,-1);assert.equal(second.deadline,null);assert.equal(second.score,0);
});
