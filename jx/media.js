/* Separate local store. Clips and scripts never enter the site backup or a request. */
window.JXMedia=(()=>{
  let live,serial=0,tick;
  function clips(method,key){
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open('fly-room-jx-clips',2);
      req.onupgradeneeded=()=>{
        const store=req.result.objectStoreNames.contains('clips')?req.transaction.objectStore('clips'):req.result.createObjectStore('clips',{keyPath:'id'});
        store.createIndex('label','label');
      };
      req.onerror=()=>reject(req.error);
      req.onsuccess=()=>{
        const db=req.result;
        const tx=db.transaction('clips',method==='getAll'?'readonly':'readwrite');
        const table=tx.objectStore('clips');
        const q=method==='getAll'?table.index('label').getAll(key):table[method](key);
        tx.oncomplete=()=>{resolve(q.result);db?.close()};
        tx.onabort=()=>{db.close();reject(tx.error)};
      };
    });
  }
  const urls=[];
  function stop(){
    clearInterval(tick);
    const current=live;
    live=null;
    if(!current)return;
    if(current.rec?.state==='recording')current.rec.stop();
    current.stream?.getTracks().forEach(t=>t.stop());
    if(current.preview){current.preview.srcObject=null;current.preview.hidden=true}
    current.start.disabled=false;current.finish.disabled=true;
  }
  function leave(){
    serial++;
    stop();
    urls.splice(0).forEach(u=>URL.revokeObjectURL(u));
  }
  function html(video=false){
    return `<div class="jx-media"><video playsinline muted hidden class="jx-preview"></video>
    <div class="jx-row"><button data-m="start" class="jx-primary">${video?'錄影':'錄音'}作答</button>
    <button data-m="timer">僅計時</button><button data-m="stop" disabled>停止</button>
    <b class="jx-clock">00:00</b></div><div role="status" class="jx-status">只存本機，不會上傳。可下載或刪除。</div><div class="jx-takes"></div></div>`;
  }
  function mount(host,label,video,limit,onDone,otherLabel){
    const box=host.querySelector('.jx-media');if(!box)return;
    const get=s=>box.querySelector(s), start=get('[data-m=start]'),finish=get('[data-m=stop]'),status=get('.jx-status'),timer=get('[data-m=timer]'),preview=get('video');
    function add(item,saved){
      if(!box.isConnected)return;
      const u=URL.createObjectURL(item.blob);urls.push(u);
      const row=document.createElement('div');row.className='jx-take';
      const media=document.createElement(item.video?'video':'audio');
      media.src=u;media.controls=true;media.playsInline=true;media.preload='metadata';
      const a=document.createElement('a');a.href=u;a.download='STARLUX-'+item.id+(item.blob.type.includes('mp4')?(item.video?'.mp4':'.m4a'):'.webm');a.textContent='下載';
      const del=document.createElement('button');del.textContent='刪除此筆';del.onclick=async()=>{
        if(!confirm('刪除這一筆本機錄製檔？'))return;
        try{if(saved)await clips('delete',item.id);media.pause();row.remove();URL.revokeObjectURL(u)}catch{status.textContent='刪除失敗，請重試。'}
      };
      const info=document.createElement('small');info.textContent=(item.video?(item.label.endsWith('/1')?'B 稿　':'A 稿　'):'')+new Date(item.id).toLocaleString('zh-TW')+'　'+item.seconds+' 秒';
      row.append(info,media,a,del);get('.jx-takes').prepend(row);
    }
    const labels=otherLabel?[label,otherLabel]:[label];
    Promise.all(labels.map(k=>clips('getAll',k))).then(lists=>lists.flat().sort((a,b)=>a.id-b.id).forEach(c=>add(c,true))).catch(()=>status.textContent='無法開啟本機錄製庫，完成後請直接下載。');
    async function begin(plain){
      if(live||start.disabled)return;
      const mine=++serial;
      timer.disabled=start.disabled=true;status.textContent='準備中…';
      let stream,rec;
      try{
        if(!plain){
          if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error();
          stream=await navigator.mediaDevices.getUserMedia({audio:true,video:video?{facingMode:'user',width:{ideal:720},height:{ideal:960}}:false});
          if(mine!==serial||!box.isConnected){stream.getTracks().forEach(t=>t.stop());return}
          rec=new MediaRecorder(stream);
          if(video){preview.hidden=false;preview.srcObject=stream;preview.play().catch(()=>{})}
        }
        const id=Date.now(),chunks=[];
        function done(){
          if(live?.id!==id)return;
          const seconds=Math.max(1,Math.round((Date.now()-id)/1000));
          stop();timer.disabled=false;status.textContent='完成 '+seconds+' 秒'+(plain?'':'，正在儲存…');
          onDone(seconds);
        }
        if(rec){
          rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
          rec.onstop=async()=>{
            if(live?.id===id)done();
            if(!chunks.length){status.textContent='沒有收到錄製資料，請再試一次。';return}
            const item={id,label,video,seconds:Math.max(1,Math.round((Date.now()-id)/1000)),blob:new Blob(chunks,{type:rec.mimeType||chunks[0].type})};
            try{await clips('put',item);add(item,true);status.textContent='已存入這台裝置，可回放比較。'}
            catch{add(item,false);status.textContent='儲存失敗，離開前請立即下載。'}
          };
          rec.start();
        }
        live={rec,stream,preview,start,finish,id};
        finish.disabled=false;finish.onclick=done;
        status.textContent=plain?'計時中，沒有錄製。':video?'正在錄影，30 秒自動停止。':'錄音中，最長 '+limit+' 秒。';
        function update(){
          const n=Math.floor((Date.now()-id)/1000);
          get('.jx-clock').textContent=[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':');
          const script=host.querySelector('.jx-script');
          if(script&&!script.hidden)script.scrollTop=Math.max(0,script.scrollHeight-script.clientHeight)*Math.min(1,n/(limit-2));
          if(n>=limit)done();
        }
        update();tick=setInterval(update,200);
      }catch{
        stream?.getTracks().forEach(t=>t.stop());stop();preview.hidden=true;
        start.disabled=timer.disabled=false;status.textContent='無法錄製。請確認相機或麥克風權限，也可選「僅計時」練習。';
      }
    }
    start.onclick=()=>begin(false);timer.onclick=()=>begin(true);
  }
  return {mount,html,leave};
})();
