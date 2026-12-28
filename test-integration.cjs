const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const ctx=vm.createContext({console,Date,Math,Number,JSON,Set,Map,Object,Array,String,URL,
  hzTypes:{flag:'Goal',milestone:'Milestone',normal:'Commitment',cloud:'Deadline',footstep:'Log'},hzEvents:{},
  state:{profile:{dailyGoalHours:5,examSchedule:[{subject:'ENT',date:'2027-01-03'}],emergencyOffDays:[]},logs:[{date:'2026-12-29',duration:60,subject:'ENT',topic:'Old'}],syllabus:[{subject:'ENT',topic:'Weak',mastery:20,pyqCount:9},{subject:'MEDICINE',topic:'Known',mastery:95,pyqCount:1}]},
  SUBJECT_ALIASES:{ENT:['ENT'],MEDICINE:['medicine']},
  getTodayDateStr:()=> '2026-12-29',
  hzEntries:()=>[{date:'2026-12-29',status:'pending',minutes:90}],
  daysUntil:d=>(new Date(d)-new Date('2026-12-29'))/86400000,
  stripHtml:s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
});
function extract(name,next){const a=html.indexOf('    function '+name+'('),b=html.indexOf('    function '+next+'(',a+1);assert(a>=0&&b>a,name);return html.slice(a,b);}
vm.runInContext(extract('hzValidDate','hzClean')+extract('hzClean','stopHorizon')+extract('hzHasAncestor','hzAvailableMinutes')+extract('hzAvailableMinutes','hzRankTopics')+extract('hzRankTopics','renderHzCapacity'),ctx);
let a=html.indexOf('    function pgAnswerIndex('),b=html.indexOf('    async function triggerMedPYQBridgeQuiz(',a);vm.runInContext(html.slice(a,b),ctx);
assert.equal(vm.runInContext('hzValidDate("2026-02-30")',ctx),false);
assert.equal(vm.runInContext('hzValidDate("2028-02-29")',ctx),true);
assert.equal(vm.runInContext('hzClean({title:"X",date:"2026-12-29",type:"normal",minutes:5000,share:true},true).minutes',ctx),1440);
assert.equal(vm.runInContext('hzClean({title:"X",date:"2026-12-29",type:"normal",share:true},true).share',ctx),false);
assert.equal(vm.runInContext('hzAvailableMinutes()',ctx),150);
assert.equal(vm.runInContext('hzRankTopics()[0].topic',ctx),'Weak');
assert.equal(vm.runInContext('pgAnswerIndex({options:["A1","B1"],ans_key:"B"})',ctx),1);
assert.equal(vm.runInContext('pgAnswerIndex({options:["A1","B1"],ans_key:"B1"})',ctx),1);
assert.equal(vm.runInContext('pgAnswerIndex({options:["A1","B1"],ans_key:"2"})',ctx),-1);
assert.equal(vm.runInContext('pgSafeImage({img:"javascript:alert(1)"})',ctx),'');
assert.equal(vm.runInContext('pgSafeImage({img:"https://medpyq.github.io/assets/x.webp"})',ctx),'https://medpyq.github.io/assets/x.webp');
assert.ok(html.includes('runTransaction(hzRef()'));
assert.ok(!html.includes('{ geminiKey: state.geminiKey, geminiModel: state.geminiModel }'));
console.log('PASS: 13 checks; date and import validation, capacity, priority, answer grading, URL safety, transaction and secret-write check');
