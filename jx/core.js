/* Shared deterministic rules for the STARLUX room. All times are Taipei calendar days. */
(function(root){
  'use strict';
  const modes={
    10:[['video',3],['interview',3],['written',4]],
    35:[['video',5],['interview',10],['group',5],['picture',5],['reading',5],['written',5]],
    60:[['video',10],['interview',15],['group',10],['picture',10],['reading',5],['written',10]],
    exam:[['reach',1],['group',5],['reading',2],['picture',2],['interview',8],['written',8]]
  };
  const levels=[[4,30],[5,30],[7,30],[10,30],[10,20]];
  const types=['memory','reaction','logic','english'];
  const day=(time=Date.now())=>new Date(time+8*3600000).toISOString().slice(0,10);
  const days=(date,from=day())=>Math.round((Date.parse(date)-Date.parse(from))/86400000);
  function shuffle(items){
    const a=items.slice();
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
    return a;
  }
  function memory(level){
    const needs=shuffle(['孕婦','兒童餐','素食餐','輪椅協助','暈機不適','獨行長者','糖尿病餐','花生過敏','海鮮過敏','嬰兒搖籃','轉機詢問','毛毯']);
    const seats=shuffle(Array.from({length:180},(_,i)=>String(8+Math.floor(i/6))+'ACDFHK'[i%6]));
    return seats.slice(0,levels[level][0]).map((slot,i)=>[slot,needs[i]]);
  }
  function logic(){
    const a=2+Math.floor(Math.random()*9),b=2+Math.floor(Math.random()*7);
    const pool=[
      [Array.from({length:4},(_,i)=>a+i*b).join('，')+'，？',a+4*b,'每次加 '+b],
      [Array.from({length:4},(_,i)=>a+i*(i+1)/2).join('，')+'，？',a+10,'依次加 1、2、3、4'],
      [a+'，'+a*2+'，'+a*4+'，'+a*8+'，？',a*16,'每次乘以 2'],
      ['每排 '+b+' 個座位，共 '+a+' 排，留空 2 個。已坐幾人？',a*b-2,'排數乘座位數再減 2']
    ];
    if(Math.random()<.35){
      const shapes=shuffle(['○','▲','■','◆']);
      return [shapes.concat(shapes.slice(0,3)).join('  ')+'  ？',shapes[3],shapes,'每四個圖形重複一次。'];
    }
    const [q,x,tip]=shuffle(pool)[0];
    return [q,String(x),shuffle([x,x-1,x+2,x+b+1].map(String)),tip];
  }
  const empty=()=>({version:1,checks:[],date:'',base:'',history:[],weak:[],plan:null,quiet:'',lang:'mix',schedule:{}});
  function validDate(v){return typeof v==='string'&&(!v||(/^\d{4}-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v))}
  function validate(s){
    const idx=x=>Number.isInteger(x)&&x>=0;
    const text=x=>typeof x==='string'&&x.length<=500;
    const list=(v,max,ok)=>Array.isArray(v)&&v.length<=max&&v.every(ok);
    const p=s?.plan;
    if(!s||s.version!==1||!validDate(s.date)||!validDate(s.quiet)||!['','TPE','RMQ'].includes(s.base)||
       !['mix','zh','en'].includes(s.lang)||!list(s.checks,10,x=>idx(x)&&x<8)||
       !list(s.history,3000,x=>x&&Number.isFinite(x.at)&&x.at>0&&x.at<9e13&&text(x.title)&&text(x.type)&&text(x.result)&&text(x.ref))||
       !list(s.weak,500,text)||!s.schedule||typeof s.schedule!=='object'||Array.isArray(s.schedule)||!Object.entries(s.schedule).every(([k,v])=>validDate(k)&&[0,10,35,60].includes(v))||
       (p!==null&&(!p||!['10','35','60','exam'].includes(p.mode)||!idx(p.step)||p.step>=modes[p.mode].length||!idx(p.left)||p.left>3600||!list(p.done,4,x=>types.includes(x))||!idx(p.round)||p.round>6)))
      throw Error('星宇練習資料格式錯誤');
    return s;
  }
  const api={modes,levels,types,day,days,shuffle,memory,logic,empty,validate};
  if(typeof module!=='undefined')module.exports=api;else root.JXCore=api;
})(globalThis);
