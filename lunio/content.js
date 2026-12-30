const types=['Kelime','Phrasal verb','Sosyal medya','Cümle'];
const pairs=s=>s.trim().split('\n').map(r=>r.split('|'));
const seeds=[
pairs(`barely|zar zor|I barely recognized him.|Onu zar zor tanıdım.
apparently|görünüşe göre|Apparently, nobody knows what happened.|Görünüşe göre kimse ne olduğunu bilmiyor.
struggle|zorlanmak|I struggle to speak English in meetings.|Toplantılarda İngilizce konuşmakta zorlanıyorum.
pretend|mış gibi yapmak|Don't pretend to understand everything.|Her şeyi anlıyormuş gibi yapma.
unless|olmadıkça|We won't leave unless you call.|Sen aramadıkça ayrılmayacağız.
worth|değer|Is it worth the wait?|Beklemeye değer mi?
despite|rağmen|We played despite the rain.|Yağmura rağmen oynadık.
whether|olup olmadığı|I wonder whether he's busy.|Meşgul olup olmadığını merak ediyorum.
assume|varsaymak|I assume you know the answer.|Cevabı bildiğini varsayıyorum.
manage|başarmak|I managed to finish on time.|Zamanında bitirmeyi başardım.
solution|çözüm|We need a solution.|Bir çözüme ihtiyacımız var.
hardly|neredeyse hiç|I hardly slept last night.|Dün gece neredeyse hiç uyumadım.
instead|onun yerine|Let's walk instead.|Onun yerine yürüyelim.
eventually|sonunda|We eventually found a way out.|Sonunda bir çıkış yolu bulduk.
notice|fark etmek|Did you notice the sign?|Tabelayı fark ettin mi?
avoid|kaçınmak|Try to avoid making the same mistake.|Aynı hatayı yapmaktan kaçınmaya çalış.
improve|geliştirmek|How can I improve my aim?|Nişan almamı nasıl geliştirebilirim?
although|her ne kadar|Although I was tired, I stayed.|Yorgun olmama rağmen kaldım.
likely|muhtemel|It is likely to rain.|Yağmur yağması muhtemel.
afford|gücü yetmek|I can't afford a new phone.|Yeni bir telefon almaya gücüm yetmez.
realize|farkına varmak|I didn't realize it was late.|Geç olduğunu fark etmedim.
reliable|güvenilir|We need a reliable guide.|Güvenilir bir rehbere ihtiyacımız var.
guess|tahmin etmek|Can you guess the ending?|Sonunu tahmin edebilir misin?
somehow|bir şekilde|Somehow I solved the problem.|Bir şekilde sorunu çözdüm.`),
pairs(`figure out|çözmek, anlamak|We need to figure out what went wrong.|Neyin ters gittiğini bulmamız gerekiyor.
come across|tesadüfen rastlamak|I came across your profile on Instagram.|Instagram'da profiline denk geldim.
put up with|katlanmak|I can't put up with this noise anymore.|Artık bu gürültüye katlanamıyorum.
look up|araştırıp bulmak|I look up words I don't know.|Bilmediğim kelimelerin anlamına bakarım.
give up|vazgeçmek|Don't give up on your team.|Takımından vazgeçme.
run out of|tüketmek, bitirmek|We ran out of time.|Zamanımız tükendi.
turn down|geri çevirmek|Why did you turn down the offer?|Teklifi neden geri çevirdin?
come up with|bulmak, ortaya atmak|She came up with a better idea.|Daha iyi bir fikir ortaya attı.
pick up|gidip almak|I'll pick you up at six.|Seni altıda alacağım.
get along with|iyi anlaşmak|I get along with my neighbors.|Komşularımla iyi anlaşırım.
show up|çıkagelmek|He didn't show up yesterday.|Dün gelmedi.
put off|ertelemek|Let's put off the meeting.|Toplantıyı erteleyelim.
find out|öğrenmek|Let's find out who won.|Kimin kazandığını öğrenelim.
calm down|sakinleşmek|Take a breath and calm down.|Nefes al ve sakinleş.
hang out|vakit geçirmek|We often hang out after work.|İşten sonra sık sık takılırız.
look forward to|dört gözle beklemek|I look forward to seeing you.|Seni görmeyi dört gözle bekliyorum.`),
pairs(`low-key|hafiften, çaktırmadan|I'm low-key excited.|İçten içe heyecanlıyım.
no cap|gerçekten, yalan yok|That was the best game ever, no cap.|Yalan yok, bu şimdiye kadarki en iyi oyundu.
DM|özel mesaj|Send me a DM.|Bana özel mesaj at.
relatable|kendinden bir şey bulduğun|This video is so relatable.|Bu videoda kendimi buldum.
ghost|mesajlara aniden dönmeyi bırakmak|Please don't ghost me.|Lütfen bir anda yazmayı kesme.
my bad|benim hatam|My bad, I sent the wrong link.|Benim hatam, yanlış bağlantıyı gönderdim.
POV|bakış açısı|POV: You missed the last bus.|Senin gözünden, son otobüsü kaçırdın.
go viral|hızla yayılmak|Could this clip go viral?|Bu klip hızla yayılabilir mi?
IMO|bence|IMO, the second one is better.|Bence ikincisi daha iyi.
spill the tea|dedikoduyu anlatmak|Come on, spill the tea!|Hadi, anlat bakalım!
left on read|görüldüde bırakılmış|I got left on read again.|Yine görüldüde kaldım.
vibe|hava, his|I love the vibe here.|Buranın havasına bayıldım.`),
pairs(`I don't feel like working right now.|Şu an çalışmak içimden gelmiyor.
As far as I know, he is busy.|Bildiğim kadarıyla meşgul.
I hardly slept last night.|Dün gece neredeyse hiç uyumadım.
We need a solution.|Bir çözüme ihtiyacımız var.
I struggle to speak English.|İngilizce konuşmakta zorlanıyorum.
What matters is how you solve the problem.|Önemli olan sorunu nasıl çözdüğün.
You don't have to understand every word.|Her kelimeyi anlamak zorunda değilsin.
I barely finished on time.|Zamanında zar zor bitirdim.`)];
// Segments are stored in English order and numbered in natural Turkish order.
const analyses=[
['Although I was tired,|Yorgun olmama rağmen|Although + tam cümle bir karşıtlık kurar.|1','I managed|başardım|Ana özne ve yüklem burada. Manage to, zor bir işi başarmaktır.|4','to finish the project|projeyi bitirmeyi|Neyi başardım? To + fiil, eylemi tamamlar.|3','before the sun came up.|güneş doğmadan|Before ile gelen zaman bilgisi Türkçede fiilin önüne gelir.|2'],
['The woman|kadın|Ana özne. Önce kimden söz edildiğini bul.|2','who showed me the way|Bana yolu gösteren|Who ile başlayan yan cümle kadını niteler. Türkçede ismin önüne taşınır.|1','had already left|çoktan gitmişti|Past perfect daha önce gerçekleşen eylemi işaretler.|4','by the time I returned.|ben döndüğümde|İki olayı zamana göre sırala.|3'],
['If we run out of time,|Zamanımız tükenirse|If koşul kurar. Run out of bir bütün.|1','we will have to|zorunda kalacağız|Will have to gelecekte bir zorunluluk bildirir.|4','put off the meeting|toplantıyı ertelemek|Put off sözcüklerini birlikte çevir.|3','until next week.|gelecek haftaya kadar|Until bir sınır gösterir.|2'],
['I barely understood|zar zor anladım|Barely olumlu cümlede bile neredeyse olumsuz bir anlam taşır.|3','what the guide was saying|rehberin ne söylediğini|What burada bir soru başlatmaz, nesne kurar.|2','because the street was so noisy.|Sokak çok gürültülü olduğu için|Sebebi Türkçede başa al.|1'],
['Despite the rain,|Yağmura rağmen|Despite ardından isim alır. Although ardından cümle alır.|1','the players decided|oyuncular|Ana özneyi bul. Kararı kim verdi?|2','to keep practicing|antrenmana devam etmeye karar verdi|Keep + ing süreklilik taşır.|4','until the lights went out.|ışıklar sönene kadar|Go out burada sönmek anlamında.|3'],
['What matters most|En önemli şey|Tüm bu parça özne olarak çalışır.|1','is how you react|nasıl tepki verdiğindir|Is iki parçayı bağlar. How yöntem bildirir.|3','when things go wrong.|işler ters gittiğinde|When zaman bildirir. Go wrong kalıptır.|2'],
['I wonder|merak ediyorum|Ana fiili sona sakla.|3','whether the app|Uygulamanın|Whether bir belirsizlik başlatır.|1','will still work without a connection.|bağlantı olmadan hâlâ çalışıp çalışmayacağını|Whether ... will yapısını ikilemeyle çevir.|2'],
['Unless you tell me|bana söylemediğin sürece|Unless tek başına olumsuz koşul ifade eder.|2','what happened yesterday,|Dün ne olduğunu|Tell fiilinin nesnesidir.|1','I cannot figure out|anlayamam|Cannot olumsuz yeterlilik. Figure out çözmek demektir.|4','why she left.|neden gittiğini|Why burada dolaylı soru oluşturur.|3'],
['By the time we reached the station,|Biz istasyona vardığımızda|Geçmişte bir referans noktası kur.|1','the last train|son tren|Özne bu isim grubudur.|2','had already disappeared|çoktan kaybolmuştu|Varmadan önce kaybolduğunu had gösterir.|4','into the fog.|sisin içinde|Into yönelme bildirir, Türkçede doğal karşılığını seç.|3'],
['Even though I struggle|zorlanmama rağmen|Even though güçlü bir zıtlık kurar.|2','to speak in public,|Topluluk önünde konuşmakta|Struggle to + fiil yapısına dikkat et.|1','I look forward to|dört gözle bekliyorum|Buradaki to bir edat, sonrasında ing gelir.|4','sharing my ideas tomorrow.|yarın fikirlerimi paylaşmayı|Sharing isim gibi kullanılan eylemdir.|3']
].map(a=>a.map(i=>i.split('|')));
const dialogs=[
['Kapalıçarşı’da','Turist','Esnaf',`How much is this blue scarf?|Bu mavi atkı ne kadar?
It's twenty euros, and it's handmade.|Yirmi avro ve el yapımı.
Do you have it in green?|Yeşili var mı?
Let me check the shelf behind me.|Arkamdaki rafa bakayım.
Can I pay by card?|Kartla ödeyebilir miyim?
Of course. Would you like a bag?|Elbette. Poşet ister misiniz?`],
['İngilizce dersinde','Öğrenci','Öğretmen',`I struggle to remember new words.|Yeni kelimeleri hatırlamakta zorlanıyorum.
Try using each word in a sentence.|Her kelimeyi bir cümlede kullanmayı dene.
What if I make a mistake?|Ya hata yaparsam?
That's fine. We can fix it together.|Sorun değil. Birlikte düzeltebiliriz.
Could you give me an example?|Bana bir örnek verebilir misiniz?
Sure. I barely slept last night.|Tabii. Dün gece zar zor uyudum.`],
['Yol tarifi','Gezgin','Şehir sakini',`Excuse me, how do I get to the museum?|Affedersiniz, müzeye nasıl gidebilirim?
Go straight and turn left at the bank.|Düz gidin ve bankadan sola dönün.
Is it within walking distance?|Yürüme mesafesinde mi?
Yes, it takes about ten minutes.|Evet, yaklaşık on dakika sürer.
What time does it close?|Saat kaçta kapanıyor?
As far as I know, it closes at six.|Bildiğim kadarıyla altıda kapanıyor.`],
['Yazılım ekibi','Takım lideri','Geliştirici',`Did you figure out what went wrong?|Neyin ters gittiğini buldun mu?
The app ran out of memory.|Uygulamanın belleği tükendi.
Can we fix it before lunch?|Öğle yemeğinden önce düzeltebilir miyiz?
I need an hour to test my solution.|Çözümümü test etmek için bir saate ihtiyacım var.
Should we put off the release?|Sürümü erteleyelim mi?
Yes, let's wait until tomorrow.|Evet, yarına kadar bekleyelim.`],
['Kahve molası','Barista','Müşteri',`What can I get you today?|Bugün size ne verebilirim?
I'd like a small coffee, please.|Küçük bir kahve rica ediyorum.
Would you like some milk?|Biraz süt ister misiniz?
Do you have oat milk?|Yulaf sütünüz var mı?
Yes. Is that for here or to go?|Evet. Burada mı içeceksiniz, paket mi?
To go, please. I'm running late.|Paket olsun lütfen. Geç kalıyorum.`],
['Orta koridorda','Ormancı','Orta koridor',`Can you hold the lane for a minute?|Koridoru bir dakika tutabilir misin?
I need help near the tower.|Kulenin yanında yardıma ihtiyacım var.
Wait until I cross the river.|Nehri geçene kadar bekle.
Their team is hiding in the bushes.|Takımları çalılarda saklanıyor.
Fall back and save your shield!|Geri çekil ve kalkanını sakla!
Good call. Let's fight together.|İyi karar. Birlikte savaşalım.`],
['Otele giriş','Resepsiyon görevlisi','Misafir',`Welcome! Do you have a reservation?|Hoş geldiniz! Rezervasyonunuz var mı?
Yes, I booked a room for two nights.|Evet, iki gecelik bir oda ayırttım.
May I see your passport?|Pasaportunuzu görebilir miyim?
Here you are. Is breakfast included?|Buyurun. Kahvaltı dahil mi?
Yes, we serve it until ten.|Evet, ona kadar servis ediyoruz.
Great. Could I have a quiet room?|Harika. Sessiz bir oda alabilir miyim?`],
['Sosyal medya','Takipçi','İçerik üreticisi',`I came across your profile yesterday.|Dün profiline denk geldim.
Thanks for checking out my videos!|Videolarıma göz attığın için teşekkürler!
Your last post was so relatable.|Son paylaşımında kendimi buldum.
I'm glad you liked it.|Beğenmene sevindim.
Can I share it with my friends?|Arkadaşlarımla paylaşabilir miyim?
Sure, just tag me in your story.|Tabii, hikâyende beni etiketle yeter.`],
['Tren istasyonunda','Yolcu','Gişe görevlisi',`When is the next train to York?|York'a bir sonraki tren ne zaman?
It leaves in fifteen minutes.|On beş dakika içinde kalkıyor.
Can I get a return ticket?|Gidiş dönüş bileti alabilir miyim?
What day are you coming back?|Hangi gün dönüyorsunuz?
I'll be back on Sunday evening.|Pazar akşamı döneceğim.
Here's your ticket. Platform five.|İşte biletiniz. Beşinci peron.`],
['Hafta sonu planı','Alex','Mia',`Do you want to hang out tonight?|Bu gece takılmak ister misin?
I don't feel like going out.|Dışarı çıkmak içimden gelmiyor.
How about a game instead?|Onun yerine bir oyuna ne dersin?
Sounds great. I'll be online at nine.|Kulağa harika geliyor. Dokuzda çevrim içi olacağım.
Should I invite the others?|Diğerlerini davet edeyim mi?
Yes, we need two more players.|Evet, iki oyuncuya daha ihtiyacımız var.`]
].map(([name,a,b,s])=>({name,a,b,lines:pairs(s)}));
const plots=[
['The Last Ferry','Son vapur',`As the last ferry left the island, a phone rang in my empty cabin.|Son vapur adadan ayrılırken boş kabinimde bir telefon çaldı.
A familiar voice asked me to open the notebook under my seat.|Tanıdık bir ses koltuğumun altındaki defteri açmamı istedi.
Someone had circled a line in green ink.|Birisi bir satırı yeşil mürekkeple daire içine almıştı.
@
I turned the page and found a second clue.|Sayfayı çevirdim ve ikinci bir ipucu buldum.
@
On the back, I recognized my father's handwriting.|Arkasında babamın el yazısını tanıdım.
@
He had promised to teach me English on this very trip.|Tam bu yolculukta bana İngilizce öğreteceğine söz vermişti.
When I reached the deck, he was waiting with a pen and two cups of tea.|Güverteye vardığımda elinde bir kalem ve iki bardak çayla beni bekliyordu.`],
['The Silent Tower','Sessiz kule',`Our team had one tower left and no time to lose.|Takımımızın tek kulesi kalmıştı ve kaybedecek vaktimiz yoktu.
The gate would only open if we read three lost messages aloud.|Kapı ancak kayıp üç mesajı yüksek sesle okursak açılacaktı.
Our scout found the first message on a shield.|Gözcümüz ilk mesajı bir kalkanın üzerinde buldu.
@
A blue spark lit up the river.|Mavi bir kıvılcım nehri aydınlattı.
@
The second spark revealed a scroll under a stone.|İkinci kıvılcım bir taşın altındaki parşömeni ortaya çıkardı.
@
With the last word, the tower woke up and a bridge appeared.|Son kelimeyle kule uyandı ve bir köprü belirdi.
We crossed it together before the other team could react.|Diğer takım tepki veremeden köprüyü birlikte geçtik.`],
['The Midnight Studio','Gece yarısı stüdyosu',`At midnight, a tiny radio station invited me to host a show.|Gece yarısı küçük bir radyo istasyonu beni program sunmaya davet etti.
My job was to read the notes that listeners sent in.|İşim dinleyicilerin gönderdiği notları okumaktı.
A baker sent the first one.|İlkini bir fırıncı gönderdi.
@
Then a bus driver called and asked me to read his note twice.|Sonra bir otobüs şoförü arayıp notunu iki kez okumamı istedi.
@
The final note arrived from a hospital across town.|Son not şehrin öbür ucundaki bir hastaneden geldi.
@
At dawn, I learned that all three listeners were in the same English class.|Şafakta üç dinleyicinin de aynı İngilizce sınıfında olduğunu öğrendim.
They had just finished their first live listening test.|İlk canlı dinleme sınavlarını henüz bitirmişlerdi.`],
['A Café Without Prices','Fiyatsız kafe',`A small café in London had no prices on the menu.|Londra'daki küçük bir kafenin menüsünde fiyatlar yoktu.
Instead, you had to share a little English to pay for your order.|Bunun yerine siparişini ödemek için biraz İngilizce paylaşman gerekiyordu.
I wrote my first line on a napkin.|İlk satırımı bir peçeteye yazdım.
@
A stranger at the next table added another line.|Yan masadaki bir yabancı bir satır daha ekledi.
@
The waiter smiled and showed us his favorite entry.|Garson gülümsedi ve bize en sevdiği girdiyi gösterdi.
@
We spent the rest of the afternoon talking about those lines.|Öğleden sonranın kalanını bu satırlar hakkında konuşarak geçirdik.
By closing time, the napkin had become a page in the café dictionary.|Kapanış saatinde peçete kafenin sözlüğünde bir sayfa olmuştu.`]
];

