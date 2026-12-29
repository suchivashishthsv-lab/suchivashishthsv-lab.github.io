/* All student lessons open directly, including bookmarked pages and links
   forwarded without a fragment. Keep the separate report's existing controls. */
(async () => {
  'use strict';
  const page=document.body.dataset.lesson;
  const msg=document.getElementById('class-entry');
  const sources={
    portal:['AARAV_PORTAL_DATA','portal-data'],
    app:['AARAV_DATA','curriculum'],
    chapter2:['AARAV_CH2_DATA','chapter2-data'],
    dec28:['AARAV_DEC28','dec28-data']
  };
  const code=new URLSearchParams(location.hash.slice(1)).get('class');
  function tell(title,body) {
    msg.querySelector('h1').textContent=title;
    msg.querySelector('p').textContent=body;
    msg.hidden=false;
  }
  function load(name) {
    return new Promise((resolve,reject)=>{
      const el=document.createElement('script');
      el.src='./'+name+'.js?v=grade5-open3';
      el.onload=resolve;
      el.onerror=reject;
      document.body.append(el);
    });
  }
  async function reportPermission() {
    // The original teacher proof and local passphrase remain separate
    // from lesson access. An old or incomplete link cannot block a student.
    const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
    const makeKey=s=>crypto.subtle.importKey('raw',bytes(s),'AES-GCM',false,['decrypt']);
    try {
      const incoming=code && /^[a-zA-Z0-9_-]{43}$/.test(code);
      let key=incoming?await makeKey(code):await ELADevice.remembered();
      if(!key){
        const old=localStorage.getItem('aarav-ela-class-access-v1')||sessionStorage.getItem('aarav-ela-class-access-v1');
        if(old)key=await makeKey(old);
      }
      if(!key)return false;
      if(!window.ELAPacks?.SuchiRubrics)await load('teacher-proof');
      const proof=bytes(window.ELAPacks.SuchiRubrics);
      await crypto.subtle.decrypt({name:'AES-GCM',iv:proof.subarray(0,12),additionalData:new TextEncoder().encode('SuchiRubrics')},key,proof.subarray(12));
      if(incoming)await ELADevice.remember(key).catch(()=>{});
      return true;
    }catch{return false;}
  }
  try {
    if(code!==null){
      try{history.replaceState(null,'',location.pathname+location.search);}catch{}
    }
    if(!window.ELADevice)await load('persistence');
    await ELADevice.connect();
    if(page==='teacher'){
      if(!await reportPermission()){
        tell('Teacher report','Open your teacher link on the device you use to review writing.');
        const back=document.createElement('a');
        back.href='./';back.textContent='Open student lessons';
        msg.append(back);
        return;
      }
    }else{
      // Older bookmarks can briefly serve cached bundles. Fetch the public
      // version if the browser did not receive the current lesson scripts.
      const [globalName,script]=sources[page];
      if(!window[globalName])await load(script);
      if(!window.SuchiRubrics)await load('suchi-rubrics');
      if(!window[globalName]||!window.SuchiRubrics)throw Error('Lesson unavailable');
      if(code)void reportPermission();
    }
    await ELADevice.init();
    if(page!=='teacher'){
      ELADevice.mount();
      await load('suchi-checker');
    }
    await load(page);
    document.title=document.body.dataset.lessonTitle;
    msg.hidden=true;
    document.getElementById('class-content').hidden=false;
    ELADevice.refresh();
  }catch{
    tell('The lesson couldn’t load','Check your connection and try again. Keep your browser data so you can continue your saved work.');
    const retry=document.createElement('button');
    retry.type='button';retry.textContent='Try again';retry.onclick=()=>location.reload();
    msg.append(retry);
  }
})();
