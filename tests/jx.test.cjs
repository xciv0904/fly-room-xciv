const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const C=require('../jx/core.js');
const context={window:{}};
vm.runInNewContext(fs.readFileSync(require.resolve('../jx/data.js'),'utf8'),context);
const D=context.window.JXData;

test('STARLUX plans use Taipei midnight and stay within the chosen time',()=>{
  assert.equal(C.day(Date.parse('2026-12-31T15:59:59Z')),'2026-12-31');
  assert.equal(C.day(Date.parse('2026-12-31T16:00:00Z')),'2027-01-01');
  assert.equal(C.days('2027-01-07','2026-12-19'),19);
  for(const [mode,steps] of Object.entries(C.modes)){
    assert.equal(steps.reduce((s,[,t])=>s+t,0),mode==='exam'?26:Number(mode));
    steps.forEach(([,minutes],step)=>C.validate({...C.empty(),plan:{mode,step,left:minutes*60,round:0,done:[]}}));
  }
});
test('STARLUX rejects damaged backups before import',()=>{
  const s=C.empty();
  for(const patch of [{date:'2027-02-29'},{checks:[8]},{history:[{}]},{schedule:{'2027-01-01':5}},
    {plan:{mode:'exam',step:6,left:60,round:0,done:[]}},{base:'unknown'}, {weak:[{}]}]){
    assert.throws(()=>C.validate({...s,...patch}),/格式錯誤/);
  }
  assert.deepEqual(C.validate(s),C.empty());
});
test('Every memory level is unambiguous and every logic problem has a unique correct option',()=>{
  [4,5,7,10,10].forEach((n,i)=>{
    const seats=C.memory(i);
    assert.equal(seats.length,n);
    for(const key of [0,1])assert.equal(new Set(seats.map(r=>r[key])).size,n);
  });
  for(let i=0;i<100;i++){
    const [,correct,options]=C.logic();
    assert.equal(new Set(options).size,4);
    assert.ok(options.includes(correct));
  }
});
test('STARLUX practice assets are complete and follow-ups resolve to their source',()=>{
  for(const [key,count,width] of [['real',9,4],['groups',30,4],['roles',5,3],['photos',40,4],['news',5,6],['checks',8],['intros',2,2]]){
    assert.equal(D[key].length,count,key);
    if(width)for(const row of D[key])assert.ok(row.length===width&&row.every(x=>x.trim()),key);
  }
  for(const [, ...ids] of D.chains)for(const id of ids){
    assert.ok(({r:D.real,p:D.peer,x:D.extra})[id[0]][+id.slice(1)],id);
  }
  for(let i=0;i<5;i++)assert.ok(fs.statSync(require.resolve('../jx/scenes-'+i+'.jpg')).size>10000);
});
