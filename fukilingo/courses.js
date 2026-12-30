'use strict';
const courses=(()=> {
const units=[
['Tanışma','Ser fiili kimlik bildirir. Soy, “ben …im” anlamını taşır. ¿ ve ? soru sınırlarını gösterir.','は konu ekidir ve wa okunur. Kibar bir cümle です (desu), soru ise ですか (desu ka) ile bitebilir.',`
merhaba|hola|こんにちは|konnichiwa
günaydın|buenos días|おはようございます|ohayō gozaimasu
teşekkür ederim|gracias|ありがとうございます|arigatō gozaimasu
evet|sí|はい|hai
hayır|no|いいえ|iie
arkadaş|amigo|友だち|tomodachi
öğrenci|estudiante|学生|gakusei
Türkiye|Turquía|トルコ|Toruko
Adın ne?|¿Cómo te llamas?|お名前は何ですか。|Onamae wa nan desu ka?
Benim adım Deniz.|Me llamo Deniz.|デニズです。|Denizu desu.
Nerelisin?|¿De dónde eres?|どちらの出身ですか。|Dochira no shusshin desu ka?
Türkiyeliyim.|Soy de Turquía.|トルコ出身です。|Toruko shusshin desu.`],
['Kafede','Un ve una tek bir şey belirtir. Quiero bir istek bildirir. Por favor ekleyerek siparişini kibarlaştırabilirsin.','Bir şeyi isterken nesneden sonra をください (o kudasai) kullanılır. を burada o okunur.',`
su|agua|水|mizu
kahve|café|コーヒー|kōhī
çay|té|お茶|ocha
süt|leche|牛乳|gyūnyū
ekmek|pan|パン|pan
şeker|azúcar|砂糖|satō
yumurta|huevo|卵|tamago
menü|menú|メニュー|menyū
Ne içersiniz?|¿Qué desea tomar?|何を飲みますか。|Nani o nomimasu ka?
Bir kahve lütfen.|Un café, por favor.|コーヒーを一つください。|Kōhī o hitotsu kudasai.
Süt ister misiniz?|¿Quiere leche?|ミルクはいりますか。|Miruku wa irimasu ka?
Evet, lütfen.|Sí, por favor.|はい、お願いします。|Hai, onegai shimasu.`],
['Şehirde yol bulma','Bir yerin konumunu sormak için ¿Dónde está…? kalıbını kullan. A la derecha sağda, a la izquierda solda demektir.','Konum sorarken どこ (doko) kullan. 駅の前 sözünde の iki ismi bağlar ve istasyonun önünü anlatır.',`
istasyon|estación|駅|eki
otobüs|autobús|バス|basu
tren|tren|電車|densha
sağ|derecha|右|migi
sol|izquierda|左|hidari
park|parque|公園|kōen
harita|mapa|地図|chizu
otel|hotel|ホテル|hoteru
İstasyon nerede?|¿Dónde está la estación?|駅はどこですか。|Eki wa doko desu ka?
Parkın önünde.|Está delante del parque.|公園の前です。|Kōen no mae desu.
Buradan uzak mı?|¿Está lejos de aquí?|ここから遠いですか。|Koko kara tōi desu ka?
Hayır, yürüyerek beş dakika.|No, son cinco minutos a pie.|いいえ、歩いて五分です。|Iie, aruite gofun desu.`],
['Zaman ve günlük hayat','Saat bir için es la una, diğer saatlerde son las kullanılır. Bir işin zamanını söylerken a las siete dersin.','Saatten sonra に (ni) belirli bir zamanı gösterir. ます (masu) alışkanlıklar için de kullanılır.',`
bugün|hoy|今日|kyō
yarın|mañana|明日|ashita
sabah|la mañana|朝|asa
gece|noche|夜|yoru
saat bir|la una|一時|ichiji
saat yedi|las siete|七時|shichiji
uyumak|dormir|寝る|neru
kalkmak|levantarse|起きる|okiru
Saat kaç?|¿Qué hora es?|今何時ですか。|Ima nanji desu ka?
Saat sekiz.|Son las ocho.|八時です。|Hachiji desu.
Ders kaçta başlıyor?|¿A qué hora empieza la clase?|授業は何時に始まりますか。|Jugyō wa nanji ni hajimarimasu ka?
Dokuzda başlıyor.|Empieza a las nueve.|九時に始まります。|Kuji ni hajimarimasu.`],
['Alışveriş','Cuánto cuesta tek bir ürünün fiyatını sorar. Birden fazla ürün için ¿Cuánto cuestan? de.','これ yakındaki şeyi, それ karşındaki kişiye yakın olanı anlatır. İsimden önce この kullanılır.',`
mağaza|tienda|店|mise
para|dinero|お金|okane
kırmızı|rojo|赤|aka
mavi|azul|青|ao
büyük|grande|大きい|ōkii
küçük|pequeño|小さい|chiisai
ucuz|barato|安い|yasui
pahalı|caro|高い|takai
Bu çanta ne kadar?|¿Cuánto cuesta este bolso?|このかばんはいくらですか。|Kono kaban wa ikura desu ka?
Yirmi avro.|Cuesta veinte euros.|二十ユーロです。|Nijū yūro desu.
Kartla ödeyebilir miyim?|¿Puedo pagar con tarjeta?|カードで払えますか。|Kādo de haraemasu ka?
Evet, tabii.|Sí, claro.|はい、もちろんです。|Hai, mochiron desu.`],
['Ev ve aile','Hay, var anlamına gelir. “Bir kız kardeşim var” gibi sahiplik cümlelerinde tengo kullanılır.','Canlılar için います (imasu), eşyalar için あります (arimasu) kullanılır. 人 kişi sayarken bir sayaçtır.',`
ev|casa|家|ie
oda|habitación|部屋|heya
mutfak|cocina|台所|daidokoro
aile|familia|家族|kazoku
annem|mi madre|母|haha
babam|mi padre|父|chichi
kedi|gato|猫|neko
köpek|perro|犬|inu
Nerede yaşıyorsun?|¿Dónde vives?|どこに住んでいますか。|Doko ni sunde imasu ka?
Ankara’da yaşıyorum.|Vivo en Ankara.|アンカラに住んでいます。|Ankara ni sunde imasu.
Evcil hayvanın var mı?|¿Tienes mascotas?|ペットを飼っていますか。|Petto o katte imasu ka?
İki kedim var.|Tengo dos gatos.|猫を二匹飼っています。|Neko o nihiki katte imasu.`],
['Hafta sonu planları','Ir a + mastar yakın geleceği anlatır. Voy a salir, dışarı çıkacağım demektir. ¿Vamos a…? birlikte bir şey önerir.','Birini davet etmek için fiilin ませんか (masen ka) biçimini kullan. ましょう (mashō) birlikte yapalım demektir.',`
hafta sonu|fin de semana|週末|shūmatsu
cumartesi|sábado|土曜日|doyōbi
pazar günü|domingo|日曜日|nichiyōbi
film|película|映画|eiga
bilet|entrada|チケット|chiketto
konser|concierto|コンサート|konsāto
buluşmak|quedar|会う|au
birlikte|juntos|一緒に|issho ni
Cumartesi boş musun?|¿Tienes tiempo el sábado?|土曜日は暇ですか。|Doyōbi wa hima desu ka?
Evet, öğleden sonra.|Sí, por la tarde.|はい、午後なら。|Hai, gogo nara.
Sinemaya gidelim mi?|¿Vamos al cine?|映画を見に行きませんか。|Eiga o mi ni ikimasen ka?
Olur, üçte buluşalım.|Vale, quedamos a las tres.|いいですね。三時に会いましょう。|Ii desu ne. Sanji ni aimashō.`],
['Dün ne oldu?','Dün biten bir eylem için belirli geçmiş zaman kullanılır. Fui, ir fiilinin ben biçimidir. Compré, satın aldım demektir.','Kibar geçmişte ます yerine ました gelir. Olumsuz geçmiş için ませんでした kullanılır.',`
dün|ayer|昨日|kinō
geçen hafta|la semana pasada|先週|senshū
seyahat|viaje|旅行|ryokō
müze|museo|博物館|hakubutsukan
fotoğraf|foto|写真|shashin
satın almak|comprar|買う|kau
geri dönmek|volver|帰る|kaeru
eğlenceli|divertido|楽しい|tanoshii
Dün ne yaptın?|¿Qué hiciste ayer?|昨日何をしましたか。|Kinō nani o shimashita ka?
Müzeye gittim.|Fui al museo.|博物館に行きました。|Hakubutsukan ni ikimashita.
Fotoğraf çektin mi?|¿Sacaste fotos?|写真を撮りましたか。|Shashin o torimashita ka?
Hayır, çekmedim.|No, no saqué fotos.|いいえ、撮りませんでした。|Iie, torimasen deshita.`],
['Sağlık ve ihtiyaçlar','Me duele tekil, me duelen çoğul bir ağrı kaynağıyla kullanılır. Desde cuándo başlangıç zamanını sorar.','Ağrıyan yeri が痛いです (ga itai desu) ile belirt. から (kara) zamanla kullanıldığında “-den beri” anlamına gelir.',`
baş|cabeza|頭|atama
boğaz|garganta|喉|nodo
ilaç|medicamento|薬|kusuri
eczane|farmacia|薬局|yakkyoku
hastane|hospital|病院|byōin
ateş|fiebre|熱|netsu
dinlenmek|descansar|休む|yasumu
öksürük|tos|せき|seki
Neyin var?|¿Qué te pasa?|どうしましたか。|Dō shimashita ka?
Başım ağrıyor.|Me duele la cabeza.|頭が痛いです。|Atama ga itai desu.
Ne zamandan beri?|¿Desde cuándo?|いつからですか。|Itsu kara desu ka?
Bu sabahtan beri.|Desde esta mañana.|今朝からです。|Kesa kara desu.`],
['İş ve okul','Estar + gerundio şu anda süren eylemi anlatır. Estoy trabajando, şu anda çalışıyorum demektir.','Fiilin て biçimi ve います ile devam eden bir eylem kurulur. 読んでいます şu anda okuyorum anlamına gelebilir.',`
toplantı|reunión|会議|kaigi
ofis|oficina|事務所|jimusho
ödev|deberes|宿題|shukudai
sınav|examen|試験|shiken
bilgisayar|ordenador|パソコン|pasokon
e-posta|correo electrónico|メール|mēru
öğrenmek|aprender|習う|narau
yardım etmek|ayudar|手伝う|tetsudau
Şu an ne yapıyorsun?|¿Qué estás haciendo ahora?|今何をしていますか。|Ima nani o shite imasu ka?
Bir rapor yazıyorum.|Estoy escribiendo un informe.|レポートを書いています。|Repōto o kaite imasu.
Yardım edeyim mi?|¿Te ayudo?|手伝いましょうか。|Tetsudaimashō ka?
Teşekkürler, lütfen bunu oku.|Gracias, lee esto, por favor.|ありがとう。これを読んでください。|Arigatō. Kore o yonde kudasai.`],
['Hava ve karşılaştırma','Más … que iki şeyi karşılaştırır. Hava durumunda hace frío deriz. Hace más frío que ayer, dünden daha soğuk demektir.','より (yori) karşılaştırmanın referansını gösterir. 昨日より寒い, düne göre daha soğuk demektir.',`
hava durumu|tiempo atmosférico|天気|tenki
yağmur|lluvia|雨|ame
kar|nieve|雪|yuki
rüzgâr|viento|風|kaze
şemsiye|paraguas|傘|kasa
soğuk|frío|寒い|samui
sıcak hava|calor|暑さ|atsusa
bulut|nube|雲|kumo
Bugün hava nasıl?|¿Qué tiempo hace hoy?|今日の天気はどうですか。|Kyō no tenki wa dō desu ka?
Dünden daha soğuk.|Hace más frío que ayer.|昨日より寒いです。|Kinō yori samui desu.
Yağmur yağıyor mu?|¿Está lloviendo?|雨が降っていますか。|Ame ga futte imasu ka?
Hayır, kar yağıyor.|No, está nevando.|いいえ、雪が降っています。|Iie, yuki ga futte imasu.`],
['Yolculukta bir sorun','Tener que + mastar zorunluluk bildirir. Perdí, kaybettim demektir. ¿Puede…? ile kibar bir talepte bulunabilirsin.','Fiilin て biçimine しまいました eklemek, istenmeden tamamlanan bir eylemi anlatabilir. なくしてしまいました, maalesef kaybettim demektir.',`
pasaport|pasaporte|パスポート|pasupōto
valiz|maleta|スーツケース|sūtsukēsu
havaalanı|aeropuerto|空港|kūkō
rezervasyon|reserva|予約|yoyaku
anahtar|llave|鍵|kagi
kaybetmek|perder|なくす|nakusu
aramak|buscar|探す|sagasu
bulmak|encontrar|見つける|mitsukeru
Bana yardım edebilir misiniz?|¿Puede ayudarme?|手伝っていただけますか。|Tetsudatte itadakemasu ka?
Elbette, ne oldu?|Claro, ¿qué pasó?|もちろんです。どうしましたか。|Mochiron desu. Dō shimashita ka?
Pasaportumu kaybettim.|Perdí mi pasaporte.|パスポートをなくしてしまいました。|Pasupōto o nakushite shimaimashita.
Birlikte arayalım.|Vamos a buscarlo juntos.|一緒に探しましょう。|Issho ni sagashimashō.`]
];
const labels={en:'İngilizce',es:'İspanyolca',ja:'Japonca'};
const rows=units.flatMap(([name,es,ja,raw],unit)=>pairs(raw).map(([tr,es,ja,rom],i)=>({unit,tr,es,ja,rom,phrase:i>=8,id:unit*12+i})));
// Keep original indices for previously shared matches.
const legacyEnglish=seeds.flat().map(([q,tr],id)=>({q,tr,id}));
const englishBank=legacyEnglish.concat(englishRows.map(([topic,band,tr,q],i)=>({q,tr,band,id:i+legacyEnglish.length})));
const bank=lang=>lang==='en'?englishBank:rows.map(r=>({...r,q:r[lang]}));

const lang=()=>db.lang||'en', current=()=>labels[lang()];
const init=()=>{
 if(!Object.hasOwn(labels,db.lang))db.lang='en';
 db.study??={};for(let code of ['es','ja'])db.study[code]??={level:0,rom:true,records:{},custom:[]};
 db.records??={};atlas.arrange();
};
const store=()=>db.study[lang()];
const info=(id,l=lang())=>db.study[l].records[id];
const dueList=()=>all().filter(r=>info(r.id)?.due<=day());
const all=()=>[...bank(lang()),...store().custom];
function train(l,id,ok){
 if(l==='en'){
 const row=englishBank[id],c=row&&db.cards.find(x=>x.en.toLowerCase()===row.q.toLowerCase());
 if(c&&c.tr===row.tr)rate(c,ok?2:0);else award(ok?5:1);return
 }
 const s=db.study[l].records[id]??={stage:0,due:day(),miss:0};
 if(!ok){s.stage=0;s.miss++}else if(s.due<=day())s.stage=Math.min(7,s.stage+1);
 if(s.due<=day()||!ok)s.due=day()+[0,1,3,5,10,21,45,90][s.stage];
 award(ok?5:1)
}
function picker(){
 return `<button type="button" data-a="languages" class="language" aria-label="Dil seç, ${current()}"><b>${lang().toUpperCase()}</b><span>${current()}</span>${ic('down',15)}</button>`
}
function choose(){
 modal('Çalışma dilin',Object.entries(labels).map(([id,label])=>btn('switchLang',`<b>${id.toUpperCase()}</b> ${label} <small>${id==='en'?'Tüm içerik':'A1 · A2'}</small>${id===lang()?ic('check'):''}`,'language optLang',id)).join(''))
}
let unit=0,queue=[],pos=0,open=false,test=false,correct=0,answers=null;
const say=(r,l=lang())=>speak(r.q,-1,false,{ja:'ja-JP',es:'es-ES',en:'en-US'}[l]);
const reading=r=>lang()==='ja'&&store().rom&&r.rom?'<span class="roman">'+esc(r.rom)+'</span>':'';
const romBtn=()=>lang()==='ja'?btn('rom',store().rom?'Okunuşu gizle':'Okunuşu aç','text'):'';
const summary=r=>info(r.id)?info(r.id).due<=day()?'Tekrar':dateFmt(info(r.id).due):'Yeni';
const group=u=>bank(lang()).filter(r=>r.unit===u);
const meter=u=>group(u).filter(r=>info(r.id)?.stage).length;
function hub(){
 const {level}=store(),due=dueList().length;
 const start=level*6,n=Array.from({length:6},(_,i)=>i+start).find(i=>meter(i)<12)??start;
 view.innerHTML=`<div class="courseHero ${lang()}"><small>${current()} · A${level+1}</small><h2>${lang()==='ja'?'こんにちは':'¡Hola!'} ${esc(db.name)}</h2><p>${due?due+' kartın tekrar zamanı geldi.':units[n][0]+' · 8 kelime ve 4 cümle'}</p>${due?btn('reviewNow','Tekrar et','primary'):btn('unit','Derse başla','primary',n)}</div>
 <div class="between wrap"><h2>Dersler</h2><div class="row">${[0,1].map(i=>btn('level','A'+(i+1),level===i?'primary':'soft',i)).join('')}</div></div>
 <div class="courseGrid">${units.slice(start,start+6).map(([name],i)=>{const u=start+i;return btn('unit',`<small>Ders ${i+1} · ${meter(u)}/12</small><h3>${name}</h3><span>${group(u)[8].q}</span><progress max="12" value="${meter(u)}"></progress>`,'lessonTile',u)}).join('')}</div>`+atlas.extra()
}
function lesson(){
 const items=group(unit);const conversation=atlas.dialogues()[unit];
 view.innerHTML=`<div class="narrow"><div class="between wrap">${link('home','Tüm dersler','text')}${romBtn()}</div>
 <section class="panel"><small>A${unit<6?1:2} · Ders ${unit%6+1}</small><h2>${units[unit][0]}</h2><p>${units[unit][lang()==='es'?1:2]}</p><div class="row wrap">${btn('deck','Kart çalış','primary',unit)}${btn('lquiz','Kendini sına','soft',unit)}</div></section>
 <h3>Günün diyaloğu</h3><p>Çeviriyi görmek için cümleye dokun.</p>${conversation.lines.map(([q,tr],i)=>({...items[8+i],q,tr,id:i})).map((r,i)=>`<div class="talkrow t${i%2}"><b>${i%2?'B':'A'}</b>${btn('showText',esc(r.q)+reading(r)+'<span hidden>'+esc(r.tr)+'</span>','turn',r.id)}${icon('sayTalk','sound',r.id,'Dinle')}</div>`).join('')}
 <h3 class="spaceH">Kelimeler</h3>${list(items.slice(0,8))}</div>`
}
function list(arr){return arr.map(r=>`<div class="lex">${icon('sayRow','sound',r.id,'Dinle')}<div><b>${esc(r.q)}</b>${reading(r)}</div><span>${esc(r.tr)}</span><small>${summary(r)}</small></div>`).join('')||empty('Bu listede kart yok.')}
let filter='all',search='';
function filtered(){
 return all().filter(r=>(filter==='all'||filter==='new'&&!info(r.id)||filter==='due'&&info(r.id)?.due<=day()||filter==='mine'&&r.unit===-1||filter==='a1'&&r.unit>=0&&r.unit<6||filter==='a2'&&r.unit>=6)&&[r.q,r.tr,r.rom].join(' ').toLowerCase().includes(search.toLowerCase()))
}
function boxView(){
 view.innerHTML=`<div class="narrow"><div class="between wrap"><div class="row wrap">${btn('newLex',ic('plus',18)+'Kart ekle','primary')}${btn('deck','Listeyi çalış','soft',-1)}</div>${romBtn()}</div><div class="lexfilters"><input id="lexSearch" placeholder="Kelime veya anlam ara" aria-label="Kart ara" value="${esc(search)}"><select id="lexGroup" aria-label="Kart filtresi">${Object.entries({all:'Tümü',a1:'A1',a2:'A2',new:'Yeni',due:'Tekrar',mine:'Eklediklerim'}).map(([k,v])=>'<option value="'+k+'" '+(filter===k?'selected':'')+'>'+v+'</option>').join('')}</select></div><div id="lexList">${list(filtered())}</div></div>`
}
function beginDeck(arr,quiz=false){
 if(!arr.length)return toast('Listede kart yok.');
 queue=arr.sort((a,b)=>(info(a.id)?.due||day())-(info(b.id)?.due||day())).slice(0,12);pos=0;correct=0;test=quiz;open=false;answers=null;go('coursework')
}
function deck(){
 const r=queue[pos];if(!r){view.innerHTML=empty(`<h2>${correct} / ${queue.length} doğru</h2><p>Takıldığın kartları tekrar listene aldım.</p>${link('home','Derslere dön','primary')} ${btn('retryDeck','Yeniden çalış','soft')}`);return}
 if(test&&!answers)answers=shuffle([r.tr,...shuffle([...new Set(bank(lang()).filter(x=>x.phrase===!!r.phrase&&x.tr!==r.tr).map(x=>x.tr))]).slice(0,3)]);
 view.innerHTML=`<div class="narrow"><div class="between">${link('home','Dersler','text')}${romBtn()}<b>${pos+1} / ${queue.length}</b></div>
 <section class="panel courseCard"><h2>${esc(r.q)}</h2>${reading(r)}${icon('sayRow','sound',r.id,'Dinle')}
 ${test?'<div class="optGrid">'+answers.map((t,i)=>btn('ctest',esc(t),'option',i)).join('')+'</div><div id="quizResult"></div>':open?`<p>${esc(r.tr)}</p><div class="row wrap">${btn('gradeL','Tekrar et','soft',0)}${btn('gradeL','Bildim','primary',1)}</div>`:btn('flipL','Anlamını göster','primary')+btn('skipL','Geç','text')}</section></div>`
}
function progress(){
 const a=Object.values(store().records);
 return `<div class="panel"><h3>${current()} · ${a.length} kart çalıştın</h3><p>${dueList().length} kart tekrar bekliyor. Gün serin ve XP toplamın tüm dilleri kapsar.</p>${[0,1].map(l=>{let n=units.slice(l*6,l*6+6).reduce((s,_,i)=>s+meter(i+l*6),0);return '<b>A'+(l+1)+' · '+n+'/72</b><progress value="'+n+'" max="72"></progress>'}).join('')}${btn('reviewNow','Tekrar et','soft')}</div>`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b||!db)return;
 const {a,id}=b.dataset,i=Number(id);
 switch(a){
 case 'languages':choose();break;
 case 'switchLang':if(club.busy())return toast('Önce maçı bitir.');db.lang=id;atlas.arrange();search='';filter='all';save();go('home');break;
 case 'level':store().level=i;save();hub();break;
 case 'unit':unit=i;go('unit');break;
 case 'rom':store().rom=!store().rom;save();if(page==='coursework'&&test){const r=queue[pos];$('.courseCard h2').nextElementSibling?.classList.contains('roman')&&$('.courseCard .roman').remove();$('.courseCard h2').insertAdjacentHTML('afterend',reading(r));b.textContent=store().rom?'Okunuşu gizle':'Okunuşu aç'}else render();break;
 case 'sayTalk':say({q:atlas.dialogues()[unit].lines[i][0]});break;
 case 'sayRow':say(all().find(r=>r.id===i));break;
 case 'showText':{let t=b.lastElementChild;t.hidden=!t.hidden;break}
 case 'deck':case 'lquiz':beginDeck(i<0?filtered():group(i),a==='lquiz');break;
 case 'reviewNow':beginDeck(dueList());break;
 case 'retryDeck':beginDeck([...queue],test);break;
 case 'flipL':open=true;deck();break;
 case 'gradeL':train(lang(),queue[pos].id,!!i);correct+=i;pos++;open=false;deck();break;
 case 'skipL':pos++;open=false;deck();break;
 case 'ctest':{
 const r=queue[pos],ok=answers[i]===r.tr;
 document.querySelectorAll('.courseCard .option').forEach((o,k)=>{o.disabled=true;if(answers[k]===r.tr)o.classList.add('on')});if(!ok)b.classList.add('wrong');
 correct+=Number(ok);train(lang(),r.id,ok);$('#quizResult').innerHTML='<p>'+(ok?'Doğru!':'Doğru cevap · '+esc(r.tr))+'</p>'+btn('nextL','Devam','primary');break}
 case 'nextL':pos++;answers=null;deck();break;
 case 'newLex':modal('Yeni kart',`<form id="lexAdd"><label>${current()}<input name="q" required maxlength="200"></label>${lang()==='ja'?'<label>Okunuş (isteğe bağlı)<input name="rom" maxlength="200"></label>':''}<label>Türkçe<input name="tr" required maxlength="200"></label><button class="primary">Kaydet</button></form>`);break;
 }
});
document.addEventListener('input',e=>{if(e.target.id==='lexSearch'){search=e.target.value;$('#lexList').innerHTML=list(filtered())}});
document.addEventListener('change',e=>{if(e.target.id==='lexGroup'){filter=e.target.value;$('#lexList').innerHTML=list(filtered())}});
document.addEventListener('submit',e=>{
 if(e.target.id!=='lexAdd')return;e.preventDefault();const f=new FormData(e.target),q=f.get('q').trim(),tr=f.get('tr').trim(),rom=f.get('rom')?.trim()||'';
 if(!q||!tr||all().some(x=>x.q.toLowerCase()===q.toLowerCase()))return toast('İki farklı alanı doldur ve aynı kartı tekrar ekleme.');
 store().custom.unshift({id:1000+store().custom.length,q,tr,rom,unit:-1});save();dlg.close();filter='mine';search='';if(page==='box')boxView();else{chromeUI();toast('Kart eklendi.')}
});
return {bank,labels,lang,current,init,picker,hub,lesson,deck,boxView,say,train,progress,dueList,all,info}
})();
