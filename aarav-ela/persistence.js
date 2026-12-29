/* Grade 5 ELA. Only this student's four on-device data sets are read or exported.
   The original keys remain in place. Backups contain no invitation or teacher credentials. */
(() => {
  'use strict';
  const keys = {
    legacy: 'aarav-ela-adventure-v1', portal: 'aarav-ela-portal-v1',
    dec28: 'aarav-ela-dec28-v1', writingChecker: 'suchi-ed-writing-checker-v2'
  };
  const id = k => Object.keys(keys).find(x => keys[x] === k);
  const slot = 'aarav-ela-autosave-v1';
  const dateKey = k => slot + ':' + k;
  const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  const object = v => v != null && typeof v === 'object' && !Array.isArray(v);
  const clone = o => JSON.parse(JSON.stringify(o));
  const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
  const parse = value => {
    try { return JSON.parse(value, (k,v) => ['__proto__','prototype','constructor'].includes(k) ? undefined : v); }
    catch { return null; }
  };
  const localGet = key => { try { return localStorage.getItem(key); } catch { return null; } };
  function putLocal(k,s) {
    try { localStorage.setItem(k,s); return localStorage.getItem(k) === s; } catch { return false; }
  }
  let db, localWorks=false, durable=false, recovered=false, conflicts=false, lastSnapshot=0;
  let requested=false, ready=false;
  const working = {}, baseline = {}, revisions = {}, failed=new Set(), writing=new Set(), noMirror=new Set();
  const dateLabel = n => new Date(n).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  const dbOpen = () => new Promise(resolve => {
    let ended=false;
    const done = result => { if(ended) { result?.close();return; } ended=true;clearTimeout(timer);resolve(result); };
    const timer=setTimeout(()=>done(null),3500);
    try {
      const req = indexedDB.open('aarav-grade5-ela-device-v1',1);
      req.onupgradeneeded=()=>{ req.result.createObjectStore('records'); };
      req.onsuccess=()=>{req.result.onversionchange=()=>req.result.close();done(req.result)};
      req.onerror=req.onblocked=()=>done(null);
    } catch { done(null); }
  });
  function record(key, value) {
    return new Promise((resolve,reject) => {
      if(!db) return reject(new Error('No device database'));
      const write=value!==undefined;
      const tx=db.transaction('records', write?'readwrite':'readonly');
      const store=tx.objectStore('records');
      let result;
      const req=store.get(key);
      req.onsuccess=()=>{
        result=req.result;
        if(!write)return;
        // An old tab finishing a write must not replace a newer revision.
        if(key.startsWith('latest:') && result?.time > value.time) return;
        store.put(value,key);
      };
      tx.oncomplete=()=>resolve(write?true:result);
      tx.onabort=tx.onerror=()=>reject(tx.error||new Error('Device could not save'));
    });
  }
  const loadRecord=key=>record(key).catch(()=>null);
  function config(data,section) {
    if(!object(data)) return null;
    const check=clone(data);
    for(const name of ['answers','attempts','ixl','writing','spelling','revision','writingChecks','spellWords','lastActivity','finishedAt','words','spellDrafts','responses']) {
      if(own(check,name) && !object(check[name]))return null;
    }
    if(own(check,'name') && typeof check.name!=='string')return null;
    for(const name of ['done','known','customWords','customMastered']){
      if(own(check,name)&&(!Array.isArray(check[name])||check[name].some(v=>typeof v!=='string')))return null;
    }
    if(section==='legacy'&&own(check,'chapter2')&&!config(check.chapter2,'chapter2'))return null;
    if(section==='writingChecker'){
      if(own(check,'responses'))for(const [k,r] of Object.entries(check.responses)){
        if(!/^(chapter1|chapter2|portal|dec28):/.test(k) || !object(r))delete check.responses[k];
        else if(r.attempts && !Array.isArray(r.attempts))return null;
      }
    }
    return check;
  }
  const hasData = o => object(o) && Object.keys(o).length>0;
  // Preserve independent edits, including word lists, when two lesson tabs are open.
  function delta(base,change,live) {
    if(same(base,change))return live;
    if(same(live,base)||live===undefined)return change;
    if((base===undefined||Array.isArray(base))&&Array.isArray(change)&&Array.isArray(live)) {
      base=base||[];
      if(change.every(x=>typeof x==='string')&&live.every(x=>typeof x==='string'))
        return Array.from(new Set([...live.filter(x=>!base.includes(x)||change.includes(x)),...change.filter(x=>!base.includes(x))]));
      return [...live,...change.filter(x=>!base.some(y=>same(y,x))&&!live.some(y=>same(y,x)))];
    }
    if(object(change)&&object(live)){
      const next={...live};
      for(const [k,v] of Object.entries(change)){
        const merged=delta(base?.[k],v,live[k]);
        if(merged!==undefined)next[k]=merged;
      }
      return next;
    }
    return change;
  }
  // Add missing work without resetting another lesson. Keep newer drafts and both attempt histories.
  function combine(main,other,name=''){
    if(other===undefined)return main;
    if(main==null||main==='')return other;
    if(Array.isArray(main)&&Array.isArray(other)){
      const all=[...main,...other.filter(x=>!main.some(y=>same(y,x)))];
      if(name==='attempts')all.sort((a,b)=>String(a?.submittedAt||'').localeCompare(String(b?.submittedAt||'')));
      return all;
    }
    if(object(main)&&object(other)){
      const out={...main};
      for(const [k,v] of Object.entries(other))out[k]=combine(main[k],v,k);
      if((name==='attempts'||name==='writingChecks'))for(const k in out)out[k]=Math.max(Number(main[k])||0,Number(other[k])||0);
      return out;
    }
    if(typeof main==='boolean'&&typeof other==='boolean')return main||other;
    return main;
  }
  function tally(o){
    const sections=[o.legacy,o.legacy?.chapter2,o.portal,o.dec28].filter(Boolean);
    const total=sections.reduce((x,s)=>x+Object.keys(s.answers||{}).length,0);
    const words=(o.legacy?.known?.length||0)+(o.legacy?.chapter2?.known?.length||0)+
      (o.portal?.customMastered?.length||0)+Object.values(o.portal?.spellWords||{}).filter(w=>w?.mastered).length+
      Object.values(o.dec28?.words||{}).filter(w=>w?.mastered).length;
    const drafts=new Set();
    for(const [key,r] of Object.entries(o.writingChecker?.responses||{}))if(r?.draft||r?.revision||r?.attempts?.length)drafts.add(key);
    for(const [s,name] of [[o.legacy,'chapter1'],[o.legacy?.chapter2,'chapter2'],[o.portal,'portal'],[o.dec28,'dec28']])
      for(const [qid,a] of Object.entries(s?.writing||{}))if(a)drafts.add(name+':'+qid);
    const ixl=sections.reduce((x,s)=>x+Object.keys(s.ixl||{}).length,0);
    const qty=(n,label)=>n+' '+label+(n===1?'':'s');
    return [qty(total,'question')+' answered',qty(words,'word')+' learned',qty(drafts.size,'writing task'),qty(ixl,'IXL record')].join(' · ');
  }
  const time = ()=>Math.max(0,...Object.values(revisions));
  const hasWork = o => [o.legacy,o.legacy?.chapter2,o.portal,o.dec28].some(s=>s&&
      (s.done?.length||s.known?.length||s.customWords?.length||s.homeworkDone||
      ['answers','attempts','writing','ixl','words','spellWords','spellDrafts','spelling'].some(k=>hasData(s[k]))))||
      Object.values(o.writingChecker?.responses||{}).some(r=>r?.draft||r?.revision||r?.attempts?.length);
  function snapshot(o=baseline){
    const data={};
    for(const k of Object.keys(keys))data[k]=clone(o[k]||{});
    return {version:5,student:'aarav-grade5-ela',exportedAt:new Date().toISOString(),...data};
  }
  async function checkpoint(reason,forced=false) {
    if(!db||!hasWork(baseline)||(!forced&&Date.now()-lastSnapshot<5*60*1000))return false;
    lastSnapshot=Date.now();
    const item={time:lastSnapshot,reason,data:snapshot()};
    try{
      const list=await loadRecord('checkpoints')||[];
      if(list.length&&Object.keys(keys).every(k=>same(list[0].data[k],item.data[k])))return true;
      await record('checkpoints',[item,...list].slice(0,12));return true;
    }catch{return false;}
  }
  const display = () => {
    if(!ready)return;
    const status=failed.size?'Unable to save. Download a backup now.':
      writing.size?'Saving on this device…':noMirror.size?'Saved here · Download a spare copy':
      conflicts?'Another tab saved work. Reload to see it.':
      recovered?'Recovered this browser’s saved work':
      hasWork(baseline)?'Saved here'+(time()?' · '+dateLabel(time()):''):'Autosave on this device';
    document.querySelectorAll('[data-save-label]').forEach(el=>{
      if(el.textContent!==status)el.textContent=status;
      el.parentElement.classList.toggle('ela-issue',failed.size>0);
    });
    document.body.classList.toggle('ela-cannot-save',failed.size>0);
  };
  function persistRequest(){
    if(requested||durable)return;
    requested=true;
    try{navigator.storage?.persist?.().then(granted=>{durable=granted;}).catch(()=>{});}catch{}
  }
  function persist(section,data,stamp) {
    const key=keys[section], raw=JSON.stringify(data);
    const stored=localWorks && putLocal(key,raw);
    if(stored){putLocal(dateKey(key),String(stamp));failed.delete(section);}
    const saved = {time:stamp,data:clone(data)};
    baseline[section]=saved.data;revisions[section]=stamp;
    if(!db){
      if(!stored)failed.add(section);
      else noMirror.add(section);
      display();return Promise.resolve(stored);
    }
    if(!stored)writing.add(section);
    const p=record('latest:'+section,saved).then(()=>{
      if(revisions[section]===stamp){failed.delete(section);noMirror.delete(section);writing.delete(section);}
      display();return true;
    },()=>{
      if(revisions[section]===stamp){
        if(!stored)failed.add(section);
        else noMirror.add(section);
        writing.delete(section);
      }
      display();return stored;
    });
    display();return p;
  }
  async function connect(){db=await dbOpen();}
  async function init(){
    localWorks=putLocal(slot+':probe','ok');
    try { localStorage.removeItem(slot+':probe'); } catch {}
    if(!localWorks&&!db)failed.add('storage');
    try {durable=!!await navigator.storage?.persisted?.();}catch{}
    await Promise.all(Object.entries(keys).map(async([section,k])=>{
      const backup=await loadRecord('latest:'+section);
      const other=config(backup?.data,section);
      const raw=localGet(k),main=config(parse(raw),section);
      const mt=Number(localGet(dateKey(k)))||0,bt=backup?.time||0;
      let data=main;
      if(hasData(other)&&(!hasData(main)||bt>mt||(mt===bt&&hasWork({[section]:other})&&!hasWork({[section]:main})))){
        data=other;
        if(!same(main,other))recovered=true;
      } else if(hasData(other)&&hasData(main)&&!same(other,main)&&!mt){
        data=combine(main,other);recovered=true;
      }
      if(raw!==null && !main && !other)failed.add(section);
      data=data||{};
      working[section]=clone(data);baseline[section]=clone(data);
      revisions[section]=Math.max(mt,bt);
      if(hasData(data)&&(!same(main,other)||!backup)) await persist(section,data,revisions[section]);
    }));
    if(db) {
      const list=await loadRecord('checkpoints');
      lastSnapshot=list?.[0]?.time||0;
      // If both current copies are absent but an older save survived, recover it.
      for (const section of Object.keys(keys)) {
        if(hasWork({[section]:baseline[section]}))continue;
        const prior=list?.find(entry=>hasWork({[section]:entry.data?.[section]}));
        if(prior && !hasData(baseline[section])){
          const data=config(prior.data[section],section);
          if(data){
            working[section]=data;
            await persist(section,data,prior.time);
            recovered=true;
          }
        }
      }
      await checkpoint('Earlier visit');
    }
    document.addEventListener('pointerdown',persistRequest,{once:true});
    document.addEventListener('keydown',persistRequest,{once:true});
    window.addEventListener('storage',e=>{
      const section=id(e.key);
      if(section&&e.newValue&&e.newValue!==JSON.stringify(baseline[section])){conflicts=true;display();}
    });
    window.addEventListener('pageshow',e=>{ if(e.persisted) location.reload(); });
  }
  function read(key) {
    const section=id(key);
    return section ? working[section] : (parse(localGet(key))||{});
  }
  function save(key,changes) {
    const section=id(key);
    if(!section||!object(changes))throw Error('Unknown lesson record');
    let data=clone(changes);
    if(same(baseline[section],data))return;
    const current=config(parse(localGet(key)),section);
    const mt=Number(localGet(dateKey(key)))||0;
    if(current&&mt>=revisions[section]&&!same(current,baseline[section])){
      data=delta(baseline[section],data,current);
      conflicts=true;
    }
    working[section]=changes;
    if(!same(changes,data))Object.assign(changes,clone(data));
    checkpoint('Autosave');
    recovered=false;
    return persist(section,data,Math.max(Date.now(),mt+1,revisions[section]+1));
  }
  function freshSnapshot() {
    const latest={};
    for(const [s,k] of Object.entries(keys)){
      const local=config(parse(localGet(k)),s);
      const mt=Number(localGet(dateKey(k)))||0;
      latest[s]=local&&mt>revisions[s]?local:baseline[s];
    }
    return snapshot(latest);
  }
  function download(){
    const data=freshSnapshot();
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);a.download='aarav-ela-all-lessons-'+data.exportedAt.slice(0,10)+'.json';
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  }
  function cleanupBackup(file){
    if(!object(file)||file.student && file.student!=='aarav-grade5-ela')throw Error('Choose an ELA progress backup for this class.');
    const raw={legacy:file.legacy||file.progress,portal:file.portal,dec28:file.dec28,writingChecker:file.writingChecker||file.checker};
    const selected={};
    for(const [key,value] of Object.entries(raw)){
      if(value===undefined)continue;
      const entry=config(value,key);
      if(!entry)throw Error('This file has an invalid lesson. Your work is unchanged.');
      selected[key]=entry;
    }
    if(!hasWork(selected))throw Error('No completed work or drafts were found in this file.');
    return selected;
  }
  async function restore(file,preferBackup=false){
    const selected=cleanupBackup(file);
    const current=freshSnapshot();
    const next={};
    for(const [name,entry] of Object.entries(selected)){
      next[name]=preferBackup?combine(entry,current[name]):combine(current[name],entry);
    }
    if(db && hasWork(baseline) && !await checkpoint('Before recovery',true) && preferBackup)throw Error('Could not save a recovery copy. Download your current work first.');
    const results=await Promise.all(Object.entries(next).map(([s,data])=>{
      working[s]=data;
      return persist(s,data,Math.max(Date.now(),revisions[s]+1));
    }));
    if(results.some(ok=>!ok))throw Error('Storage is full. Download a copy now and free space before you close this tab.');
    location.reload();
  }
  let dialog;
  async function showDialog(){
    const d=dialog;
    d.querySelector('[data-total]').textContent=tally(freshSnapshot());
    d.querySelector('[data-notice]').textContent=failed.size?'This browser could not save your latest changes. Download a backup before closing.':
      'Use the same browser profile each time. Clearing site data or closing a private window can remove your work.';
    d.querySelector('[data-feedback]').textContent='';
    const list=d.querySelector('[data-recovery-list]');list.replaceChildren();
    if(!d.open)d.showModal();
    for(const item of (await loadRecord('checkpoints')||[])){
      const li=document.createElement('li'),b=document.createElement('button'),p=document.createElement('span'),extra=document.createElement('small');
      p.textContent=dateLabel(item.time);extra.textContent=tally(item.data);
      b.textContent='Recover';b.type='button';
      b.onclick=()=>confirmRestore(item.data);
      p.append(extra);li.append(p,b);list.append(li);
    }
    if(!list.children.length)list.textContent='Earlier saves will appear as you work.';
  }
  function confirmRestore(file){
    const note=dialog.querySelector('[data-feedback]');
    try{
      const checked=cleanupBackup(file);
      const area=dialog.querySelector('[data-choices]');
      area.hidden=false;
      area.querySelector('span').textContent='Backup contains '+tally(checked)+'.';
      area.querySelector('[data-add]').onclick=()=>restore(file).catch(e=>note.textContent=e.message);
      area.querySelector('[data-replace]').onclick=()=>{
        if(confirm('Use answers and drafts from this save where they differ? Extra activities you have finished since then will be kept.'))restore(file,true).catch(e=>note.textContent=e.message);
      };
      area.scrollIntoView({block:'nearest'});
    }catch(e){note.textContent=e.message;}
  }
  function mount(){
    ready=true;
    dialog=document.createElement('dialog');dialog.className='ela-backups';
    dialog.setAttribute('aria-labelledby','ela-storage-title');
    dialog.innerHTML='<form method="dialog"><button aria-label="Close" class="ela-close">×</button></form>'+
      '<h2 id="ela-storage-title">Your saved work</h2><p data-total></p><p data-notice></p>'+
      '<div class="ela-tools"><button data-download>Download full backup</button><button data-import>Restore a file</button></div>'+
      '<input type="file" accept=".json,application/json" hidden data-file><p role="status" data-feedback></p>'+
      '<div data-choices hidden><span></span><p>Keep current answers and add missing work, or choose the answers from this backup.</p>'+
      '<div class="ela-tools"><button data-add>Add missing work</button><button data-replace>Use backup answers</button></div></div>'+
      '<h3>Earlier saves on this device</h3><ul data-recovery-list></ul>'+
      '<p>Keep a downloaded copy somewhere safe. It includes written answers, spelling, quizzes, homework and IXL entries for all lessons.</p>';
    document.body.append(dialog);
    const input=dialog.querySelector('[data-file]');
    dialog.querySelector('[data-download]').onclick=download;
    dialog.querySelector('[data-import]').onclick=()=>input.click();
    dialog.addEventListener('close',()=>{dialog.querySelector('[data-choices]').hidden=true;});
    input.onchange=async()=>{
      const f=input.files[0];input.value='';if(!f)return;
      dialog.querySelector('[data-choices]').hidden=true;
      try{if(f.size>25000000)throw Error('Choose a smaller progress file.');confirmRestore(parse(await f.text()));}
      catch(e){dialog.querySelector('[data-feedback]').textContent=e.message;}
    };
    document.addEventListener('click',e=>{
      if(e.target.closest('[data-device-backup]'))showDialog();
    });
    display();
  }
  function bar(){
    return '<div class="ela-device"><span class="ela-device-state"><svg viewBox="0 0 24 24" aria-hidden="true" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="3"/><path d="M8 21h8m-4-4v4M8 10l2.5 2.5L16 7.5"/></svg><span data-save-label></span></span><button type="button" data-device-backup>Backups</button></div>';
  }
  window.ELADevice={connect,init,read,save,download,showDialog,mount,bar,refresh:display,
    remember:key=>record('class-access',key),remembered:()=>loadRecord('class-access'),
    status:()=>failed.size?'Save failed. Open Backups now.':writing.size?'Saving…':'Saved on this device'};
})();
