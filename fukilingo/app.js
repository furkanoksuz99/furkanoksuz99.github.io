'use strict';
const $=q=>document.querySelector(q), view=$('#view'), dlg=$('dialog');
readings.push(...extraReadings);
const paths={
 friends:'M8 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8M1 21v-2q0-5 7-5t7 5v2M15 4a4 4 0 0 1 0 8m2 3q6 0 6 6',
 exit:'M10 4H4v16h6m5-13 5 5-5 5m-6-5h11',
 bookmark:'M6 3h12v18l-6-4-6 4Z', down:'M5 9l7 7 7-7',
 home:'M3 10L12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
 box:'M3 8h18l-2-5H5zM4 8v12h16V8m-10 4h4',
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5Q16 3 12 6v15',
 chat:'M4 16H2V4h15v12H9l-5 4zm15-8h3v12h-3v3l-4-3h-4',
 note:'M9 17V5l12-3v13M9 17a3.5 3 0 1 1-7 1 3.5 3 0 1 1 7-1M21 15a3.5 3 0 1 1-7 1 3.5 3 0 1 1 7-1M9 9l12-3',
 game:'M8 6h8q4 0 5 6l1 6q-1 5-6-1H8q-5 6-6 1l1-6q1-6 5-6ZM6 12h4M8 10v4M15 13h.1M18 11h.1',
 page:'M6 2h8l5 5v15H5V2zM14 2v6h5M8 12h8m-8 4h6',
 split:'M3 5h18M3 12h7m4 0h7M3 19h3m4 0h4m4 0h3',
 globe:'M2 5h12M8 2v3m4 0Q10 14 2 17m3-9q2 5 6 7m0 6 5-12 6 12m-9-4h7',
 mic:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-3 0h6',
 chart:'M5 20v-8m7 8V4m7 16V9',
 settings:'M4 7h4m5 0h7m-16 10h8m5 0h3M8 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M12 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
 star:'m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3zm7 0v4m-2-2h4',
 play:'M6 4Q6 2 8 3l13 8q1 1 0 2L8 21q-2 1-2-1Z',
 plus:'M5 12h14M12 5v14',x:'M6 6l12 12M18 6 6 18',menu:'M3 5h18M3 12h18M3 19h18',
 bell:'M4 17c5-5-1-13 8-13s3 8 8 13ZM10 20q2 3 4 0M12 2v2',
 fire:'M10 2q9 5 6 11 3-1 3-5c8 15-12 19-15 9Q2 13 7 8q-1 4 2 4 4-3 1-10',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7z',
 sound:'M3 9h4l5-5v16l-5-5H3zm13-1q4 4 0 8m3-11q6 7 0 14',
 target:'M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5m-5 0 9-9m-4 0v4h4',
 check:'M4 12l5 5L20 6',edit:'m4 16 12-12q2-2 4 0t0 4L8 20l-5 1zm10-10 4 4',
 trash:'M4 6h16M6 7l1 14h10l1-14M9 6V3h6v3M10 10v7m4-7v7',
 cards:'M7 5h14v16H7zM3 17V2h13M11 10h6m-6 4h4',
 eye:'M2 12Q12-4 22 12 12 28 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 calendar:'M3 5h18v16H3zM3 10h18M7 3v4m10-4v4',
 repeat:'M3 11a9 9 0 1 1 2 7M3 4v7h7',clock:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 7v5l3 2',
 stop:'M5 5h14v14H5z'
};
const ic=(k,n=20)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="${['fire','bolt','play','stop'].includes(k)?'currentColor':'none'}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(a,t,cls='',id='',label='')=>`<button type="button" data-a="${a}" data-id="${esc(id)}" class="${cls}" ${label?'title="'+esc(label)+'" aria-label="'+esc(label)+'"':''}>${t}</button>`;
const icon=(a,k,id,label)=>btn(a,ic(k,19),'icon',id,label), link=(id,t,cl='')=>btn('go',t,cl,id);
const pick=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const day=(delta=0)=>{let d=new Date();d.setDate(d.getDate()+delta);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000};
const dateFmt=d=>new Date(d*86400000).toLocaleDateString('tr-TR',{day:'numeric',month:'short',timeZone:'UTC'});
const fresh=()=>({name:'Öğrenci',goal:12,speed:.9,days:{},cards:seeds.flatMap((list,k)=>list.map(([en,tr,ex='',et=''],i)=>({id:k*100+i,k,en,tr,ex,et,stage:0,due:day(),hits:0,miss:0,last:0}))),saved:[],next:1000});
let db;
let timer;
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),3000)}
function save(){account.save(db)}
const card=id=>db.cards.find(c=>c.id===+id), seen=c=>c.hits+c.miss>0, due=c=>seen(c)&&c.due<=day(), stats=(d=day())=>db.days[d]||{xp:0,ids:[]};
function award(xp,c){let s=db.days[day()]??={xp:0,ids:[]};s.xp+=xp;if(c&&!s.ids.includes(c.id))s.ids.push(c.id);save();chromeUI();club.update()}
function streak(){let n=0,d=day()-(stats().xp?0:1);while(stats(d--).xp)n++;return n}
function rate(c,r){
 const intervals=[0,1,3,5,10,21,45,90];
 if(r===0){c.stage=0;c.miss++;c.due=day()}
 else{if(c.due<=day()||c.stage===0)c.stage=Math.min(7,r===1?Math.max(1,c.stage-1):c.stage+1);c.hits++;if(c.due<=day()||r===1)c.due=day()+(r===1?1:intervals[c.stage])}
 c.last=day();award(r===0?1:5,c)
}
const weight=c=>(due(c)?200:0)+(seen(c)?50:0)+(c.id>=1000?25:0)+Math.min(c.miss,10)*3+(seen(c)?Math.min(20,day()-c.last):0);
const priority=()=>[...db.cards].sort((a,b)=>weight(b)-weight(a)||b.last-a.last);
function dailyBatch(extra=false){
 const stamp=day(),previous=db.cards.filter(c=>c.introduced===stamp);
 const pending=previous.filter(c=>!seen(c));
 const needed=Math.max(0,db.goal-previous.length);
 if(!extra&&(pending.length||!needed))return pending;
 const existing=new Set(db.cards.map(c=>c.en.trim().toLowerCase()));
 const result=[],total=englishRows.length;
 // Stride coprime with 1450 mixes topics. Move a full 100-card window every day.
 for(let i=0;i<total&&result.length<(extra?db.goal:needed);i++){
 const [,band,tr,en,k,ex='',et='']=englishRows[((stamp*100+i)*137)%total];
 if(!existing.has(en.toLowerCase()))result.push({en,tr,k,ex,et,band,introduced:stamp,stage:0,due:stamp,hits:0,miss:0,last:0})
 }
 return result
}
function startDaily(){
 let batch=dailyBatch();
 if(!batch.length)batch=dailyBatch(true);
 if(!batch.length){toast('Havuzdaki tüm kartlar kutunda. Tekrarlarını zilden açabilirsin.');return}
 if(batch[0].id==null){
 for(const c of batch)c.id=db.next++;
 db.cards.unshift(...batch);save()
 }
 begin(batch)
}
const focus=(n=3)=>priority().slice(0,n);
const menu=[['home','Ana sayfa','home'],['box','Kelime kutum','box'],['atlas','Kelime havuzu','cards'],['atlasDeck','Kart çalışması','cards'],['stats','İlerlemem','chart'],['story','Hikâyeler','book'],['read','Okuma','page'],['analysis','Cümle analizi','split'],['dialog','Diyaloglar','chat'],['translate','Çeviri pratiği','globe'],['role','Rol yapma','mic'],['music','Şarkılar','note'],['game','Oyunlar','game'],['friends','Arkadaşlar','friends'],['unit','Dersler','book'],['coursework','Kart çalışması','cards'],['settings','Ayarlar','settings']];
let page='home',type=-1,filter='all',query='',session,lines=[],reader,plotIndex=0,chosen=[],exercise,role,game,mode='sentence',reverse=false,analysisIndex=0,showTr=false;
const sub=(title,desc,side='')=>`<div class="between sub"><div><h2>${title}</h2><p>${desc}</p></div>${side}</div>`;
const empty=t=>`<div class="panel center">${t}</div>`, tags=a=>a.map(c=>btn('detail',esc(c.en),'chip',c.id)).join('');
const brand=()=>link('home','<img src="fuki.svg" alt="">Fukilingo','logo');
function chromeUI(){
 const meta=menu.find(x=>x[0]===page)||menu[1],en=courses.lang()==='en';
 const nav=id=>{const [,t,k]=menu.find(x=>x[0]===id);return link(id,ic(k,20)+t+(id==='box'?'<em>'+(en?db.cards.length:courses.all().length)+'</em>':id==='friends'?'<em id="friendsBadge" hidden></em>':''),id===meta[0]?'active':'')};
 const group=(title,...ids)=>(title?'<small>'+title+'</small>':'')+ids.map(nav).join('');
 const initials=esc(db.name.trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toLocaleUpperCase('tr'));
 const xp=Object.values(db.days).reduce((s,a)=>s+a.xp,0);
 $('#rail').innerHTML=`<div class="between brandline">${brand()}${icon('menu','x','','Menüyü kapat')}</div><nav aria-label="Bölümler">${group('','home','box','atlas','stats','friends','game')}${group('Kütüphane','story','read','dialog',...(en?['music']:[]))}${group('Pratik','analysis','translate','role')}</nav><div class="railend">${nav('settings')}<div class="userline">${btn('go','<span class="avatar">'+initials+'</span><span class="username">'+esc(db.name)+'<small>'+xp+' XP</small></span>','person','settings','Profil ve ayarlar')}${icon('logout','exit','','Çıkış yap')}</div></div>`;
 $('header').innerHTML=`<div class="top"><div class="row"><button id="mobileNotice" class="hamb" data-a="menu" aria-label="Menü">${ic('menu')}</button><span class="crumb">${page==='home'?'Ana sayfa':page==='cards'?'Kart çalışması':meta[1]}</span>${brand()}</div><div class="row actions">${courses.picker()}<span id="sync" role="status"></span>${btn('go',ic('fire',19)+streak()+' gün','flame counter','stats','Çalışma serim')}${btn('remind',ic('bell',21),'bell '+((en?db.cards.some(due):courses.dueList().length)?'dot':''),'','Hatırlatmalar')}${btn('go',initials,'avatar','settings','Hesabım')}</div></div>`;
 $('#pageTitle').innerHTML=page==='home'?'':`<div class="between"><h1>${page==='cards'?'Kart çalışması':meta[1]}</h1></div>`;
 account.status();club.badge()
}
function week(){
 const days=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'],start=-(new Date().getDay()+6)%7;
 return `<div class="between"><h3>Bu hafta</h3>${icon('go','chart','stats','İlerlememi gör')}</div><div class="week">${Array.from({length:7},(_,i)=>{let d=day(start+i),s=stats(d);return `<div class="${d===day()?'now':''}"><span>${days[(i+1)%7]}</span><b class="${s.xp?'done':''}" title="${s.xp} XP">${s.xp?ic('check',17):new Date(d*86400000).getUTCDate()}</b></div>`}).join('')}</div><p>${stats().xp?'Bugün '+stats().xp+' XP kazandın.':'İlk çalışmanla serini başlat.'}</p>`
}
let homeDay;
setInterval(()=>{if(db&&page==='home'&&courses.lang()==='en'&&day()!==homeDay)render()},30000);
function home(){homeDay=day();
 const n=dailyBatch().length, reminders=db.cards.filter(due).length, progress=db.cards.filter(c=>c.introduced===day()&&seen(c)).length, features=[['story','train','Hikâyeler','6 uzun hikâye'],['read','coast','Okuma',readings.length+' metin'],['dialog','cafe','Diyaloglar',dialogs.length+' sahne'],['music','vinyl','Şarkılar',songs.length+' şarkı']];
 const date=new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'});
 view.innerHTML=`<section class="hero"><div class="over">${ic('calendar',17)}${date}</div><h1>Merhaba, ${esc(db.name)}<span>.</span></h1><p>${n?'Bugün seni <b>'+n+' yeni kart</b> bekliyor.':progress?'Bugünün yeni kartlarını tamamladın.':'Havuzdaki tüm kartlar kutunda.'}</p><div class="heroactions">${btn('start',ic('play',15)+(n?'Yeni kartlarla çalış':'Daha fazla yeni kart'),'primary start')}${reminders?btn('reviewDue','Hatırlatmalar · '+reminders,'add'):''}${btn('add',ic('plus',19)+'Kelime ekle','add')}</div></section>
 <div class="between explore"><h2>Keşfet</h2></div>
 <div class="features">${features.map(([id,img,t,sub])=>link(id,`<div class="cover"><img src="${img}.webp" alt=""></div><div class="caption"><h3>${t}</h3><span>${sub}</span></div>`,'feature')).join('')}</div>
 <div class="duo homepanels"><div class="panel"><div class="between"><h3>Kelime kutum</h3>${link('box','Tümünü gör','text')}</div>${db.cards.slice().sort((a,b)=>(b.id>=1000?b.id:0)-(a.id>=1000?a.id:0)).slice(0,4).map(c=>`<div class="recent">${icon('pron','sound',c.id,'Dinle')}${btn('detail','<b>'+esc(c.en)+'</b><span>'+esc(c.tr)+'</span>','',c.id)}<small>${statusOf(c)}</small></div>`).join('')||'<p>İlk kartını ekle.</p>'}</div><div class="panel">${week()}<div class="between goal"><b>Günlük hedef</b><span>${progress} / ${db.goal} kart</span></div><progress max="${db.goal}" value="${Math.min(progress,db.goal)}"></progress></div></div>`;
}