// Each chapter has alternative lines. A review card can change the path through it.
const chapters=[
['The Vanishing Tram','Kaybolan tramvay',[
[[0,'I could barely see the old tram through the fog.','Eski tramvayı sisin içinde zar zor görebiliyordum.'],[1,'Apparently, the last tram had left without its driver.','Görünüşe göre son tramvay şoförü olmadan kalkmıştı.'],[6,'Despite the rain, I walked to the old tram stop.','Yağmura rağmen eski tramvay durağına yürüdüm.'],[302,'I hardly slept last night. The sound of a tram kept waking me up.','Dün gece neredeyse hiç uyumadım. Tramvayın sesi beni uyandırıp durdu.']],
[[100,'I tried to figure out why the tram was empty.','Tramvayın neden boş olduğunu anlamaya çalıştım.'],[101,'Inside, I came across a ticket with my name on it.','İçeride üzerinde adım yazan bir bilete rastladım.'],[7,'I wondered whether I was still dreaming.','Hâlâ rüya görüp görmediğimi merak ettim.'],[3,'I tried to pretend that nothing was wrong.','Hiçbir sorun yokmuş gibi yapmaya çalıştım.']],
[[9,'I managed to reach the front just as the doors closed.','Tam kapılar kapanırken ön tarafa ulaşmayı başardım.'],[105,'I was about to run out of time when the doors closed.','Kapılar kapandığında zamanım tükenmek üzereydi.'],[14,'Only then did I notice the camera above the door.','Kapının üzerindeki kamerayı ancak o zaman fark ettim.'],[13,'Eventually, a bright light came on inside the tram.','Sonunda tramvayın içinde parlak bir ışık yandı.']],
[[null,'A voice shouted, “Cut!” I had just walked onto a film set.','Bir ses “Kestik!” diye bağırdı. Meğer bir film setine girmişim.']]]],
['One Last Push','Son hamle',[
[[303,'“We need a solution,” our captain said as the last tower fell.','Son kule düşerken kaptanımız “Bir çözüme ihtiyacımız var,” dedi.'],[205,'“My bad,” I said after losing the tower.','Kuleyi kaybettikten sonra “Benim hatam,” dedim.'],[11,'We could hardly hear each other over the noise of the battle.','Savaşın gürültüsünden birbirimizi neredeyse hiç duyamıyorduk.'],[2,'I struggle to stay calm when my team is losing.','Takımım kaybederken sakin kalmakta zorlanıyorum.']],
[[104,'Our scout refused to give up.','Gözcümüz vazgeçmeyi reddetti.'],[113,'“Take a breath and calm down,” our healer whispered.','Şifacımız “Nefes al ve sakinleş,” diye fısıldadı.'],[107,'Our scout came up with a dangerous plan.','Gözcümüz tehlikeli bir plan ortaya attı.'],[4,'“We cannot win unless we work together,” the captain said.','Kaptan “Birlikte çalışmadıkça kazanamayız,” dedi.']],
[[12,'Instead of fighting, we ran behind their base.','Savaşmak yerine üslerinin arkasına koştuk.'],[23,'Somehow, we slipped past their guards.','Bir şekilde muhafızlarını geçtik.'],[5,'We took a shortcut. It was worth the risk.','Kestirmeden gittik. Riske değerdi.'],[307,'I barely finished on time. My shield broke as I opened the gate.','Zamanında zar zor bitirdim. Kapıyı açtığım anda kalkanım kırıldı.']],
[[null,'One final push won us the match. This time everyone stayed for the victory photo.','Son bir hamle bize maçı kazandırdı. Bu kez herkes zafer fotoğrafı için kaldı.']]]],
['A Seat at the Table','Masada bir yer',[
[[304,'I struggle to speak English. That is why I almost missed the dinner.','İngilizce konuşmakta zorlanıyorum. Bu yüzden akşam yemeğini neredeyse kaçırıyordum.'],[300,'“I don’t feel like working right now.” I closed my laptop and went to dinner.','“Şu an çalışmak içimden gelmiyor.” Bilgisayarımı kapattım ve yemeğe gittim.'],[200,'I was low-key excited about meeting my online friends for dinner.','İnternetteki arkadaşlarımla yemekte buluşacağım için içten içe heyecanlıydım.'],[114,'My online friends wanted to hang out after work.','İnternetteki arkadaşlarım işten sonra takılmak istiyordu.']],
[[110,'I was the first to show up at the café.','Kafeye ilk gelen bendim.'],[103,'I had to look up half the words on the menu.','Menüdeki kelimelerin yarısını sözlükten bulmam gerekti.'],[202,'A DM told me to look for a red table.','Bir özel mesajda kırmızı bir masa aramam söyleniyordu.'],[8,'I assumed everyone at the table spoke perfect English.','Masadaki herkesin kusursuz İngilizce konuştuğunu varsaydım.']],
[[306,'“You don’t have to understand every word,” a friend told me.','Bir arkadaşım bana “Her kelimeyi anlamak zorunda değilsin,” dedi.'],[109,'To my surprise, I got along with everyone.','Şaşırtıcı bir şekilde herkesle iyi anlaştım.'],[20,'I soon realized that everyone was learning, just like me.','Çok geçmeden herkesin tıpkı benim gibi öğrendiğini fark ettim.'],[16,'We agreed to help each other improve.','Birbirimizin gelişmesine yardımcı olmaya karar verdik.']],
[[null,'We made a new rule that night. Every Thursday, we would share a meal and one new expression.','O gece yeni bir kural koyduk. Her perşembe bir yemeği ve bir yeni ifadeyi paylaşacaktık.']]]]
];
