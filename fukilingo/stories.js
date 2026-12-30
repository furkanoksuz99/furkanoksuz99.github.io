// Paragraphs remain paired at sentence level, including the alternate endings.
const libraryStories=[];
function tale(name,trTitle,genre,level,intro,body,question,opts,alternate){
 const parse=s=>s.trim().split('\n\n').map(p=>p.trim().split('\n').map(r=>r.split('|')));
 const blocks=parse(body);
 libraryStories.push({name,trTitle,genre,level,intro,blocks,lines:blocks.flat(),q:question,opts:opts.split('|'),alt:alternate?parse(alternate):null});
}
tale('The Passenger in Seat 12','12 numaralı koltuktaki yolcu','Gizem','B1',
'Bir gece otobüsü, kimsenin oturmadığı bir koltuk ve her cuma aynı saatte alınan bir bilet.',
`For eleven Fridays in a row, somebody bought the last ticket on my bus and never showed up.|Üst üste on bir cuma, birisi otobüsümdeki son bileti aldı ve hiç gelmedi.
It was always seat 12, on the left, just behind the middle door.|Hep sol tarafta, orta kapının hemen arkasındaki 12 numaralı koltuktu.
I knew the seat well because there was a small hole in the blue fabric, exactly the size of a cigarette burn.|Mavi kumaşında tam bir sigara yanığı büyüklüğünde küçük bir delik olduğu için koltuğu iyi tanırdım.
When the bus was empty, I sometimes pushed a finger through the hole and tried to figure out how deep it went.|Otobüs boşken bazen parmağımı deliğe sokup ne kadar derin olduğunu anlamaya çalışırdım.

On the twelfth Friday, the station manager came running across the wet pavement with a woman in a yellow coat.|On ikinci cuma, terminal müdürü sarı paltolu bir kadınla birlikte ıslak kaldırımda koşarak yanıma geldi.
“Her train was cancelled,” he said, breathing hard.|Nefes nefese, “Treni iptal edilmiş,” dedi.
“Can you find her a place?”|“Ona bir yer bulabilir misin?”
It was two minutes past midnight and the owner of seat 12 was, as usual, nowhere to be seen.|Saat gece yarısını iki geçiyordu ve 12 numaralı koltuğun sahibi her zamanki gibi ortalarda yoktu.
I waved her in.|Elimle içeri buyur ettim.

We had barely reached the edge of town when the woman walked up to me, holding something flat against her chest.|Şehrin sınırına daha yeni varmıştık ki kadın göğsüne yassı bir şey bastırarak yanıma geldi.
“Do you know a boy called Leo?” she asked.|“Leo adında bir çocuk tanıyor musunuz?” diye sordu.
I nearly missed the turn.|Az kalsın dönüşü kaçırıyordum.
Leo was my son, and he had not been on my bus since he moved to the coast with his mother two years earlier.|Leo benim oğlumdu ve iki yıl önce annesiyle sahile taşındığından beri otobüsüme binmemişti.

She put a photograph beside my coffee cup.|Kahve fincanımın yanına bir fotoğraf bıraktı.
In the picture, a little boy in a paper crown was sitting on my shoulders, pulling my ears apart.|Fotoğrafta kâğıt taçlı küçük bir çocuk omuzlarımda oturmuş, kulaklarımı iki yana çekiyordu.
On the back, in blue pencil, someone had written a telephone number and a single instruction.|Arkasına birisi mavi kalemle bir telefon numarası ve tek bir talimat yazmıştı.
“Please call when you pass the old water tower.”|“Eski su kulesini geçerken lütfen arayın.”

“Where did you get this?”|“Bunu nereden buldunuz?”
“It was sticking out of a hole in my seat.”|“Koltuğumdaki bir delikten dışarı uzanıyordu.”
I knew the number by heart.|Numarayı ezbere biliyordum.
I also knew that the water tower was six minutes away.|Su kulesine altı dakika kaldığını da biliyordum.

At the next stop, I pulled over, turned off the engine and called my son.|Bir sonraki durakta kenara çektim, motoru kapatıp oğlumu aradım.
He answered before the first ring had finished.|Telefon bir kez bile çalmadan açtı.
“Dad, is the lady still there?”|“Baba, o kadın hâlâ orada mı?”
I looked in the mirror.|Aynaya baktım.
The yellow coat was folded neatly on seat 12.|Sarı palto 12 numaralı koltuğun üzerinde özenle katlanmıştı.
The woman was standing outside, trying to open the luggage door.|Kadın dışarıda bagaj kapağını açmaya çalışıyordu.

“She’s my music teacher,” Leo said.|“O benim müzik öğretmenim,” dedi Leo.
“We’ve been trying to get her on your bus for three months, but her Friday concert always ends too late.”|“Üç aydır onu senin otobüsüne yetiştirmeye çalışıyoruz ama cuma konseri hep çok geç bitiyor.”
Apparently, the cancelled train had finally given her an excuse to leave the concert early.|Anlaşılan iptal edilen tren sonunda ona konserden erken ayrılmak için bir bahane vermişti.
I went outside to help her lift a long black case onto the pavement.|Uzun siyah bir kutuyu kaldırıma indirmesine yardım etmek için dışarı çıktım.

Inside was the old guitar I had sold to pay for Leo’s first year of music lessons.|Kutunun içinde Leo’nun ilk yılki müzik derslerinin ücretini karşılamak için sattığım eski gitar vardı.
My son had recognized the little silver bird scratched into the wood in a photograph on a second-hand website.|Oğlum, ikinci el eşya sitesindeki bir fotoğrafta ahşaba kazınmış küçük gümüş kuşu tanımıştı.
He had spent the whole summer washing dishes to buy it back.|Gitarı geri almak için bütün yaz bulaşık yıkamıştı.

“Why the water tower?” I asked.|“Peki neden su kulesi?” diye sordum.
“Look up,” he said.|“Yukarı bak,” dedi.
Across the road, under the tower, a boy in a paper crown was holding two cups of coffee.|Yolun karşısında, kulenin altında, başında kâğıt bir taç olan bir çocuk iki bardak kahve tutuyordu.
This time he was almost as tall as I was.|Bu sefer neredeyse benim boyuma gelmişti.`,
'How did Leo recognize the guitar?','By a bird carved into the wood|By the color of the case|By a name on the ticket');
tale('Four Seconds of Silence','Dört saniyelik sessizlik','Oyun','B1',
'Final maçında takımın sesi kesiliyor. Yedek oyuncu Ece, rakibin kimsenin fark etmediği bir alışkanlığını biliyor.',
`The first thing Ece did when she sat down at the tournament computer was turn the volume all the way down.|Ece turnuva bilgisayarının başına oturur oturmaz ilk iş sesi sonuna kadar kıstı.
Her coach leaned over the back of her chair and pointed to the headphones.|Koçu sandalyesinin arkasından eğilip kulaklığı işaret etti.
“We paid a lot of money for those.”|“Onlara bir sürü para ödedik.”
“I know,” she said, “but I need to watch their feet.”|“Biliyorum,” dedi, “ama ayaklarını izlemem gerekiyor.”

Until that morning Ece had been the sixth member of a five-person team.|O sabaha kadar Ece beş kişilik bir takımın altıncı üyesiydi.
She carried spare keyboards, ordered dinner and sat behind the players during practice.|Yedek klavyeleri taşır, akşam yemeğini sipariş eder ve antrenmanlarda oyuncuların arkasında otururdu.
Sometimes she went an entire week without touching a mouse.|Bazen bir hafta boyunca fareye elini bile sürmezdi.
Then their captain broke his wrist trying to catch a falling jar of coffee.|Sonra kaptanları düşen bir kahve kavanozunu yakalamaya çalışırken bileğini kırdı.
The jar, he told her from the hospital, was perfectly fine.|Hastaneden arayıp söylediğine göre kavanoz sapasağlamdı.

The final was tied at two games each.|Finalde durum iki iki berabereydi.
One more win would pay for a year of rent in the little room above the bakery where the team practiced.|Bir galibiyet daha takımın antrenman yaptığı fırının üstündeki küçük odanın bir yıllık kirasını karşılayacaktı.
One more loss and the owner would turn it into a kitchen.|Bir yenilgi daha alırlarsa mülk sahibi odayı mutfağa çevirecekti.
He had already measured the windows for a fan.|Havalandırma için pencerelerin ölçüsünü bile almıştı.

On the other side of the stage sat the Wolves, famous for appearing out of nowhere at exactly the wrong moment.|Sahnenin öbür tarafında tam da en kötü anda birdenbire ortaya çıkmalarıyla ünlü Kurtlar oturuyordu.
Their fastest player could disappear into the forest and come out behind you before you noticed that he was gone.|En hızlı oyuncuları, yokluğunu fark etmeden ormanda kaybolup arkandan çıkabiliyordu.
Everybody watched him.|Herkes onu izliyordu.
Ece watched the slowest player instead.|Ece ise en yavaş oyuncuyu izliyordu.

His character was a heavy stone giant with a blue flag on his back.|Karakteri, sırtında mavi bayrak taşıyan ağır bir taş devdi.
Whenever his team was about to attack, the giant took two little steps backwards.|Takımı ne zaman saldırıya geçse dev geriye doğru iki küçük adım atıyordu.
It was the kind of detail you could miss if you were busy trying to stay alive.|Hayatta kalmaya çalışmakla meşgulsen gözden kaçırabileceğin türden bir ayrıntıydı.
From a chair behind five other chairs, however, it was easy to see.|Oysa başka beş sandalyenin arkasındaki bir sandalyeden bunu görmek kolaydı.

With eight minutes left, Ece turned the sound back on.|Sekiz dakika kala Ece sesi yeniden açtı.
Three voices were shouting at once.|Üç kişi birden bağırıyordu.
The Wolves had left their northern gate open, and her teammates wanted to rush through it.|Kurtlar kuzey kapısını açık bırakmıştı ve takım arkadaşları oradan hızla geçmek istiyordu.
At the edge of the screen, a pair of enormous grey feet moved backwards twice.|Ekranın kenarında bir çift kocaman gri ayak iki kez geriye gitti.

“Nobody move,” Ece said.|“Kimse kıpırdamasın,” dedi Ece.
For four seconds there was complete silence in her headphones.|Dört saniye boyunca kulaklığında mutlak bir sessizlik vardı.
Then five enemies jumped out of the trees and threw everything they had at an empty road.|Sonra beş düşman ağaçların arasından fırladı ve ellerinde ne varsa bomboş bir yola savurdu.
By the time their weapons were ready again, Ece was standing inside their gate.|Silahları tekrar hazır olduğunda Ece kapılarının iç tarafında duruyordu.

Nobody remembers who destroyed the last tower.|Son kuleyi kimin yıktığını kimse hatırlamıyor.
In the photographs, all five players are looking at each other instead of the screen.|Fotoğraflarda beş oyuncu da ekran yerine birbirine bakıyor.
The following Monday, six new chairs arrived at the room above the bakery.|Ertesi pazartesi fırının üstündeki odaya altı yeni sandalye geldi.
When Ece arrived for practice, someone had put them all in a single row.|Ece antrenmana geldiğinde biri hepsini tek sıra hâlinde dizmişti.`,
'Why did the two steps matter?','They warned Ece of an attack.|They meant the game was over.|They opened the gate.');
tale('A Table for Yesterday','Dün için bir masa','Fantastik','B2',
'Bu lokantada menü yok. Garsona bir tarih söylüyorsun ve o gün yediğin yemek geliyor.',
`The restaurant had six tables, no windows and a handwritten sign asking customers to leave their watches at the door.|Lokantada altı masa vardı, hiç pencere yoktu ve el yazısıyla yazılmış bir tabela müşterilerden saatlerini kapıda bırakmalarını istiyordu.
When I asked the waiter for a menu, he handed me a pencil and a small square of paper.|Garsondan menü istediğimde bana bir kalem ve kare şeklinde küçük bir kâğıt uzattı.
“Just the date,” he said.|“Yalnızca tarih,” dedi.
“We’ll take care of the rest.”|“Gerisini biz hallederiz.”

At the next table a woman in a business suit was eating a slice of birthday cake with a plastic fork.|Yan masada takım elbiseli bir kadın plastik bir çatalla bir dilim doğum günü pastası yiyordu.
A man across the room had an orange, a packet of salt and half a boiled egg in front of him.|Salonun öteki ucundaki adamın önünde bir portakal, bir paket tuz ve yarım haşlanmış yumurta vardı.
He was crying so quietly that I only noticed when he took off his glasses to dry them.|Öyle sessiz ağlıyordu ki ancak gözlüğünü çıkarıp sildiğinde fark ettim.

I wrote down the seventeenth of June, 2004.|Kâğıda 17 Haziran 2004 yazdım.
It was the last evening my sister and I had spent together before our family sold the house by the sea.|Ailemiz deniz kenarındaki evi satmadan önce ablamla birlikte geçirdiğimiz son akşamdı.
For years we had argued about what our mother had cooked that night.|Yıllarca annemizin o akşam ne pişirdiğini tartışmıştık.
I remembered fish with lemon and a bowl of green olives.|Ben limonlu balık ve bir kâse yeşil zeytin hatırlıyordum.
My sister insisted that there had been no dinner at all.|Ablam ise o akşam hiç yemek yenmediğinde ısrar ediyordu.

The waiter returned with a single piece of dry toast, burnt almost black around the edges.|Garson kenarları neredeyse kömür gibi yanmış tek bir kuru kızarmış ekmek dilimiyle döndü.
“Are you sure about the year?” I asked.|“Yıldan emin misiniz?” diye sordum.
He turned the paper over so that I could read my own handwriting.|Kendi el yazımı okuyabileyim diye kâğıdı çevirdi.
Then he placed a second chair opposite mine and went back to the kitchen.|Sonra karşıma ikinci bir sandalye koyup mutfağa döndü.

The first bite tasted of smoke and something sweet.|İlk lokmada ağzıma duman ve tatlı bir şeyin tadı geldi.
Suddenly I could feel the cold kitchen floor under my bare feet.|Birden çıplak ayaklarımın altında mutfağın soğuk zeminini hissettim.
I was nine again, sitting on the counter while two men carried the fridge out through the back door.|Yine dokuz yaşındaydım, iki adam buzdolabını arka kapıdan dışarı taşırken tezgâhın üzerinde oturuyordum.
My sister was trying to make toast with a clothes iron because the toaster was already in a box.|Ekmek kızartma makinesi çoktan bir kutuya konduğu için ablam ütüyle ekmek kızartmaya çalışıyordu.

“What are we having?” I had asked her.|Ona “Ne yiyeceğiz?” diye sormuştum.
“Fish with lemon,” she had answered, pressing the iron down as hard as she could.|Ütüyü var gücüyle bastırarak “Limonlu balık,” diye cevap vermişti.
“And a huge bowl of olives, if you finish the fish.”|“Balığı bitirirsen bir de kocaman bir kâse zeytin.”
For twenty years I had remembered the meal she had invented and forgotten the one she had made.|Yirmi yıl boyunca onun uydurduğu yemeği hatırlamış, yaptığı yemeği unutmuştum.

I called her from the pavement outside the restaurant.|Lokantanın önündeki kaldırımdan onu aradım.
We had not spoken since a stupid argument about money the previous winter.|Geçen kış parayla ilgili aptalca bir tartışmadan beri konuşmamıştık.
She answered cautiously, as if the phone might be hot.|Sanki telefon elini yakabilirmiş gibi temkinli bir sesle açtı.
“I need to borrow your iron,” I said.|“Ütünü ödünç almam lazım,” dedim.

For a moment I thought she had hung up.|Bir an telefonu kapattığını sandım.
Then I heard her trying to laugh without waking the children.|Sonra çocukları uyandırmadan gülmeye çalıştığını duydum.
“Come over on Sunday,” she said.|“Pazar günü bize gel,” dedi.
“This time I can afford the fish.”|“Bu sefer balık alacak param var.”`,
'Why did the narrator remember fish?','The sister had described an imaginary dinner.|The restaurant served fish.|Their mother had caught a fish.');
tale('The Wrong Suitcase','Yanlış bavul','Macera','A2',
'Londra’ya ilk kez gelen Deniz’in bavulundan kırmızı bir elbise, bir çift ayakkabı ve bir adres çıkıyor.',
`My suitcase was black, with a red ribbon on the handle.|Bavulum siyahtı ve sapında kırmızı bir kurdele vardı.
At the airport I saw it almost at once.|Havaalanında onu hemen gördüm.
I picked it up and took the first bus to London.|Bavulu alıp Londra’ya giden ilk otobüse bindim.
It was my first trip abroad, and I was very proud of myself.|Bu ilk yurt dışı seyahatimdi ve kendimle gurur duyuyordum.
I had even bought the right bus ticket in English.|Doğru otobüs biletini İngilizce konuşarak almayı bile başarmıştım.

At the hotel I opened the suitcase to get a clean shirt.|Otelde temiz bir gömlek almak için bavulu açtım.
There was a long red dress on top.|En üstte uzun kırmızı bir elbise vardı.
Under it I found a pair of silver shoes and a yellow envelope.|Altında gümüş renkli bir çift ayakkabı ve sarı bir zarf buldum.
There was no shirt.|Gömlek yoktu.
There was no laptop either.|Dizüstü bilgisayar da yoktu.
My job interview was at nine the next morning.|İş görüşmem ertesi sabah dokuzdaydı.

On the envelope there was a name and an address in South London.|Zarfın üzerinde bir isim ve Güney Londra’da bir adres vardı.
The woman at the hotel desk looked at the address and smiled.|Resepsiyondaki kadın adrese bakıp gülümsedi.
“My daughter goes there every Saturday,” she said.|“Kızım her cumartesi oraya gider,” dedi.
“Can you dance?”|“Dans edebilir misiniz?”

I took two buses and walked down a narrow street full of small shops.|İki otobüse bindim ve küçük dükkânlarla dolu dar bir sokakta yürüdüm.
At the end of the street I heard music.|Sokağın sonunda müzik duydum.
A little girl in a green dress opened a blue door for me.|Yeşil elbiseli küçük bir kız bana mavi bir kapı açtı.
Behind her, about thirty people were dancing in a big room.|Arkasında, büyük bir salonda yaklaşık otuz kişi dans ediyordu.
A tall woman in the middle of the room was wearing my white shirt.|Salonun ortasındaki uzun boylu bir kadın benim beyaz gömleğimi giymişti.

“Excuse me,” I said.|“Affedersiniz,” dedim.
“I think you have my clothes.”|“Sanırım kıyafetlerim sizde.”
The woman stopped dancing and looked at the red ribbon in my hand.|Kadın dans etmeyi bırakıp elimdeki kırmızı kurdeleye baktı.
Then she ran to me and gave me a big hug.|Sonra koşup bana sımsıkı sarıldı.
“You found me!” she said.|“Beni buldunuz!” dedi.
“The show starts in ten minutes!”|“Gösteri on dakika sonra başlıyor!”

Her name was Rita, and she was the dance teacher.|Adı Rita’ydı ve dans öğretmeniydi.
She gave me my suitcase and asked me to stay for the show.|Bavulumu verdi ve gösteri için kalmamı istedi.
There was just one problem.|Tek bir sorun vardı.
The man who usually sold tickets was ill.|Her zamanki bilet satıcısı hastaydı.
“Do you know how to count to ten in English?” she asked.|“İngilizce ona kadar saymayı biliyor musunuz?” diye sordu.

That evening I sold eighty tickets, answered questions and helped a family find their seats.|O akşam seksen bilet sattım, soruları yanıtladım ve bir ailenin yerlerini bulmasına yardım ettim.
At first I was afraid to speak.|Başta konuşmaya korkuyordum.
By the end of the evening I was telling jokes.|Akşamın sonunda şakalar yapıyordum.

The next morning a man in a grey jacket asked me the first question of my interview.|Ertesi sabah gri ceketli bir adam iş görüşmemin ilk sorusunu sordu.
“Can you tell me about a time you solved a problem in English?”|“Bana İngilizce kullanarak bir sorunu çözdüğünüz bir anı anlatabilir misiniz?”
I looked down at my white shirt.|Beyaz gömleğime baktım.
There was a tiny silver star on the sleeve.|Kolunda gümüş renkli minicik bir yıldız vardı.
“How much time do we have?” I asked.|“Ne kadar zamanımız var?” diye sordum.`,
'Why was the trip to the dance school useful for the interview?','It gave Deniz a real story to tell.|Rita was the interviewer.|The dance school offered a job.');
tale('The Last Light on Floor Nine','Dokuzuncu kattaki son ışık','Bilim kurgu','B2',
'Boş bir binanın dokuzuncu katı her gece aynı saatte elektrik tüketiyor. Yazılımcı Selin, kendi imzasını taşıyan tuhaf bir talep buluyor.',
`At 2:13 every morning, the ninth floor of the abandoned shopping centre used exactly enough electricity to boil a kettle.|Terk edilmiş alışveriş merkezinin dokuzuncu katı her sabah 02.13’te tam bir su ısıtıcısı dolusu suyu kaynatacak kadar elektrik tüketiyordu.
For an energy company that supplied half the city, the cost was too small to matter.|Şehrin yarısına elektrik sağlayan bir enerji şirketi için maliyet önemsenmeyecek kadar düşüktü.
For Selin, who had written the software that detected unusual activity in empty buildings, it was a personal insult.|Boş binalardaki olağandışı hareketleri tespit eden yazılımı yazmış olan Selin içinse bu kişisel bir hakaretti.

She had already replaced the meter, checked the wiring and spent an uncomfortable night in a security office that smelled of wet carpet.|Sayacı çoktan değiştirmiş, kabloları kontrol etmiş ve ıslak halı kokan bir güvenlik odasında rahatsız bir gece geçirmişti.
Nothing had changed.|Hiçbir şey değişmemişti.
At 2:13 the line on her screen climbed like a small mountain, stayed there for ninety seconds and fell back to zero.|Saat 02.13’te ekranındaki çizgi küçük bir dağ gibi yükseliyor, doksan saniye orada kalıyor ve yeniden sıfıra iniyordu.

On Thursday, while looking through some old maintenance records, she came across a request signed with her own name.|Perşembe günü eski bakım kayıtlarına göz atarken kendi adıyla imzalanmış bir talebe rastladı.
“Please leave the socket behind the photo booth connected until further notice.”|“Lütfen ikinci bir bildirime kadar fotoğraf kabininin arkasındaki prize elektrik vermeye devam edin.”
The request was dated seventeen years earlier.|Talep on yedi yıl öncesine aitti.
She would have been twelve.|O zamanlar on iki yaşında olmalıydı.

That night she took a torch, a screwdriver and a packet of biscuits up nine flights of stairs.|O gece el feneri, tornavida ve bir paket bisküvi alıp dokuz kat merdiven çıktı.
The photo booth was still there, squeezed between a broken cash machine and a wall covered in bright green tiles.|Fotoğraf kabini hâlâ oradaydı, bozuk bir bankamatikle parlak yeşil fayans kaplı bir duvarın arasına sıkışmıştı.
Behind the curtain, somebody had drawn a little rocket on the plastic seat.|Perdenin arkasında biri plastik koltuğun üzerine küçük bir roket çizmişti.
She knew the drawing before she knew why.|Nedenini hatırlamadan önce çizimi tanıdı.

Her father had worked here on the night shift while she was at school.|Selin okul çağındayken babası burada gece vardiyasında çalışırdı.
On Friday nights he sometimes brought her along, and they would eat biscuits while he repaired machines that swallowed coins.|Cuma geceleri bazen onu da getirir, babası bozuk paraları yutan makineleri tamir ederken birlikte bisküvi yerlerdi.
Once, he had let her write a program that would take a photograph every night at the exact minute she was born.|Bir keresinde her gece tam da doğduğu dakikada fotoğraf çekecek bir program yazmasına izin vermişti.

At 2:13 the flash went off.|Saat 02.13’te flaş patladı.
A motor began to turn somewhere under the seat.|Koltuğun altında bir yerlerde bir motor dönmeye başladı.
Ninety seconds later a strip of photographs dropped into the tray.|Doksan saniye sonra bir fotoğraf şeridi hazneye düştü.
The first picture showed Selin, surprised, with half a biscuit in her mouth.|İlk fotoğrafta ağzında yarım bisküviyle şaşkın bir Selin vardı.
The other three showed her father, getting older from one picture to the next.|Diğer üçünde ise babası vardı ve her fotoğrafta biraz daha yaşlanıyordu.

She unscrewed the side panel and found a small computer with a folder for every year since the program had started.|Yan paneli söktü ve programın başladığı yıldan itibaren her yıl için bir klasör bulunan küçük bir bilgisayar buldu.
Most of the photographs showed an empty seat.|Fotoğrafların çoğunda boş bir koltuk görünüyordu.
But on her birthday, every year until he died, her father had sat down in front of the camera.|Ancak ölene kadar her yıl Selin’in doğum gününde babası kameranın karşısına oturmuştu.
In the final photograph he was holding a piece of cardboard that said, “Still works.”|Son fotoğrafta elinde “Hâlâ çalışıyor” yazan bir karton tutuyordu.

Selin arrived at the office just before sunrise.|Selin ofise gün doğmadan hemen önce geldi.
She closed the investigation, attached a receipt for seventeen years of electricity and opened a new maintenance request.|İncelemeyi kapattı, on yedi yıllık elektrik masrafının makbuzunu ekledi ve yeni bir bakım talebi açtı.
“Please deliver one photo booth to the following address.”|“Lütfen aşağıdaki adrese bir fotoğraf kabini teslim edin.”
Then she typed in the address of her flat, measured the width of the front door and ordered a smaller sofa.|Ardından evinin adresini yazdı, giriş kapısının genişliğini ölçtü ve daha küçük bir kanepe sipariş etti.`,
'Why did the machine start at 2:13?','It was the minute Selin was born.|It was the end of a night shift.|Electricity was cheaper then.');
tale('Half a Kilometre of Sea','Yarım kilometre deniz','Seyahat','B1',
'Bir adanın son postacısı, otuz yıl boyunca teslim edemediği bir mektubu ilk iş gününde çırağına emanet ediyor.',
`On my first morning as a postman, the man I was replacing gave me a bicycle without brakes and a letter without an address.|Postacı olarak ilk sabahımda yerini alacağım adam bana frensiz bir bisiklet ve adressiz bir mektup verdi.
“Use your feet on the hills,” he said.|“Yokuşlarda ayaklarını kullan,” dedi.
“And if you ever find out who that letter belongs to, let me know.”|“O mektubun kime ait olduğunu öğrenirsen bana da haber ver.”

The island was so small that I could see both sides of it from the church steps.|Ada öylesine küçüktü ki kilisenin basamaklarından iki kıyısını da görebiliyordum.
There were forty houses, a school with seven children and a shop that sold bread in the morning and fishing equipment in the afternoon.|Kırk ev, yedi çocuklu bir okul ve sabahları ekmek, öğleden sonraları balıkçılık malzemeleri satan bir dükkân vardı.
I assumed it would take me an hour to solve the mystery.|Gizemi çözmemin bir saat süreceğini varsaydım.

On the front of the envelope, in beautiful green ink, were five words.|Zarfın önünde güzel bir yeşil mürekkeple yazılmış beş kelime vardı.
“To the girl who waited.”|“Bekleyen kıza.”
The stamp was thirty years old.|Pul otuz yıllıktı.
I showed it to the baker, who said that every girl on the island had spent half her life waiting for somebody to come back from the sea.|Zarfı fırıncıya gösterdim, o da adadaki her kızın hayatının yarısını birinin denizden dönmesini bekleyerek geçirdiğini söyledi.

By lunchtime I had nine possible names and a pair of shoes with very thin soles.|Öğle yemeği vaktinde elimde dokuz olası isim ve tabanları iyice incelmiş bir çift ayakkabı vardı.
By dinner I had none of the names left.|Akşam yemeğine kadar isimlerin hepsini elemiştim.
At the school gate, a boy asked why I was pushing the bicycle uphill.|Okulun kapısında bir çocuk bisikleti neden yokuş yukarı ittiğimi sordu.
I told him about the brakes, and then about the letter.|Ona frenlerden, ardından da mektuptan bahsettim.

“Have you asked the boat?” he said.|“Tekneye sordun mu?” dedi.
I thought he was making fun of me.|Benimle dalga geçtiğini sandım.
But he took my hand and pulled me down a path that ended at a little wooden bridge.|Ama elimi tuttu ve beni küçük bir tahta köprüde biten patikadan aşağı çekti.
Under the bridge, half buried in sand, was a boat with four words painted along its side.|Köprünün altında yarısı kuma gömülmüş, yan tarafına dört kelime boyanmış bir tekne vardı.
“The Girl Who Waited.”|“Bekleyen Kız.”

The boy’s grandmother owned the boat.|Teknenin sahibi çocuğun büyükannesiydi.
She was sitting in the shade, fixing a net with a long white needle.|Gölgede oturmuş uzun beyaz bir iğneyle ağ tamir ediyordu.
When she saw the envelope, she put down the needle and asked me to read the letter aloud.|Zarfı görünce iğneyi bıraktı ve mektubu sesli okumamı istedi.

It was a thank-you note from a man whose little boat had turned over in a storm.|Fırtınada küçük teknesi devrilen bir adamdan gelen bir teşekkür notuydu.
He had been swimming towards the island when he saw a light moving slowly in front of him.|Adaya doğru yüzerken önünde yavaşça ilerleyen bir ışık görmüştü.
Every time he stopped to rest, the light stopped too.|Ne zaman dinlenmek için dursa ışık da duruyordu.
He followed it for half a kilometre until his feet finally touched the sand.|Ayakları sonunda kuma değene kadar yarım kilometre boyunca ışığı takip etmişti.

“Why didn’t you pull him into the boat?” I asked.|“Neden onu tekneye çekmediniz?” diye sordum.
She turned her hands over and showed me two pale lines across her palms.|Ellerini çevirip avuçlarının içinden geçen iki soluk çizgiyi gösterdi.
“I was eleven,” she said.|“On bir yaşındaydım,” dedi.
“It took both hands just to hold on to the lamp.”|“Sadece lambayı tutabilmek için bile iki elimi kullanmam gerekiyordu.”

The next morning I found my bicycle outside the post office with new brakes and a note tied to the seat.|Ertesi sabah bisikletimi postanenin önünde yeni frenlerle ve selesine bağlanmış bir notla buldum.
The note had no address, but this time I knew exactly who it was for.|Notta adres yoktu ama bu kez kime yazıldığını çok iyi biliyordum.
“To the boy who listened.”|“Dinleyen çocuğa.”`,
'How did the girl help the swimmer?','She guided him with a lamp.|She pulled him into her boat.|She repaired his fishing net.');
