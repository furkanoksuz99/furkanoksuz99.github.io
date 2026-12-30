'use strict';
const scenes6=(()=>{
const more=`Yes, please. It's a birthday present.|Evet lütfen. Doğum günü hediyesi.
Then I'll wrap it in paper first.|O zaman önce kâğıda sarayım.
Could you leave the price off the package?|Paketin üzerinde fiyat olmasa olur mu?
Sure. Do you need a receipt?|Elbette. Fiş ister misiniz?
Yes, just in case she wants another color.|Evet, başka bir renk isterse diye.
Keep it for a week. We can exchange it.|Bir hafta saklayın. Değişim yapabiliriz.

Does barely mean the same as almost?|Barely ile almost aynı anlama mı geliyor?
Not quite. I slept a little, but it wasn't enough.|Tam olarak değil. Biraz uyudum ama yetmedi.
So if I barely caught the bus, did I get on?|Yani otobüse zar zor yetiştiysem bindim mi?
Yes, probably just before the doors closed.|Evet, muhtemelen kapılar kapanmadan hemen önce.
I barely finished my homework this morning.|Bu sabah ödevimi zar zor bitirdim.
Exactly. Now try it with a different verb.|Aynen öyle. Şimdi farklı bir fiille dene.

My map shows two entrances. Which one is open?|Haritam iki giriş gösteriyor. Hangisi açık?
The main gate is closed for repairs.|Ana kapı tadilat nedeniyle kapalı.
Should I go through the garden, then?|O zaman bahçeden mi geçmeliyim?
Yes, and look for a red door by the fountain.|Evet, çeşmenin yanındaki kırmızı kapıyı ara.
Is that where I can buy a ticket?|Bileti oradan mı alabilirim?
Right. The ticket office is just inside.|Doğru. Bilet gişesi hemen içeride.

What should I tell the customer?|Müşteriye ne söylemeliyim?
Let them know their files are safe.|Dosyalarının güvende olduğunu bildir.
Can they keep using the old version?|Eski sürümü kullanmaya devam edebilirler mi?
Yes, the issue only affects the new one.|Evet, sorun yalnızca yeni sürümü etkiliyor.
Send me the test results before you leave.|Gitmeden önce test sonuçlarını bana gönder.
Will do. I've added a check for large files too.|Tamamdır. Büyük dosyalar için de kontrol ekledim.

I can have it ready in two minutes.|İki dakika içinde hazırlarım.
Great. Can I add a sandwich?|Harika. Bir sandviç ekleyebilir miyim?
We've only got cheese sandwiches left.|Sadece peynirli sandviçlerimiz kaldı.
That works. No need to heat it up.|Olur. Isıtmanıza gerek yok.
Here's your order. Mind the lid.|İşte siparişiniz. Kapağa dikkat edin.
Thanks! I might actually catch my train.|Teşekkürler! Belki gerçekten trenime yetişirim.

I'll circle around and block the exit.|Etraflarından dolaşıp çıkışı kapatacağım.
Don't go in yet. My shield isn't ready.|Henüz girme. Kalkanım hazır değil.
How long do you need?|Ne kadar zamana ihtiyacın var?
Three seconds. Watch the bridge!|Üç saniye. Köprüye dikkat et!
They're leaving. Let's take the tower.|Gidiyorlar. Kuleyi alalım.
I'll cover you while you push.|Sen ilerlerken seni koruyacağım.

There's one facing the courtyard on the third floor.|Üçüncü katta avluya bakan bir oda var.
Does it have a desk? I need to work tonight.|Çalışma masası var mı? Bu akşam çalışmam lazım.
It does. The Wi-Fi code is on the desk.|Var. Kablosuz ağ şifresi masanın üzerinde.
Can I leave my bags here after checkout?|Çıkıştan sonra çantalarımı burada bırakabilir miyim?
Of course. We'll give you a numbered tag.|Elbette. Size numaralı bir etiket vereceğiz.
Perfect. My train doesn't leave until seven.|Mükemmel. Trenim ancak yedide kalkıyor.

Do you edit everything on your phone?|Her şeyi telefonunda mı düzenliyorsun?
Most of it. I use a laptop for longer clips.|Çoğunu. Uzun videolar için dizüstü kullanıyorum.
How do you get the captions to line up?|Altyazıların zamanlamasını nasıl ayarlıyorsun?
I listen at half speed and move each line.|Yarı hızda dinleyip her satırı kaydırıyorum.
Could you post a tutorial on that?|Bununla ilgili bir eğitim paylaşabilir misin?
Good idea. I'll record my screen next time.|İyi fikir. Bir dahaki sefere ekranımı kaydederim.

Is a seat included in the price?|Koltuk fiyata dahil mi?
Yes, you're in coach B, seat twelve.|Evet, B vagonunda on ikinci koltuktasınız.
Where can I put my suitcase?|Bavulumu nereye koyabilirim?
There's a rack near the door.|Kapının yanında bir raf var.
Did they just announce a platform change?|Az önce peron değişikliği mi anons ettiler?
Yes, hurry over to platform three.|Evet, hemen üçüncü perona gidin.

Sam has to leave early. Is that okay?|Sam erken ayrılmak zorunda. Olur mu?
Sure, let's start with a short match.|Tabii, kısa bir maçla başlayalım.
Are we using voice chat this time?|Bu sefer sesli sohbet kullanıyor muyuz?
Only if my microphone works.|Ancak mikrofonum çalışırsa.
I'll call you ten minutes early to test it.|Denemek için seni on dakika erken ararım.
Deal. I'll send everyone a link now.|Anlaştık. Şimdi herkese bir bağlantı göndereceğim.`;
more.split('\n\n').forEach((s,i)=>dialogs[i].lines.push(...pairs(s)));
const names=[['İlk ders','Yeni öğrenci','Sınıf arkadaşı'],['Cam kenarında kahve','Garson','Müşteri'],['Parkın öteki tarafı','Yolcu','Mahalleli'],['Derse yetişmek','Öğrenci','Arkadaş'],['Hediye seçerken','Müşteri','Kasiyer'],['Yeni komşu','Komşu','Yeni kiracı'],['Son iki koltuk','Deniz','Mika'],['Müzedeki sürpriz','Arkadaş','Ziyaretçi'],['Erken paydos','İş arkadaşı','Çalışan'],['Raporun son hali','Ekip arkadaşı','Yazar'],['Karlı sabah','Yolcu','Ev sahibi'],['Kayıp pasaport','Turist','Görevli']];
const text=`What's your name?
My name is Deniz.
Where are you from?
I'm from Turkey.
Buraya yeni mi geldin?|Are you new here?|¿Acabas de llegar?|ここに来たばかりですか。
Evet, dün geldim.|Yes, I arrived yesterday.|Sí, llegué ayer.|はい、昨日来ました。
Hangi sınıftasın?|Which class are you in?|¿En qué clase estás?|何組ですか。
B sınıfındayım. Ya sen?|I'm in class B. And you?|Estoy en la clase B. ¿Y tú?|B組です。あなたは？
Ben de! Yanımda yer var.|Me too! There's a seat next to me.|¡Yo también! Hay un sitio a mi lado.|私もです。隣が空いていますよ。
Teşekkürler. Kitabım henüz yok.|Thanks. I don't have my book yet.|Gracias. Todavía no tengo el libro.|ありがとう。まだ本がありません。
Bugün benimkini paylaşabiliriz.|We can share mine today.|Hoy podemos compartir el mío.|今日は私の本を一緒に見ましょう。
Harika. Hadi içeri girelim.|Great. Let's go inside.|Genial. Vamos a entrar.|いいですね。中に入りましょう。

What would you like to drink?
A coffee, please.
Would you like milk?
Yes, please.
Başka bir şey ister misiniz?|Anything else?|¿Algo más?|ほかに何かいかがですか。
Elmalı turta var mı?|Do you have apple pie?|¿Tiene tarta de manzana?|アップルパイはありますか。
Son bir dilim kaldı.|We have one slice left.|Nos queda una porción.|あと一切れあります。
Onu da alayım.|I'll take that too.|Me la llevo también.|それもください。
Burada mı yiyeceksiniz?|Will you eat here?|¿Va a comer aquí?|店内で召し上がりますか。
Evet. Pencere kenarına oturabilir miyim?|Yes. Can I sit by the window?|Sí. ¿Puedo sentarme junto a la ventana?|はい。窓のそばに座ってもいいですか。
Tabii, kahveyi masanıza getiririm.|Sure, I'll bring the coffee to your table.|Claro, le llevo el café a la mesa.|はい、テーブルまでコーヒーをお持ちします。
Teşekkürler, acelem yok.|Thanks, I'm in no hurry.|Gracias, no tengo prisa.|ありがとう。急いでいません。

Where is the station?
It's in front of the park.
Is it far from here?
No, it's a five-minute walk.
Bu köprüyü geçeyim mi?|Should I cross this bridge?|¿Cruzo este puente?|この橋を渡りますか。
Evet, sonra sağa dönün.|Yes, then turn right.|Sí, luego gire a la derecha.|はい、それから右に曲がってください。
Kırmızı binanın yanında mı?|Next to the red building?|¿Al lado del edificio rojo?|赤い建物の隣ですか。
Evet, orada bir fırın var.|Yes, there's a bakery there.|Sí, allí hay una panadería.|はい、そこにパン屋があります。
Otobüs durağı da orada mı?|Is the bus stop there too?|¿La parada de autobús también está allí?|バス停もそこにありますか。
Hayır, durağı geçen ay taşıdılar.|No, they moved it last month.|No, la cambiaron de sitio el mes pasado.|いいえ、先月移動しました。
Haritada gösterebilir misiniz?|Can you show me on the map?|¿Me lo puede enseñar en el mapa?|地図で教えてもらえますか。
Tabii, şu mavi nokta.|Sure, it's this blue dot.|Claro, es este punto azul.|はい、この青い点です。

What time is it?
It's eight.
What time does class start?
It starts at nine.
Kahvaltı için vaktimiz var mı?|Do we have time for breakfast?|¿Tenemos tiempo para desayunar?|朝ご飯を食べる時間はありますか。
Evet, yarım saatimiz var.|Yes, we have half an hour.|Sí, tenemos media hora.|はい、三十分あります。
Yakında açık bir yer var mı?|Is there a place open nearby?|¿Hay algún sitio abierto cerca?|近くに開いている店はありますか。
Köşedeki kafe yedide açılıyor.|The corner café opens at seven.|La cafetería de la esquina abre a las siete.|角のカフェは七時に開きます。
Orada buluşalım.|Let's meet there.|Nos vemos allí.|そこで会いましょう。
Tamam, kitabımı alıp geliyorum.|Okay, I'll get my book and come over.|Vale, voy a buscar mi libro y vuelvo.|わかりました。本を取ってきます。
Defterini de unutma.|Don't forget your notebook either.|No olvides tu cuaderno tampoco.|ノートも忘れないでね。
Çantamda zaten.|It's already in my bag.|Ya está en mi mochila.|もうかばんに入っています。

How much is this bag?
It's twenty euros.
Can I pay by card?
Yes, of course.
Aynı modelin kırmızısı var mı?|Do you have the same model in red?|¿Tiene el mismo modelo en rojo?|同じ形で赤いのはありますか。
Bir tane var ama biraz daha küçük.|We have one, but it's a little smaller.|Tenemos uno, pero es un poco más pequeño.|一つありますが、少し小さいです。
İkisini yan yana görebilir miyim?|Can I see them side by side?|¿Puedo ver los dos juntos?|二つ並べて見てもいいですか。
Buyurun. Kırmızı olan daha hafif.|Here you go. The red one is lighter.|Aquí tiene. El rojo pesa menos.|どうぞ。赤いほうが軽いです。
O zaman kırmızıyı alayım.|I'll take the red one, then.|Entonces me llevo el rojo.|じゃあ、赤いほうにします。
Hediye mi?|Is it a gift?|¿Es para regalo?|プレゼントですか。
Evet, ablam için.|Yes, it's for my older sister.|Sí, es para mi hermana mayor.|はい、姉のためです。
Size bir hediye paketi hazırlayayım.|I'll wrap it for you.|Se lo envuelvo para regalo.|プレゼント用に包みますね。

Where do you live?
I live in Ankara.
Do you have a pet?
I have two cats.
İsimleri ne?|What are their names?|¿Cómo se llaman?|名前は何ですか。
Biri Luna, diğeri Momo.|One is Luna and the other is Momo.|Uno se llama Luna y el otro Momo.|一匹はルナで、もう一匹はモモです。
Balkona çıkıyorlar mı?|Do they go out on the balcony?|¿Salen al balcón?|ベランダに出ますか。
Hayır, pencerenin yanında uyuyorlar.|No, they sleep by the window.|No, duermen junto a la ventana.|いいえ、窓のそばで寝ます。
Benim de bir köpeğim var.|I have a dog too.|Yo también tengo un perro.|私も犬を飼っています。
Sabahları havlayan o mu?|Is that the one that barks in the morning?|¿Es el que ladra por la mañana?|朝ほえるのはその犬ですか。
Evet, postacıyı çok seviyor.|Yes, he loves the mail carrier.|Sí, le encanta el cartero.|はい、郵便屋さんが大好きです。
Bir gün onu da tanımak isterim.|I'd love to meet him one day.|Me gustaría conocerlo algún día.|いつか会いたいです。

Are you free on Saturday?
Yes, in the afternoon.
Shall we go to the movies?
Sure, let's meet at three.
Hangi filmi görmek istersin?|Which film would you like to see?|¿Qué película quieres ver?|どの映画が見たいですか。
Yeni komediye ne dersin?|How about the new comedy?|¿Qué tal la comedia nueva?|新しいコメディーはどうですか。
Fragmanını izledim, çok eğlenceli.|I saw the trailer. It's really funny.|Vi el tráiler. Es muy divertido.|予告を見ました。とても面白いです。
Biletleri şimdi alalım mı?|Should we buy the tickets now?|¿Compramos las entradas ahora?|今チケットを買いましょうか。
Evet, sadece iki yer kalmış.|Yes, there are only two seats left.|Sí, solo quedan dos asientos.|はい、あと二席しかありません。
Nerede oturacağız?|Where will we sit?|¿Dónde vamos a sentarnos?|どこに座りますか。
En arka sırada, tam ortada.|In the back row, right in the middle.|En la última fila, justo en el centro.|一番後ろの列の真ん中です。
Harika. Patlamış mısır benden.|Great. The popcorn is on me.|Genial. Yo invito a las palomitas.|いいですね。ポップコーンは私がおごります。

What did you do yesterday?
I went to the museum.
Did you take any pictures?
No, I didn't.
İçeride fotoğraf çekmek yasak mıydı?|Was photography forbidden inside?|¿Estaba prohibido hacer fotos dentro?|中では撮影禁止でしたか。
Hayır, telefonumu evde unuttum.|No, I left my phone at home.|No, me dejé el móvil en casa.|いいえ、家に携帯を忘れました。
En çok neyi beğendin?|What did you like best?|¿Qué te gustó más?|何が一番よかったですか。
Eski şehrin küçük bir maketi vardı.|There was a small model of the old city.|Había una maqueta pequeña de la ciudad antigua.|昔の町の小さな模型がありました。
Bizim sokağı bulabildin mi?|Could you find our street?|¿Encontraste nuestra calle?|私たちの通りは見つかりましたか。
Evet, evimizin yerinde bir okul varmış.|Yes, there used to be a school where our house is.|Sí, antes había una escuela donde está nuestra casa.|はい、うちの場所には昔学校がありました。
Bunu büyükanneme sormalıyız.|We should ask my grandmother about that.|Deberíamos preguntárselo a mi abuela.|祖母に聞いてみましょう。
Belki orada okumuştur.|Maybe she studied there.|Quizás estudió allí.|そこで勉強したかもしれません。

What's wrong?
I have a headache.
Since when?
Since this morning.
Bugün çok çalıştın mı?|Have you worked a lot today?|¿Has trabajado mucho hoy?|今日はたくさん働きましたか。
Sabah altıdan beri bilgisayar başındayım.|I've been at the computer since six.|Estoy delante del ordenador desde las seis.|朝六時からずっとパソコンの前にいます。
İstersen toplantıyı yarına alabiliriz.|We can move the meeting to tomorrow if you want.|Podemos cambiar la reunión a mañana si quieres.|よかったら会議を明日に変えましょうか。
Olur, teşekkürler. Müdüre kim söyleyecek?|Yes, thanks. Who will tell the manager?|Sí, gracias. ¿Quién se lo dice al jefe?|お願いします。だれが部長に伝えますか。
Ben söylerim. Çantan nerede?|I'll tell her. Where's your bag?|Se lo digo yo. ¿Dónde está tu bolso?|私が伝えます。かばんはどこですか。
Masamın altında.|It's under my desk.|Está debajo de mi escritorio.|机の下です。
Taksi çağırmamı ister misin?|Would you like me to call a taxi?|¿Quieres que llame a un taxi?|タクシーを呼びましょうか。
Gerek yok, kardeşim beni almaya geliyor.|No need. My brother is coming to pick me up.|No hace falta. Mi hermano viene a recogerme.|大丈夫です。弟が迎えに来ます。

What are you doing now?
I'm writing a report.
Can I help?
Thanks, please read this.
Bu sayılar geçen aya mı ait?|Are these figures from last month?|¿Son del mes pasado estas cifras?|この数字は先月のものですか。
Evet, bu ayın sonuçları henüz gelmedi.|Yes, this month's results aren't in yet.|Sí, todavía no han llegado los resultados de este mes.|はい、今月の結果はまだ出ていません。
O zaman buraya tarihi ekleyelim.|Then let's add the date here.|Entonces vamos a añadir la fecha aquí.|じゃあ、ここに日付を入れましょう。
İyi fikir. Grafiği de değiştireyim mi?|Good idea. Should I change the chart too?|Buena idea. ¿Cambio también el gráfico?|いいですね。グラフも変えましょうか。
Hayır, grafik çok anlaşılır.|No, the chart is very clear.|No, el gráfico está muy claro.|いいえ、グラフはとても分かりやすいです。
Peki, dosyayı şimdi göndereyim mi?|Okay, shall I send the file now?|Vale, ¿envío el archivo ahora?|では、今ファイルを送りましょうか。
Önce bir kopya kaydet.|Save a copy first.|Guarda una copia primero.|まずコピーを保存してください。
Tamam, kopyayı da sana iletirim.|Okay, I'll send you the copy too.|Vale, te mando también la copia.|わかりました。コピーも送りますね。

What's the weather like today?
It's colder than yesterday.
Is it raining?
No, it's snowing.
Yollar açık mı?|Are the roads open?|¿Están abiertas las carreteras?|道は通れますか。
Ana yol açık ama otobüsler geç geliyor.|The main road is open, but buses are running late.|La carretera principal está abierta, pero los autobuses llegan tarde.|大通りは通れますが、バスが遅れています。
Buradan istasyona yürüyebilir miyim?|Can I walk to the station from here?|¿Puedo ir andando a la estación desde aquí?|ここから駅まで歩いて行けますか。
Evet ama bugün yarım saat sürer.|Yes, but it'll take half an hour today.|Sí, pero hoy tardarás media hora.|はい、でも今日は三十分かかります。
O zaman daha erken çıkacağım.|Then I'll leave earlier.|Entonces saldré más temprano.|それなら、早く出ます。
Eldivenlerini aldın mı?|Did you bring your gloves?|¿Has traído los guantes?|手袋を持ってきましたか。
Hayır, onları otelde bıraktım.|No, I left them at the hotel.|No, los dejé en el hotel.|いいえ、ホテルに置いてきました。
Benimkileri al, bugün dışarı çıkmayacağım.|Take mine. I'm staying in today.|Llévate los míos. Hoy no voy a salir.|私のを使ってください。今日は出かけません。

Can you help me?
Of course, what happened?
I've lost my passport.
Let's look for it together.
En son nerede gördünüz?|Where did you last see it?|¿Dónde lo vio por última vez?|最後にどこで見ましたか。
Bilet alırken elimdeydi.|I had it in my hand when I bought my ticket.|Lo tenía en la mano cuando compré el billete.|切符を買った時、手に持っていました。
Sonra kafeye gittiniz mi?|Did you go to the café after that?|¿Fue a la cafetería después?|その後、カフェに行きましたか。
Evet, kapının yanına oturdum.|Yes, I sat near the door.|Sí, me senté junto a la puerta.|はい、ドアのそばに座りました。
Kafeyi aradım. Bir pasaport bulmuşlar.|I called the café. They found a passport.|He llamado a la cafetería. Han encontrado un pasaporte.|カフェに電話しました。パスポートが一つ見つかりました。
İçinde mavi bir kart var mı?|Is there a blue card inside?|¿Hay una tarjeta azul dentro?|中に青いカードがありますか。
Evet, gidip birlikte kontrol edelim.|Yes, let's go and check together.|Sí, vamos a comprobarlo juntos.|はい、一緒に確認しに行きましょう。
Çok teşekkür ederim, ne kadar rahatladım!|Thank you so much. What a relief!|Muchas gracias. ¡Qué alivio!|本当にありがとうございます。安心しました。`;
const lists={en:[],es:[],ja:[]};
text.split('\n\n').forEach((s,i)=>{
 const [name,a,b]=names[i];
 for(let [l,k] of [['en',1],['es',2],['ja',3]]){
 const lines=pairs(s).map((r,j)=>{if(j>3)return [r[k],r[0]];let c=courses.bank('ja')[i*12+j+8];return [l==='en'?r[0]:c[l],c.tr]});
 lists[l].push({name,a,b,lines})
 }
});
dialogs.push(...lists.en);
return lists
})();
