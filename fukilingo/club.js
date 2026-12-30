'use strict';
const club=(()=>{
 const subtle=globalThis.crypto?.subtle,algo={name:'ECDSA',namedCurve:'P-256'},signAlgo={name:'ECDSA',hash:'SHA-256'};
 const bytes=s=>new TextEncoder().encode(s),codeRE=/^[A-F0-9]{16}$/,uid=()=>crypto.randomUUID();
 const codeOf=async key=>Array.from(new Uint8Array(await subtle.digest('SHA-256',await subtle.exportKey('raw',key)))).slice(0,8).map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
 const nice=id=>id.match(/.{4}/g).join('-'),clean=s=>String(s||'').trim().slice(0,25),prefix='fukilingo-5-';
 let me,key,peer,local,started=false,connecting=false,status='Kapalı',selected='',lastDial=0;
 const wires=new Map(),pending=new Map(),attempted=new Map();
 const friends=()=>me?.friends||{}, entries=()=>Object.values(friends()),known=id=>codeRE.test(id)&&Object.hasOwn(friends(),id)?friends()[id]:null;
 const online=id=>wires.get(id)?.ready===true;
 const pulse=()=>({t:'profile',name:clean(db.name),days:streak(),xp:Object.values(db.days).reduce((n,s)=>n+s.xp,0)});
 const count=()=>entries().reduce((n,f)=>n+(f.state==='in'?1:f.unread||0),0);
 function badge(){
 const el=$('#friendsBadge');if(el){el.textContent=count()||'';el.hidden=!count()}
 const mob=$('#mobileNotice');if(mob)mob.classList.toggle('unseen',!!count())
 }
 function refresh(){
 badge();if(page!=='friends'||!me||!db)return;
 const code=$('#friendAdd input'),typed=code?.value,typing=code&&document.activeElement===code;
 const draft=$('#draft'),writing=draft&&document.activeElement===draft,old=draft?.value,caret=draft?.selectionStart;
 renderFriends();
 if(typed&&$('#friendAdd input'))$('#friendAdd input').value=typed;
 if(typing)$('#friendAdd input')?.focus({preventScroll:true});
 if(old&&$('#draft'))$('#draft').value=old;if(writing&&$('#draft')){$('#draft').focus({preventScroll:true});$('#draft').setSelectionRange(caret,caret)}
 }
 function closeWire(w){
 if(wires.get(w.id)!==w)return;
 wires.delete(w.id);w.ready=false;try{w.close()}catch{}
 if(db){arcade.lost(w.id);refresh()}
 }
 function send(id,m){
 const w=wires.get(id);if(!w?.ready)return false;
 try{w.tx(m);return true}catch{closeWire(w);return false}
 }
 function flush(f){
 if(f.state==='out')send(f.id,{t:'ask',name:clean(db.name)});
 if(f.state!=='ok')return;
 send(f.id,{t:'accept',name:clean(db.name)});send(f.id,pulse());
 for(const m of f.log)if(m.mine&&!m.sent)send(f.id,{t:'msg',id:m.id,text:m.text,nudge:m.nudge})
 }
 function update(){if(!me||!db)return;for(let f of entries())if(f.state==='ok')send(f.id,pulse())}
 document.addEventListener('visibilitychange',()=>{
 if(!db||!me?.enabled||document.hidden)return;
 const f=known(selected);
 if(page==='friends'&&f?.unread){f.unread=0;save();badge();refresh()}
 if(!peer?.open)connect()
 });
 function incoming(id,m){
 if(!db||!me||!m||typeof m.t!=='string')return;
 let f=known(id);
 if(m.t==='ask'&&!f&&entries().length<30&&!me.blocked.includes(id)){
 friends()[id]={id,name:clean(m.name)||'Öğrenci',state:'in',log:[]};save();toast('Yeni arkadaşlık isteği');refresh();return
 }
 if(!f)return;
 if(m.t==='remove'){delete friends()[id];if(selected===id)selected='';save();closeWire(wires.get(id));refresh();return}
 if(m.t==='ask'&&f.state==='ok'){flush(f);return}
 if((m.t==='accept'||m.t==='ask')&&f.state==='out'){
 f.name=clean(m.name)||'Öğrenci';f.state='ok';save();toast(f.name+' arkadaşlarına eklendi.');flush(f);refresh();return
 }
 if(f.state!=='ok')return;
 if(m.t==='profile'){
 if(![m.xp,m.days].every(x=>Number.isSafeInteger(x)&&x>=0))return;
 const n=clean(m.name);if(f.xp===m.xp&&f.days===m.days&&f.name===n)return;
 Object.assign(f,{name:n,xp:m.xp,days:m.days,seen:Date.now()})
 }else if(m.t==='msg'){
 if(typeof m.id!=='string'||m.id.length>50||typeof m.text!=='string'||!m.text.trim()||m.text.length>400)return;
 if(f.log.some(x=>!x.mine&&x.id===m.id)){send(id,{t:'ack',id:m.id});return}
 f.log.push({id:m.id,text:m.text,nudge:!!m.nudge,at:Date.now(),mine:false});trim(f);
 if(page!=='friends'||selected!==id||document.hidden){f.unread=(f.unread||0)+1;toast(f.name+(m.nudge?' seni dürttü!':' sana mesaj gönderdi.'))}
 send(id,{t:'ack',id:m.id})
 }else if(m.t==='ack'){
 const item=f.log.find(x=>x.mine&&x.id===m.id);if(!item||item.sent)return;item.sent=true
 }else if(m.t==='play'){arcade.receive(f,m);return}else return;
 save();refresh()
 }
 function trim(f){while(f.log.length>150){const i=f.log.findIndex(m=>!m.mine||m.sent);if(i<0)break;f.log.splice(i,1)}}
 // Bind each new channel to the public-key fingerprint that was shared as a friend code.
 function wire(id,tx,close,kind,out){
 if(typeof id!=='string'||!codeRE.test(id)||id===me.code||me.blocked.includes(id))return close();
 const prev=wires.get(id);if(prev){
 if(prev.ready||prev.kind==='local'||(kind===prev.kind&&out!==(me.code<id)))return close();
 wires.delete(id);prev.close()
 }
 if(wires.size>40)return close();
 const w={id,tx,close,kind,nonce:uid(),last:Date.now(),ready:false,chain:Promise.resolve()};wires.set(id,w);
 w.start=()=>tx({t:'hello',nonce:w.nonce});
 w.read=m=>{w.chain=w.chain.then(async()=>{
 if(!db||!me||wires.get(id)!==w||!m)return;
 if(m.t==='hello'&&!w.replied&&typeof m.nonce==='string'&&m.nonce.length===36){
 w.replied=true;const sig=await subtle.sign(signAlgo,key,bytes(prefix+id+m.nonce));
 tx({t:'proof',pub:me.pub,sig:Array.from(new Uint8Array(sig))});return
 }
 if(!w.ready&&m.t==='proof'&&Array.isArray(m.sig)&&m.sig.length===64){
 const pub=await subtle.importKey('jwk',m.pub,algo,true,['verify']);
 if(await codeOf(pub)!==id||!await subtle.verify(signAlgo,pub,new Uint8Array(m.sig),bytes(prefix+me.code+w.nonce)))return closeWire(w);
 if(wires.get(id)!==w)return;
 attempted.delete(id);w.ready=true;w.last=Date.now();if(known(id))flush(known(id));refresh();return
 }
 if(!w.ready)return;
 w.last=Date.now();if(m.t==='bye')return closeWire(w);if(m.t!=='beat')incoming(id,m)
 }).catch(()=>closeWire(w))};
 return w
 }
 function bind(c,out){
 const id=c.peer.slice(prefix.length);
 if(!c.peer.startsWith(prefix)||!codeRE.test(id))return c.close();
 let w;
 const timeout=setTimeout(()=>{if(!c.open){pending.delete(id);c.close()}},14000);
 c.on('open',()=>{clearTimeout(timeout);pending.delete(id);if(!me?.enabled||!started)return c.close();
 w=wire(id,m=>c.send(JSON.stringify(m)),()=>c.close(),'rtc',out);w?.start()});
 c.on('data',v=>{if(w&&typeof v==='string'&&v.length<5000){try{w.read(JSON.parse(v))}catch{}}});
 const stop=()=>{clearTimeout(timeout);pending.delete(id);if(w)closeWire(w)};c.on('error',stop);c.on('close',stop)
 }
 function dial(id){
 if(!known(id)||!started||!me.enabled||wires.has(id)||me.blocked.includes(id))return;
 if(!attempted.has(id)){attempted.set(id,Date.now());setTimeout(()=>{if(attempted.has(id))refresh()},12500)}
 local?.postMessage({from:me.code,to:id,type:'find'});
 setTimeout(()=>{
 if(!me?.enabled||!known(id)||!peer?.open||wires.has(id)||Date.now()-(pending.get(id)||0)<14000)return;
 pending.set(id,Date.now());try{bind(peer.connect(prefix+id,{reliable:true,serialization:'json'}),true)}catch{}
 },450+Math.random()*900)
 }
 function localWire(id,out){
 const w=wire(id,m=>local.postMessage({from:me.code,to:id,m}),()=>{},'local',out);w?.start();return w
 }
 function connect(){
 if(!me||!db||!me.enabled||peer?.open||connecting)return;
 if(!window.Peer||!window.RTCPeerConnection){status='Sadece bu tarayıcı';refresh();return}
 connecting=true;status='Bağlanıyor…';refresh();
 if(peer)peer.destroy();
 let p;try{p=peer=new Peer(prefix+me.code,{debug:0,secure:true})}catch{connecting=false;status='Bağlantı kurulamadı';refresh();return}
 p.on('open',()=>{if(p!==peer)return;status='Bağlantı servisi açık';connecting=false;entries().forEach(f=>dial(f.id));refresh()});
 p.on('connection',c=>bind(c,false));
 p.on('error',e=>{if(peer!==p||e.type==='peer-unavailable'||p.open)return;
 connecting=false;status=e.type==='unavailable-id'?'Kod başka sekmede açık':'Sunucuya ulaşılamadı';refresh()});
 p.on('disconnected',()=>{if(p===peer){connecting=false;status='Bağlantı kesildi';refresh()}});
 setTimeout(()=>{if(peer===p&&connecting&&!p.open){status='Bağlantı bekleniyor';connecting=false;refresh()}},14000)
 }
 async function start(enable=false){
 if(!db||started||(!db.club&&!enable))return;
 started=true;
 try{
 if(!db.club){
 const kp=await subtle.generateKey(algo,true,['sign','verify']);
 db.club={code:await codeOf(kp.publicKey),pub:await subtle.exportKey('jwk',kp.publicKey),priv:await subtle.exportKey('jwk',kp.privateKey),friends:{},blocked:[],enabled:true};save()
 }
 me=db.club;if(enable){me.enabled=true;save()}
 if(!me.enabled){started=false;refresh();return}
 key=await subtle.importKey('jwk',me.priv,algo,false,['sign']);
 if(window.BroadcastChannel){
 local=new BroadcastChannel('fukilingo5');
 local.onmessage=e=>{
 const {to,from,type,m}=e.data||{};if(!me||to!==me.code||typeof from!=='string'||!codeRE.test(from)||me.blocked.includes(from))return;
 if(type==='find'){if(!wires.has(from))localWire(from,false);return}
 const w=wires.get(from)||(m?.t==='hello'&&known(from)?localWire(from,true):null);if(w?.kind==='local')w.read(m)
 }}
 connect();entries().forEach(f=>dial(f.id));refresh()
 }catch{started=false;toast('Arkadaş bağlantısı açılamadı.')}
 }
 function pause(){
 if(!me)return;
 for(const w of [...wires.values()]){send(w.id,{t:'bye'});closeWire(w)}
 attempted.clear();pending.clear();const p=peer;peer=null;p?.destroy();local?.close();local=null;connecting=false;started=false;status='Kapalı'
 }
 setInterval(()=>{
 if(!db||!me?.enabled||!started)return;
 for(const w of [...wires.values()]){
 if(Date.now()-w.last>(w.ready?48000:15000))closeWire(w);else if(w.ready)send(w.id,{t:'beat'})
 }
 if(Date.now()-lastDial>17000){lastDial=Date.now();connect();entries().filter(f=>f.state!=='in').forEach(f=>dial(f.id));update()}
 },7000);
 function message(f,text,nudge=false){
 if(f.log.filter(m=>m.mine&&!m.sent).length>=30)return toast('Bekleyen mesajların iletilmesini bekle.');
 if(nudge&&Date.now()-(f.lastNudge||0)<60000)return toast('Bir dakika sonra tekrar dürtebilirsin.');
 if(nudge)f.lastNudge=Date.now();
 const item={id:uid(),text,nudge,at:Date.now(),mine:true,sent:false};f.log.push(item);trim(f);save();
 send(f.id,{t:'msg',id:item.id,text,nudge});refresh()
 }
 function renderFriends(){
 if(!me){view.innerHTML=`<section class="panel narrow introClub"><h2>Birlikte çalışın</h2><p>Kodunla arkadaş ekle, gün serini paylaş ve canlı kelime düellosu başlat.</p><p>Bağlantıyı açtığında PeerJS iki tarayıcıyı buluşturur. Doğrudan bağlantıda ağ adresin karşı tarafa görünebilir. Sadece tanıdığın kişileri kabul et.</p>${btn('joinClub','Arkadaş bağlantısını aç','primary')}</section>`;return}
 const people=entries(),f=known(selected);if(f?.unread&&!document.hidden){f.unread=0;save();badge()}
 const retry=x=>!online(x.id)&&me.enabled&&Date.now()-(attempted.get(x.id)||Date.now())>12000?'<p class="mini">Bağlantı bekleniyor. İkiniz de buradaysanız farklı bir ağ deneyin.</p>'+btn('redial','Tekrar bağlan','text',x.id):'';
 const item=x=>`<div class="pal"><div class="between wrap">${btn('chatWith',`<span class="online ${online(x.id)?'lit':''}"></span>${esc(x.name)} ${x.unread?' ('+x.unread+')':''}`,'friendName',x.id)}<small>${x.state==='ok'?(online(x.id)?'Çevrimiçi':'Son bilgi'):'İstek'}</small></div>
 ${x.state==='ok'?`<div class="mini">${ic('fire',16)} ${x.days??'–'} gün · ${x.xp??'–'} XP</div>`:`<small>${nice(x.id)}</small><div class="row">${x.state==='in'?btn('acceptFriend','Kabul et','primary',x.id):'<small>Yanıt bekleniyor</small>'}${btn('dropFriend',x.state==='in'?'Reddet':'İptal','text',x.id)}</div>`}${retry(x)}</div>`;
 view.innerHTML=`<section class="panel codebar"><div><small>Arkadaş kodun</small><div class="row"><b>${nice(me.code)}</b>${icon('copyCode','cards','','Kodu kopyala')}</div><span class="mini">${esc(status)} · ${streak()} gün · ${pulse().xp} XP</span></div><form id="friendAdd"><input name="code" required maxlength="25" aria-label="Arkadaş kodu" placeholder="Arkadaş kodunu gir"><button class="primary">Ekle</button></form>
 ${btn('toggleClub',me.enabled?'Bağlantıyı kapat':'Bağlantıyı aç','text')}</section>
 <p class="helper">İkiniz de bağlantıyı açtığınızda istekler ve bekleyen mesajlar iletilir. Seri ve XP son bağlantıyı gösterir. Son 150 mesaj profilinde saklanır.</p>
 <div class="clubGrid"><section class="panel"><h3>Arkadaşlarım</h3>${people.map(item).join('')||'<p>Kodunu arkadaşınla paylaş veya onun kodunu ekle.</p>'}</section><section class="panel">${f?.state==='ok'?`<div class="between wrap"><h3>${esc(f.name)}</h3><div class="row wrap">${btn('nudge',ic('bell',16)+'Dürt','soft',f.id)}${btn('challenge','Kapış','primary',f.id)}</div></div>
 <div id="messages">${f.log.map(m=>`<div class="bubble ${m.mine?'mine':''}">${m.nudge?ic('bell',16):''}${esc(m.text)}<small>${new Date(m.at).toLocaleString('tr-TR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}${m.mine?m.sent?' · İletildi':' · Bekliyor':''}</small></div>`).join('')||'<p>İlk mesajı sen yaz.</p>'}</div>
 <form id="writeMsg"><input id="draft" maxlength="400" required placeholder="Mesaj yaz" aria-label="Mesaj"><button class="primary">Gönder</button></form><div class="between wrap"><small>${nice(f.id)}</small>${btn('dropFriend','Arkadaşlıktan çıkar','text',f.id)}</div>`:'<h3>Mesajlar</h3><p>Sohbet etmek, dürtmek veya oyuna çağırmak için bir arkadaş seç.</p>'}</section></div>`;
 if($('#messages'))$('#messages').scrollTop=$('#messages').scrollHeight
 }
 document.addEventListener('submit',e=>{
 if(!db||!me)return;
 const form=e.target;
 if(form.id==='friendAdd'){
 e.preventDefault();const id=new FormData(form).get('code').toUpperCase().replace(/[\s-]/g,'');
 if(!codeRE.test(id)||id===me.code)return toast('Başka birinin 16 haneli kodunu yaz.');
 if(!me.enabled)return toast('Önce bağlantıyı aç.');
 if(known(id))return toast('Bu kod listende var.');
 if(entries().length>=30)return toast('Önce eski isteklerini kaldır.');
 me.blocked=me.blocked.filter(x=>x!==id);
 friends()[id]={id,state:'out',name:'Arkadaş isteği',log:[]};save();refresh();if(online(id))flush(known(id));else dial(id)
 }else if(form.id==='writeMsg'){e.preventDefault();const t=$('#draft').value.trim();if(t&&known(selected)?.state==='ok'){$('#draft').value='';message(known(selected),t)}}
 });
 document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-a]');if(!db||!b)return;
 const {a,id}=b.dataset,f=known(id);
 if(a==='joinClub'){await start(true);return}
 if(!me)return;
 switch(a){
 case 'toggleClub':if(me.enabled){me.enabled=false;pause();save();refresh()}else await start(true);break;
 case 'redial':if(!f||online(id))return;attempted.delete(id);pending.delete(id);if(wires.has(id))closeWire(wires.get(id));connect();dial(id);refresh();toast('Bağlantı yeniden deneniyor.');break;
 case 'copyCode':try{await navigator.clipboard.writeText(nice(me.code));toast('Kod kopyalandı.')}catch{toast(nice(me.code))}break;
 case 'chatWith':if(f?.state==='ok'){selected=id;f.unread=0;save();renderFriends();badge();$('#messages').scrollIntoView({block:'nearest'})}break;
 case 'acceptFriend':if(f?.state==='in'){f.state='ok';selected=id;save();flush(f);if(!online(id))dial(id);refresh()}break;
 case 'dropFriend':if(!f||f.state==='ok'&&!confirm('Bu arkadaş ve yerel sohbet geçmişi kaldırılsın mı?'))return;
 send(id,{t:'remove'});if(f.state!=='out')me.blocked.push(id);delete friends()[id];if(selected===id)selected='';if(wires.has(id))closeWire(wires.get(id));save();refresh();break;
 case 'nudge':if(f?.state==='ok')message(f,'Hadi, bugün birlikte çalışalım!',true);break;
 }
 });
 return {start,badge,pause,count,update,renderFriends,known,online,entries,play:(id,payload)=>send(id,{...payload,t:'play'}),busy:()=>arcade.busy()}
})();
