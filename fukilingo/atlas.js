'use strict';
const atlas=(()=>{
 const lang=courses.lang,idx=()=>({en:3,es:4,ja:5}[lang()]);
 const pool=(l=lang())=>l==='en'?englishRows:atlasRows;
 const badge=r=>lang()==='en'?'<span class="band b'+r[1]+'">'+r[1]+'</span>':r[1]||ic('book',20);
 let band='';
 const topics=()=>[...new Set(pool().filter(r=>!band||r[1]===band).map(r=>r[0]))];
 const options=()=>'<option value="">Tüm konular</option>'+topics().map(c=>'<option '+(c===category?'selected':'')+'>'+esc(c)+'</option>').join('');
 const example=r=>lang()==='en'&&r[5]?'<div class="context7"><b>'+esc(r[5])+'</b><p>'+esc(r[6])+'</p></div>':'';
 const bands=()=>lang()==='en'?'<div class="bands" role="group" aria-label="İngilizce seviyesi">'+['','B1','B2','C1'].map(v=>'<button type="button" data-a="band" data-id="'+v+'" aria-pressed="'+(v===band)+'">'+(v||'Tüm seviyeler')+'</button>').join('')+'</div>':'';
 let term='',category='',offset=0,available=[],set=[],n=0,expanded=false,filterType='',roll=[];
 const map=new Map();
 function words(l=lang()){
 if(!map.has(l))map.set(l,new Map(pool(l).map(r=>[r[{en:3,es:4,ja:5}[l]].toLowerCase(),r[2]])));
 return map.get(l)
 }
 function records(){
 return lang()==='en'?new Map(db.cards.map(c=>[c.en.toLowerCase(),c])):new Map(courses.all().map(c=>[c.q.toLowerCase(),c]))
 }
 function add(q,tr,phrase=false,quiet=false){
 let row=records().get(q.toLowerCase());
 if(row){if(!quiet)toast('Zaten kutunda.');return row}
 if(lang()==='en'){
 const entry=englishByTerm.get(q.toLowerCase());row={id:db.next++,en:q,tr,k:phrase?3:(entry?.[4]??0),ex:entry?.[5]||'',et:entry?.[6]||'',stage:0,due:day(),hits:0,miss:0,last:0};db.cards.unshift(row)
 }else{const a=db.study[lang()].custom;row={id:1000+a.length,q,tr,unit:-1,rom:'',phrase};a.unshift(row)}
 if(!quiet){save();chromeUI();toast('Kart kutuna eklendi.')}return row
 }
 function list(){
 const saved=records(),k=idx(),needle=term.trim().toLowerCase();
 available=pool().map((r,i)=>[r,i]).filter(([r])=>(!band||r[1]===band)&&(!category||category===r[0])&&(!filterType||saved.has(r[k].toLowerCase())===(filterType==='saved'))&&(!needle||r[k].toLowerCase().includes(needle)||r[2].toLocaleLowerCase('tr').includes(term.trim().toLocaleLowerCase('tr'))));
 const buttons=()=>`<div class="between wrap pager">${offset?btn('atlasPrev','Önceki','soft'):''}<span>${available.length?offset+1:0}–${Math.min(offset+24,available.length)} / ${available.length}</span>${offset+24<available.length?btn('atlasNext','Sonraki','soft'):''}</div>`;
 if(offset>=available.length)offset=0;
 $('#wordCatalog').innerHTML=buttons()+`<div class="wordGrid">${available.slice(offset,offset+24).map(([r,i])=>`<article><div class="between"><span class="pic">${badge(r)}</span>${icon('atlasVoice','sound',i,'Dinle')}</div><h3>${esc(r[k])}</h3><p>${esc(r[2])}</p>${lang()==='en'&&r[5]?'<details class="usage"><summary>Kullanımı gör</summary>'+example(r)+'</details>':''}<div class="between"><small>${esc(r[0])}</small>${saved.has(r[k].toLowerCase())?'<span class="inbox">Kutumda</span>':icon('atlasAdd','plus',i,'Kutuma ekle')}</div></article>`).join('')}</div>`+buttons()
 }
 function library(){
 view.innerHTML=`<section class="atlasHead"><div><small>${courses.current()} · ${lang()==='en'?'B1 · B2 · C1 · ':''}${new Set(pool().map(r=>r[0])).size} konu</small><h2>${pool().length.toLocaleString('tr')} kelime ve ifade</h2><p>Konunu seç. Çalıştığın kartlar kutuna ve tekrar takvimine eklenir.</p></div>${btn('atlasStart','12 kart çalış','primary')}</section>
 ${bands()}<div class="atlasTools"><input type="search" id="atlasSearch" placeholder="Kelime veya Türkçe anlamını ara" aria-label="Kelime ara" value="${esc(term)}"><select id="atlasCat" aria-label="Konu">${options()}</select><select id="atlasType" aria-label="Kayıt durumu"><option value="">Tümü</option><option value="new" ${filterType==='new'?'selected':''}>Kutumda olmayanlar</option><option value="saved" ${filterType==='saved'?'selected':''}>Kutumda olanlar</option></select></div>
 <div id="wordCatalog"></div><p class="helper">${lang()==='en'?'Seviyeler yaklaşık çalışma önerileridir. Bir kelimenin zorluğu kullanıldığı anlama göre değişebilir.':'Görsel sözlükte Unicode CLDR adları kullanıldı. <a href="UNICODE-LICENSE.txt">Lisans</a>'}</p>`;
 list()
 }
 function deck(){
 if(n===set.length){view.innerHTML=empty('<h2>Tur bitti.</h2><p>Çalıştığın kartları tekrar zamanlarıyla kutunda bulabilirsin.</p>'+link('box','Kelime kutum','primary')+link('atlas','Başka konu','text'));return}
 const [r,i]=set[n];
 view.innerHTML=`<div class="narrow"><div class="between">${link('atlas','Havuza dön','text')}<b>${n+1} / ${set.length}</b></div><section class="panel courseCard"><small>${lang()==='en'?r[1]+' · ':''}${r[0]}</small><h2>${esc(r[idx()])}</h2>${icon('atlasVoice','sound',i,'Dinle')}${expanded?'<h3>'+(lang()==='en'?'':r[1]+' ')+esc(r[2])+'</h3>'+example(r)+'<div class="row spaceH">'+btn('atlasMark','Tekrar','soft',0)+btn('atlasMark','Bildim','primary',1)+'</div>':btn('atlasFlip','Anlamı göster','primary')+btn('atlasSkip','Geç','text')}</section></div>`
 }
 const dialogues=()=>lang()==='en'?dialogs:scenes6[lang()];
 const books=()=>lang()==='en'?readings:books6[lang()].read.concat(books6[lang()].story);
 const original=analyses.slice();
 function arrange(){
 const l=lang();analyses.length=0;
 if(l==='en')analyses.push(...original);
 for(let i=0;i<practiceData.total;i++)analyses.push(practiceData.chunks(l,i));
 analysisIndex=0;roll=[];term='';band='';category='';filterType='';offset=0;
 }
 function exerciseRows(){
 if(!roll.length){
 let conversational=shuffle([...dialogues(),...books()].flatMap(o=>o.lines).filter(r=>r[0]&&r[1]));
 roll=shuffle([...conversational,...shuffle(Array.from({length:practiceData.total},(_,i)=>i)).slice(0,conversational.length).map(i=>practiceData.sentence(lang(),i))])
 }
 return roll.pop()
 }
 function addLine(pair){add(pair[0],pair[1],true)}
 function extra(){
 const l=lang(),arr=dialogues(),h=link('atlas','Kelime havuzu','text');
 return `<div class="between explore"><h2>Pratik yap</h2>${h}</div><div class="courseGrid">${[['dialog','Diyaloglar',arr.length+' sahne'],['analysis','Cümle analizi',analyses.length.toLocaleString('tr')+' örnek'],['translate','Çeviri pratiği','Cümle ve metin'],['read','Okuma','4 metin'],['story','Hikâyeler','4 hikâye'],['role','Rol yapma','24 rol']].map(([id,t,sub])=>link(id,'<h3>'+t+'</h3><span>'+sub+'</span>','lessonTile')).join('')}</div>`
 }
 document.addEventListener('input',e=>{if(e.target.id==='atlasSearch'){term=e.target.value;offset=0;list()}});
 document.addEventListener('change',e=>{
 if(e.target.id==='atlasCat'){category=e.target.value;offset=0;list()}
 if(e.target.id==='atlasType'){filterType=e.target.value;offset=0;list()}
 if(e.target.id==='analysisNumber'){analysisIndex=Math.min(analyses.length-1,Math.max(0,Number(e.target.value)-1||0));analyze()}
 });
 document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b||!db)return;
 const {a,id}=b.dataset,i=Number(id),r=pool()[i];
 switch(a){
 case 'randomA':analysisIndex=Math.floor(Math.random()*analyses.length);analyze();break;
 case 'band':band=id;category='';offset=0;library();break;
 case 'atlasVoice':courses.say({q:r[idx()]});break;
 case 'atlasAdd':add(r[idx()],r[2]);list();break;
 case 'atlasNext':case 'atlasPrev':offset+=a==='atlasNext'?24:-24;list();$('#wordCatalog').scrollIntoView();break;
 case 'atlasStart':if(!available.length)return toast('Bu filtrede kart yok.');set=shuffle(available).slice(0,12);n=0;expanded=false;go('atlasDeck');break;
 case 'atlasFlip':expanded=true;deck();break;
 case 'atlasMark':{const row=set[n][0],c=add(row[idx()],row[2],false,true);
 if(lang()==='en')rate(c,i?2:0);else courses.train(lang(),c.id,!!i);n++;expanded=false;deck();break}
 case 'atlasSkip':n++;expanded=false;deck();break;
 }
 });
 return {arrange,library,deck,words,addLine,extra,dialogues,books,exerciseRows}
})();
