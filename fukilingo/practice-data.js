'use strict';
// Each set combines compatible actions with time, intention and condition clauses.
// The alignment is kept for the interactive sentence ordering activity.
const practiceData=(()=>{
const verbs=pairs(`bir hikâye okumak|read a story|leer un cuento|物語を読む
kısa bir rapor yazmak|write a short report|escribir un informe corto|短いレポートを書く
parkta yürümek|walk in the park|pasear por el parque|公園を散歩する
sahilde koşmak|run along the beach|correr por la playa|海辺を走る
havuzda yüzmek|swim in the pool|nadar en la piscina|プールで泳ぐ
müzik dinlemek|listen to music|escuchar música|音楽を聞く
yeni bir kelime öğrenmek|learn a new word|aprender una palabra nueva|新しい単語を覚える
biraz dinlenmek|rest for a while|descansar un rato|少し休む
yeni bir tarif denemek|try a new recipe|probar una receta nueva|新しいレシピを試す
masamı temizlemek|clean my desk|limpiar mi escritorio|机を片づける
ekmek almak|buy some bread|comprar pan|パンを買う
hesabı ödemek|pay the bill|pagar la cuenta|会計をする
kartları tekrar etmek|review the cards|repasar las tarjetas|カードを復習する
bir oyun oynamak|play a game|jugar a un juego|ゲームをする
şarkı söylemek|sing a song|cantar una canción|歌を歌う
bir harita çizmek|draw a map|dibujar un mapa|地図を描く
akşam yemeğini hazırlamak|make dinner|preparar la cena|夕食を作る
bulaşıkları yıkamak|wash the dishes|lavar los platos|皿を洗う
bir fincan çay içmek|have a cup of tea|tomar una taza de té|お茶を一杯飲む
biraz meyve yemek|eat some fruit|comer algo de fruta|果物を少し食べる
notlarımı düzenlemek|organize my notes|ordenar mis apuntes|ノートを整理する
bir film izlemek|watch a movie|ver una película|映画を見る
projeyi bitirmek|finish the project|terminar el proyecto|プロジェクトを終える
annemi aramak|call my mother|llamar a mi madre|母に電話する
bir e-posta göndermek|send an email|enviar un correo|メールを送る
arkadaşlarımla buluşmak|meet my friends|quedar con mis amigos|友達に会う
bir bilet almak|buy a ticket|comprar un billete|切符を買う
birkaç fotoğraf çekmek|take a few pictures|sacar unas fotos|写真を何枚か撮る
ödevimi yapmak|do my homework|hacer los deberes|宿題をする
fiyatları karşılaştırmak|compare prices|comparar precios|値段を比べる
müzeyi ziyaret etmek|visit the museum|visitar el museo|博物館に行く
yeni bir kafe bulmak|find a new café|encontrar una cafetería nueva|新しいカフェを見つける
bir masa ayırtmak|book a table|reservar una mesa|席を予約する
bilgisayarı kapatmak|turn off the computer|apagar el ordenador|パソコンの電源を切る
bir dosya indirmek|download a file|descargar un archivo|ファイルをダウンロードする
valizimi hazırlamak|pack my suitcase|hacer la maleta|荷造りをする
yeni bir kitap seçmek|choose a new book|elegir un libro nuevo|新しい本を選ぶ
bisikletimi onarmak|fix my bike|arreglar mi bicicleta|自転車を直す
bu sorunu çözmek|solve this problem|resolver este problema|この問題を解決する
bu cümleyi çevirmek|translate this sentence|traducir esta frase|この文を翻訳する
bahçede çalışmak|work in the garden|trabajar en el jardín|庭で作業する
yeni bir dil öğrenmek|learn a new language|aprender un idioma nuevo|新しい言語を学ぶ
bir mektup yazmak|write a letter|escribir una carta|手紙を書く
iki kişilik yemek yapmak|cook for two|cocinar para dos|二人分の料理を作る
tren saatlerini kontrol etmek|check the train times|consultar los horarios de tren|電車の時刻を調べる
kütüphaneye gitmek|go to the library|ir a la biblioteca|図書館に行く
bir bulmaca çözmek|solve a puzzle|resolver un rompecabezas|パズルを解く
köpeği gezdirmek|walk the dog|sacar al perro a pasear|犬の散歩をする
kız kardeşime yardım etmek|help my sister|ayudar a mi hermana|妹を手伝う
haberleri okumak|read the news|leer las noticias|ニュースを読む
ailemle konuşmak|talk to my family|hablar con mi familia|家族と話す
sınava hazırlanmak|prepare for the exam|prepararme para el examen|試験の準備をする
bir pasta yapmak|bake a cake|hacer un pastel|ケーキを焼く
birine yol sormak|ask someone for directions|preguntar a alguien por el camino|人に道を聞く
istasyona yürümek|walk to the station|ir andando a la estación|駅まで歩く
kahvaltı etmek|have breakfast|desayunar|朝ご飯を食べる
biraz para biriktirmek|save some money|ahorrar un poco de dinero|少し貯金する
gitar çalmak|play the guitar|tocar la guitarra|ギターを弾く
şehri keşfetmek|explore the city|explorar la ciudad|町を探検する
bir video çekmek|record a video|grabar un vídeo|動画を撮る
otobüse binmek|take the bus|tomar el autobús|バスに乗る
eski fotoğraflara bakmak|look at old photos|mirar fotos antiguas|昔の写真を見る
bir arkadaşımı davet etmek|invite a friend|invitar a un amigo|友達を招待する
odamı toplamak|tidy my room|ordenar mi habitación|部屋を片づける
öğretmenime bir soru sormak|ask my teacher a question|hacerle una pregunta a mi profesor|先生に質問する
bir kahve sipariş etmek|order a coffee|pedir un café|コーヒーを注文する
bir yolculuk planlamak|plan a trip|planear un viaje|旅行の計画を立てる
evde kalmak|stay at home|quedarme en casa|家にいる
sabah erken kalkmak|get up early|levantarme temprano|早く起きる
erken yatmak|go to bed early|acostarme temprano|早く寝る
dosyayı paylaşmak|share the file|compartir el archivo|ファイルを共有する
gönüllü olarak çalışmak|volunteer|hacer voluntariado|ボランティアをする
alışveriş listesi yapmak|make a shopping list|hacer una lista de la compra|買い物リストを作る
doğum günü hediyesi seçmek|choose a birthday present|elegir un regalo de cumpleaños|誕生日のプレゼントを選ぶ
meydanda beklemek|wait in the square|esperar en la plaza|広場で待つ
bir kursa katılmak|take a course|hacer un curso|講座を受ける
kısa bir mola vermek|take a short break|hacer una pausa corta|少し休憩する
yeni bir restoran denemek|try a new restaurant|probar un restaurante nuevo|新しいレストランに行ってみる
oteli aramak|call the hotel|llamar al hotel|ホテルに電話する
günün planını yapmak|plan my day|planificar mi día|一日の計画を立てる`);
const times=pairs(`Yarın|Tomorrow,|Mañana|明日、
Vaktim olursa|If I have time,|Si tengo tiempo,|時間があれば、
Hafta sonu|This weekend,|Este fin de semana|週末に、
Her şey yolunda giderse|If everything goes well,|Si todo va bien,|順調にいけば、
Gelecek hafta|Next week,|La semana que viene|来週、
Tatilde|During the holidays,|Durante las vacaciones|休みに、
Planım değişmezse|If my plans don't change,|Si no cambian mis planes,|予定が変わらなければ、
Pazar günü|On Sunday,|El domingo|日曜日に、
İlk fırsatta|As soon as I can,|En cuanto pueda,|できるだけ早く、
Bir dahaki sefere|Next time,|La próxima vez|次は、
Zaman bulabilirsem|If I can find the time,|Si encuentro tiempo,|時間が取れたら、
Yarın olmazsa|If tomorrow doesn't work,|Si mañana no es posible,|明日が無理なら、
Bu hafta|This week,|Esta semana|今週、
Cumartesi günü|On Saturday,|El sábado|土曜日に、
İşim erken biterse|If I finish work early,|Si termino pronto de trabajar,|仕事が早く終わったら、
Ay sonunda|At the end of the month,|A finales de mes|月末に、`);
times[11]=['Pazartesi günü','On Monday,','El lunes','月曜日に、'];
const mods=pairs(`istiyorum|I want to|quiero|つもりです。
niyetindeyim|I intend to|tengo la intención de|つもりです。
zorundayım|I have to|tengo que|必要があります。
istiyorum|I'd like to|me gustaría|と思っています。
için zaman ayıracağım|I'll make time to|voy a sacar tiempo para|時間を作ります。
için bir fırsatım olacak|I'll have a chance to|tendré la oportunidad de|機会があります。
için daha çok zamanım olacak|I'll have more time to|tendré más tiempo para|時間がもっとあります。
istiyorum|I want to|quiero|ことを考えています。`);
mods[0][0]='niyetindeyim';mods[0][1]='I plan to';mods[0][2]='pienso';
mods[3]=['için elimden geleni yapacağım',"I'll do my best to",'haré todo lo posible para','ために頑張ります。'];
mods[7]=['için bir yol bulacağım',"I'll find a way to",'encontraré una manera de','方法を見つけます。'];
const past=pairs(`Dün|Yesterday,|Ayer|昨日、
Geçen hafta|Last week,|La semana pasada|先週、
Geçen ay|Last month,|El mes pasado|先月、
Geçen cumartesi|Last Saturday,|El sábado pasado|先週の土曜日、
Geçen pazar|Last Sunday,|El domingo pasado|先週の日曜日、
Önceki gün|The day before yesterday,|Anteayer|おととい、
Geçen hafta sonu|Last weekend,|El fin de semana pasado|先週末、
Birkaç gün önce|A few days ago,|Hace unos días|数日前、`);
const before=pairs(`unuttum|I forgot to|se me olvidó|のを忘れました。
istemedim|I didn't want to|no quise|気はありませんでした。
zorundaydım|I had to|tuve que|必要がありました。
başardım|I managed to|conseguí|ことができました。
için fırsatım olmadı|I didn't get a chance to|no tuve la oportunidad de|機会がありませんでした。
denedim|I tried to|intenté|ことを試みました。
için zamanım yoktu|I didn't have time to|no tuve tiempo para|時間がありませんでした。
aklımdan geçti|I thought about trying to|pensé en intentar|ことを考えました。`);
before[7]=['karar verdim','I decided to','decidí','ことにしました。'];
const notes=['Forgot to, yapılması gereken bir işi unutmayı anlatır.','Did not geçmişte olumsuzluk kurar. Want yalın kalır.','Had to, geçmişteki bir zorunluluğu belirtir.','Managed to, çaba gösterip sonuca ulaşmayı anlatır.','Didn’t get a chance to, fırsat bulamamak demektir.','Tried to bir girişimi anlatır. Sonucun ne olduğu belli değildir.','Didn’t have time to, yeterli zamanın olmadığını söyler.','Decided to bir karar bildirir. Ardından yalın fiil gelir.'];
const idx={en:1,es:2,ja:3};
const explanation=['Planı kuran “plan to” kalıbından sonra yalın fiil gelir.','Intend to yapılması amaçlanan işi bildirir.','Have to bir zorunluluk belirtir.','Do my best, elimden geleni yapmak anlamındadır.','Make time, yoğunluğa rağmen zaman ayırmaktır.','Have a chance bir fırsatı anlatır.','More time bir süre karşılaştırması kurar.','Find a way bir çözüm aramayı ifade eder.'];
const chunks=(l,id)=>{
 const i=id%verbs.length,j=Math.floor(id/verbs.length),k=idx[l],old=j>=times.length,slots=old?past:times,t=slots[(i+j*3)%slots.length],v=verbs[i],m=(i+j+Math.floor(i/8))%8,p=(old?before:mods)[m];
 const a=[t[k],t[0],!old&&[1,3,6,10,14].includes(slots.indexOf(t))?'Koşul gerçekleşirse ana eylem mümkün olur. Türkçede koşulu başta tut.':'Zamanı gösteren bölüm. Önce olayın ne zaman gerçekleştiğini belirle.',1];
 const b=[v[k],v[0],l==='ja'?'Ana eylem sözlük biçiminde. Nesneyi işaretleyen を, o okunur.':'Eylemi nesnesiyle birlikte ele al. Türkçede fiili nesneden sonra söyle.',2];
 const c=[p[k]+(l==='ja'?'':''),p[0],l==='en'?(old?notes:explanation)[m]:l==='es'?'Kişi ve zamanı çekimli fiil gösterir. Sonraki mastar asıl işi anlatır.':'Sondaki yapı eylemin amacını, niyeti veya gerekliliği açıklar. Türkçede de sona al.',3];
 if(old&&[0,1,3,5,7].includes(m))b[1]=v[0].slice(0,-1)+(m===7?'ya':v[0].endsWith('mek')?'yi':'yı');
 if(old&&m===7&&v[0].endsWith('mek'))b[1]=v[0].slice(0,-1)+'ye';
 if(!old&&m<2){b[1]=v[0].slice(0,-1)+(v[0].endsWith('mek')?'yi':'yı');c[1]=m===0?'planlıyorum':'düşünüyorum'}if(l==='ja')return [a,b,c]
 b[0]+='.';return [a,c,b]
};
const sentence=(l,id)=>{const arr=chunks(l,id);return [arr.map(r=>r[0]).join(l==='ja'?'':' '),[...arr].sort((a,b)=>a[3]-b[3]).map(r=>r[1]).join(' ')+'.']};
return {chunks,sentence,total:verbs.length*(times.length+past.length)}
})();
