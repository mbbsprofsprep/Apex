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
const start=html.indexOf('    function coachClock('),stop=html.indexOf('    function buildCommanderContext(',start);
vm.runInContext(html.slice(start,stop),ctx);
const run=x=>vm.runInContext(x,ctx);
assert.equal(run('coachClock(new Date(2026,11,29,0,5)).quiet'),true);
assert.equal(run('coachClock(new Date(2026,11,29,12,0)).quiet'),false);
assert.equal(run('coachClock(new Date(2026,11,29,22,30)).quiet'),true);
assert.equal(run('coachClock(new Date(2026,11,29,6,30)).quiet'),false);
assert.equal(run('coachClock(new Date(2026,11,29,2,0),"23:00","04:00").valid'),false);
assert.equal(run('coachPlanningIntent("What should I read now?")'),true);
assert.equal(run('coachPlanningIntent("What is a cataract?")'),false);
assert.equal(run('coachRequestedSubject("high yield ENT topics")'),'ENT');
assert.equal(run('coachIndex("ENT",[{q:"P1",_college:"deoghar",stem:"A",chapter:["Ear","Ear"]},{q:"P1",_college:"deoghar",stem:"duplicate",chapter:"Ear"},{q:"P2",_college:"deoghar",stem:"B"}],[{q:"N1",stem:"C",examKey:"neet-pg",topic:"Ear"}],{},{}).topics[0].profs'),1);
assert.equal(run('coachIndex("ENT",[{q:"P1",_college:"deoghar",stem:"A"}],[],{},{}).coverage.untagged'),1);
assert.equal(run('coachIndex("ENT",[],[{q:"N1",stem:"A",examKey:"neet-pg",topic:"Ear"}],{},{}).topics[0].neet'),1);
assert.equal(run('coachRank({ENT:{topics:[{subject:"ENT",topic:"Ear",profs:1,neet:0,ini:0,cms:0,fmge:0,mastery:null,last:null,incorrect:0,errors:0,due:0}]},MEDICINE:{topics:[{subject:"MEDICINE",topic:"Cardiology",profs:99,neet:10,ini:0,cms:0,fmge:0,mastery:0,last:null,incorrect:0,errors:0,due:0}]}},[{subject:"ENT",date:"2027-01-02"}],"2026-12-29")[0].subject'),'ENT');
assert.ok(html.includes('if(coachNow().quiet){appendChat("model",coachRestReply(),"REST");return;}'));
assert.ok(html.includes('parsed.dailyObjectives=[];parsed.weeklyGoals=[];parsed.newMissionTopic=""'));
assert.ok(html.includes('No stored model answer found'));
console.log("PASS: 15 additional evidence coach checks (clock, sleep duration, routing, deduplication, missing data, source counts, exam priority, mutation/grade guards)");
