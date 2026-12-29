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
vm.runInContext(html.slice(html.indexOf("    const V3_KINDS="),html.indexOf("    let v3Pending=")),ctx);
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
assert.ok(html.includes("All chat writes pass through the V3 review and journal"));
assert.ok(html.includes('No stored model answer found'));
console.log("PASS: 15 additional evidence coach checks (clock, sleep duration, routing, deduplication, missing data, source counts, exam priority, mutation/grade guards)");

const r=x=>vm.runInContext(x,ctx);
const fixture={mentorHorizon:{events:{existing:{title:"Taekwondo",date:"2027-01-03",type:"normal",start:"18:00",end:"19:00",minutes:60},goal1:{title:"Career goal",date:"2027-01-04",type:"flag"},child:{title:"Child",date:"2027-01-04",type:"milestone",parentId:"goal1"}}},apexMentor:{profile:{examSchedule:[{id:"exam1",subject:"ENT",paper:"I",type:"Theory",date:"2027-01-05"}]},lectureSchedule:{lec1:{subject:"Surgery",topic:"Posting",date:"2027-01-03",time:"8-11 AM",id:"lec1"}}},unrelated:{preserved:true}};
ctx.fixture=fixture;
assert.equal(r('v3clean({kind:"calendar",operation:"add",title:"X",date:"2027-02-30"})'),null);
assert.equal(r('v3clean({kind:"calendar",operation:"add",title:"X",date:"2027-01-03",start:"18:00",end:"17:00"})'),null);
assert.equal(r('v3intent("Tomorrow I have surgery posting at 8")'),true);
assert.equal(r('v3intent("What is cataract?")'),false);
assert.equal(r('v3inspect(fixture,v3clean({kind:"calendar",operation:"add",title:"taekwondo",date:"2027-01-03",start:"18:00",end:"19:00"})).exact.length'),1);
assert.equal(r('v3inspect(fixture,v3clean({kind:"calendar",operation:"add",title:"Class",date:"2027-01-03",start:"09:00",end:"10:00"})).conflicts.length'),1);
assert.equal(r('v3inspect(fixture,v3clean({kind:"calendar",operation:"add",title:"Class",date:"2027-01-03",start:"19:00",end:"20:00"})).conflicts.length'),0);
assert.throws(()=>r('v3build(fixture,[{p:v3clean({kind:"calendar",operation:"add",title:"Taekwondo",date:"2027-01-03"}),id:"new1",choice:"add",override:true}],1)'),/Duplicate/);
assert.throws(()=>r('v3build(fixture,[{p:v3clean({kind:"calendar",operation:"add",title:"Class",date:"2027-01-03",start:"09:00",end:"10:00"}),id:"new1",choice:"add"}],1)'),/overlap/);
assert.throws(()=>r('v3build(fixture,[{p:v3clean({kind:"goal",operation:"delete",title:"Career goal"}),id:"new1",choice:"delete:goal1"}],1)'),/child/);
const built=r('v3build(fixture,[{p:v3clean({kind:"calendar",operation:"add",title:"Meeting",date:"2027-01-03",start:"12:00",end:"13:00"}),id:"new1",choice:"add"},{p:v3clean({kind:"exam",operation:"update",title:"ENT I Theory",matchTitle:"ENT I Theory",matchDate:"2027-01-05",date:"2027-01-06"}),id:"new2",choice:"edit:exam1"}],1)');
ctx.built=built;
assert.equal(built.changes.length,2);
assert.equal(built.draft.apexMentor.profile.examSchedule[0].date,"2027-01-06");
assert.equal(built.draft.mentorHorizon.events.new1.minutes,60);
assert.equal(built.draft.unrelated.preserved,true);
assert.equal(r('v3same(v3apply(built.draft,built.changes,"undo"),fixture)'),true);
assert.equal(r('v3same(v3apply(fixture,built.changes,"redo"),built.draft)'),true);
assert.throws(()=>r('v3apply({...built.draft,mentorHorizon:{events:{...built.draft.mentorHorizon.events,new1:{title:"changed"}}}},built.changes,"undo")'),/changed/);
assert.equal(r('v3apply({...built.draft,unrelated:{preserved:false}},built.changes,"undo").unrelated.preserved'),false);
assert.throws(()=>r('v3build(fixture,[{p:v3clean({kind:"task",operation:"add",title:"Study",date:"2027-01-04"}),id:"a",choice:"add"},{p:v3clean({kind:"task",operation:"add",title:"Study",date:"2027-01-04"}),id:"b",choice:"add"}],1)'),/Duplicate/);
assert.ok(html.includes('applyLocally:false'));
assert.ok(html.includes('v3signature(current'));
assert.ok(html.includes('selectedExtras'));
console.log("PASS: 22 V3 checks: intent, validation, duplicate and conflict detection, preservation, child safeguards, atomic change/undo/redo, stale record protection and calendar projection.");
const v4=s=>vm.runInContext(s,ctx);
assert.equal(v4('v4routeKind("Here is the study plan\\n| Date | Subject | Time |\\n| 2027-01-03 | ENT | 09:00 |\\nPlease add this to calendar",{planning:true})'),'action');
assert.equal(v4('v4routeKind("what should I study today?",{planning:true})'),'plan');
assert.equal(v4('v4routeKind("Answer: schedule surgery",{planning:true})'),'grade');
assert.equal(v4('v4routeKind("Date,Subject,Time\\n2027-01-03,ENT,09:00")'),'action');
assert.equal(v4('v4parseSchedule("add this to calendar\\n| Date | Title | Time |\\n|---|---|---|\\n| 03/01/2027 | Surgery posting | 8 AM - 11 AM |").actions[0].start'),'08:00');
assert.equal(v4('v4parseSchedule("Date,Title,Time\\n2027-01-03,\\\"Class, group A\\\",09:00").actions[0].title'),'Class, group A');
assert.equal(v4('v4parseSchedule("Date,Subject,Paper\\n2027-01-03,ENT,I","exam").actions[0].kind'),'exam');
assert.equal(v4('v4parseSchedule("Date,Title\\n03/01,ENT").errors.length'),1);
assert.equal(v4('v4parseSchedule(\'[{"date":"2027-01-03","title":"ENT","kind":"calendar","operation":"delete"}]\').actions[0].operation'),'add');
assert.equal(v4('v4date("31 February 2027")'),'');
assert.equal(v4('v4date("3 January 2027")'),'2027-01-03');
assert.equal(v4('v4expand([{kind:"calendar",operation:"add",title:"Class",date:"2027-01-01",repeat:"daily",repeatUntil:"2027-01-04"}]).actions.length'),4);
assert.equal(v4('v4expand([{kind:"calendar",operation:"add",title:"Class",date:"2027-01-01",repeat:"weekly",repeatUntil:"2029-01-04"}]).errors.length'),1);
assert.equal(v4('v4duration("2027-01-03","23:00","01:00","2027-01-04")'),120);
assert.equal(v4('v3clean({kind:"calendar",operation:"add",title:"Night duty",date:"2027-01-03",endDate:"2027-01-04",start:"23:00",end:"01:00"}).endDate'),'2027-01-04');
assert.equal(v4('v4pickAttempt({ans:"A",correct:false,timestamp:100},{lastCorrect:true,lastAt:200,attempts:2}).correct'),true);
assert.equal(v4('v4nativeState({state:"read",timestamp:100})'),null);
assert.equal(v4('coachIndex("ENT",[{q:"P1",_college:"deoghar",stem:"A",chapter:"Ear"}],[],{}, {},[],[],[],{"profs|deoghar/P1":[{ans:"A",correct:false,timestamp:100}]}).topics[0].incorrect'),1);
assert.equal(v4('v4weekly([{date:"2026-12-29",duration:35,subject:"ENT",score:8}],[],"2026-12-29").minutes'),35);
console.log("PASS: 19 V4 checks: multiline routing, structured imports, date ambiguity, recurrence, overnight spans, native performance, weekly review.");
