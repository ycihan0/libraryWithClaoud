// Uygulama ilk açılışında localStorage'a seed'lenen örnek kitap verisi.
export const books = [
  {
    id: 1,
    ad: "Suç ve Ceza",
    yazar: "Fyodor Dostoyevski",
    yayin: "İletişim Yayınları",
    tur: "Roman",
    yil: 1866,
    sayfa: 687,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/8091016-L.jpg",
    ozet:
      "Yoksul bir öğrencinin işlediği cinayetin ardından vicdanıyla giriştiği sarsıcı hesaplaşma.",
    aciklama:
      "Petersburg'da yaşayan eski hukuk öğrencisi Raskolnikov, kendisini 'sıradan insanların üstünde' gören bir teoriye dayanarak yaşlı bir tefeciyi öldürür. Ancak beklediği özgürlük yerine derin bir suçluluk ve paranoyanın pençesine düşer. Dostoyevski, suç ve ceza kavramlarını yalnızca hukuki değil, ahlaki ve ruhsal boyutlarıyla ele alarak insan vicdanının derinliklerine iner.",
    oduncAlanKullaniciId: null,
  },
  {
    id: 2,
    ad: "1984",
    yazar: "George Orwell",
    yayin: "Can Yayınları",
    tur: "Distopya",
    yil: 1949,
    sayfa: 352,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    ozet:
      "Her şeyi gözetleyen Büyük Birader'in totaliter dünyasında bireysel özgürlük arayışı.",
    aciklama:
      "Winston Smith, Parti'nin mutlak egemenliği altındaki Okyanusya'da geçmişi sürekli yeniden yazan bir memurdur. Gözetleme, düşünce polisi ve 'çiftdüşün' kavramlarıyla örülü bu dünyada Winston, yasak bir aşk ve gizli bir isyanla özgürlüğe uzanmaya çalışır. Orwell'in bu başyapıtı, otoriter rejimlerin dil ve gerçeklik üzerindeki kontrolüne dair çarpıcı bir uyarıdır.",
    oduncAlanKullaniciId: null,
  },
  {
    id: 3,
    ad: "Sefiller",
    yazar: "Victor Hugo",
    yayin: "Türkiye İş Bankası",
    tur: "Roman",
    yil: 1862,
    sayfa: 1463,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/8231856-L.jpg",
    ozet:
      "Bir somun ekmek çalan Jean Valjean'ın kefaret ve adalet arayışıyla geçen destansı yaşamı.",
    aciklama:
      "19. yüzyıl Fransa'sında geçen roman, hapisten çıkan Jean Valjean'ın yeniden doğuşunu ve peşini bırakmayan müfettiş Javert'le olan çatışmasını anlatır. Yoksulluk, adaletsizlik, merhamet ve kurtuluş temalarını işleyen Hugo, bir yandan da dönemin toplumsal ayaklanmalarını canlı bir tabloyla resmeder.",
    oduncAlanKullaniciId: null,
  },
  {
    id: 4,
    ad: "Hayvan Çiftliği",
    yazar: "George Orwell",
    yayin: "Can Yayınları",
    tur: "Alegori",
    yil: 1945,
    sayfa: 152,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/8578823-L.jpg",
    ozet:
      "İnsanlara başkaldıran çiftlik hayvanlarının devriminin yozlaşmaya dönüşmesinin öyküsü.",
    aciklama:
      "Bir çiftlikteki hayvanlar, insan efendilerini devirerek eşitlik üzerine kurulu kendi düzenlerini kurarlar. Ancak iktidarı ele geçiren domuzlar zamanla devrettikleri ilkelere ihanet eder. Orwell, bu keskin siyasi alegoriyle devrimlerin nasıl yozlaşabileceğini ve gücün nasıl yozlaştırdığını ustaca anlatır.",
    oduncAlanKullaniciId: null,
  },
  {
    id: 5,
    ad: "Bir Delinin Hatıra Defteri",
    yazar: "Nikolay Gogol",
    yayin: "Türkiye İş Bankası",
    tur: "Öykü",
    yil: 1835,
    sayfa: 96,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/10521270-L.jpg",
    ozet:
      "Sıradan bir memurun yavaş yavaş çılgınlığa sürüklenişinin günlük biçiminde anlatımı.",
    aciklama:
      "Küçük bir devlet memuru olan Poprişçin'in tuttuğu günlükler aracılığıyla, aklını yitirişini ve kendini İspanya kralı sanacak kadar gerçeklikten kopuşunu izleriz. Gogol, bürokrasinin ezici dünyasını ve toplumsal hiyerarşinin bireyi nasıl öğüttüğünü ince bir mizah ve trajediyle harmanlar.",
    oduncAlanKullaniciId: null,
  },
  {
    id: 6,
    ad: "Dönüşüm",
    yazar: "Franz Kafka",
    yayin: "Can Yayınları",
    tur: "Roman",
    yil: 1915,
    sayfa: 74,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/8231491-L.jpg",
    ozet:
      "Bir sabah dev bir böceğe dönüşen Gregor Samsa'nın yabancılaşma ve yalnızlık öyküsü.",
    aciklama:
      "Gezgin bir satıcı olan Gregor Samsa, bir sabah kendini kocaman bir böcek olarak bulur. Ailesinin geçimini sağlayan bu genç adam, artık bir yüke dönüşmüştür. Kafka, bu grotesk başkalaşım üzerinden modern insanın yabancılaşmasını, aile içi ilişkilerin kırılganlığını ve bireyin toplumdaki değerini sorgular.",
    oduncAlanKullaniciId: null,
  },
  {
    id: 7,
    ad: "Fareler ve İnsanlar",
    yazar: "John Steinbeck",
    yayin: "Sel Yayıncılık",
    tur: "Roman",
    yil: 1937,
    sayfa: 122,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
    ozet:
      "Büyük Buhran döneminde iki gezgin işçinin dostluğu ve kırılan hayalleri.",
    aciklama:
      "George ve zihinsel engelli arkadaşı Lennie, kendi topraklarına sahip olma hayaliyle Kaliforniya'da çiftlikten çiftliğe dolaşırlar. Steinbeck, Büyük Buhran'ın acımasız koşullarında dostluğu, yalnızlığı ve Amerikan rüyasının kırılganlığını dokunaklı bir dille anlatır.",
    oduncAlanKullaniciId: null,
  },
  {
    id: 8,
    ad: "Yabancı",
    yazar: "Albert Camus",
    yayin: "Can Yayınları",
    tur: "Felsefi Roman",
    yil: 1942,
    sayfa: 128,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/8054247-L.jpg",
    ozet:
      "Topluma ve duygulara kayıtsız Meursault'nun işlediği cinayet ve absürt yargılanması.",
    aciklama:
      "Cezayir'de yaşayan Meursault, annesinin ölümüne bile duygusuz kalan, hayata mesafeli bir adamdır. Bir cinayetin ardından yargılanırken, asıl mahkûm edildiği şey suçu değil, toplumun beklentilerine uymayan kayıtsızlığıdır. Camus, absürd felsefesinin temel taşı sayılan bu romanda anlamsız bir evrende bireyin duruşunu sorgular.",
    oduncAlanKullaniciId: null,
  },
  {
    id: 9,
    ad: "Cesur Yeni Dünya",
    yazar: "Aldous Huxley",
    yayin: "İthaki Yayınları",
    tur: "Distopya",
    yil: 1932,
    sayfa: 288,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/8775116-L.jpg",
    ozet:
      "Mutluluğun zorunlu, özgürlüğün yasak olduğu genetik olarak tasarlanmış bir gelecek.",
    aciklama:
      "İnsanların tüplerde üretildiği, sınıfların doğuştan belirlendiği ve 'soma' adlı bir hapla mutlu tutulduğu bir gelecek dünyası... Huxley, teknoloji ve tüketim üzerine kurulu bu 'ideal' düzende bireyselliğin, sanatın ve gerçek duyguların nasıl yok edildiğini çarpıcı biçimde gözler önüne serer.",
    oduncAlanKullaniciId: null,
  },
  {
    id: 10,
    ad: "Küçük Prens",
    yazar: "Antoine de Saint-Exupéry",
    yayin: "Mavibulut Yayınları",
    tur: "Çocuk",
    yil: 1943,
    sayfa: 96,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/8188447-L.jpg",
    ozet:
      "Bir gezegenden diğerine yolculuk eden küçük prensin sevgi ve dostluk üzerine masalı.",
    aciklama:
      "Çölde uçağı arızalanan bir pilot, başka bir gezegenden gelen küçük bir prensle tanışır. Prensin anlattığı yolculuklar aracılığıyla, büyüklerin dünyasının tuhaflıkları, sevginin sorumluluğu ve 'asıl önemli şeylerin gözle görülemeyeceği' anlatılır. Her yaştan okura seslenen zamansız bir başyapıt.",
    oduncAlanKullaniciId: null,
  },
  {
    id: 11,
    ad: "Simyacı",
    yazar: "Paulo Coelho",
    yayin: "Can Yayınları",
    tur: "Roman",
    yil: 1988,
    sayfa: 184,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/8236253-L.jpg",
    ozet:
      "Kişisel efsanesinin peşinden giden çoban Santiago'nun içsel keşif yolculuğu.",
    aciklama:
      "Endülüslü çoban Santiago, tekrarlayan bir rüyanın ardından Mısır piramitlerindeki bir hazineyi aramak için yola çıkar. Yolculuğu boyunca karşılaştığı insanlar ve simyacının öğretileri sayesinde, asıl hazinenin dışarıda değil, insanın kendi 'kişisel efsanesini' izlemesinde olduğunu keşfeder.",
    oduncAlanKullaniciId: null,
  },
  {
    id: 12,
    ad: "İnce Memed",
    yazar: "Yaşar Kemal",
    yayin: "Yapı Kredi Yayınları",
    tur: "Roman",
    yil: 1955,
    sayfa: 424,
    available: true,
    kapak: "https://covers.openlibrary.org/b/id/12621611-L.jpg",
    ozet:
      "Çukurova'da zalim ağaya başkaldıran genç Memed'in efsaneleşen direniş öyküsü.",
    aciklama:
      "Çukurova'nın bereketli ama acımasız topraklarında, köylüleri ezen Abdi Ağa'ya karşı ayaklanan İnce Memed, dağa çıkarak bir halk kahramanına dönüşür. Yaşar Kemal, eşkıyalık geleneğini, toprak ağalığının zulmünü ve ezilenlerin adalet arayışını destansı bir anlatımla işler.",
    oduncAlanKullaniciId: null,
  },
];
