/* Each classroom opens from its personal link once per browser. The fragment never
   goes to GitHub. Only encrypted lesson JSON is unpacked, never executable code. */
(async () => {
  'use strict';
  const page=document.body.dataset.lesson;
  const msg=document.getElementById('class-entry');
  const fallback='aarav-ela-class-access-v1';
  const source={portal:'AARAV_PORTAL_DATA',dec28:'AARAV_DEC28',app:'AARAV_DATA',chapter2:'AARAV_CH2_DATA'};
  const code=new URLSearchParams(location.hash.slice(1)).get('class');
  const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  const makeKey=s=>crypto.subtle.importKey('raw',bytes(s),'AES-GCM',false,['decrypt']);
  const tell=(title,body)=>{
    msg.querySelector('h1').textContent=title;
    msg.querySelector('p').textContent=body;
    msg.hidden=false;
  };
  function loadScript(url){
    return new Promise((resolve,reject)=>{
      const el=document.createElement('script');
      el.src='./'+url+'.js?v=grade5-1229b';
      el.onload=resolve;el.onerror=reject;document.body.append(el);
    });
  }
  addEventListener('hashchange',()=>{ if(location.hash.startsWith('#class='))location.reload(); });
  try {
    if(!window.ELADevice||!window.ELAPacks)throw Error('not ready');
    await ELADevice.connect();
    const grant=code&&/^[a-zA-Z0-9_-]{43}$/.test(code);
    let key=grant?await makeKey(code):await ELADevice.remembered();
    if(!key){
      try {const local=localStorage.getItem(fallback)||sessionStorage.getItem(fallback);if(local)key=await makeKey(local);}catch{}
    }
    if(!key){
      tell('Open your class link','Use the full link your teacher sent you. Open it in your usual browser to continue your work. You won’t need a password.');
      return;
    }
    const sections=['SuchiRubrics'];
    if(source[page])sections.push(source[page]);
    for(const name of sections) {
      if(!window.ELAPacks[name])throw Error('missing page');
      const packed=bytes(window.ELAPacks[name]);
      let plain;
      try{
        plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:packed.subarray(0,12),additionalData:new TextEncoder().encode(name)},key,packed.subarray(12));
      }catch{
        tell('Check your class link','Open the complete link from your teacher. Your saved work has not been deleted.');
        return;
      }
      if(page!=='teacher')window[name]=JSON.parse(new TextDecoder().decode(plain));
    }
    let saved=!grant;
    if(grant){
      try {await ELADevice.remember(key);saved=true;} catch {
        try{localStorage.setItem(fallback,code);saved=true;}catch{
          try{sessionStorage.setItem(fallback,code);saved=true;}catch{}
        }
      }
    }
    if(saved&&code)history.replaceState(null,'',location.pathname+location.search);
    if(!saved&&code) {
      // With every browser storage option disabled, keep the link only on internal navigation.
      document.addEventListener('click',e=>{
        const a=e.target.closest('a[href]');if(!a)return;
        const url=new URL(a.href);
        if(url.origin===location.origin&&url.pathname.startsWith(new URL('./',location.href).pathname))a.hash='class='+code;
      },true);
    }
    await ELADevice.init();
    if(page!=='teacher'){
      ELADevice.mount();
      await loadScript('suchi-checker');
    }
    await loadScript(page);
    document.title=document.body.dataset.lessonTitle;
    msg.hidden=true;
    const main=document.getElementById('class-content');
    main.hidden=false;
    ELADevice.refresh();
  }catch(e){
    tell('Let’s try again','Refresh the page to load your lesson. Keep this browser’s site data so you can return to your saved work.');
  }
})();
