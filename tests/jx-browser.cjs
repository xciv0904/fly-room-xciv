const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),http=require('node:http');
const root=path.resolve(__dirname,'..'),out=fs.mkdtempSync(path.join(os.tmpdir(),'fly-room-jx-'));
const server=http.createServer((req,res)=>{try{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/\/$/,'/index.html'));if(!file.startsWith(root+path.sep))throw Error();res.setHeader('Content-Type',({'.jpg':'image/jpeg','.js':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json'})[path.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file));}catch{res.writeHead(404).end();}});
(async()=>{
 let browser;
 try {
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
  const origin=process.env.JX_LIVE||'http://127.0.0.1:'+server.address().port+'/';
  browser=await chromium.launch({headless:true,args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});
  const context=await browser.newContext({permissions:['camera','microphone'],timezoneId:'Asia/Taipei',viewport:{width:390,height:844}});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
  page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon'))console.error(m.text())});
  page.setDefaultTimeout(6500);
  await page.addInitScript(()=>{
    localStorage.setItem('fa_gate','vrpmjf');localStorage.setItem('fa_onboarded','true');localStorage.setItem('fa_bannerDismissed','true');
    if(!localStorage.getItem('setup')){
      localStorage.setItem('fa_ciSprintChecks','{"w0i0":true}');localStorage.setItem('fa_practiced','{"1":4}');
      localStorage.setItem('fa_stars','[1]');localStorage.setItem('fa_uxRoute','"ci/home"');localStorage.setItem('setup','1');
    }
  });
  const el=s=>page.locator(s),btn=k=>el('[data-j="'+k+'"]').first().click(),txt=()=>el('#tab-jx').innerText();
  const go=async x=>{await page.evaluate(arg=>window.JXRoom.go(arg),x);await el('#tab-jx:visible').waitFor()};
  const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('fa_jxPractice')));
  async function layout(id){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' overflow')}
  console.log('screens',out);
  await page.goto(origin);await el('#tab-jx .jx-hero').waitFor();
  await page.waitForFunction(()=>window.CIFinalPrep?.registered?.length);
  assert.match(await txt(),/星宇航空準備室/);assert.doesNotMatch(await page.locator('body').innerText(),/華航/);
  await page.screenshot({path:out+'/mobile.png',fullPage:true});
  const navTo=key=>el('#jxNav [data-j="go:'+key+'"]').click();
  const shared=key=>el('#tab-jx [data-go="'+key+'"]').click();
  const routes=['practice','bank','p50','daily','mock','stage','readingLab','reading','tools','review','airlines','safety','stats','weak','sprint'];
  assert.deepEqual(await el('#jxNav button').allTextContents(),['首頁','練習','模擬','成果','更多']);
  await el('.room-shortcuts [data-j="go:library"]').click();
  assert.equal(await el('#tab-jx .room-menu [data-go]').count(),routes.length);
  await page.screenshot({path:out+'/directory.png',fullPage:true});
  for(const key of routes){
    await shared(key);
    const section=el('#tab-'+key+':visible');await section.waitFor();
    assert.equal(new URL(page.url()).hash,'#'+key);
    assert.equal(await el('nav:visible').count(),1);
    assert.equal(await el('#jxNav [aria-current=page]:visible').count(),1);
    assert.equal(await section.locator('[data-open-final-study]:visible,[data-go="eva"]:visible,[data-go="ciBroadcast"]:visible').count(),0,key);
    await layout('shared '+key);
    if(key==='bank'){
      await page.waitForFunction(()=>document.querySelector('#bCount')?.textContent===DATA.length+' 題');
      assert.equal(await el('#bAirline .on').innerText(),'全部');
      await el('#bAirline [data-a="星宇"]').click();await el('#bankList .card>details>summary').first().click();
      await el('#bankList .qa:visible').first().waitFor();
      await el('#bAirline [data-a=""]').click();
    }
    if(key==='practice'||key==='p50'||key==='mock'){
      assert.equal(await section.locator('.chips [data-a].on').first().innerText(),'星宇');
    }
    if(key==='review'){
      assert.match(await el('#reviewList h2').first().innerText(),/星宇/);
      assert.equal(await el('.ci-real-review .shared-review:visible').count(),3);
    }
    if(key==='stats')assert.equal(await el('#tab-stats #backupCard:visible').count(),1);
    if(key==='tools')for(const k of ['frame','phrase','card','story','pronounce'])await el('#toolNav [data-x="'+k+'"]').click();
    if(key==='stage')for(const k of ['gd','pic','pa','phy'])await el('#stageNav [data-x="'+k+'"]').click();
    await el('#contextBack').click();await el('#tab-jx .room-menu:visible').waitFor();
  }
  for(const [top,key] of [['train','daily'],['mock','mock'],['results','stats'],['home','bank']]){
    await navTo(top);await shared(key);await el('#tab-'+key+':visible').waitFor();
  }
  await navTo('library');await btn('go:bank');await shared('bank');
  await page.goBack();await el('#jxFilter').waitFor();
  await page.goForward();await el('#tab-bank:visible').waitFor();
  await navTo('home');assert.match(await txt(),/星宇航空準備室/);
  console.log('PASS: 15 shared routes, submenus, default airlines, archives, browser history and main shortcuts');
  await btn('go:apply');await el('[data-check="6"]').check();await el('#jxBase').selectOption('RMQ');await el('#jxDate').fill('2027-02-07');
  await page.reload();await btn('go:home');assert.match(await txt(),/2027.02.07/);assert.equal((await state()).base,'RMQ');
  for(const w of [390,768,1280]){
    await page.setViewportSize({width:w,height:850});
    for(const v of ['home','train','apply','video','picture/0','group/0','reading/2','written','mock','stories','library','results','news','interview/0','bank','plan']){
      await go(v);await layout(v);
      if(v==='home'&&w===1280)await page.screenshot({path:out+'/desktop.png',fullPage:true});
      if(v==='picture/0'&&w===390)await page.screenshot({path:out+'/picture.png',fullPage:true});
    }
  }
  await go('bank');await el('#jxFilter').selectOption('r');assert.equal(await el('#jxList>details').count(),9);
  await el('#jxFilter').selectOption('b');assert.equal(await el('#jxList>details').count(),63);
  assert.doesNotMatch(await el('#jxList').textContent(),/Cathay’s premium image/);
  const oldQuestion=await el('#jxList [data-j^="go:interview/b"]').first().getAttribute('data-j');
  await go(oldQuestion.substring(3));await el('.jx-q').waitFor();await page.reload();await el('.jx-q').waitFor();
  assert.equal(await page.evaluate(()=>location.hash),'#jx/'+oldQuestion.substring(3));
  await go('interview/0');await el('#jxLang').selectOption('zh');await btn('weak');assert.equal((await state()).weak.length,1);
  await btn('follow');assert.match(await txt(),/還有其他客訴/);await btn('flip');assert.match(await txt(),/another example/);
  await go('video');await el('#jxFile').setInputFiles({name:'bio.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({zh:'孕婦旅客測試',en:'private-sample'}))});
  await page.waitForFunction(()=>document.querySelector('#jxBio').value.includes('孕婦'));await el('#jxVideoLang').selectOption('1');
  assert.equal(await el('#jxBio').inputValue(),'private-sample');
  await btn('prompt');assert.ok(!await el('.jx-script').isVisible());
  await el('[data-m=start]').click();await el('[data-m=stop]:enabled').waitFor();
  await page.waitForTimeout(750);await el('[data-m=stop]').click();await el('.jx-take video').waitFor();
  await page.reload();await el('.jx-take video').waitFor();
  await el('#jxIntro').setInputFiles({name:'intro.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({introZh:'中文自介',introEn:'private-intro'}))});
  await page.waitForFunction(()=>document.querySelector('.jx-script').value==='private-intro');
  await el('#jxVideoLang').selectOption('0');
  assert.equal(await el('.jx-script').inputValue(),'中文自介');
  await page.reload();await el('.jx-script').waitFor();
  assert.equal(await el('.jx-script').inputValue(),'中文自介');
  await go('group/0');await btn('peer');assert.match(await txt(),/Kaohsiung/);
  for(let i=0;i<40;i++){await go('picture/'+i);await page.waitForFunction(()=>document.querySelector('.jx-scene img')?.naturalWidth>1000)}
  await go('memory/4');await btn('memorize');assert.equal(await el('.jx-seats div').count(),10);await btn('recall');await btn('grade');assert.match(await txt(),/0 \/ 10/);
  for(const v of ['reaction','logic','english']){
    await go(v);await btn('quiz');
    for(let i=0;i<(v==='reaction'?8:5);i++)await el('[data-choice]').first().click();
    assert.match(await txt(),/正解/);
  }
  await go('home');await btn('mode:10');await btn('pause');await page.reload();await btn('pause');await btn('nextStep');assert.equal((await state()).plan.step,1);await btn('end');
  await go('mock');await btn('mode:exam');for(let i=0;i<4;i++)await btn('nextStep');
  await btn('follow');await page.reload();await el('.jx-q').waitFor();assert.match(await txt(),/第 2 \/ 6 題/);
  for(let i=1;i<6;i++)await btn('follow');
  assert.equal((await state()).plan.step,5);
  for(const v of ['memory','reaction','logic','english']){
    await btn('go:'+v);
    if(v==='memory'){await btn('memorize');await btn('recall');await btn('grade')}
    else{await btn('quiz');for(let i=0;i<(v==='reaction'?8:5);i++)await el('[data-choice]').first().click()}
    if(v!=='english')await btn('go:written');
  }
  await btn('nextStep');assert.equal((await state()).plan,null);
  const download=page.waitForEvent('download');await el('#expBtn').click();
  const json=fs.readFileSync(await (await download).path(),'utf8');
  assert.ok(!json.includes('private-sample')&&!json.includes('private-intro'));assert.ok(JSON.parse(json).jxPractice.history.length>5);
  await page.goto(origin+'#ci/home');await el('#ciApp .prep-root').waitFor();await el('#nav [data-t=eva]').click();await el('.jx-hero').waitFor();
  const old=await page.evaluate(()=>['ciSprintChecks','practiced','stars'].map(k=>localStorage.getItem('fa_'+k)));
  assert.deepEqual(old,['{"w0i0":true}','{"1":4}','[1]']);
  await shared('practice');await el('#drawBtn').click();await el('#revealBtn').click();
  await el('#ansArea .ansbox').first().waitFor();
  await navTo('mock');await shared('mock');await el('#mDraw').click();await el('#mCard:visible').waitFor();
  await navTo('results');await shared('stats');await el('#backupCard:visible').waitFor();
  await navTo('home');await el('.jx-hero').waitFor();
  await el('[data-j^="dailyWeak:"]').click();
  await page.reload();await el('.jx-daily').waitFor();
  assert.match(await txt(),/今天這一題，完成了/);
  const daily=(await state()).history.filter(x=>x.type==='daily');
  assert.equal(daily.length,1);
  assert.ok((await state()).weak.includes(daily[0].ref));
  assert.deepEqual(errors,[]);console.log('PASS: STARLUX modes, picture assets, scores, recording, history, privacy, navigation and layouts');
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
