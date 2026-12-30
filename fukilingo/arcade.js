'use strict';
const arcade=(()=>{
 let round=null,invite=null,tick,wait,notification;
 const busy=()=>!!(round?.friend&&!round.finished);
 const modes={link:'Bağlantıyla kapış',duel:'Canlı kapışma',fast:'Hız turu',ear:'Duy ve bul',reverse:'Ters kart',pairing:'Eşini bul'};
 const label=l=>courses.labels[l],lang=courses.lang;
 function lobby(){
 const l=lang(),en=l==='en',peers=club.entries().filter(f=>f.state==='ok'&&club.online(f.id));
 const tile=(kind,k,desc)=>btn('solo',`<div class="symbol">${ic(k,23)}</div><div><h3>${modes[kind]}</h3><p>${desc}</p><small>Rekor · ${db.records[l+kind]||0} / 8</small></div>`,'lessonTile gameTile',kind);
 const history=(db.matches||[]).slice(0,6);
 view.innerHTML=`<section class="duelHero"><div><small>1’e 1 · ${courses.current()}</small><h2>Canlı kapışma</h2><p>8 soru, her soru için 15 saniye. En çok doğruyu bilen kazanır.</p>${btn('inviteList',peers.length?'Rakip seç · '+peers.length+' çevrimiçi':'Arkadaşını çağır','primary')} ${btn('languages','Dil değiştir','text')}</div><img src="cup.svg" alt=""></section>
 <div class="between wrap linkmatch"><div><h3>Farklı saatlerde kapışın</h3><p>Önce sen oyna. Sonra aynı soruları ve skorunu bir bağlantıyla paylaş.</p></div>${btn('linkGame','Bağlantıyla kapış','soft')}</div>
 <div class="between wrap"><h2>Tek kişilik</h2><span class="mini">${courses.current()}</span></div>
 <div class="arcadeGrid">${tile('fast','bolt','8 saniyede anlamını seç.')+tile('ear','sound','Dinle ve doğru anlamı bul.')+tile('reverse','repeat','Türkçeden hedef dile çevir.')}
 ${en?btn('game',`<div class="symbol">${ic('cards')}</div><div><h3>Eşini bul</h3><p>Kutundan beş çifti eşleştir.</p><small>Süresiz</small></div>`,'lessonTile gameTile','match'):tile('pairing','cards','Sekiz çifti hatasız eşleştir.')}
 ${en?btn('game',`<div class="symbol">${ic('target')}</div><div><h3>Anlam avı</h3><p>Öncelik tekrar bekleyenlerde.</p><small>Kendi kartlarınla</small></div>`,'lessonTile gameTile','quick'):''}</div>
 ${en?`<div class="panel gamecover"><small>TAKIM MACERASI</small><h2>Sisli Vadi</h2><p>Takımınla konuş. Beş görevde doğru kararı ver ve kaleyi kurtar.</p>${btn('game','Maceraya başla','primary','arena')}</div>`:''}
 ${history.length?'<section class="panel"><h3>Son kapışmalar</h3>'+history.map(m=>`<div class="between cal"><b>${esc(m.name)}</b><span>${esc(label(m.l))}</span><b>${m.score} – ${m.other}</b></div>`).join('')+'</section>':''}`
 }
 function makeDeck(l,single){
 const bank=l==='en'?courses.bank(l).filter(r=>r.band):courses.bank(l);
 let pool=single&&l!=='en'?courses.all():bank;
 const priorityRow=r=>l==='en'?findWord(r.q):courses.info(r.id,l);
 const weight=r=>{let c=priorityRow(r);if(!c)return 1;return c.due<=day()&&(l!=='en'||seen(c))?3:c.due>day()?0:1};
 pool=shuffle(pool);if(single)pool.sort((a,b)=>weight(b)-weight(a));
 const tr=new Set();return pool.filter(r=>!tr.has(r.tr)&&tr.add(r.tr)).slice(0,8).map(r=>{
 const choices=shuffle(bank.filter(x=>x.tr!==r.tr&&x.q!==r.q&&(l==='en'||x.phrase===!!r.phrase)));
 const unique=[];
 for(const v of choices){
 if(!unique.some(x=>x.tr===v.tr||x.q===v.q))unique.push(v);
 if(unique.length===3)break
 }
 return {id:r.id,opts:shuffle([r.id,...unique.slice(0,3).map(x=>x.id)])}
 })
 }
 let shared;
 function openLink(hash){
 const result=/^#mac\/(en|es|ja)\/([0-8])\/([a-f0-9]{80}|[a-f0-9]{120})$/.exec(hash);
 if(!result)return false;
 const [,l,n,data]=result,bank=courses.bank(l);
 const wide=data.length===120;const deck=data.match(wide?/.{15}/g:/.{10}/g).map(part=>{const [id,...opts]=part.match(wide?/.../g:/../g).map(x=>parseInt(x,16));return {id,opts}});
 if(new Set(deck.map(d=>d.id)).size!==8||!deck.every(d=>d.opts.includes(d.id)&&new Set(d.opts).size===4&&d.opts.every(v=>bank[v])))return false;
 shared={l,deck,target:Number(n)};go('game');
 modal('Kapışma daveti','<p>'+label(l)+' · 8 soru · Her soru için 15 saniye. Arkadaşının skorunu tur sonunda göreceksin.</p>'+btn('playShared','Tura başla','primary'));
 return true
 }
 async function shareRound(){
 if(round?.mode!=='link'||!round.finished)return;
 const data=round.deck.flatMap(d=>[d.id,...d.opts]).map(v=>v.toString(16).padStart(round.l==='en'?3:2,'0')).join('');
 const link=location.origin+location.pathname+'#mac/'+round.l+'/'+round.score+'/'+data;
 try{await navigator.clipboard.writeText(link);toast('Davet bağlantısı kopyalandı.')}catch{modal('Davet bağlantısı','<input aria-label="Bağlantı" readonly value="'+esc(link)+'">');dlg.querySelector('input').select()}
 }
 function dismiss(){
 clearTimeout(notification);invite=null;$('#inviteBar')?.remove()
 }
 function list(){
 const friends=club.entries().filter(f=>f.state==='ok'&&club.online(f.id));
 modal('Rakip seç',`<p>${courses.current()} · 8 soru</p>${friends.map(f=>btn('challenge',esc(f.name)+' ile kapış','option',f.id)).join('')||'<p>Henüz çevrimiçi arkadaş yok. İkiniz de Arkadaşlar bölümünden bağlantıyı açın.</p>'+link('friends','Arkadaşlar','primary')}`)
 }
 function request(id,l=lang()){
 const f=club.known(id);if(!f||f.state!=='ok'||!club.online(id))return toast('Arkadaşın çevrimiçi olduğunda tekrar dene.');
 if(busy()||invite)return toast('Önce açık daveti yanıtla.');
 dlg.close();clearInterval(tick);go('game');
 const token=crypto.randomUUID();round={friend:id,name:f.name,token,l,mode:'duel',waiting:true};
 if(!club.play(id,{op:'invite',token,l}))return end('Bağlantı kesildi.');
 view.innerHTML=empty(`<h2>Davet gönderildi</h2><p>${esc(f.name)} · ${label(l)} · 30 saniye içinde yanıt bekleniyor.</p>${btn('quitRound','İptal','soft')}`);
 wait=setTimeout(()=>{if(round?.waiting)cancel('Davet süresi doldu.')},30000)
 }
 function receive(f,m){
 const id=f.id;
 if(m.op==='invite'){
 if(typeof m.token!=='string'||m.token.length!==36||!Object.hasOwn(courses.labels,m.l))return;
 if(busy()||invite||dlg.open||game||round&&!round.finished)return void club.play(id,{op:'busy',token:m.token});
 invite={friend:id,name:f.name,l:m.l,token:m.token,mode:'duel'};
 document.body.insertAdjacentHTML('beforeend',`<aside id="inviteBar" role="alert"><b>${esc(f.name)} kapışmaya çağırıyor</b><p>${label(m.l)} · 8 soru</p>${btn('joinRound','Kabul et','primary')}${btn('decline','Reddet','text')}</aside>`);
 notification=setTimeout(dismiss,30000);return
 }
 if(m.op==='cancel'&&invite?.token===m.token&&id===invite.friend){dismiss();return}
 const g=round;if(!g||g.finished||m.token!==g.token||id!==g.friend)return;
 if(['cancel','busy','decline'].includes(m.op))return end({cancel:'Rakibin ayrıldı.',busy:'Arkadaşın şu anda meşgul.',decline:'Davet kabul edilmedi.'}[m.op]);
 if(m.op==='accept'&&g.waiting&&!g.guest){
 const deck=makeDeck(g.l,false);club.play(id,{op:'start',deck,token:g.token});start(g.mode,g.l,deck,g);return
 }
 if(m.op==='start'&&g.waiting&&g.guest){
 const pool=courses.bank(g.l),validId=n=>Number.isInteger(n)&&n>=0&&n<pool.length;
 if(!Array.isArray(m.deck)||m.deck.length!==8||new Set(m.deck.map(d=>d?.id)).size!==8||!m.deck.every(d=>validId(d?.id)&&Array.isArray(d.opts)&&d.opts.length===4&&new Set(d.opts).size===4&&d.opts.includes(d.id)&&d.opts.every(validId)))return cancel('Oyun verisi uyuşmadı.');
 start(g.mode,g.l,m.deck,g);return
 }
 if(m.op==='answer'&&!g.waiting&&Number.isInteger(m.i)&&m.i>=g.i&&m.i<=g.i+1&&g.deck[m.i]&&g.reply[m.i]===undefined&&(m.pick===-1||g.deck[m.i].opts.includes(m.pick))){
 g.reply[m.i]=m.pick;if(m.i===g.i)settle()
 }
 }
 function start(mode,l,deck,meta={}){
 clearTimeout(wait);clearInterval(tick);stop();
 const bank=meta.friend||mode==='link'||l==='en'?courses.bank(l):courses.all();
 round={...meta,waiting:false,mode,l,deck,bank:new Map(bank.map(r=>[r.id,r])),i:0,score:0,other:0,reply:[],wrong:[],seconds:mode==='fast'?8:['duel','link'].includes(mode)?15:0};
 if(mode==='pairing')pairsGame();else show()
 }
 function header(g){
 return `<div class="between wrap">${btn('quitRound','Oyundan çık','text')}<b>${label(g.l)} · ${modes[g.mode]}</b></div><div class="scoreLine"><b>${esc(db.name)} · ${g.score}</b><span>${g.i+1} / 8</span>${g.friend?'<b>'+esc(g.name)+' · '+g.other+'</b>':'<span>'+ic('target',17)+'</span>'}</div>`
 }
 function show(){
 const g=round,d=g.deck[g.i],r=g.bank.get(d.id),ear=g.mode==='ear',rev=g.mode==='reverse';
 g.picked=undefined;g.settled=false;clearInterval(tick);clearTimeout(wait);
 view.innerHTML=`<div class="narrow">${header(g)}<section class="panel courseCard">
 ${g.seconds?'<progress id="timer" value="'+g.seconds+'" max="'+g.seconds+'"></progress>':''}
 <h2>${ear?'Ne duydun?':esc(rev?r.tr:r.q)}</h2>
 ${rev?'':btn('hear',ic('sound')+(ear?'Tekrar dinle':''),'soft')}${ear?btn('revealAudio','Sesi açamıyorum','text'):''}
 <div class="optGrid">${d.opts.map(x=>btn('pickAnswer',esc(g.bank.get(x)[rev?'q':'tr']),'option',x)).join('')}</div><div id="roundResult" role="status"></div></section></div>`;
 if(ear)courses.say(r,g.l);
 if(g.seconds){
 const until=Date.now()+g.seconds*1000;
 tick=setInterval(()=>{if(round!==g||g.finished||!$('#timer'))return clearInterval(tick);
 $('#timer').value=Math.max(0,(until-Date.now())/1000);if(until<=Date.now())pickAnswer(-1)},100)
 }
 if(g.friend)wait=setTimeout(()=>{if(round===g&&!g.settled)cancel('Rakibin bağlantısı zaman aşımına uğradı.')},35000)
 }
 function pickAnswer(n){
 const g=round;if(!g||g.picked!==undefined||g.finished)return;clearInterval(tick);stop();g.picked=n;
 document.querySelectorAll('.optGrid .option').forEach(b=>{b.disabled=true;if(+b.dataset.id===n)b.classList.add('picked')});
 if(g.friend){$('#roundResult').textContent='Rakibin bekleniyor…';if(!club.play(g.friend,{op:'answer',i:g.i,pick:n,token:g.token}))return end('Bağlantı kesildi.')}
 settle()
 }
 function settle(){
 const g=round;if(!g||g.settled||g.picked===undefined||g.friend&&g.reply[g.i]===undefined)return;
 g.settled=true;clearTimeout(wait);const d=g.deck[g.i],r=g.bank.get(d.id),ok=g.picked===r.id,them=g.reply[g.i]===r.id;
 if(ok)g.score++;else g.wrong.push(r);if(them)g.other++;courses.train(g.l,r.id,ok);
 document.querySelectorAll('.optGrid .option').forEach(b=>{b.classList.remove('picked');if(+b.dataset.id===r.id)b.classList.add('on');else if(+b.dataset.id===g.picked)b.classList.add('wrong')});
 $('#roundResult').innerHTML=`<p><b>${ok?'Doğru!':g.picked===-1?'Süre doldu.':'Tekrar çalış.'}</b> ${esc(r.q)} ${r.rom?'('+esc(r.rom)+')':''} · ${esc(r.tr)}</p>${g.friend?'<b>'+g.score+' – '+g.other+'</b>':btn('nextArc',g.i===7?'Sonucu gör':'Sıradaki','primary')}`;
 if(g.friend)wait=setTimeout(next,1800)
 }
 function next(){if(!round?.settled||round.finished)return;if(++round.i>=8)finish();else show()}
 function pairsGame(){
 const g=round;g.missed=new Set();g.done=new Set();
 view.innerHTML=`<div class="narrow">${header(g)}<div class="panel match">${[g.deck,shuffle(g.deck)].map((arr,i)=>'<div>'+arr.map(({id})=>btn('pairArc',esc(g.bank.get(id)[i?'tr':'q']),'option',id)).join('')+'</div>').join('')}</div></div>`
 }
 function pairArc(b){
 const g=round;b.parentNode.querySelector('.on')?.classList.remove('on');b.classList.add('on');
 const a=[...document.querySelectorAll('.match .on')];if(a.length!==2)return;
 const id=+a[0].dataset.id,ok=id===+a[1].dataset.id;
 a.forEach(x=>{x.classList.remove('on');x.disabled=ok});
 if(!ok){if(!g.missed.has(id)){g.wrong.push(g.bank.get(id));g.missed.add(id);courses.train(g.l,id,false)}toast('Bu ikisi eşleşmedi.');return}
 if(!g.missed.has(id)){g.score++;courses.train(g.l,id,true)}g.done.add(id);
 if(g.done.size===8)finish();else $('.scoreLine').innerHTML='<b>'+g.done.size+' / 8 eşleşti</b><span>'+g.score+' puan</span>'
 }
 function finish(){
 const g=round;g.finished=true;clearInterval(tick);clearTimeout(wait);
 if(g.friend){db.matches=[{name:g.name,l:g.l,score:g.score,other:g.other},...(db.matches||[])].slice(0,12)}
 else db.records[g.l+g.mode]=Math.max(g.score,db.records[g.l+g.mode]||0);
 save();
 const title=g.mode==='link'&&g.target!=null?g.score>g.target?'Kazandın!':g.score===g.target?'Berabere!':'Bu tur rakibinin.':g.friend?g.score>g.other?'Kazandın!':g.score===g.other?'Berabere!':'Bu tur rakibinin.':g.score===8?'Kusursuz tur!':'Tur tamamlandı';
 view.innerHTML=`<div class="panel narrow courseCard"><h2>${title}</h2><p>${esc(db.name)} ${g.score} ${g.friend?'– '+g.other+' '+esc(g.name):g.target!=null?'– '+g.target+' Rakip':'/ 8'}</p><div class="row">${g.mode==='link'?btn('copyRound','Bağlantıyı kopyala','primary'):btn('rematch',g.friend?'Rövanş':'Tekrar oyna','primary')}${btn('quitRound','Oyunlar','soft')}</div>${g.wrong.length?'<h3 class="spaceH">Bu turda kaçırdıkların</h3>'+g.wrong.map(r=>'<p>'+esc(r.q)+' · '+esc(r.tr)+'</p>').join(''):''}</div>`
 }
 function end(msg){clearTimeout(wait);clearInterval(tick);round=null;if(page==='game')go('game');if(msg)toast(msg)}
 function cancel(msg){if(busy())club.play(round.friend,{op:'cancel',token:round.token});end(msg)}
 function leave(){
 if(busy()&&!confirm('Çıkarsan canlı maç sona erecek. Ayrılmak istiyor musun?'))return false;
 if(busy())club.play(round.friend,{op:'cancel',token:round.token});
 clearTimeout(wait);clearInterval(tick);round=null;return true
 }
 function lost(id){if(invite?.friend===id)dismiss();if(busy()&&round.friend===id)end('Bağlantı kesildi. Maç sonuçlara eklenmedi.')}
 document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!db||!b)return;
 const {a,id}=b.dataset;
 switch(a){
 case 'linkGame':start('link',lang(),makeDeck(lang(),false));break;
 case 'copyRound':shareRound();break;
 case 'playShared':if(shared){dlg.close();start('link',shared.l,shared.deck,{target:shared.target});shared=null}break;
 case 'solo':start(id,lang(),makeDeck(lang(),true));break;
 case 'inviteList':list();break;
 case 'challenge':request(id);break;
 case 'decline':if(invite)club.play(invite.friend,{op:'decline',token:invite.token});dismiss();break;
 case 'joinRound':if(invite){let meta=invite;dismiss();go('game');round={...meta,waiting:true,guest:true};
 view.innerHTML=empty('Maç başlıyor…');club.play(meta.friend,{op:'accept',token:meta.token});wait=setTimeout(()=>cancel('Rakip yanıt vermedi.'),12000)}break;
 case 'pickAnswer':pickAnswer(+id);break;
 case 'nextArc':next();break;
 case 'pairArc':pairArc(b);break;
 case 'hear':courses.say(round.bank.get(round.deck[round.i].id),round.l);break;
 case 'revealAudio':$('.courseCard h2').textContent=round.bank.get(round.deck[round.i].id).q;b.remove();break;
 case 'quitRound':cancel();break;
 case 'rematch':if(round?.friend)request(round.friend,round.l);else start(round.mode,lang(),makeDeck(lang(),true));break;
 }
 });
 return {openLink,lobby,receive,leave,lost,busy}
})();
