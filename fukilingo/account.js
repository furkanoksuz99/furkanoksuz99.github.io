'use strict';
// Cloud storage accepts the same sealed profile as the local store. Decryption stays in the tab.
const account=(()=>{
 const hosted=/^\/learn(?:\/|$)/.test(location.pathname),host='https://fukilingo-sync-fo99.aloftladle4096.chatgpt.site',oldOrigin='https://furkanoksuz99.github.io';
 const cloudURL=host+'/learn/';
 let usersHere=[],portal,lookupWindow,pendingLookup;
 async function api(action,fields={}){
 let res;
 try{res=await fetch('/api/vault',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',cache:'no-store',redirect:'error',body:JSON.stringify({action,...fields}),signal:AbortSignal.timeout(15000)})}catch{fail('Eşitleme bağlantısı kurulamadı. İnternet bağlantını veya oturumunu kontrol et.')}
 if(res.status===401)fail('Önce ChatGPT hesabınla oturum aç.');
 if([413,422].includes(res.status))fail('Kayıt çok büyük. Şifreli yedek al.');
 const result=await res.json();if(!res.ok)fail(result.error||'Kayıt alınamadı.');return result
 }
 const dbName='fukilingo.profiles', table='profiles', previous='lunio.v2', encoder=new TextEncoder(), decoder=new TextDecoder();
 const usernameValue=s=>s.trim().toLocaleLowerCase('tr-TR').normalize('NFC');
 const random=n=>crypto.getRandomValues(new Uint8Array(n));
 const encode=bytes=>{let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s)};
 const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 let conn,active,secret,queue=Promise.resolve(),saving=0,failed='',closing=false;
 const fail=msg=>{throw new Error(msg)};
 const notice=s=>{if($('#loginmsg'))$('#loginmsg').textContent=s};
 const open=()=>new Promise((resolve,reject)=>{
  const request=indexedDB.open(dbName,1);
  request.onupgradeneeded=()=>request.result.createObjectStore(table,{keyPath:'username'});
  request.onsuccess=()=>{conn=request.result;conn.onversionchange=()=>conn.close();resolve()};
  request.onerror=()=>reject(request.error);request.onblocked=()=>reject(Error('Başka bir sekme kayıt alanını kullanıyor.'));
 });
 function read(id){
  if(hosted)return api(id?'get':'list',{name:id});
  return new Promise((resolve,reject)=>{
   let t=conn.transaction(table),s=t.objectStore(table),r=id?s.get(id):s.getAllKeys();
   r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
  })
 }
 function commit(row,revision=null){
  if(hosted)return api('put',{name:row.username,row,prev:revision});
  return new Promise((resolve,reject)=>{
   let t=conn.transaction(table,'readwrite'),s=t.objectStore(table),err;
   const rejectWrite=msg=>{err=Error(msg);t.abort()};
   t.oncomplete=()=>resolve();t.onabort=()=>reject(err||t.error||Error('Kayıt işlemi tamamlanamadı.'));
   const r=s.get(row.username);
   r.onsuccess=()=>{
    if(revision===null){
     if(r.result)return rejectWrite('Bu kullanıcı adı bu tarayıcıda zaten var.');
     const count=s.count();count.onsuccess=()=>{if(count.result>=4)return rejectWrite('Dört profil sınırına ulaşıldı.');s.add(row)}
    }else if(r.result?.revision!==revision)rejectWrite('Profil başka sekmede değişti. Kaydını yedekle ve yeniden giriş yap.');
    else s.put(row)
   }
  })
 }
 async function derive(password,salt){
  const input=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:decode(salt)},input,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 }
 const params=row=>({name:'AES-GCM',iv:decode(row.iv),additionalData:encoder.encode('fukilingo:1:'+row.username)});
 async function seal(row,data,key){
  const next={format:'fukilingo-1',username:row.username,salt:row.salt,iv:encode(random(12)),revision:crypto.randomUUID()};
  next.body=encode(new Uint8Array(await crypto.subtle.encrypt(params(next),key,encoder.encode(data))));
  return next
 }
 async function unlock(row,password){
  if(!row)fail('Kullanıcı adı veya parola hatalı.');
  try{
   const k=await derive(password,row.salt),raw=await crypto.subtle.decrypt(params(row),k,decode(row.body)),data=JSON.parse(decoder.decode(raw));
   if(!valid(data))fail('Geçersiz profil.');
   return {data,k}
  }catch{fail('Kullanıcı adı veya parola hatalı ya da kayıt okunamıyor.')}
 }
 function status(){
  const s=$('#sync');if(!s)return;
  s.classList.toggle('error',!!failed);
  s.textContent=failed?'Kaydedilemedi':saving?'Kaydediliyor…':hosted?'Kaydedildi':'';s.title=failed
 }
 function save(data){
  if(!active||closing)return;
  const json=JSON.stringify(data);saving++;status();
  queue=queue.then(async()=>{
   const next=await seal(active,json,secret);
   await commit(next,active.revision);active=next;failed=''
  }).catch(e=>{failed=e.message;toast(failed+' Ayarlardan yedek al.')}).finally(()=>{saving--;status()})
 }
 function legacy(){try{let old=JSON.parse(localStorage.getItem(previous));if(old&&valid(old))return old}catch{}return null}
 function logo(){return '<div class="logo"><img src="fuki.svg" alt="">Fukilingo</div>'}
 const nameField='<label>Kullanıcı adı<input name="user" type="text" required maxlength="32" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Kullanıcı adın"></label>';
 const pass=(label,field,newpass=false)=>`<label>${label}<div class="password"><input type="password" name="${field}" required maxlength="160" ${newpass?'minlength="10" autocomplete="new-password"':'autocomplete="current-password"'} placeholder="${newpass?'En az 10 karakter':'Parolan'}"><button class="icon" type="button" aria-label="Parolayı göster" data-eye>${ic('eye',19)}</button></div></label>`;
 function landing(){
  $('#gate').innerHTML=`<div class="login"><div class="loginart">${logo()}<h2>Her gün yeni<br>bir kelime.</h2></div><div class="signin"><h1>Fukilingo</h1><p>Kelimelerin, tekrar takvimin ve ilerlemen her cihazında seninle.</p>
  <button type="button" id="cloudLogin" class="primary">Giriş yap veya kayıt ol</button>
  <p class="syncInfo">Kendi ChatGPT hesabınla devam et. Açılan sayfada Fukilingo profiline giriş yap veya <b>Kayıt ol</b> sekmesini seç.</p>
  <p class="foot">Daha önce burada çalıştıysan ilk girişini aynı tarayıcıdan yap. Eski profilin kullanıcı adını ve parolanı kullan.</p>
  <div class="switch"><button type="button" class="text" data-screen="login">Sadece bu cihazdaki eski profili aç</button></div></div></div>`
 }
 function screen(mode,users){
  const create=mode==='signup',restore=mode==='import',old=create&&legacy();
  const help=restore?'Başka bir tarayıcıdan aldığın şifreli profil dosyasını seç.':create?(hosted?'Tüm cihazların için bir çalışma profili oluştur.':'Bu tarayıcıda kendine ait bir çalışma alanı aç.'):hosted?'İlk girişte eski kaydını bu tarayıcıda arayıp hesabına ekleyeceğiz.':'Bu cihazda açtığın yerel profille devam et.';
  const choose=(id,t)=>'<button type="button" class="text" data-screen="'+id+'">'+t+'</button>';
  $('#gate').innerHTML=`<div class="login"><div class="loginart">${logo()}<h2>Her gün yeni<br>bir kelime.</h2></div><div class="signin">${!hosted?'<button type="button" id="cloudLogin" class="primary">Cihazlar arası giriş</button><p class="syncInfo">Tüm cihazların için yukarıdaki düğmeyi kullan.</p>':''}<div class="authTabs">${choose('login','Giriş yap')}${hosted&&users.length<4?choose('signup','Kayıt ol'):''}</div><h1>${restore?'Profilini taşı':create?'Kayıt ol':hosted?'Giriş yap':'Yerel giriş'}</h1><p>${help}</p>
  <form id="enter" data-mode="${mode}">
  ${create?'<label>Adın<input name="given" required maxlength="25" autocomplete="given-name" placeholder="Sana nasıl hitap edelim?"></label>':''}
  ${restore?'<label>Şifreli profil dosyası<input type="file" accept=".json" name="file" required></label>':nameField}
  ${pass('Parola','password',create)}${create?pass('Parola tekrarı','again',true):''}
  ${old?'<label class="migrate"><input type="checkbox" name="legacy">Bu tarayıcıdaki önceki çalışmalarımı bu profile taşı.</label>':''}
  <p id="loginmsg" class="notice" role="alert"></p><button class="primary">${restore?'Profili yükle':create?'Kayıt ol':'Giriş yap'}</button></form>
  <div class="switch">${!restore&&users.length<4?choose('import','Profil yedeği yükle'):''}</div>
  ${hosted?'<p class="syncInfo">Her cihazda aynı ChatGPT hesabını kullan. Çalışmaların otomatik kaydedilir.</p>':''}
  <p class="foot">${hosted?'En fazla dört profil. Parolanı unutursan geri alamazsın.': ''}${hosted?'':create?'Her tarayıcıda en fazla dört profil açılır. Parolanı unutursan geri alamazsın. Başka sitelerdeki parolanı kullanma.':'Profiller bu tarayıcıya özeldir. Başka bir cihaza geçerken Ayarlar’dan şifreli yedek al.'}</p></div></div>`;
 }
 function checkUsername(u){if(!/^[\p{L}\p{N}_.-]{2,32}$/u.test(u))fail('Kullanıcı adında 2–32 harf, rakam, nokta, alt çizgi veya tire kullan.')}
 function checkNew(p,a){if(p.length<10||!p.trim())fail('En az 10 karakterli bir parola seç.');if(p!==a)fail('Parolalar eşleşmiyor.')}
 async function enter(f){
  const fields=new FormData(f),pw=fields.get('password'),mode=f.dataset.mode;
  let u=usernameValue(fields.get('user')||''),row,data,k,oldRaw;
  if(mode==='import'){
   const file=fields.get('file');
   if(!file||file.size>16000000)fail('Geçerli bir profil yedeği seç.');
   try{row=JSON.parse(await file.text());if(row.format!=='fukilingo-1'||typeof row.username!=='string')throw Error()}
   catch{fail('Şifreli Fukilingo yedeği gerekli. Eski JSON yedekleri için girişten sonra Ayarlar’ı kullan.')}
   u=row.username;checkUsername(u);
   ({data,k}=await unlock(row,pw));row=await seal(row,JSON.stringify(data),k);
   await commit(row);
  }else if(mode==='signup'){
   checkUsername(u);checkNew(pw,fields.get('again'));
   const name=fields.get('given').trim();if(!name)fail('Adını yaz.');
   if(fields.has('legacy')){oldRaw=localStorage.getItem(previous);data=legacy();if(!data)fail('Önceki kayıt bulunamadı. Sayfayı yenile.')}
   else data=fresh();
   data.name=name;
   const salt=encode(random(16));k=await derive(pw,salt);
   row=await seal({username:u,salt},JSON.stringify(data),k);
   await commit(row);
   if(oldRaw){const saved=await read(u);await unlock(saved,pw);if(localStorage.getItem(previous)===oldRaw)localStorage.removeItem(previous)}
  }else{
   checkUsername(u);
   // Only ask the old origin for an encrypted copy if the account isn't already stored.
   if(hosted&&!usersHere.includes(u)){
    const localPromise=oldProfile(u);
    row=await read(u);
    if(!row){
     const local=await localPromise;
     if(!local)fail('Kayıt bulunamadı. İlk giriş için kayıt olduğun cihaz ve tarayıcıyı kullan. Yeniysen Kayıt ol seçeneğine bas.');
     ({data,k}=await unlock(local,pw));
     row=await seal(local,JSON.stringify(data),k);
     await commit(row);
    }
   }else row=await read(u);
   if(!k)({data,k}=await unlock(row,pw))
  }
  active=row;secret=k;db=data;courses.init();club.start();
  f.reset();$('#gate').replaceChildren();document.body.classList.remove('locked');route()
 }
 function profile(){
  return `<section class="panel"><div class="between wrap"><h3>@${esc(active.username)}</h3>${btn('logout',ic('exit',18)+'Çıkış yap','soft')}</div><p>${hosted?'Çalışmaların hesabına otomatik kaydediliyor.':'Bu profil yalnızca bu tarayıcıda kayıtlı.'}</p><div class="row wrap">${hosted?'<button type="button" id="retrySave" class="soft">Tekrar kaydet</button>':'<button type="button" class="primary" id="moveCloud">Cihazlar arası giriş</button>'}<button type="button" class="soft" id="pwdchange">Parolayı değiştir</button><button type="button" class="primary" id="portable">Şifreli profil indir</button></div><p id="syncHelp"></p></section>`
 }
 async function exportProfile(){
  const row=await seal(active,JSON.stringify(db),secret),url=URL.createObjectURL(new Blob([JSON.stringify(row)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='fukilingo-'+active.username+'-profil.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
 }
 async function logout(){
  if(!active||closing)return;closing=true;stop();
  document.body.inert=true;await queue;
  if(failed&&!confirm('Son değişiklikler kaydedilemedi. Yedek almadan çıkmak istiyor musun?')){closing=false;document.body.inert=false;return}
  club.pause();active=null;secret=null;db=null;document.body.classList.add('locked');location.reload()
 }
 function oldProfile(name){
  return new Promise(resolve=>{
   const token=crypto.randomUUID();
   const finish=row=>{
    if(pendingLookup?.token!==token)return;
    pendingLookup=null;
    if(lookupWindow&&lookupWindow!==window.opener)lookupWindow.close();
    lookupWindow=null;resolve(row);
   };
   const ask=()=>lookupWindow?.postMessage({type:'fk8-get',token,name},oldOrigin);
   pendingLookup={token,name,ask,finish};
   const opener=window.opener;
   lookupWindow=opener&&!opener.closed?opener:window.open(oldOrigin+'/fukilingo/?v=8#local-profile','_blank','popup,width=470,height=550');
   if(!lookupWindow){finish(null);return}
   if(lookupWindow===opener)ask();
   setTimeout(()=>finish(null),9000)
  })
 }
 async function start(){
  try{
   if(!hosted&&(!globalThis.crypto?.subtle||!globalThis.indexedDB)){landing();return}
   if(!globalThis.crypto?.subtle)fail('Tarayıcı desteği bulunamadı.');
   if(!hosted){
    if(location.hash!=='#local-profile'||!window.opener)landing();
    try{await open()}catch{landing();return}
   }
   if(!hosted&&location.hash==='#local-profile'&&window.opener){
    $('#gate').textContent='Eski profil kontrol ediliyor…';
    portal=window.opener;portal.postMessage({type:'fk8-ready'},host);return
   }
   if(!hosted)return;
   usersHere=await read();
   screen('login',usersHere);
   if(usersHere.length===1)$('#enter input[name=user]').value=usersHere[0];
  }catch(err){if(hosted){$('#gate').innerHTML='<div class="panel"><h2>Fukilingo</h2><p>'+esc(err.message)+'</p><a class="cloudGo" href="/signin-with-chatgpt?return_to=%2Flearn%2F">ChatGPT ile giriş yap</a><button class="soft" id="againSync">Tekrar dene</button></div>';$('#againSync').onclick=()=>location.reload();return}$('#gate').innerHTML='<div class="panel"><h2>Fukilingo</h2><p>Bu tarayıcı profil kayıt alanını açamadı. HTTPS bağlantısını ve site verisi izinlerini kontrol et.</p></div>'}
 }
 window.addEventListener('message',async e=>{
  const m=e.data;
  if(hosted&&pendingLookup&&e.source===lookupWindow&&e.origin===oldOrigin){
   if(m?.type==='fk8-ready')pendingLookup.ask();
   if(m?.type==='fk8-row'&&m.token===pendingLookup.token){
    const row=m.row;pendingLookup.finish(row?.format==='fukilingo-1'&&row.username===pendingLookup.name?row:null)
   }
  }
  if(!hosted&&portal&&e.source===portal&&e.origin===host&&m?.type==='fk8-get'&&typeof m.name==='string'){
   const target=portal;
   await queue;
   const row=conn?await read(m.name).catch(()=>null):null;
   target.postMessage({type:'fk8-row',token:m.token,row},host)
  }
 });
 document.addEventListener('click',async e=>{
  let b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-eye')){const el=b.previousElementSibling;el.type=el.type==='text'?'password':'text';b.setAttribute('aria-label',el.type==='text'?'Parolayı gizle':'Parolayı göster');return}
  if(b.id==='cloudLogin'||b.id==='moveCloud'){
   const destination=cloudURL+location.hash;
   portal=window.open(destination,'_blank');
   if(!portal)location.assign(destination);
   return
  }
  if(!active&&b.dataset.screen){try{usersHere=await read();screen(b.dataset.screen,usersHere)}catch(err){notice(err.message)}return}
  if(!active)return;
  if(b.id==='retrySave')save(db);
  if(b.id==='portable')exportProfile().catch(()=>toast('Profil indirilemedi.'));
  if(b.id==='pwdchange')modal('Parolayı değiştir','<form id="passwordForm">'+pass('Mevcut parola','old')+pass('Yeni parola','new',true)+pass('Yeni parola tekrarı','again',true)+'<p class="notice" role="alert"></p><button class="primary">Parolayı kaydet</button></form>')
 });
 document.addEventListener('cancel',e=>{if(e.target.inert)e.preventDefault()},true);
 document.addEventListener('submit',async e=>{
  const f=e.target;
  if(f.id!=='enter'&&f.id!=='passwordForm')return;
  e.preventDefault();e.stopImmediatePropagation();
  const container=f.closest('#gate, dialog');if(container.inert)return;container.inert=true;const msg=f.querySelector('.notice');msg.textContent='';
  try{
   if(f.id==='enter'){await enter(f);return}
   await queue;if(failed)fail(failed);
   const form=new FormData(f),p=form.get('new');checkNew(p,form.get('again'));
   await unlock(active,form.get('old'));
   const salt=encode(random(16)),k=await derive(p,salt);
   const row=await seal({username:active.username,salt},JSON.stringify(db),k);
   await commit(row,active.revision);active=row;secret=k;dlg.close();toast('Parola değiştirildi. Yeni bir yedek alabilirsin.')
  }catch(err){msg.textContent=err.name==='Error'?err.message:'Kayıt alanına erişilemedi. Tarayıcı izinlerini kontrol et.'}
  finally{container.inert=false}
 });
 window.addEventListener('beforeunload',e=>{if(!closing&&(saving||failed)){e.preventDefault();e.returnValue=true}});
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 return {start,save,logout,status,profile,explain:'Şifreli profilini başka bir tarayıcının giriş ekranından yükleyebilirsin. Aşağıdaki JSON yedeği ise parolasızdır ve arkadaş kodunu ve mesajları içermez. Şifreli profili iki cihazda aynı anda açma.'}
})();
