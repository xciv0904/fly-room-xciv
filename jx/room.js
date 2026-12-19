/* STARLUX is the default workspace. Explicit legacy routes stay independent. */
window.JXRoom=(()=>{

  'use strict';
  const C=JXCore,D=JXData,M=JXMedia,root=$('#tab-jx'),nav=$('#jxNav');
  const names={home:'首頁',train:'練習',mock:'模擬',results:'成果',library:'更多',apply:'報名進度',video:'自傳與影片',group:'英文團討',picture:'看圖說故事',reading:'中英朗讀',interview:'個人面試',written:'筆試訓練',reach:'摸高確認',news:'星宇與時事',stories:'我的故事',bank:'星宇題庫',plan:'本週安排',memory:'座位記憶',logic:'邏輯推理',reaction:'反應力',english:'英文能力'};
  const tabs=['home','train','mock','results','library'];
  const h=x=>esc(String(x??'')).replaceAll('"','&quot;').replaceAll("'","&#39;");
  const card=(s,cl='')=>`<div class="card ${cl}">${s}</div>`;
  const button=(action,text,primary=false)=>`<button data-j="${h(action)}" class="${primary?'jx-primary':''}">${h(text)}</button>`;
  const link=(url,title)=>`<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(title)} ↗</a>`;
  const row=(...items)=>`<div class="jx-row">${items.join('')}</div>`;
  const note=t=>`<p class="sub">${t}</p>`;
  const jump=(v,text=names[v],main=false)=>button('go:'+v,text,main);
  const shared=(key,label)=>`<button data-go="${key}">${label}</button>`;
  function shortcuts(title,items,more=false){
    return card(`<div class="jx-head"><h3>${title}</h3>${more?jump('library','全部功能 →'):''}</div>`+
      '<div class="room-links">'+items.map(pair=>shared(...pair)).join('')+'</div>','room-shortcuts');
  }
  const opt=(a,i)=>a.map((v,k)=>`<option value="${k}" ${k===i?'selected':''}>${h(v)}</option>`).join('');
  const details=(t,s,o=false)=>`<details ${o?'open':''}><summary>${h(t)}</summary>${s}</details>`;
  const clock=n=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':');
  const titles={10:'輕量練習',35:'日常備考',60:'集中訓練',exam:'全程模擬'};
  const actual=REVIEWS.find(x=>x.air==='星宇').qa;
  const types={r:'本人實際題',p:'同組考生回報',b:'歷年整理題',n:'官方新聞延伸',x:'個人化模擬'};
  const list=(arr,prefix)=>arr.map(([zh,en,a,b],i)=>({id:prefix+i,zh,en,a,b,orig:prefix==='r'?actual[i].orig:''}));
  const own=[...list(D.real,'r'),...list(D.peer,'p'),...list(D.extra,'x'),...list(D.news.map(x=>x.slice(2)),'n')];
  function bank(){
    return own.concat(DATA.filter(d=>d.airlines?.includes('星宇')).map(d=>{
      const a=ansFor(d,'星宇');
      return {id:'b'+d.id,zh:d.q_zh,en:d.q_en,a:a.a_zh,b:a.a_en,fu:a.fu,src:d.src};
    }));
  }
  const find=id=>bank().find(q=>q.id===id);
  let state,blocked,view='',task='',running=false,stamp=0,interval,queue=[],index=0,english=false,role=0,level=1,videoLang=0,filter='',query='';
  const backup=$('#backupCard'),anchor=document.createComment('backup');
  backup.before(anchor);
  function reload(){
    try{const raw=localStorage.getItem('fa_jxPractice');state=raw===null?C.empty():C.validate(JSON.parse(raw));blocked=false}
    catch{state=C.empty();blocked=true}
    running=false;
    if(view==='results')draw();
  }
  reload();
  function save(){
    if(blocked||!store.set('jxPractice',state)){
      const msg=root.querySelector('.jx-alert');
      if(msg)msg.textContent='無法儲存，原本紀錄仍在。請先備份並確認裝置空間。';
      return false;
    }
    return true;
  }
  function log(title,result,ref=task,type=view){
    state.history.unshift({title,at:Date.now(),type,ref,result});
    state.history.length=Math.min(state.history.length,3000);
    if(!save())return false;
    const el=root.querySelector('.jx-notice');if(el)el.textContent='已記錄　'+result;
    return true;
  }
  const current=()=>state.plan&&C.modes[state.plan.mode][state.plan.step];
  function stopPage(){
    M.leave();clearInterval(interval);if(backup.parentElement!==anchor.parentElement)anchor.after(backup);
    window.speechSynthesis?.cancel();
  }
  function pause(){
    if(running){tick();running=false;save()}
  }
  function leave(){
    if(!view)return;
    stopPage();pause();view='';nav.classList.add('hidden');$('#nav').classList.remove('hidden');
    document.body.classList.remove('jx-on');root.replaceChildren();
  }
  function go(v){open(v);window.setAppRoute('jx/'+task)}
  function open(v){
    const [name,arg]=v.split('/');
    if(!Object.hasOwn(names,name))return open('home');
    stopPage();
    if(current()?.[0]!==name&&!(current()?.[0]==='written'&&C.types.includes(name)))pause();
    document.body.classList.remove('ci-archive');
    view=name;task=name;
    index=/^\d{1,3}$/.test(arg)?Number(arg):0;
    const size={group:D.groups.length,picture:D.photos.length,reading:D.readings.length}[view];
    if(size){index=arg===undefined?Math.floor(Math.random()*size):index%size;task=view+'/'+index}
    if(view==='interview'){
      const chain=/^\d+$/.test(arg)?D.chains[Number(arg)]:null;
      queue=chain?chain.slice(1):[find(arg)?.id||(!DATA.length&&/^b\d+$/.test(arg)?arg:'x0')];
      task=view+'/'+(chain?arg:queue[0]);index=task==='interview/0'&&current()?.[0]==='interview'&&state.plan.mode==='exam'?Math.min(queue.length-1,state.plan.round):0;
      chooseLang();
    }
    if(view==='video'){
      if(['0','1'].includes(arg))videoLang=Number(arg);
      task='video/'+videoLang;
    }
    if(view==='memory'&&index<C.levels.length&&arg!==undefined)level=index;
    window.showTab('jx',{remember:false,syncRoute:false,preserveSubroute:true});
    draw();
    const heading=root.querySelector('h2');if(heading&&location.hash){heading.tabIndex=-1;heading.focus({preventScroll:true})}
    window.scrollTo(0,0);
  }
  function chooseLang(){english=state.lang==='en'||(state.lang==='mix'&&Math.random()>.5)}
  function tick(){
    if(!running||!state.plan)return;
    const n=Math.floor((Date.now()-stamp)/1000);
    if(n>0){stamp+=n*1000;state.plan.left=Math.max(0,state.plan.left-n);if(!state.plan.left)running=false;if(!running||state.plan.left%5===0)save()}
    const t=$('#jxTime');if(t)t.textContent=state.plan.left?clock(state.plan.left):'時間到';
    const b=root.querySelector('[data-j="pause"]');if(b)b.textContent=running?'暫停':state.plan.left?'繼續':'再練 1 分鐘';
  }
  setInterval(tick,500);
  window.addEventListener('pagehide',()=>{pause();M.leave()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();tick()}});
  function step(){
    const p=state.plan;
    p.left=current()[1]*60;p.round=0;p.done=[];save();resume();
  }
  function resume(){
    const target=current()[0];running=true;stamp=Date.now();
    go(target==='interview'?'interview/0':target==='group'&&state.plan.mode==='exam'?'group/0':target);
  }
  function advance(skip=false){
    const p=state.plan;if(!p)return;
    pause();log(names[current()[0]],skip?'略過':`完成區段 · ${clock(current()[1]*60-p.left)}`,task,'block');
    if(++p.step===C.modes[p.mode].length){
      state.plan=null;log(titles[p.mode],'已結束，詳見各區段紀錄','home','session');go('results');
    }else step();
  }
  function strip(){
    const p=state.plan;if(!p)return '';
    const [k]=current(),on=k===view||(k==='written'&&C.types.includes(view));
    const exam=p.mode==='exam',missing=exam&&k==='written'&&p.done.length<4;
    const wait=exam&&k==='interview'&&p.round<D.chains[0].length-1;
    return card(`<b>${titles[p.mode]}　${p.step+1}/${C.modes[p.mode].length}　${names[k]}</b>　<strong id="jxTime">${clock(p.left)}</strong>`+
      row(...(on?[button('pause',running?'暫停':'繼續'),missing||wait?note(missing?'四項筆試完成後可結束':'完成這組追問後進入筆試'):button('nextStep',p.step===C.modes[p.mode].length-1?'完成練習':'完成，下一關',true),button('skip','略過')]:[button('resume','接續練習',true)]),button('end','結束這場')),'jx-strip');
  }
  function tiles(arr){
    return `<div class="jx-grid">${arr.map(([k,s,tag],i)=>`<button data-j="go:${k}" class="jx-tile"><span>${tag||String(i+1).padStart(2,'0')}</span><b>${names[k.split('/')[0]]}</b><small>${s}</small><i>↗</i></button>`).join('')}</div>`;
  }
  const tools=()=>tiles([['video','提詞、錄影與比較'],['group','30 題，五種發言角色'],['picture','40 張圖片，限時敘述'],['reading','中英廣播與短詩'],['interview/0','從上次的客訴題開始'],['written','記憶、反應、邏輯、英文']]);
  function train(){
    return shortcuts('航空練習室',[['practice','抽題練習'],['p50','精選 50 題'],['daily','每日十分鐘'],['readingLab','英文朗讀中心'],['reading','朗讀練習'],['stage','歷年關卡練習']],true)+
      '<h3>星宇專項訓練</h3>'+tools();
  }
  function dailyQuestion(){
    const today=C.day(), recent=new Set(), active=new Set();
    let done;
    for(const entry of state.history){
      const age=C.days(today,C.day(entry.at));
      if(age<0||age>6||entry.type==='session'||entry.result==='略過')continue;
      active.add(age);
      recent.add(entry.ref);
      if(!age&&entry.type==='daily')done=entry;
    }
    const pool=own.filter(q=>q.id.startsWith('x')||q.id.startsWith('n'));
    const fresh=pool.filter(q=>!recent.has('interview/'+q.id));
    const choices=fresh.length?fresh:pool;
    const day=C.days(today,'2020-01-01');
    const weak=choices.filter(q=>state.weak.includes('interview/'+q.id));
    const pick=weak.length&&day%2===0?weak:choices;
    const q=pick[day%pick.length];
    const stamps=Array.from({length:7},(_,i)=>{
      const age=6-i,date=new Date(Date.parse(today)-age*86400000);
      const label=age?'週'+'日一二三四五六'[date.getUTCDay()]:'今天';
      return `<span aria-label="${label}${active.has(age)?'已練習':'無紀錄'}">${label}<b>${active.has(age)?'✓':date.getUTCDate()}</b></span>`;
    }).join('');
    const body=done?
      `<h3>今天這一題，完成了！</h3><p>${h(done.title)}</p>`+
      note(done.result==='需複習'?'已放進弱點複習。今天可以收工了。':'今天可以收工了。明天換一題，試著用英文說。')+
      row(jump(done.ref,'再錄一次'),jump('results','看練習紀錄')):
      `<h3>${h(q.zh)}</h3><p lang="en">${h(q.en)}</p>`+
      note('選一種語言，開口說 30 秒。先說你的做法，再補一個理由。')+
      answer(q)+row(button('dailyWeak:'+q.id,'有卡住，留著複習'),button('dailyOK:'+q.id,'我說完了 ✓',true));
    return card(`<div class="jx-flight">今日一題 <span>近 7 天練了 ${active.size} 天</span></div>${body}<div class="jx-stamps">${stamps}</div>`,'jx-daily');
  }
  function home(){
    const submitted=state.checks.includes(6),date=state.date||'2027-01-07',days=C.days(date);
    const phase=state.date?(days<0?'面試後回顧':days<=3?'考前最後複習':'面試衝刺'):submitted?'等待面試通知':days<0?'報名期限已過':'履歷與影片準備';
    const target=state.schedule[C.day()]??35,rest=state.quiet===C.day()||!target;
    const hero=`<div class="jx-hero"><div class="jx-kicker">STARLUX AIRLINES　 /　 CABIN CREW</div><h2>星宇航空準備室</h2><div class="jx-phase">${phase}　${state.base||''}</div>
    <div class="jx-deadline"><div><small>${state.date?'面試日期':'報名截止日'}</small><b>${date.replaceAll('-','.')}</b></div><div><small>${days<0?'已過':days?'倒數':'就是今天'}</small><b>${Math.abs(days)} 天</b></div></div>
    <button data-j="go:apply" class="jx-meter"><span>報名進度　${state.checks.length} / 8</span><progress value="${state.checks.length}" max="8"></progress><span>查看清單 →</span></button></div>`;
    const next=state.date?(days<0?'回顧面試時的追問，把卡住的題目加入複習。':days<=1?'確認文件和路線，做一次短自介就休息。':days<=3?'做一輪模擬，回聽最卡的一題，避免再大量加題。':days<=7?'輪流練英文團討、看圖和筆試，每天留時間回聽。':'先練真實追問，再用限時關卡測試。'):submitted?'面試日期待通知。先把上次被連續追問的飯店故事練熟。':days<0?'請以官方最新招募資訊為準。':'先完成中英文各 30 秒影片，再用未登入的視窗確認 YouTube 連結。';
    return '<a class="jx-boarding" href="./demo/"><span>✈︎　每日登機任務</span><small>1 / 5 / 20 分鐘　→</small></a>'+
      (rest||state.plan?hero:dailyQuestion()+hero)+
      shortcuts('航空練習室',[['practice','抽題練習'],['bank','完整題庫'],['readingLab','英文朗讀中心'],['mock','模擬面試']],true)+
      card(`<div class="jx-head"><h3>${rest?'今天休息':'今天要練什麼？'}</h3>${jump('plan','本週安排')}</div><p>${rest?'今天不必補進度，想練時再選下方時長。':next}</p>`+
      (state.plan?'':`<div class="jx-modes">${[10,35,60].map(m=>`<button class="${m===target&&!rest?'jx-primary':''}" data-j="mode:${m}"><b>${m}</b> 分鐘<small>${titles[m]}</small></button>`).join('')}</div>`+row(button('rest',rest?'恢復練習':'今天休息'),jump('results','弱點複習 '+state.weak.length))))+
      `<h3>星宇專項訓練</h3>`+tools()+row(jump('bank'),jump('news'),jump('mock','全程模擬'));
  }
  function apply(){
    return card(`<h3>2027 年 1 月 7 日截止</h3><p>可能提前或延長。只選一個基地，重複報考客艙職缺視為放棄甄試。兩地都在桃園大園受訓，完訓翌日起至少服務三年。</p>`+
      row(link('https://www.104.com.tw/job/870kg','桃園／松山派飛'),link('https://www.104.com.tw/job/8dfvd','台中派飛'))+
      `<label>我的基地 <select id="jxBase"><option value="">尚未選擇</option>${['TPE','RMQ'].map(v=>`<option ${state.base===v?'selected':''}>${v}</option>`).join('')}</select></label> <label>面試日期（以通知為準） <input type="date" id="jxDate" value="${state.date}"></label>`+
      note('只記在這台裝置。勾選已投遞後切換到面試準備，設定面試日期後開始倒數。這裡不會代為報名。'))+
      card(`<h3>報名清單　${state.checks.length} / 8</h3>`+D.checks.map((x,i)=>`<label class="jx-check"><input type="checkbox" data-check="${i}" ${state.checks.includes(i)?'checked':''}>${x}</label>`).join('')+row(jump('video','開啟自傳與影片',true),jump('home','回首頁')))+
      card(`<h3>投遞前確認</h3><p>中華民國國籍、教育部認可大專以上學歷。多益聽讀 600 分或職缺列明的其他英檢，無效期限制。雙手同時觸及 210 公分，赤腳可踮腳。裸視兩眼各 0.1 以上，戴隱形眼鏡矯正後各 1.0 以上。</p>
      <p>頭部至胸部近拍、正視鏡頭，中英文各 30 秒。YouTube 設為不公開，片名為中文姓名加身分證後四碼，104 附件填入影片連結。請勿在本站填寫證件號碼。</p>
      <h3>現場五項文件</h3><p>身分證正本、各學期含操行中文成績單正影本、最高學歷畢業證書正本、英檢正本、通知信附的親簽個資暨肖像同意書正本。地點為桃園市大園區航翔路 1 號。</p>`+link('https://careers.jx-starlux.com/cabinCrew','星宇招募常見問答'));
  }
  function week(){
    return card('<h3>依照班表調整，休息日不累積欠課</h3>'+Array.from({length:7},(_,i)=>{
      const d=C.day(Date.now()+i*86400000),n=state.schedule[d]??35;
      return `<label class="jx-head">${d}${i?'':'　今天'}<select data-day="${d}">${[0,10,35,60].map(x=>`<option value="${x}" ${n===x?'selected':''}>${x?x+' 分鐘':'休息'}</option>`).join('')}</select></label>`;
    }).join('')+jump('home','回首頁',true))+card(Object.entries(C.modes).map(([m,a])=>`<h3>${titles[m]}</h3>${a.map(([v,n])=>names[v]+' '+n+' 分').join('、')}`).join(''));
  }


  const variants=()=>`<label>作答語言 <select id="jxLang">${[['mix','中英隨機'],['zh','中文'],['en','English']].map(([k,v])=>`<option value="${k}" ${state.lang===k?'selected':''}>${v}</option>`).join('')}</select></label>`;
  function draft(){return store.get('jxPrivate',{})}
  const scriptKey=()=>videoLang?'introEn':'introZh';
  function video(){
    const saved=draft(),lang=videoLang?'en':'zh',script=saved[scriptKey()]??'';
    return card('<h3>面試自我介紹</h3>'+row(`<label>語言 <select id="jxVideoLang">${opt(['中文','English'],videoLang)}</select></label>`,button('prompt','切換無稿'))+
      `<textarea class="jx-script" aria-label="影片提詞稿" placeholder="貼上自我介紹，或在下方匯入雙語稿" maxlength="3000">${h(script)}</textarea>
      <label>匯入雙語自我介紹<input id="jxIntro" type="file" accept=".json"></label>`+
      note('自介只存於此瀏覽器，不含在一般備份。練習上限 90 秒，報名影片請另控制在 30 秒內。')+M.html(true)+
      row(jump('apply','影片規格與清單'),jump('interview/3','練韓文與重考追問')))+
      card(`<h3>我的${videoLang?'英文':'中文'}自傳</h3>`+note('可貼上原文或選擇「星宇自傳-網站本機匯入.json」一次帶入雙語稿。只保存在這個瀏覽器，不會公開，也不含在一般備份。')+
      `<input id="jxFile" aria-label="匯入雙語自傳" type="file" accept=".json"><textarea maxlength="15000" id="jxBio" aria-label="自傳原文" rows="9" placeholder="貼上自傳，點選下方經歷練追問">${h(saved[lang]||'')}</textarea><div id="jxTopics"></div>`+
      row(jump('interview/1','孕婦旅客'),jump('interview/2','尖峰來電'),jump('interview/3','語言與交換')));
  }
  function topics(){
    const src=$('#jxBio').value;
    $('#jxTopics').innerHTML=src.split(/\n+/).map(p=>[p,/孕|靠枕|pregnant|cushion/i.test(p)?1:/尖峰|回電|回覆|call|rush/i.test(p)?2:/韓國|加拿大|Korea|Canada/i.test(p)?3:0]).filter(([,n])=>n).map(([p,n])=>jump('interview/'+n,p.slice(0,26)+'… 練追問')).join('');
  }
  function news(){
    return card(`<h3>星宇航空的服務與安全</h3><p>把真誠、細節與安全連回自己的經驗。練習比較飯店和客艙的權限差異，避免貶低其他公司。</p>`+
      row(link('https://careers.jx-starlux.com/cabinCrew','品牌與招募理念'),jump('interview/x0','為什麼選星宇？'),jump('interview/x5','客艙安全與換位'))+
      note('2026.12.19 核對。以下為官方消息延伸練習，並非考官實際提問。'))+
      D.news.map(([d,t,q],i)=>card(`<small>${d.slice(0,4)}.${d.slice(4,6)}.${d.slice(6)}　官方新聞延伸</small><h3>${t}</h3><p>${q}</p>`+
        row(link('https://www.starlux-airlines.com/zh-Global/about-us/media-center/news/2026/'+d,'星宇新聞稿'),jump('interview/n'+i,'中英練習',true))+answer(find('n'+i)))).join('');
  }
  function mock(){
    return shortcuts('航空練習室',[['mock','模擬面試與錄音紀錄'],['review','歷次面試回顧']])+
      card(`<h3>星宇全程模擬　26 分鐘</h3><p>摸高確認 → 五人團討練習 → 廣播 → 看圖 → 連續追問 → 四項筆試</p>`+
      note('依上次經驗設計的自練順序和時間。本梯僅確認面試及筆試，確切流程以通知為準。')+
      row(variants(),state.plan?button('resume','接續進行中練習',true):button('mode:exam','開始全程模擬',true)))+
      card('<h3>連續追問</h3>'+D.chains.map(([label,...ids],i)=>`<button class="jx-line" data-j="go:interview/${i}">${label}<span>${ids.length} 題 →</span></button>`).join('')+row(button('random','隨機抽一題'),jump('bank','指定題目')));
  }
  function answer(q){
    return details('查看中英擬答與提示',`<p>${h(q.a)}</p><p lang="en">${h(q.b)}</p>`+
      (q.orig?details('上次現場回答（歷史紀錄）',`<p>${h(q.orig)}</p>`):'')+
      (q.fu||[]).map(f=>details(f.q||f.qe,`<p>${h(f.qe)}</p><p>${h(f.a)}</p><p>${h(f.ae)}</p>`)).join('')+note('擬答只供練習，請以實際經驗、當下授權與最新資訊為準。'));
  }
  function source(q){return `<small>${types[q.id[0]]}${q.id==='r1'?' · 圖片為重製':q.id[0]==='b'?' · 未確認實問':''}</small>`}
  function library(){
    return card('<h3>星宇備考資料</h3>'+row(jump('bank'),jump('stories'),jump('news'),jump('apply'),jump('video'),jump('plan')))+
      '<div class="room-menu">'+$('#tab-more .room-menu').innerHTML+'</div>'+
      card('<h3>練習資料來源</h3>'+note('本人與同組題源自上次面試紀錄。歷年整理題包含跨航空共用題。新聞與個人化模擬題供練習，並非本梯公告考題。'));
  }
  function listQuestions(){
    const items=bank().filter(q=>(!filter||q.id[0]===filter)&&[q.zh,q.en,q.a,q.b].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
    $('#jxList').innerHTML=note(items.length+' 題')+items.map(q=>details(types[q.id[0]]+'　'+q.zh,`<p>${h(q.en)}</p>`+row(jump('interview/'+q.id,'開始作答',true),q.id==='r1'?jump('picture/0','看重製圖'):'')+answer(q)+note(h(q.src||'')))).join('');
  }
  function questions(){
    return row(shared('bank','查看全航空完整題庫 →'),shared('practice','抽題練習'))+
      card(`<div class="jx-row"><select aria-label="題目來源" id="jxFilter"><option value="">所有來源</option>${Object.entries(types).map(([k,v])=>`<option value="${k}" ${k===filter?'selected':''}>${v}</option>`).join('')}</select><input type="search" aria-label="搜尋星宇題庫" id="jxSearch" value="${h(query)}" placeholder="搜尋中英文題目或擬答"></div>`+
      note('本人回顧含 9 項問答與任務，團討原題另外收錄。')+row(jump('group/0','上次團討原題'),jump('picture/0','上次圖片情境'))+'<div id="jxList"></div>');
  }
  const recordRef=()=>view==='interview'?'interview/'+queue[index]:view==='video'?'video/'+videoLang:task;
  function self(){
    return card(`<h3>回聽後自評</h3>`+['有直接回應題目','行動或描述具體','結尾自然、語速穩定','與履歷一致，沒有重複故事'].map(t=>`<label class="jx-check"><input type="checkbox" data-self>${t}</label>`).join('')+row(button('weak','加入弱點'),button('ok','完成自評',true))+'<div class="jx-feedback" role="status"></div>');
  }
  function interview(){
    const q=find(queue[index]);if(!q)return card('題庫載入中…');
    const text=english&&q.en?q.en:q.zh;
    return card(row(variants(),button('flip','切換語言'))+source(q)+`<h3 class="jx-q">${h(text)}</h3>`+
      row(button('say','聽題目'),note(`第 ${index+1} / ${queue.length} 題`),index+1<queue.length?button('follow','下一個追問',true):button('follow','完成本組',true))+
      (q.id==='r1'?pictureImage(0):'')+M.html()+answer(q))+self();
  }
  function stories(){
    return card('<h3>選一段經歷練習</h3>'+note('先把事情說清楚，再說自己從中學到什麼。再次應徵時，韓文以 TOPIK 4 級為準。')+
      STORIES.map(s=>details(s.n,`<p>${h(s.s)}</p>`+note(h(s.use))+jump('interview/'+(/孕婦/.test(s.n)?1:/韓文|交換|加拿大/.test(s.n)?3:/尖峰|分工/.test(s.n)?2:0),'練相關追問'))).join('')+
      D.chains.map(([l,...ids],i)=>details(l,ids.map(x=>`<p>${h(find(x).zh)}</p>`).join('')+jump('interview/'+i,'開始這組'))).join(''));
  }
  function cycle(size){
    return row(button('prevItem','上一題'),`<select id="jxIndex" aria-label="選題">${opt(Array.from({length:size},(_,i)=>`第 ${i+1} / ${size} 題`),index)}</select>`,button('nextItem','下一題'),button('shuffle','隨機'));
  }
  function group(){
    const [q,a,b,t]=D.groups[index];
    return card(cycle(D.groups.length)+note(index===0?'本人團討原題 · 組員發言為模擬':'團討模擬題 · 預寫組員發言')+`<h3 class="jx-q">${q}</h3><p>${t}</p><label>這一輪的角色 <select id="jxRole">${opt(D.roles.map(r=>r[0]),role)}</select></label><p>${D.roles[role][2]}</p>`+
      details('需要開頭提示？',D.roles[role][1])+`<div class="jx-peer" aria-live="polite">${role?`A　${a}`:'請先開場，然後聽組員的看法。'}</div>`+
      row(button('peer','下一位組員'),button('voice','朗讀組員發言'))+
      note('5 分鐘內提出想法、接話、邀請他人並整理共識。可在錄音中切換組員發言。')+M.html())+self();
  }
  function pictureImage(i){
    return `<div class="jx-scene"><img alt="英文敘事練習圖 ${i+1}" src="jx/scenes-${Math.floor(i/8)}.jpg?v=31" style="left:${-100*(i%4)}%;top:${i%8<4?0:-100}%"></div>`;
  }
  function picture(){
    const [fact,word,guess,follow]=D.photos[index];
    const personal=['When I worked at a hotel, I learned to notice small changes in a guest’s expression. What does the person here seem to need?','My time abroad taught me to ask what someone needs before making assumptions. How would I start that conversation here?','At the front desk, I learned how much a clear handover matters. What could two people do together here?','Living abroad taught me how reassuring a familiar voice can be. Who might need that reassurance here?','Hotel work taught me to check what needs attention first. What would I notice first in this scene?'][Math.floor(index/8)];
    return card(cycle(40)+note(index===0?'上次韻律教室情境重製，非考場原圖。':'AI 生成的模擬情境圖')+pictureImage(index)+
      note('觀察 15 秒，再用英文說 60 秒。說明看見的動作、可能的原因，最後連到自己的經驗。')+row(button('think','開始觀察 15 秒'),'<b id="jxThink" role="status"></b>')+M.html()+
      details('答完再看單字、範例和追問',`<b>${word}</b><h3>基礎描述</h3><p>${fact}</p><h3>自然延伸</h3><p>${fact} ${guess}</p><h3>個人連結提示</h3><p>${personal}</p><h3>追問</h3><p>${follow}</p>`))+self();
  }
  function reading(){
    const [t,z,e,focus]=D.readings[index];
    return card(cycle(D.readings.length)+note('自編練習素材，非星宇官方廣播原文')+`<h3>${t}</h3><p>${z}</p><p class="jx-q" lang="en">${e}</p>`+row(button('readZh','聽中文'),button('readEn','聽英文'))+note('停頓與重音練習　'+focus)+M.html())+self();
  }


  function written(){
    const descriptions=['五級難度，完整回想','方向、顏色與符號','圖形與數列規律','語法、同義詞與閱讀'];
    return card(`<h3>四項限時練習</h3>`+note('依過去面試紀錄設計，題型、時限與分數均為自練設定。'))+
      tiles(C.types.map((k,i)=>[k,descriptions[i],state.plan?.done.includes(k)?'已練':null]));
  }
  function memory(){
    return card(`<label>難度 <select id="jxLevel">${opt(C.levels.map(([n,s],i)=>`${['入門','基礎','進階','挑戰','壓力'][i]} · ${n} 組 / ${s} 秒`),level)}</select></label>
      <div id="jxGame"><p>記住座位和需求。畫面消失後，在 30 秒內為每項需求選出座位，未答也會列入結果。</p>${button('memorize','開始記憶',true)}</div>`);
  }
  function countdown(seconds,fn){
    clearInterval(interval);
    const end=Date.now()+seconds*1000;
    const run=()=>{
      const n=Math.max(0,Math.ceil((end-Date.now())/1000));
      $('#jxCount').textContent=n+' 秒';
      if(!n){clearInterval(interval);fn()}
    };
    interval=setInterval(run,200);run();
  }
  function score(n,total,more,desc=''){
    clearInterval(interval);
    const title=names[view]+(view==='memory'?' Lv.'+(level+1):'');
    if(state.plan&&current()[0]==='written'&&!state.plan.done.includes(view))state.plan.done.push(view);
    const ref=view==='memory'?'memory/'+level:view;
    state.weak=state.weak.filter(v=>v!==ref);
    if(n/total<.8)state.weak.unshift(ref);
    log(title,`${n}/${total} ${desc}`,ref);
    if(state.plan)root.querySelector('.jx-strip').outerHTML=strip();
    $('#jxGame').innerHTML=`<h3>${title}　${n} / ${total}　${h(desc)}</h3>`+note('低於八成自動放入複習，僅供練習參考。')+more+row(jump(ref,'重練'),jump('written','選下一項',true));
    if($('#jxLevel'))$('#jxLevel').disabled=false;
  }
  function memorize(){
    const game=$('#jxGame'),data=C.memory(level),recall=C.shuffle(data),seats=C.shuffle(data.map(x=>x[0]));
    $('#jxLevel').disabled=true;
    game.innerHTML='<h3>記住每組配對　<span id="jxCount"></span></h3><div class="jx-seats">'+data.map(([seat,need])=>`<div><b>${seat}</b> ${need}</div>`).join('')+'</div>'+button('recall','提前作答');
    function ask(){
      game.innerHTML='<h3>選出正確座位　<span id="jxCount"></span></h3>'+recall.map(([s,n])=>`<label class="jx-head">${n}<select data-seat><option value="">選座位</option>${seats.map(v=>`<option>${v}</option>`).join('')}</select></label>`).join('')+button('grade','交卷',true);
      function finish(){
        const values=[...game.querySelectorAll('[data-seat]')].map(el=>el.value);
        score(recall.filter(([s],i)=>s===values[i]).length,data.length,recall.map(([s,n],i)=>`<p>${s===values[i]?'✓':'✕'} ${n}　${values[i]||'未答'}　正解 ${s}</p>`).join(''));
      }
      game.querySelector('[data-j=grade]').onclick=finish;countdown(30,finish);
    }
    game.querySelector('[data-j=recall]').onclick=ask;countdown(C.levels[level][1],ask);
  }
  function quiz(){
    const reaction=view==='reaction';
    return card(`<div id="jxGame"><p>${reaction?'看到提示後選擇指定的方向、符號或顏色。共 8 輪，每輪 3 秒，正確作答計算平均反應時間。':'每回 5 題，每題 20 秒。答完查看正解與說明。'}</p>`+button('quiz','開始測驗',true)+'</div>');
  }
  function play(){
    const game=$('#jxGame'),reaction=view==='reaction',count=reaction?8:5,items=C.shuffle(D.english),results=[];
    function show(){
      const i=results.length;
      if(i===count){
        const hits=results.filter(x=>x.ok);
        score(hits.length,count,results.map(x=>`<p>${x.ok?'✓':'✕'} ${h(x.q)}　作答 ${h(x.choice)}　正解 ${h(x.correct)}<br>${h(x.tip)}</p>`).join(''),reaction&&hits.length?'平均 '+Math.round(hits.reduce((n,r)=>n+r.ms,0)/hits.length)+' ms':'');return;
      }
      let q,correct,opts,tip;
      if(reaction){
        const kind=i%3;opts=C.shuffle([['↑','↓','←','→'],['橘','綠','藍','紫'],['●','◆','▲','★']][kind]);correct=C.shuffle(opts)[0];
        q='選出 '+correct;tip='';
      }else if(view==='english'){
        const [prompt,key,a,b,c,why]=items[i];q=prompt;correct=key;opts=[key,a,b,c];tip=why;
      }else [q,correct,opts,tip]=C.logic();
      const started=Date.now();
      const palette={橘:'#a54400',綠:'#13663e',藍:'#144b9b',紫:'#753087'};
      const colors=x=>palette[x]?`<span style="color:${palette[x]}">● ${x}</span>`:h(x);
      game.innerHTML=`<div class="jx-head"><small>第 ${i+1} / ${count} 題</small><b id="jxCount"></b></div><h3 class="jx-q">${reaction?'選出 '+colors(correct):h(q)}</h3><div class="jx-options">${C.shuffle(opts).map(v=>`<button data-choice="${h(v)}">${colors(v)}</button>`).join('')}</div>`;
      function accept(choice){
        if(results.length!==i)return;
        results.push({q,correct,choice,tip,ok:choice===correct,ms:Date.now()-started});show();
      }
      game.querySelectorAll('[data-choice]').forEach(el=>el.onclick=()=>accept(el.dataset.choice));
      countdown(reaction?3:20,()=>accept('逾時'));
    }
    show();
  }
  function results(){
    const sessions=state.history.filter(x=>x.type==='block'&&x.result.startsWith('完成'));
    const lastWeek=state.history.filter(x=>C.days(C.day(),C.day(x.at))<7);
    const counts={};lastWeek.forEach(x=>{if(C.types.includes(x.type)){
      const [a,b]=x.result.split(' ')[0].split('/').map(Number);
      if(!b||!Number.isFinite(a))return;
      counts[x.type]??=[0,0];counts[x.type][0]+=a;counts[x.type][1]+=b;
    }});
    return shortcuts('航空練習室',[['stats','練習統計與備份'],['weak','我的弱點清單'],['mock','模擬與錄音紀錄'],['sprint','一個月衝刺計畫']])+
      card(`<h3>星宇近七天練習</h3><p>練習 ${new Set(lastWeek.map(x=>C.day(x.at))).size} 天　累計完成 ${sessions.length} 個區段　待複習 ${state.weak.length} 項</p>`+
      Object.entries(counts).map(([key,[a,b]])=>`<p>${names[key]}　${a}/${b}　${Math.round(a/b*100)}%</p>`).join('')+
      note('口說依自評整理弱點，筆試依答對題數統計。點選下方項目重新練習。')+
      state.weak.map(k=>jump(k,state.history.find(x=>x.ref===k)?.title||k)).join(''))+
      card('<h3>練習紀錄</h3>'+ (state.history.length?state.history.slice(0,100).map(x=>details(C.day(x.at)+'　'+x.title+'　'+x.result,row(jump(x.ref,'回到練習')))).join(''):note('完成錄音、計時、自評或測驗後，這裡會出現你的紀錄。')))+
      '<div id="jxBackup"></div>'+note('備份含既有備考進度及星宇練習資料。自傳、影片稿與錄製檔只留在這台裝置。');
  }
  function renderNav(top){
    document.body.classList.add('jx-on');
    nav.classList.remove('hidden');
    $('#nav').classList.add('hidden');
    nav.innerHTML=tabs.map(v=>`<button data-j="go:${v}" ${v===top?'class="on" aria-current="page"':''}>${names[v]}</button>`).join('');
  }
  function sharedNav(tab){
    renderNav(({practice:'train',p50:'train',daily:'train',readingLab:'train',reading:'train',stage:'train',mock:'mock',stats:'results',weak:'results',sprint:'results'})[tab]||'library');
  }
  function draw(){
    stopPage();
    const top=tabs.includes(view)?view:({bank:'library',stories:'library',news:'library',apply:'home',plan:'home',interview:'mock',reach:'mock'}[view]||'train');
    renderNav(top);
    setUXContext(view==='home'?'星宇航空 › 準備室':tabs.includes(view)?'航空練習室 › '+names[view]:'星宇航空 › '+names[view],view!=='home');
    const pages={home,apply,video,group,picture,reading,interview,written,news,library,stories,bank:questions,plan:week,train,results,mock,memory,reaction:quiz,logic:quiz,english:quiz,
      reach:()=>card('<h3>雙手同時觸及 210 公分</h3><p>赤腳站穩，可踮腳，不助跑或跳躍。練習一次後放鬆肩膀。以現場指示為準。</p>'+link('https://careers.jx-starlux.com/cabinCrew','星宇招募說明'))};
    root.innerHTML=`<div class="jx-alert" role="alert">${blocked?'本機資料格式異常，已停止寫入。請先備份。':''}</div>`+
      (view==='home'?'':`<h2>${names[view]}</h2>`)+strip()+pages[view]()+`<div class="jx-notice" role="status"></div>`;
    if(view==='results')$('#jxBackup').append(backup);
    if(view==='bank')listQuestions();
    if(view==='video')topics();
    if(root.querySelector('.jx-media')){
      const ref=recordRef(),type=view,title=type==='interview'?find(queue[index]).zh:names[type]+' '+(type==='video'?['中文','英文'][videoLang]:index+1);
      const clipKey=title+' '+ref;
      const other=type==='video'?['A','B'].map((v,i)=>title+' '+v+' video/'+videoLang+'/'+i):[];
      M.mount(root,clipKey,view==='video',({video:90,picture:60,group:300})[view]||120,s=>log(title,s+' 秒',ref,type),other);
    }
    tick();
  }
  function speak(text,lang='en-US'){
    if(!window.speechSynthesis){$('.jx-notice').textContent='此瀏覽器不支援語音朗讀。';return}
    speechSynthesis.cancel();const msg=new SpeechSynthesisUtterance(text);msg.lang=lang;msg.rate=.92;
    msg.onerror=e=>{if(!['interrupted','canceled'].includes(e.error)&&$('.jx-notice'))$('.jx-notice').textContent='無法朗讀，請檢查裝置語音設定。'};
    speechSynthesis.speak(msg);
  }
  function change(el){
    const k=el.id;
    if(el.dataset.check!==undefined){
      const i=+el.dataset.check;state.checks=state.checks.filter(x=>x!==i);if(el.checked)state.checks.push(i);
      save();root.querySelectorAll('h3')[1].textContent='報名清單　'+state.checks.length+' / 8';return;
    }
    if(el.dataset.day){state.schedule[el.dataset.day]=+el.value;if(el.dataset.day===C.day())state.quiet='';save()}
    if(k==='jxDate'){state.date=el.value;save()}
    if(k==='jxBase'){state.base=el.value;save()}
    if(k==='jxLang'){state.lang=el.value;save();chooseLang();draw()}
    if(k==='jxFilter'){filter=el.value;listQuestions()}
    if(k==='jxIndex')go(view+'/'+el.value);
    if(k==='jxLevel'){level=+el.value;go('memory/'+level)}
    if(k==='jxVideoLang'){videoLang=+el.value;go('video/'+videoLang)}
    if(k==='jxRole'){role=+el.value;draw()}
    if(k==='jxIntro'&&el.files[0])importIntro(el.files[0]);
    if(k==='jxFile'&&el.files[0])importBio(el.files[0]);
  }
  async function importIntro(file){
    try{
      if(file.size>30000)throw Error();
      const {introZh,introEn}=JSON.parse(await file.text());
      if(![introZh,introEn].every(x=>typeof x==='string'&&x.trim()&&x.length<=3000))throw Error();
      const saved=draft();
      if((saved.introZh||saved.introEn)&&!confirm('取代本機的中英文自我介紹？'))return;
      if(!store.set('jxPrivate',{...saved,introZh,introEn}))throw Error();
      if(view==='video')draw();
    }catch{$('.jx-alert').textContent='請選擇雙語自我介紹 JSON 檔，並確認裝置空間。'}
  }
  async function importBio(f){
    const status=$('.jx-alert');
    try{
      if(f.size>120000)throw Error();
      const {zh,en}=JSON.parse(await f.text());
      if(![zh,en].every(x=>typeof x==='string'&&x.trim()&&x.length<=15000))throw Error();
      if((draft().zh||draft().en)&&!confirm('要用這份檔案取代本機的中英文自傳嗎？'))return;
      if(!store.set('jxPrivate',{...draft(),zh,en}))throw Error();
      if(view==='video'){draw();$('.jx-notice').textContent='已在這台裝置匯入中英文自傳。'}
    }catch{status.textContent='請選擇雙語自傳 JSON 檔，並確認本機空間。'}
  }
  root.addEventListener('change',e=>change(e.target));
  root.addEventListener('input',({target:el})=>{
    if(el.id==='jxSearch'){query=el.value;listQuestions();return}
    if(el.id==='jxBio'||el.matches('.jx-script')){
      const key=el.id==='jxBio'?(videoLang?'en':'zh'):scriptKey();
      if(!store.set('jxPrivate',{...draft(),[key]:el.value}))$('.jx-alert').textContent='無法儲存，請複製文字後檢查空間。';
      if(el.id==='jxBio')topics();
    }
  });
  function click(e){
    const el=e.target.closest('[data-j]');if(!el)return;
    const [action,arg]=el.dataset.j.split(':');
    const p=state.plan;
    switch(action){
      case 'dailyWeak':case 'dailyOK':{
        if(blocked||state.history.some(x=>x.type==='daily'&&C.day(x.at)===C.day()))return;
        const q=find(arg),ref='interview/'+arg,weak=action==='dailyWeak';
        const before=JSON.stringify(state);
        state.weak=state.weak.filter(x=>x!==ref);
        if(weak)state.weak.unshift(ref);
        if(!log(q.zh,weak?'需複習':'已練習',ref,'daily')){
          state=JSON.parse(before);
          return;
        }
        draw();
        $('.jx-notice').textContent='今日一題已完成';
        break;
      }
      case 'go':go(arg);break;
      case 'mode':if(!p){state.quiet='';state.plan={mode:arg,step:0};step()}break;
      case 'resume':resume();break;
      case 'pause':if(running)pause();else{if(!p.left)p.left=60;stamp=Date.now();running=true}tick();break;
      case 'nextStep':advance();break;
      case 'skip':advance(true);break;
      case 'end':pause();state.plan=null;log(titles[p.mode],'提前結束，已保留練習紀錄','home','session');go('results');break;
      case 'rest':if(state.quiet===C.day()||state.schedule[C.day()]===0){state.quiet='';if(!state.schedule[C.day()])state.schedule[C.day()]=35}else state.quiet=C.day();save();draw();break;
      case 'prompt':{const a=$('.jx-script');a.hidden=!a.hidden;el.textContent=a.hidden?'顯示提詞':'切換無稿';break}
      case 'weak':case 'ok':{
        const ref=recordRef(),q=view==='interview'?find(queue[index]).zh:names[view]+' '+(index+1);
        const missing=[...root.querySelectorAll('[data-self]:not(:checked)')].map(x=>x.parentElement.textContent);
        state.weak=state.weak.filter(v=>v!==ref);
        if(action==='weak')state.weak.unshift(ref);
        const result=(action==='weak'?'需複習':'已自評')+(missing.length?' · 再確認 '+missing.join('、'):' · 四項完成');
        log(q,result,ref,'review');$('.jx-feedback').textContent=result;break;
      }
      case 'flip':english=!english;draw();break;
      case 'follow':{
        const id=queue[index];log(find(id).zh,'已練習','interview/'+id,'interview');
        if(p?.mode==='exam'&&current()[0]==='interview'&&task==='interview/0'){p.round=index+1;save()}
        if(++index<queue.length){chooseLang();draw();window.scrollTo(0,0)}
        else if(p?.mode==='exam'&&task==='interview/0'&&p.round===queue.length)advance();
        else go('mock');break;
      }
      case 'random':go('interview/'+C.shuffle(bank())[0].id);break;
      case 'say':{const q=find(queue[index]);speak(english&&q.en?q.en:q.zh,english&&q.en?'en-US':'zh-TW');break}
      case 'readZh':speak(D.readings[index][1],'zh-TW');break;
      case 'readEn':speak(D.readings[index][2]);break;
      case 'peer':{
        const box=$('.jx-peer'),a=D.groups[index],peers=['A　'+a[1],'B　'+a[2],'C　Which option would be most practical for our group?','D　Can we agree on what to do first?'];
        const i=Number(box.dataset.i??(role?1:0));box.textContent=peers[i];box.dataset.i=(i+1)%4;break;
      }
      case 'voice':{const s=$('.jx-peer').textContent;speak(s.includes('　')?s.split('　')[1]:D.groups[index][0]);break}
      case 'shuffle':case 'prevItem':case 'nextItem':{
        const n=$('#jxIndex').options.length;go(view+'/'+((index+(action==='shuffle'?1+Math.floor(Math.random()*(n-1)):action==='prevItem'?n-1:1))%n));break;
      }
      case 'think':$('#jxThink').innerHTML='<span id="jxCount"></span>';countdown(15,()=>$('#jxThink').textContent='請開始英文敘述');break;
      case 'memorize':memorize();break;
      case 'quiz':play();break;
    }
  }
  root.addEventListener('click',click);nav.addEventListener('click',click);
  $('#contextBack').addEventListener('click',e=>{
    if(!view)return;
    e.stopImmediatePropagation();
    go(C.types.includes(view)?'written':['news','bank','stories'].includes(view)?'library':'home');
  },true);
  window.addEventListener('ci:final-ready',()=>{
    if(view==='bank')listQuestions();
    if(view==='interview'&&queue[index]?.startsWith('b')&&!root.querySelector('.jx-media')){
      if(find(queue[index]))draw();else go('bank');
    }
  });
  return {open,go,leave,reload,sharedNav,route:()=>task,active:()=>!!view};

})();