function modal(title,body){dlg.innerHTML='<div class="between"><h2>'+title+'</h2>'+icon('close','x','','Kapat')+'</div>'+body;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function edit(c={}){
 modal(c.id!=null?'Kartı düzenle':'Yeni kart',`<form id="edit" data-id="${c.id??''}"><label>Kategori<select name="k">${types.map((t,i)=>`<option value="${i}" ${(c.k??Math.max(type,0))===i?'selected':''}>${t}</option>`).join('')}</select></label>${[['en','İngilizce'],['tr','Türkçe anlamı'],['ex','Örnek cümle (isteğe bağlı)'],['et','Örneğin çevirisi (isteğe bağlı)']].map(([k,t],i)=>`<label>${t}<textarea rows="${i===0?2:1}" name="${k}" maxlength="1200" ${i<2?'required':''}>${esc(c[k])}</textarea></label>`).join('')}<p id="err"></p><button class="primary">Kaydet</button></form>`);dlg.querySelector(c.en&&!c.tr?'[name=tr]':'[name=en]').focus()
}
function detail(c){if(!c)return;modal(types[c.k],`<div class="row"><h2>${esc(c.en)}</h2>${icon('pron','sound',c.id,'Dinle')}</div><p>${esc(c.tr)}</p>${c.ex?'<blockquote>'+esc(c.ex)+icon('example','sound',c.id,'Örneği dinle')+'<p>'+esc(c.et)+'</p></blockquote>':''}<p>${statusOf(c)} · ${c.hits} hatırlama · ${c.miss} tekrar</p><div class="row wrap">${btn('single','Çalış','primary',c.id)}${btn('edit','Düzenle','soft',c.id)}${icon('remove','trash',c.id,'Sil')}</div>`)}
const statusOf=c=>!seen(c)?'Yeni':due(c)?'Bugün tekrar':dateFmt(c.due)+' tekrar';
const filtered=()=>db.cards.filter(c=>(type===-1||type===c.k)&&({all:true,new:!seen(c),due:due(c),old:seen(c),custom:c.id>=1000&&c.introduced==null}[filter])&&(c.en+' '+c.tr).toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr')));
function box(){
 view.innerHTML=`<div class="between wrap"><div class="row wrap">${['Tüm türler',...types].map((t,i)=>btn('type',t,'chip '+(type===i-1?'on':''),i-1)).join('')}</div>${btn('add',ic('plus')+'Kart ekle','primary')}</div><div class="panel"><div class="row wrap"><input id="search" placeholder="İngilizce veya Türkçe ara" value="${esc(query)}"><select id="filter">${Object.entries({all:'Tümü',new:'Yeni kartlar',due:'Hatırlatmalar',old:'Çalıştıklarım',custom:'Eklediklerim'}).map(([k,t])=>`<option value="${k}" ${filter===k?'selected':''}>${t}</option>`).join('')}</select>${btn('study',ic('cards')+'Kartlarla çalış','soft')}</div><div id="results"></div></div>`;results()
}
function results(){let a=filtered();$('#results').innerHTML='<p>'+a.length+' kart</p>'+a.map(c=>`<div class="entry">${icon('pron','sound',c.id,'Dinle')}${btn('detail','<b>'+esc(c.en)+'</b><span>'+esc(c.tr)+'</span>','',c.id)}<small>${types[c.k]}</small><span class="tag">${statusOf(c)}</span>${icon('edit','edit',c.id,'Düzenle')}</div>`).join('')}
function begin(a){
 if(!a.length)return toast('Çalışabileceğin kart bulunamadı.');
 session={q:a.map(c=>c.id),count:0,retry:0,flip:false};go('cards')
}
function cards(){
 const s=session,c=card(s.q[0]);
 if(!c){view.innerHTML=empty(`<h2>Tur tamamlandı!</h2><p>${s.count} yanıt · ${s.retry} yeniden deneme</p><div class="row center wrap">${link('story','Hikâyede gör','primary')}${link('home','Ana sayfa','soft')}</div>`);return}
 view.innerHTML=`<div class="narrow"><div class="between">${link('box','Kutuma dön','text')}<b>${s.q.length} kart kaldı</b></div><section class="flash ${s.flip?'flipped':''}"><div class="between"><span class="tag">${types[c.k]}${['B1','B2','C1'].includes(c.band)?' · '+c.band:''}</span>${icon('pron','sound',c.id,'Dinle')}</div><button data-a="flip"><h2>${esc(c.en)}</h2>${s.flip?`<h3>${esc(c.tr)}</h3><p>${esc(c.ex)}</p><span>${esc(c.et)}</span>`:'<p>Çevirmek için karta dokun</p>'}</button></section><div class="row center wrap">${s.flip?btn('rate','Tekrar','wrong',0)+btn('rate','Zor','soft',1)+btn('rate','Hatırladım','primary',2):btn('flip',ic('repeat')+'Kartı çevir','primary')}${btn('skip','Geç','soft')}</div><p class="center">Boşluk ile çevir · 1, 2, 3 ile değerlendir</p></div>`
}
function mark(r){let s=session,c=card(s.q.shift());if(r>=0){s.count++;rate(c,r);if(!r){s.q.splice(Math.min(3,s.q.length),0,c.id);s.retry++}else toast('Sonraki tekrar · '+dateFmt(c.due))}s.flip=false;cards()}

let speechToken=0;
function stop(){speechToken++;window.speechSynthesis?.cancel();document.querySelectorAll('.speaking').forEach(e=>e.classList.remove('speaking'))}
const locale6=()=>({en:'en-US',ja:'ja-JP',es:'es-ES'}[courses.lang()]);
function speak(text,i=-1,all=false,locale=locale6()){
 stop();if(!window.speechSynthesis)return toast('Tarayıcın sesli okumayı desteklemiyor.');
 const token=speechToken, u=new SpeechSynthesisUtterance(text);u.lang=locale;u.rate=db.speed;
 const el=$('#line'+i);el?.classList.add('speaking');if(all)el?.scrollIntoView({block:'nearest'});
 u.onend=()=>{if(speechToken!==token)return;el?.classList.remove('speaking');if(all&&i+1<lines.length)speak(lines[i+1][0],i+1,true)};
 u.onerror=()=>{if(speechToken===token){el?.classList.remove('speaking');toast('Ses açılamadı. Cihazdaki dil sesini kontrol et.')}};
 speechSynthesis.speak(u)
}
const findWord=w=>courses.lang()!=='en'?courses.all().find(x=>x.q.toLowerCase()===w.toLowerCase()):db.cards.find(c=>c.en.toLowerCase()===w.toLowerCase()),lookup=w=>{const k=w.toLowerCase().replaceAll('’',"'");return findWord(w)?.tr||atlas.words().get(k)||(courses.lang()!=='en'?'':(Object.hasOwn(vocab,k)?vocab[k]:''))};
function tokens(en,i){
 if(courses.lang()!=='en'){
 const chunks=courses.lang()==='ja'&&Intl.Segmenter?[...new Intl.Segmenter('ja',{granularity:'word'}).segment(en)].map(x=>x.segment):en.split(/([^\p{L}]+)/u);
 return chunks.map(x=>!/[\p{L}]/u.test(x)?esc(x):`<button class="word" data-a="word" data-id="${i}" data-word="${esc(x)}">${esc(x)}</button>`).join('')
 }
 return en.split(/([a-zA-Zé]+(?:['’\-][a-zA-Z]+)*)/g).map((s,j)=>!s?'':j%2?`<button class="word ${findWord(s)?'known':''}" data-a="word" data-id="${i}" data-word="${esc(s)}">${esc(s)}</button>`:esc(s)).join('')
}
function line([en,tr],i,person=''){
 return `<article id="line${i}" class="line ${person&&i%2?'alt':''}">${person?'<small>'+esc(person)+'</small>':''}<div class="between"><div class="english" data-a="tr" data-id="${i}">${tokens(en,i)}</div><div class="tools">${icon('listen','sound',i,'Cümleyi dinle')}${icon('tr','globe',i,'Çeviriyi göster')}${icon('addline','plus',i,'Cümleyi kaydet')}</div></div><div class="turkish" ${showTr?'':'hidden'}>${esc(tr)}</div></article>`
}
const lessonControls=()=>`<div class="row wrap listenbar">${btn('play',ic('sound',17)+'Dinle','soft')}${icon('stop','stop','','Durdur')}${btn('speed',db.speed+'×','chip')}${btn('alltr',showTr?'Çeviriyi gizle':'Çeviriyi aç','soft')}</div>`;
function annotated(o,label,foot=''){
 lines=o.lines;
 return `<div class="panel reader"><small>${esc(label)}</small><h2>${esc(o.name)}</h2>${lessonControls()}<p class="hint">Kelimeye dokunarak anlamını gör. ${ic('globe',15)} ile satırı çevir, + ile kutuna al.</p>${lines.map((l,i)=>line(l,i,o.a?(i%2?o.b:o.a):'')).join('')}${foot}</div>`
}
function picker(){
 modal('Hikâye kartların',`<p>En fazla 3 kart seç. Metinde karşılığı olanlara öncelik verilir. Diğer kartlar bölüm aralarında sorulur.</p><form id="choose"><button class="primary">Hikâyeyi kur</button>${priority().map(c=>`<label class="choose"><input type="checkbox" value="${c.id}" ${chosen.includes(c.id)?'checked':''}>${esc(c.en)}</label>`).join('')}</form>`)
}
function storyCards(){let items=chosen.map(card).filter(Boolean);return [...new Set([...items,...priority()])].slice(0,3)}
let topic='',bookSearch='',openVolume;
const collection=()=>({read:courses.lang()==='en'?readings:books6[courses.lang()].read,story:books6[courses.lang()]?.story,dialog:atlas.dialogues(),music:songs,role:atlas.dialogues()}[page]);
const countWords=o=>o.lines.map(x=>x[0]).join(' ').split(/\s+/).length;
const inText=(o,c)=>(' '+norm(o.lines.map(l=>l[0]).join(' '))+' ').includes(' '+norm(c.en)+' ');
const toStudy=()=>[...new Set([...chosen.map(card).filter(Boolean),...priority()])];
const scoreFor=(o,targets)=>targets.reduce((v,c,i)=>v+(inText(o,c)?targets.length-i:0),0);
function recommend(){
 let t=chosen.length?chosen.map(card).filter(Boolean):priority().filter(c=>seen(c)||c.id>=1000).slice(0,12);
 let scores=libraryStories.map(o=>scoreFor(o,t));return scores.indexOf(Math.max(...scores))
}
// Use matching language in place of equivalent wording, with the corresponding Turkish sentence.
const variations=[
 [0,'I nearly missed the turn.','I barely made the turn.','Virajı zar zor döndüm.','barely'],
 [0,'I knew the number by heart.','I didn’t have to look up the number.','Numarayı arayıp bulmama gerek yoktu.','look up'],
 [0,'I waved her in.','I couldn’t turn down a request like that, so I waved her in.','Böyle bir ricayı geri çeviremedim ve elimle onu içeri buyur ettim.','turn down'],
 [1,'Everybody watched him.','Everybody was trying to figure out his next move.','Herkes onun bir sonraki hamlesini çözmeye çalışıyordu.','figure out'],
 [1,'Three voices were shouting at once.','She could barely hear the game over the shouting.','Bağırışların arasında oyunun sesini zar zor duyabiliyordu.','barely'],
 [1,'“Nobody move,” Ece said.','“Calm down and stay where you are,” Ece said.','“Sakin olun ve yerinizden ayrılmayın,” dedi Ece.','calm down'],
 [2,'She answered cautiously, as if the phone might be hot.','Apparently, she was just as nervous as I was.','Görünüşe göre o da en az benim kadar gergindi.','apparently'],
 [2,'I called her from the pavement outside the restaurant.','Somehow I found the courage to call her from the pavement outside the restaurant.','Bir şekilde lokantanın önündeki kaldırımdan onu arama cesaretini buldum.','somehow'],
 [3,'I thought he was making fun of me.','I assumed he was making fun of me.','Benimle dalga geçtiğini varsaydım.','assume'],
 [3,'There was no shirt.','Apparently, my shirt was missing.','Görünüşe göre gömleğim kayıptı.','apparently'],
 [3,'At first I was afraid to speak.','At first I could barely speak.','Başta zar zor konuşabiliyordum.','barely'],
 [3,'By the end of the evening I was telling jokes.','Eventually, I even began to tell jokes.','Sonunda şakalar yapmaya bile başladım.','eventually'],
 [4,'Nothing had changed.','Despite all her efforts, nothing had changed.','Tüm çabalarına rağmen hiçbir şey değişmemişti.','despite'],
 [4,'She knew the drawing before she knew why.','It took her a moment to figure out why the drawing seemed so familiar.','Çizimin neden bu kadar tanıdık geldiğini anlaması biraz zaman aldı.','figure out'],
 [5,'I thought he was making fun of me.','I tried to figure out whether he was making fun of me.','Benimle dalga geçip geçmediğini anlamaya çalıştım.','whether'],
 [5,'The stamp was thirty years old.','Apparently, somebody had posted it thirty years ago.','Görünüşe göre biri mektubu otuz yıl önce postalamıştı.','apparently']
];
function buildStory(){
 let base=libraryStories[plotIndex%libraryStories.length],rows=base.lines.map(l=>l.slice());
 let targets=toStudy().filter(c=>chosen.includes(c.id)||seen(c)||c.id>=1000).slice(0,12);
 variations.filter(v=>v[0]===plotIndex&&targets.some(c=>c.en.toLowerCase()===v[4])).forEach(([,source,en,tr])=>{let i=rows.findIndex(l=>l[0]===source);if(i>=0)rows[i]=[en,tr]});
 let matches=toStudy().filter(c=>inText({lines:rows},c));
 let ids=Array.from(new Set([...chosen.map(card).filter(Boolean),...priority().filter(c=>due(c)||c.id>=1000).slice(0,2),...matches,...priority()])).slice(0,3).map(c=>c.id);
 return {name:base.name,tag:base.genre+' · '+base.level,lines:rows,cards:ids}
}
function quiz(o){
 return o?.q?'<div class="finish"><small>OKUDUĞUNU ANLAMA</small><h3>'+esc(o.q)+'</h3>'+shuffle(o.opts).map(o2=>btn('answer',esc(o2),'option',o.opts.indexOf(o2))).join('')+'</div>':''
}
const fileKey=o=>(courses.lang()==='en'?'':courses.lang())+'vol-'+o.name;
function libBody(o,k,base){
 let song=k==='music', storyMode=k==='story',pages=base?.blocks, label=song?[o.credit,o.scope].join(' · '):o.tag+' · '+countWords(o)+' kelime';
 let limits=pages?pages.map(b=>b.length):Array.from({length:Math.ceil(o.lines.length/(song?4:3))},()=>song?4:3);
 let pos=0,review=storyMode?o.cards.map(card).filter(Boolean):[];
 lines=o.lines;openVolume=o;
 let marker=Number(db.marks?.[fileKey(o)])||0;
 let list=limits.map((len,j)=>{
  let first=pos,body=lines.slice(pos,pos+len).map(([en,tr],z)=>{
   let i=first+z;
   return `<div class="verse" id="line${i}"><div class="english">${tokens(en,i)}</div><div class="tools">${song?'':icon('listen','sound',i,'Cümleyi dinle')}${icon('tr','globe',i,'Çeviriyi göster')}${icon('addline','plus',i,'Kutuma ekle')}${song?'':icon('markline','bookmark',i,'Buraya ayraç koy')}</div><div class="turkish" ${showTr?'':'hidden'}>${esc(tr)}</div></div>`
  }).join('');pos+=len;
  let ci=review.findIndex((c,r)=>Math.floor((r+1)*limits.length/(review.length+1))===j),c=review[ci];
  return '<section class="passage">'+body+(song?btn('lyrics','Bu bölümü çevir','text',first):'')+'</section>'+(c?`<details class="recall"><summary>${ic('cards',17)} Hatırlıyor musun? <b>${esc(c.en)}</b>${ic('down',16)}</summary><p>${esc(c.tr)}</p>${c.ex?'<p>'+esc(c.ex)+'</p>':''}${btn('detail','Kartı aç','text',c.id)}</details>`:'')
 }).join('');
 const resume=(!song&&marker&&marker<=lines.length)?btn('jump',ic('bookmark',16)+'Ayraçtan devam','soft',marker-1):'';
 return `<div class="panel reader volume ${song?'lyric':''}"><small>${esc(label)}</small><h2>${esc(o.name)}</h2>${base?.trTitle?'<p>'+esc(base.trTitle)+'</p>':''}<div class="booktools">${song?btn('alltr',ic('globe')+(showTr?'Çeviriyi gizle':'Çeviriyi aç'),'soft'):lessonControls()}${resume}</div><p class="hint">Kelimeye dokunarak anlamını gör. ${ic('globe',15)} ile satırı çevir, + ile kutuna al.</p>${list}${quiz(base||o)}<div class="row wrap finish">${storyMode?btn('storyquiz','Kartları çalış','primary')+btn('newstory','Sıradaki hikâye','soft'):btn('back','Listeye dön','soft')+btn('open','Sıradaki','primary',(collection().indexOf(o)+1)%collection().length)}</div></div>`
}
function story(){
 setSection(reader?undefined:plotIndex);
 let o=reader||buildStory(),base=libraryStories.find(t=>t.name===o.name),a=o.cards.map(card).filter(Boolean);
 let options=libraryStories.map((t,i)=>btn('volume','<b>'+esc(t.name)+'</b><span>'+t.genre+' · '+t.level+' · '+countWords(t)+' kelime</span>',o.name===t.name?'selected':'',i)).join('');
 let shelf=`<div class="panel"><h3>Hikâye seç</h3><div class="booklist">${options}</div></div>`;
 view.innerHTML=`<div class="storygrid"><div>${libBody(o,'story',base)}</div><div class="side"><details class="toc" ${innerWidth>900?'open':''}><summary>Hikâye seç · 6 eser ${ic('down')}</summary>${shelf}</details><div class="panel"><h3>Tekrar kartların</h3><p>Okurken bu kartları yeniden göreceksin.</p><div class="row wrap">${tags(a)}</div><div class="stack">${btn('choose','Kartları seç','soft')}${reader?'':btn('saveStory','Hikâyeyi sakla','text')}</div></div>${db.saved.length?'<div class="panel"><h3>Sakladıklarım</h3>'+db.saved.map((o,i)=>'<div class="between">'+btn('openStory',esc(o.name),'text',i)+icon('delStory','trash',i,'Kaldır')+'</div>').join('')+'</div>':''}</div></div>`
}
function shelves(){
 setSection(reader?collection().indexOf(reader):undefined);
 let list=collection(),isRole=page==='role';
 if(reader){
 view.innerHTML='<div class="narrow wide"><div class="between">'+btn('back','Listeye dön','text')+btn('open','Sıradaki','soft',(list.indexOf(reader)+1)%list.length)+'</div>'+(reader.a?annotated(reader,[reader.a,reader.b].join(' · '),btn('act','Bu diyaloğu oyna','primary',atlas.dialogues().indexOf(reader))):libBody(reader,'read'))+'</div>';return
 }
 let music=page==='music',book=music||page==='read'||page==='story';
 const desc={story:'Kısa hikâyeyi dinle, çeviriyi aç ve soruyu yanıtla.',read:list.length+' yazı · Seviyeni seç, metni oku ve sondaki soruyu çöz.',dialog:list.length+' sahne · 12 replik · İki tarafı da dinle, sonra konuşmaya katıl.',music:songs.length+' klasik şarkı · İngilizce sözler ve satır satır Türkçe çeviri.',role:'Bir sahne seç, rolünü al ve hedef dilde cevap yaz.'}[page];
 const options=music?[...new Set(list.map(o=>o.genre))]:courses.lang()==='en'?['A2','B1','B2']:['A1','A2'];
 view.innerHTML=sub('',desc)+(isRole&&courses.lang()==='en'?btn('personalRole',ic('star')+'Kutumla konuşma pratiği','primary'):'')+(list.length?`<div class="row wrap librarysearch"><input type="search" id="libSearch" aria-label="Ara" placeholder="${music?'Şarkı veya söz yazarı ara':'Başlık veya konu ara'}" value="${esc(bookSearch)}"><select ${book?'':'hidden'} id="topic" aria-label="Filtre"><option value="">${music?'Tüm türler':'Tüm seviyeler'}</option>${options.map(t=>'<option '+(topic===t?'selected':'')+'>'+esc(t)+'</option>').join('')}</select></div>`:'')+'<div id="volumes" class="shelves '+(music?'playlist':'')+'"></div>';listBooks()
}
function listBooks(){
 const list=collection(),music=page==='music',isRole=page==='role';
 const targets=courses.lang()==='en'?priority().filter(seen).slice(0,20):courses.all().filter(c=>courses.info(c.id)).slice(0,20).map(c=>({en:c.q})),score=o=>targets.filter(c=>inText(o,c)).length;
 let filtered=list.filter(o=>(!topic||(music?o.genre===topic:o.tag.endsWith(topic)))&&norm([o.name,o.genre,o.tag,o.credit,o.a,o.b].join(' ')).includes(norm(bookSearch)));
 const sorted=filtered.map(o=>[o,score(o)]).sort((a,b)=>b[1]-a[1]);
 $('#volumes').innerHTML=sorted.map(([o,n])=>btn(isRole?'act':'open',`<div class="badge">${ic(page==='read'?'book':music?'note':isRole?'mic':'chat',21)}</div><div><h3>${esc(o.name)}</h3><span>${esc(music?o.credit:o.tag?o.tag+' · '+countWords(o)+' kelime':[o.a,o.b,o.lines.length+' replik'].join(' · '))}</span>${n?'<small class="green">'+n+' tanıdık kart</small>':''}</div>`,'shelf',list.indexOf(o))).join('')||empty('Bu aramada sonuç bulunamadı.')
}

function analyze(){
 let arr=analyses[analysisIndex],order=[...arr].sort((a,b)=>a[3]-b[3]),en=arr.map(r=>r[0]).join(courses.lang()==='ja'?'':' '),tr=order.map(r=>r[1]).join(' ')+'.';
 lines=[[en,tr]];view.innerHTML=`<div class="narrow wide"><div class="between wrap"><div class="row"><input type="number" id="analysisNumber" aria-label="Örnek numarası" min="1" max="${analyses.length}" value="${analysisIndex+1}"> / ${analyses.length}</div>${btn('randomA','Karışık','text')}${btn('nextAnalysis','Sıradaki cümle','soft')}</div><div class="panel"><h3>Önce anlam gruplarını bul</h3><p>Her renkli parçayı aç. Ana fiili ve ona bağlanan yan cümleleri incele.</p><div class="chunks">${arr.map(([s],i)=>btn('chunk',esc(s),'tone'+i,i)).join('')}</div><div id="explain">Bir parça seç.</div><div class="row wrap">${icon('listen','sound',0,'Dinle')}${btn('addline','Kutuma ekle','soft',0)}</div></div><div class="panel"><h3>Türkçe sırayı kur</h3><p>Parçaları doğal bir Türkçe cümle oluşturacak sırada seç.</p><div id="order" class="row wrap">${shuffle(arr).map(r=>btn('order',r[1],'tone'+arr.indexOf(r),r[3])).join('')}</div><blockquote id="built"></blockquote><div class="row wrap">${btn('resetA','Baştan kur','soft')}${btn('revealA','Çözümü göster','text')}</div></div></div>`
}
const norm=s=>s.toLowerCase().replace(/i\u0307/g,'i').replace(/[’]/g,"'").replace(/\bi'm\b/g,'i am').replace(/\b(i|we|you|they)'ll\b/g,'$1 will').replace(/\b(can't|cannot)\b/g,'can not').replace(/\b(did|do|does|is|was|were)n't\b/g,'$1 not').replace(/\b(he|she|it|that)'s\b/g,'$1 is').replace(/[^\p{L}\d]+/gu,' ').trim();
function compare(raw,expected){
 let a=norm(raw),b=norm(expected),alt={'we need a solution':['we need a fix'],'i hardly slept last night':['i barely slept last night'],'i struggle to speak english':['i have trouble speaking english','i find it hard to speak english'],'dün gece neredeyse hiç uyumadım':['dün gece zar zor uyudum'],'şu an çalışmak içimden gelmiyor':['şu anda çalışmak istemiyorum']};
 if(a===b||alt[b]?.includes(a)||(courses.lang()==='ja'&&a.replaceAll(' ','')===b.replaceAll(' ','')))return {ok:true,html:'<b class="green">Doğru, güzel iş!</b>'};
 let words=a.split(' '), missing=b.split(' ').filter(w=>{let i=words.indexOf(w);if(i<0)return true;words.splice(i,1);return false});
 return {ok:false,html:'<b>Örnekle karşılaştır</b><p>'+esc(expected)+'</p><span>'+(!missing.length&&!words.length?'Kelimeler aynı, sıralarını kontrol et.':(missing.length?'Örnekteki farklı kelimeler · '+esc(missing.join(', ')):'')+(words.length?'<br>Senin eklediklerin · '+esc(words.join(', ')):''))+'</span>'}
}
function newExercise(src=null){
 if(!src){
 const other=courses.lang()!=='en';
 if(mode==='text'&&(other||Math.random()<.65)){
 const a=pick([...atlas.books(),...atlas.dialogues()]).lines,i=Math.floor(Math.random()*(a.length-2));exercise={rows:a.slice(i,i+3)};return
 }
 if(mode==='sentence'&&(other||Math.random()<.65)){
 let c=other?pick(courses.dueList().filter(x=>x.phrase)):null;
 if(c&&Math.random()<.4)exercise={lex:c.id,rows:[[c.q,c.tr]]};else exercise={rows:[atlas.exerciseRows()]};return
 }
 }
 let options=priority().filter(c=>c.k===3||c.ex&&c.et), pool=options.filter(c=>due(c)||c.id>=1000&&c.last!==day());
 let c=pick((pool.length?pool:options).filter(x=>exercise?.id!==x.id))||pool[0]||options[0];
 if(src)exercise={rows:src};
 else if(mode==='text'){let a=(db.cards.length>=3&&db.cards.some(seen)&&Math.random()<.6?buildStory():pick(readings)).lines,i=Math.floor(Math.random()*(a.length-2));exercise={rows:a.slice(i,i+3)}}
 else if(c)exercise={id:c.id,rows:[[c.ex&&c.et?c.ex:c.en,c.ex&&c.et?c.et:c.tr]]};
 else exercise={rows:[pick(readings).lines[0]]}
}
function translate(){
 if(!exercise)newExercise();
 lines=exercise.rows;let q=lines.map(r=>r[reverse?1:0]).join(' ');
 view.innerHTML=`<div class="narrow"><div class="between wrap"><div class="row">${['sentence','text'].map((m,i)=>btn('mode',i?'Metin':'Cümle','chip '+(mode===m?'on':''),m)).join('')}</div>${btn('reverse',reverse?'Türkçe → '+courses.current():courses.current()+' → Türkçe','soft')}</div><form class="panel" id="translate"><h2>${esc(q)}</h2><textarea name="response" required rows="5" maxlength="4000" placeholder="Çevirini yaz…" aria-label="Çevirin"></textarea><div class="row wrap"><button class="primary">Kontrol et</button>${btn('nextEx','Başka soru','soft')}${!reverse?icon('play','sound','','Dinle'):''}</div><div id="feedback"></div></form><p>Yerel kontrol, örnek yanıtları ve bazı eş anlamlı ifadeleri tanır. Başka doğru çeviriler de olabilir.</p></div>`
}
function chooseRole(id){let o=atlas.dialogues()[id];modal(o.name,'<p>Hangi rolü oynamak istersin?</p><div class="stack">'+[o.a,o.b].map((t,i)=>btn('role',t,'soft',id*2+i)).join('')+'</div>')}
function act(){
 if(!role)return shelves();
 const {o,who,step,log}=role;lines=o.lines;
 let end=step>=lines.length;
 view.innerHTML=`<div class="narrow"><div class="between">${btn('endrole','Sahneler','text')}<b>${o.name} · Sen ${who?o.b:o.a}</b></div><div class="panel chatlog">${lines.slice(0,step).map(([en,tr],i)=>i%2!==who?line([en,tr],i,i%2?o.b:o.a):'<div class="mine"><b>'+esc(log[i].raw)+'</b><div>'+log[i].html+'</div></div>').join('')}${end?'<h3>Sahne tamamlandı.</h3><p>Bugünün kartıyla bir tur daha pratik yap.</p>'+(courses.lang()==='en'?btn('bonus','Kartıma geç','primary'):link('box','Kutuma geç','primary'))+btn('endrole','Diğer sahneler','text'):`<form id="reply"><small>SENİN SIRAN</small><p>${esc(lines[step][1])}</p><textarea rows="2" required maxlength="500" name="response" aria-label="Cevap" placeholder="${courses.current()} yanıtla…"></textarea><div class="row wrap"><button class="primary">Gönder</button>${btn('hint','İpucu','soft')}${icon('dictate','mic','','Sesle yaz')}</div><p id="hint"></p></form>`}</div><p>Bu sahnede örnek repliklerle çalışıyorsun. Farklı ifadeleri gönderince karşılaştırabilirsin.</p></div>`;
 if(step>1)view.querySelector('form, .chatlog h3')?.scrollIntoView({block:'nearest'})
}
function dictate(){let Rec=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Rec)return toast('Bu tarayıcı sesli girişi desteklemiyor.');let r=new Rec(),el=$('#reply textarea');r.lang=locale6();r.onresult=e=>el.value=e.results[0][0].transcript;r.onerror=()=>toast('Ses alınamadı. Mikrofon iznini kontrol et.');r.start();toast(courses.current()+' konuşabilirsin.')}

const scenes=[
 ['Scout','Their jungler is missing. Can you stay near the tower?','Ormancıları kayıp. Kulenin yakınında kalabilir misin?','I’ll hold the lane and wait for you.','I’ll chase them alone.','I’ll sell my shield.'],
 ['River Guard','I can see three enemies in the river. We need vision.','Nehirde üç düşman görüyorum. Görüşe ihtiyacımız var.','I’ll place a ward by the bridge.','I’ll close my eyes.','Let’s leave the map.'],
 ['Captain','Wait for the team before you engage!','Savaşa girmeden önce takımı bekle!','Got it. I’ll fall back.','I’ll fight all five right now.','Let’s split up forever.'],
 ['Healer','My shield is ready. Who needs help?','Kalkanım hazır. Kimin yardıma ihtiyacı var?','Our scout is low on health.','The river looks blue.','The gate is made of wood.'],
 ['Scout','We have a clear path to the base. Push together!','Üsse giden yol açık. Birlikte ilerleyin!','I’m right behind you.','I’m heading home for dinner.','I’ve lost my keyboard.']
];
function games(){
 if(!game)return arcade.lobby();
 let g=game,c=g.a[g.i],top='<div class="between">'+btn('leavegame','Oyunlar','text')+'<b>'+g.score+' doğru · '+g.miss+' hata</b></div>';
 let html='';
 if(g.done)html=empty('<h2>'+(!g.miss?'Kusursuz tur!':'Tur tamamlandı!')+'</h2><p>'+g.score+' doğru · '+g.miss+' hata</p>'+btn('game','Tekrar oyna','primary',g.kind)+btn('leavegame','Oyunlar','text'));
 else if(g.kind==='match')html='<div class="panel"><h3>İngilizceyi Türkçesiyle eşleştir</h3><div class="match">'+[g.a,g.b].map((a,i)=>'<div>'+a.map(c=>btn('pair',esc(i?c.tr:c.en),'option',c.id)).join('')+'</div>').join('')+'</div></div>';
 else{
 const scene=g.kind==='arena'&&g.i%2===0?scenes[g.i/2]:null;
 let opts=scene?scene.slice(3):[c.tr,...shuffle(db.cards.filter(x=>x.tr!==c.tr)).map(x=>x.tr).filter((v,i,a)=>a.indexOf(v)===i).slice(0,3)];
 lines=[scene?scene.slice(1,3):[c.en,c.tr]];
 html=`<div class="panel">${g.kind==='arena'?'<div class="arena"></div>':''}<small>${scene?scene[0]+' · '+(g.i/2+1)+' / 5':g.kind==='arena'?'KAPI ŞİFRESİ':'KART '+(g.i+1)+' / '+g.a.length}</small><h2>${esc(lines[0][0])}</h2><div class="row">${icon('listen','sound',0,'Dinle')}${scene?btn('gamehint','Çeviriyi aç','text'):''}</div><div id="choices">${shuffle(opts).map(s=>btn('guess',esc(s),'option',opts.indexOf(s))).join('')}</div><div id="gamefeedback"></div></div>`;
 g.scene=scene;g.answer=opts[0]
 }
 view.innerHTML='<div class="narrow">'+top+html+'</div>'
}
function startGame(kind){
 let a=priority().filter((c,i,arr)=>arr.findIndex(x=>x.tr===c.tr)===i);
 if(a.length<2)return toast('Oyun için iki farklı anlam ekle.');
 let dueNow=a.filter(c=>due(c)||c.id>=1000&&!seen(c)),rest=shuffle(a.filter(c=>!dueNow.includes(c)));
 a=[...dueNow,...rest].slice(0,kind==='quick'?10:5);
 if(kind==='arena')a=scenes.flatMap((_,i)=>[null,a[i%a.length]]);
 game={kind,a,b:shuffle(a),score:0,i:0,miss:0};games()
}
function match(b,id){
 let g=game,col=b.parentNode;if(b.disabled)return;
 col.querySelector('.on')?.classList.remove('on');b.classList.add('on');
 const selected=[...document.querySelectorAll('.match .on')];if(selected.length!==2)return;
 const ok=selected[0].dataset.id===selected[1].dataset.id;
 selected.forEach(el=>{el.classList.remove('on');if(ok)el.disabled=true});
 if(ok){g.score++;rate(card(id),2);if(g.score===g.a.length){g.done=true;games()}}
 else{g.miss++;rate(card(selected[0].dataset.id),0);toast('Eşleşmedi, tekrar dene.')}
}
function statsPage(){
 if(courses.lang()!=='en'){view.innerHTML=courses.progress()+'<div class="panel">'+week()+'</div>';return}
 let old=db.cards.filter(seen),hard=old.filter(c=>c.miss).sort((a,b)=>b.miss-a.miss);
 view.innerHTML=`<div class="shelves">${[['Çalışılan kart',old.length],['Tekrar bekleyen',db.cards.filter(due).length],['Günlük seri',streak()]].map(([t,n])=>'<div class="panel"><h2>'+n+'</h2>'+t+'</div>').join('')}</div><div class="duo"><div class="panel">${week()}</div><div class="panel"><h3>Tekrar takvimi</h3>${Array.from({length:8},(_,i)=>'<div class="between cal"><span>'+(i?dateFmt(day(i)):'Bugün')+'</span><b>'+old.filter(c=>i?c.due===day(i):due(c)).length+' kart</b></div>').join('')}</div></div><div class="panel"><h3>Zorlandıkların</h3><p>Takıldığın kartlar hikâyelerde ve oyunlarda öncelik kazanır.</p><div class="row wrap">${tags(hard)||'Henüz zorlandığın kart yok.'}</div></div>`
}
function settings(){
 view.innerHTML=`<div class="narrow">${account.profile()}<form id="profile" class="panel"><h3>Profil ve çalışma düzeni</h3><label>Adın<input name="name" maxlength="25" required value="${esc(db.name)}"></label><label>Günlük kart hedefi<input type="number" min="1" max="100" required name="goal" value="${db.goal}"></label><label>Dinleme hızı<select name="speed">${[.65,.75,.9,1,1.2].map(s=>'<option '+(s===db.speed?'selected':'')+'>'+s+'</option>').join('')}</select></label><button class="primary">Kaydet</button></form><div class="panel"><h3>Yedekleme</h3><p>${account.explain}</p><div class="row wrap">${btn('backup','Yedek indir','soft')}${btn('restore','Yedek yükle','soft')}<input type="file" accept=".json" id="file" hidden></div></div><div class="panel"><h3>Tekrar düzeni</h3><p>Hatırladığın kart 1, 3, 5, 10, 21, 45 ve 90 gün sonra tekrar gelir. Zor kartları ertesi gün, unuttuklarını aynı turda tekrar görürsün. Geçtiğin kartın tarihi değişmez. Zil, siteyi açtığında bekleyenleri gösterir.</p></div></div>`
}
function valid(data){
 let str=x=>typeof x==='string'&&x.length<=4000,num=x=>Number.isSafeInteger(x)&&x>=0;
 if(data.study!==undefined&&(!data.study||!['es','ja'].every(l=>{
 const d=data.study[l];return d&&[0,1].includes(d.level)&&typeof d.rom==='boolean'&&Array.isArray(d.custom)&&d.custom.every(r=>num(r.id)&&r.id>=1000&&str(r.q)&&str(r.tr)&&str(r.rom)&&r.unit===-1)&&d.records&&typeof d.records==='object'&&Object.values(d.records).every(r=>num(r.due)&&num(r.stage)&&r.stage<=7&&num(r.miss))
 })))return false;
 if(data.records!==undefined&&(!data.records||typeof data.records!=='object'||!Object.values(data.records).every(num)))return false;
 if(data.matches!==undefined&&(!Array.isArray(data.matches)||!data.matches.every(m=>str(m.name)&&['en','es','ja'].includes(m.l)&&num(m.score)&&num(m.other))))return false;
 return str(data.name)&&data.name.trim()&&num(data.goal)&&data.goal>0&&data.goal<=100&&[.65,.75,.9,1,1.2].includes(data.speed)&&num(data.next)&&Array.isArray(data.cards)&&new Set(data.cards.map(c=>c.id)).size===data.cards.length&&data.cards.every(c=>[c.id,c.k,c.due,c.hits,c.miss,c.last,c.stage].every(num)&&c.k<4&&c.id<data.next&&c.stage<=7&&[c.en,c.tr,c.ex,c.et].every(str))&&Array.isArray(data.saved)&&data.saved.every(o=>str(o.name)&&str(o.tag)&&Array.isArray(o.cards)&&o.cards.every(num)&&Array.isArray(o.lines)&&o.lines.every(l=>Array.isArray(l)&&str(l[0])&&str(l[1])))&&data.days&&Object.values(data.days).every(d=>num(d.xp)&&Array.isArray(d.ids)&&d.ids.every(num))
}
const sections={story:'hikayeler',read:'okuma',music:'sarkilar',dialog:'diyaloglar'};
function route(){
 if(!db)return;
 if(arcade.openLink(location.hash))return;
 if(courses.lang()!=='en'&&location.hash==='#sarkilar'){db.lang='en';atlas.arrange();save()}
 const [section,number]=location.hash.slice(1).split('/');
 let k=Object.keys(sections).find(k=>sections[k]===section);
 if(!k)return go('home');
 let n=Number(number)-1;
 if(k==='story'&&courses.lang()==='en')plotIndex=Number.isInteger(n)&&libraryStories[n]?n:recommend();
 go(k);
 if((k!=='story'||courses.lang()!=='en')&&Number.isInteger(n)&&collection()[n]){reader=collection()[n];shelves()}
}
function setSection(n){
 let hash=sections[page]?'#'+sections[page]+(Number.isInteger(n)&&n>=0?'/'+(n+1):''):'';
 if(location.hash!==hash)history.replaceState(null,'',location.pathname+location.search+hash)
}
function go(id){
 if(page==='game'&&!arcade.leave())return;
 if(courses.lang()!=='en'&&id==='music')id='home';
 stop();dlg.close();document.body.classList.remove('menu');$('#tip').hidden=true;
 bookSearch='';topic='';page=id;setSection();role=reader=game=exercise=null;showTr=false;if(page==='box'){filter='all';type=-1;query=''}render();window.scrollTo(0,0)
}
function render(){chromeUI();const en=courses.lang()==='en';({home:en?home:courses.hub,box:en?box:courses.boxView,atlas:atlas.library,atlasDeck:atlas.deck,unit:courses.lesson,coursework:courses.deck,friends:club.renderFriends,cards,story:en?story:shelves,read:shelves,dialog:shelves,music:shelves,role:act,game:games,stats:statsPage,settings,translate,analysis:analyze})[page]()}
function addFrom(item){
 const prev=findWord(item.en);if(prev)return detail(prev);edit(item)
}
let pending;
document.addEventListener('submit',e=>{
 e.preventDefault();if(!db||e.target.closest('#gate'))return;let f=e.target,o=Object.fromEntries(new FormData(f));for(let k in o)o[k]=o[k].trim();
 if(f.id==='edit'){
 let id=f.dataset.id,c=findWord(o.en);if(!o.en||!o.tr)return $('#err').textContent='İki alanı da doldur.';
 if(c&&String(c.id)!==id)return $('#err').textContent='Bu kart zaten kutunda.';
 o.k=+o.k;if(id===''){db.cards.unshift({...o,id:db.next++,hits:0,miss:0,stage:0,last:0,due:day()})}else Object.assign(card(id),o);
 save();dlg.close();if(page==='box'){type=-1;query='';filter='all'}if(['home','box','stats'].includes(page))render();else chromeUI();toast('Kart kutuna kaydedildi.')
 }else if(f.id==='profile'){if(!o.name)return toast('Adını yaz.');db.name=o.name;db.goal=+o.goal;db.speed=+o.speed;save();toast('Ayarlar kaydedildi.');render()}
 else if(f.id==='choose'){let a=[...f.querySelectorAll(':checked')];if(a.length>3){f.querySelector('.primary').textContent='En fazla 3 kart seç';return}chosen=a.map(e=>+e.value);dlg.close();stop();reader=null;plotIndex=recommend();story();scrollTo(0,0)}
 else if(f.id==='translate'){
 if(!o.response)return;const expected=lines.map(r=>r[reverse?0:1]).join(' '),result=compare(o.response,expected);
 if(result.ok&&!exercise.done){exercise.done=true;let c=card(exercise.id);if(exercise.lex!=null)courses.train(courses.lang(),exercise.lex,true);else if(c)rate(c,2);else award(8)}
 $('#feedback').innerHTML='<blockquote>'+result.html+'</blockquote>'+(!result.ok?btn('retryEx','Tekrar listesine al','soft'):'')+lines.map((l,i)=>line(l,i)).join('')
 }else if(f.id==='reply'){
 if(!o.response)return;const i=role.step,r=compare(o.response,role.o.lines[i][0]);role.log[i]={...r,raw:o.response};role.step+=2;if(role.cards&&r.ok)rate(role.cards[(i-1)/2],2);else award(r.ok?6:1);act()
 }
});
document.addEventListener('input',e=>{if(e.target.id==='libSearch'){bookSearch=e.target.value;listBooks()}if(e.target.id==='search'){query=e.target.value;results()}});
document.addEventListener('change',async e=>{
 if(e.target.id==='topic'){topic=e.target.value;listBooks()}if(e.target.id==='filter'){filter=e.target.value;results()}
 if(e.target.id==='file'&&e.target.files[0]){try{let obj=JSON.parse(await e.target.files[0].text());if(!valid(obj))throw Error();pending=obj;modal('Yedeği yükle','<p>Bu hesaptaki kayıtlar yedekteki '+obj.cards.length+' kart ve ilerleme ile değişecek.</p>'+btn('confirmRestore','Yedeği kullan','primary'))}catch{toast('Geçerli bir Fukilingo yedeği seç.')}e.target.value=''}
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){document.body.classList.remove('menu')}
 if(!db||dlg.open||page!=='cards'||!session.q.length||e.repeat)return;
 if(e.code==='Space'){e.preventDefault();session.flip=!session.flip;cards()}else if(session.flip&&['1','2','3'].includes(e.key))mark(+e.key-1)
});
document.addEventListener('mouseover',e=>{
 const w=e.target.closest('.word'),tip=$('#tip');if(!w){tip.hidden=true;return}
 let r=w.getBoundingClientRect();tip.textContent=lookup(w.dataset.word)||'Cümle içinde gör';tip.hidden=false;
 tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,r.x+(r.width-tip.offsetWidth)/2))+'px';tip.style.top=(r.y>80?r.y-tip.offsetHeight-7:r.bottom+7)+'px'
});
window.addEventListener('scroll',()=>$('#tip').hidden=true,true);

document.addEventListener('click',e=>{
 $('#tip').hidden=true;let b=e.target.closest('[data-a]');if(!b)return;
 if(!db)return;const {a,id}=b.dataset,i=+id,c=card(id);
 switch(a){
 case 'go':if(id==='story')plotIndex=recommend();go(id);break;
 case 'logout':account.logout();break;
 case 'menu':document.body.classList.toggle('menu');break;
 case 'close':dlg.close();stop();break;
 case 'remind':{
 if(courses.lang()!=='en'){const n=courses.dueList().length;modal('Hatırlatmalar','<p>'+n+' kartın tekrar zamanı geldi.</p>'+(n?btn('reviewNow','Tekrar et','primary'):link('home','Derslere dön','soft')));break}
 let list=priority().filter(due);modal('Hatırlatmalar','<p>'+list.length+' kartın tekrar zamanı geldi.</p><div class="row wrap">'+tags(list)+'</div><div class="stack">'+(list.length?btn('reviewDue','Eski kartları tekrar et','primary'):btn('start','Yeni kartlarla çalış','primary'))+link('stats','Tekrar takvimi','soft')+'</div>');break}
 case 'add':edit();break;
 case 'edit':edit(c);break;
 case 'detail':detail(c);break;
 case 'remove':modal('Kartı sil','<p>'+esc(c.en)+' kartı ve tekrar geçmişi silinecek.</p>'+btn('delete','Sil','wrong',id));break;
 case 'delete':db.cards=db.cards.filter(x=>x!==c);save();dlg.close();if(page==='cards'){session.q=session.q.filter(x=>x!==i)}if(page==='game'||page==='role'||page==='translate')go(page);else render();break;
 case 'type':type=i;box();break;
 case 'start':startDaily();break;
 case 'reviewDue':begin(priority().filter(due));break;
 case 'study':begin(shuffle(filtered()));break;
 case 'single':begin([c]);break;
 case 'flip':session.flip=!session.flip;cards();break;
 case 'rate':mark(i);break;
 case 'skip':mark(-1);break;
 case 'pron':speak(c.en);break;
 case 'example':speak(c.ex);break;
 case 'stop':stop();break;
 case 'speed':{const a=[.65,.75,.9,1,1.2];db.speed=a[(a.indexOf(db.speed)+1)%a.length];b.textContent=db.speed+'×';save();break}
 case 'play':speak(lines[0][0],0,true);break;
 case 'listen':speak(lines[i][0],i);break;
 case 'tr':{let el=$('#line'+i+' .turkish');el.hidden=!el.hidden;break}
 case 'alltr':showTr=!showTr;document.querySelectorAll('.turkish').forEach(t=>t.hidden=!showTr);b.textContent=showTr?'Çeviriyi gizle':'Çeviriyi aç';break;
 case 'word':{let w=b.dataset.word,tr=lookup(w);pending={en:w,tr,k:0,ex:lines[i][0],et:lines[i][1]};
 modal(esc(w),'<p>'+esc(tr||'Bu kelimenin anlamını kendin ekleyebilirsin.')+'</p><blockquote>'+esc(lines[i][0])+'<p>'+esc(lines[i][1])+'</p></blockquote><div class="row">'+btn('saveWord',findWord(w)?'Kutumdaki kart':'Kutuma ekle','primary')+icon('sayWord','sound','','Dinle')+'</div>');break}
 case 'sayWord':speak(pending.en);break;
 case 'saveWord':if(courses.lang()!=='en'){if(pending.tr){atlas.addLine([pending.en,pending.tr]);dlg.close()}else{modal('Yeni kart','<form id="lexAdd"><label>'+courses.current()+'<input name="q" value="'+esc(pending.en)+'" required maxlength="200"></label><label>Türkçe<input name="tr" required maxlength="200"></label><button class="primary">Kaydet</button></form>')}break}addFrom(pending);break;
 case 'addline':if(courses.lang()!=='en'){atlas.addLine(lines[i]);break}addFrom({en:lines[i][0],tr:lines[i][1],k:3});break;
 case 'choose':picker();break;
 case 'newstory':reader=null;stop();plotIndex=(plotIndex+1)%libraryStories.length;showTr=false;story();scrollTo(0,0);break;
 case 'volume':reader=null;stop();plotIndex=i;showTr=false;story();scrollTo(0,0);break;
 case 'markline':if(!db.marks||typeof db.marks!=='object'||Array.isArray(db.marks))db.marks={};db.marks[fileKey(openVolume)]=i+1;save();toast('Ayracın kaydedildi.');{let old=$('.booktools [data-a="jump"]');if(old)old.dataset.id=i;else $('.booktools').insertAdjacentHTML('beforeend',btn('jump',ic('bookmark',16)+'Ayraçtan devam','soft',i))}break;
 case 'jump':$('#line'+i)?.scrollIntoView({block:'center'});$('#line'+i)?.animate([{background:'#ffe294'},{background:'transparent'}],{duration:1700});break;
 case 'storyquiz':begin(openVolume.cards.map(card).filter(Boolean));break;
 case 'saveStory':if(!db.saved.some(o=>o.name===openVolume.name&&JSON.stringify(o.cards)===JSON.stringify(openVolume.cards)))db.saved.unshift(openVolume);save();story();toast('Hikâye saklandı.');break;
 case 'openStory':stop();reader=db.saved[i];showTr=false;story();scrollTo(0,0);break;
 case 'delStory':if(reader===db.saved[i])reader=null;db.saved.splice(i,1);save();story();break;
 case 'back':stop();reader=null;showTr=false;shelves();scrollTo(0,0);break;
 case 'open':stop();reader=collection()[i];showTr=false;shelves();scrollTo(0,0);break;

 case 'answer':if(i===0){b.parentNode.innerHTML='<b class="green">Doğru! +8 XP</b>';award(8)}else{b.classList.add('wrong');b.disabled=true;toast('Metne tekrar göz at.')}break;
 case 'lyrics':{let src=reader.lines.slice(i,i+4);mode='text';reverse=false;go('translate');newExercise(src);translate();break}
 case 'nextAnalysis':analysisIndex=(analysisIndex+1)%analyses.length;analyze();break;
 case 'resetA':analyze();break;
 case 'chunk':{let t=analyses[analysisIndex][i];$('#explain').innerHTML='<b>'+t[1]+'</b><p>'+t[2]+'</p>';break}
 case 'order':{let count=document.querySelectorAll('#order button:disabled').length;if(i!==count+1)return toast('Bu parçayı daha sonra kullan.');b.disabled=true;$('#built').textContent+=b.textContent+' ';if(count+1===analyses[analysisIndex].length){award(6);toast('Sıralama doğru!')}break}
 case 'revealA':$('#built').textContent=lines[0][1];document.querySelectorAll('#order button').forEach(x=>x.disabled=true);break;
 case 'mode':mode=id;newExercise();translate();break;
 case 'nextEx':newExercise();translate();break;
 case 'reverse':reverse=!reverse;translate();break;
 case 'retryEx':{if(courses.lang()!=='en'){if(exercise.lex!=null)courses.train(courses.lang(),exercise.lex,false);else atlas.addLine([lines.map(x=>x[0]).join(' '),lines.map(x=>x[1]).join(' ')]);break}let q=card(exercise.id);if(q){rate(q,0);toast('Tekrar listene alındı.');b.remove()}else addFrom({en:lines.map(l=>l[0]).join(' '),tr:lines.map(l=>l[1]).join(' '),k:3});break}
 case 'personalRole':{
 const batch=priority().slice(0,3);if(!batch.length)return toast('Önce kart ekle.');
 let prompts=[['Can you help me with my English homework?','İngilizce ödevime yardım edebilir misin?'],['Great. Can we practice another one?','Harika. Bir tane daha çalışabilir miyiz?'],['What about the last one on my list?','Listemin sonuncusu nasıl?']];
 role={who:1,step:1,log:{},cards:batch,o:{name:'İngilizce kulübü',a:'Öğrenci',b:'Eğitmen',lines:batch.flatMap((x,j)=>[prompts[j],x.ex&&x.et?[x.ex,x.et]:[x.en,x.tr]])}};act();break}
 case 'act':chooseRole(i);break;
 case 'role':go('role');role={who:i%2,o:atlas.dialogues()[Math.floor(i/2)],log:{},step:i%2};act();break;
 case 'endrole':go('role');break;
 case 'dictate':dictate();break;
 case 'hint':if(courses.lang()==='ja'){$('#hint').textContent=$('#hint').textContent?lines[role.step][0]:lines[role.step][0].slice(0,3)+'…';break}$('#hint').textContent=lines[role.step][0].split(' ').map((w,i)=>i<2||$('#hint').textContent?w:'_'.repeat(w.length)).join(' ');break;
 case 'bonus':begin(focus());break;
 case 'game':startGame(id);break;
 case 'leavegame':go('game');break;
 case 'pair':match(b,i);break;
 case 'gamehint':b.textContent=lines[0][1];break;
 case 'guess':{
 let g=game;document.querySelectorAll('#choices button').forEach((el,k)=>{el.disabled=true;if(el.dataset.id==='0')el.classList.add('on')});if(i===0)g.score++;else{g.miss++;b.classList.add('wrong')}
 if(g.scene){award(i===0?5:1)}else rate(g.a[g.i],i===0?2:0);
 $('#gamefeedback').innerHTML='<p>'+(i===0?'Doğru! ':'Doğru cevap · ')+esc(g.answer)+'</p>'+btn('nextgame',g.i+1===g.a.length?'Sonucu gör':'Devam et','primary');break}
 case 'nextgame':game.done=++game.i===game.a.length;games();break;
 case 'backup':{let x=document.createElement('a');x.href=URL.createObjectURL(new Blob([JSON.stringify({...db,club:undefined})],{type:'application/json'}));x.download='fukilingo-'+day()+'.json';x.click();setTimeout(()=>URL.revokeObjectURL(x.href),5000);break}
 case 'restore':$('#file').click();break;
 case 'confirmRestore':db={...pending,club:db.club};courses.init();chosen=[];save();go('home');toast('Yedek yüklendi.');break
 }
});
window.addEventListener('hashchange',route);
document.addEventListener('DOMContentLoaded',()=>account.start());
