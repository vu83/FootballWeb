const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../docs/quiz-game.js'),'utf8');
const route=source.match(/  function goToSite\(site\)\{[\s\S]*?\n  \}/)[0];
function fixture(){
 const calls=[],tab={id:'league-tab'};let pending;
 const root={showPage(page,update,options){calls.push(['page',page,update]);pending=options;return Promise.resolve();},openVideoModal(title,id){calls.push(['video',title,id]);}};
 const context=vm.createContext({root,document:{querySelector(){return tab;}},bootstrap:{Tab:{getOrCreateInstance(element){assert.equal(element,tab);return{show(){calls.push(['tab']);}};}}}});
 vm.runInContext(route+';this.navigate=goToSite;',context);
 return{context,calls,finish(){pending.afterTransition();}};
}
test('a rule clip opens after the question closes and page transition completes',async()=>{
 const f=fixture();await f.context.navigate({page:'rules',videoTitle:'13. 自由球',videoId:'Zl8kivUPk8E'});
 assert.deepEqual(f.calls,[['page','rules',true]]);
 f.finish();assert.deepEqual(f.calls.at(-1),['video','13. 自由球','Zl8kivUPk8E']);
});
test('a league clip selects its league tab before opening the player',async()=>{
 const f=fixture();await f.context.navigate({page:'leagues',tab:'seriea',videoTitle:'義甲介紹',videoId:'ykQ1CmBEgk0'});
 f.finish();assert.deepEqual(f.calls,[['page','leagues',true],['tab'],['video','義甲介紹','ykQ1CmBEgk0']]);
});
