/* © Otomasyon Dünyası, tüm hakları saklıdır. */
"use strict";
(function () {
    var E = Element.prototype, D = Document.prototype, F = DocumentFragment.prototype;
    [E, D, F].forEach(function (p) { if (!p.replaceChildren)
        p.replaceChildren = function () { while (this.lastChild)
            this.removeChild(this.lastChild); this.append.apply(this, arguments); }; });
    if (!Array.prototype.at)
        Array.prototype.at = function (i) { return this[i < 0 ? this.length + i : i]; };
    if (!Array.prototype.flat)
        Array.prototype.flat = function () { return [].concat.apply([], this); };
    if (!Object.fromEntries)
        Object.fromEntries = function (l) { var o = {}; l.forEach(function (a) { o[a[0]] = a[1]; }); return o; };
    if (window.CanvasRenderingContext2D && !CanvasRenderingContext2D.prototype.roundRect)
        CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) { this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath(); };
    if (!('ariaLabel' in E))
        Object.defineProperty(E, 'ariaLabel', { get: function () { return this.getAttribute('aria-label'); } });
})();
/* Her arıza burada. Yeni gün eklemek için bir nesne daha yazmak yeterli.
   yayin: ilk günün tarihi (YYYY-AA-GG). null ise deneme sürümü: bütün arızalar açık.
   nokta x,y: sahne resmindeki yer (0-1). kim: m = müşteri, e = Emre, t = teknisyen, d = başkası. */
/* çekimde gerçekten söylenen söz */
const KLIP = { soz: 'Siz nasıl sistem kuruyorsunuz?', dayi: 'dayi-s', amir: 'amir-s', bilgi: 'bilgi-s' };
const AYAR = { yayin: '2027-01-02', hesap: '@otomasyondunyasitr', adres: location.origin + location.pathname.replace(/\/(index\.html)?$/, '') };
const BOLUMLER = [
    {
        ad: 'Simsiyah ekran', arayan: 'Kantarcı dayı', yer: 'Kantar kulübesi', yol: '14 km sonra',
        video: 'dayi', yuz: [.38, .3, 2.3], kesit: .1, ton: 95, sahne: 's1', oran: .3,
        kart: 'Ekran simsiyah! Tır bekliyor, ben bekliyorum!',
        konusma: [
            ['m', 'Ekran simsiyah! Tır bekliyor, ben bekliyorum!'],
            ['m', 'Siz nasıl sistem kuruyorsunuz?', 'ses1'],
            ['m', 'Biz hiçbir şeye dokunmadık!'],
        ],
        cevap: [
            ['Fişi takılı mı?', 'Evladım ben otuz yıllık kantarcıyım! Fiş ne alaka?'],
            ['Hemen geliyoruz.', 'Gelin. Gelirken ekmek alın.'],
        ],
        durt: ['Tırın şoförü uyudu!', 'Bakıyorsunuz da bir şey değişmiyor!', 'Çay soğuyor, haberiniz olsun!', 'Ekmeği unuttunuz değil mi?'],
        noktalar: [
            { x: .46, y: .395, ad: 'Ekran', b: 2.6, yazi: 'Ekranın kendi ışığı bile yanmıyor.', kim: 'e', soz: 'Bozuk olan böyle susmaz. Bu düpedüz aç.' },
            { x: .23, y: .415, ad: 'Bilgisayar', b: 3, yazi: 'Kasanın yeşil ışığı yanıyor, içinden ses geliyor.', kim: 't', soz: 'Bilgisayar çalışıyor. Kimseye gösteremiyor, o kadar.' },
            { x: .61, y: .235, ad: 'Pencere', b: 2.4, yazi: 'Şoför bağırıyor: “Kaç ton geldim?”', kim: 'm', soz: 'Ağır geldin, bekle!' },
            { x: .12, y: .26, rx: .06, ry: .3, ad: 'Ceket', b: 3.2, yazi: 'Cebinde altılı küp şeker ve bir çay kaşığı. Paketten hiç eksilmemiş.', kim: 't', soz: 'Bu adam hazırlıklı yaşıyor.' },
            { x: .5, y: .62, ad: 'Masanın altı', resim: 'f1', rx: .62, ry: .22, b: 1.5, yazi: 'Karanlıktan fokurtu geliyor. Kulübede tek priz var, o da dolu.', kim: 'e', soz: 'Çay neyle kaynıyor?' },
        ],
        supheli: [
            { ad: 'Ceketteki şekerler', alt: 'Biri bir yere kaçmış olabilir', sahne: [.05, .27, 3.4], yanlis: 'Kasayı açıp şeker aradık. Yok. Dayı paketi saydı, altı.' },
            { ad: 'Kulübenin tek prizi', alt: 'Masanın altında saklanıyor', resim: 'f1', yer: [.67, .09, 3], dogru: true },
            { ad: 'Yorgun ekran', alt: 'Ömrünü doldurdu', sahne: [.46, .395, 3], yanlis: 'Yeni ekran getirdik. O da simsiyah, ama daha büyük.' },
        ],
        tamir: { tur: 'surukle', asagi: 1, sahne: 'f1', is: 'Ekranın fişini prize sürükle', nesne: 'fis', w: .25, bas: [.44, .74], son: [.655, .088], kablo: [.36, .7], bitti: 'Ekran geldi. Çay gitti.' },
        olay: { "k": ["s1 .46 .39 2.3 .62 .24 2.1", "s1 .46 .39 1.7", "s1 .2 .42 1.9 .42 .42 1.6"], "c": ["s1 .46 .4 1.5", "s1 .46 .39 2.5", "s1 .62 .24 2.2"], "g": ["fb1.mp4 .8 .46 1.9", "f1 .6 .4 1.9"], "s": ["f1 .66 .12 2.1 .6 .36 1.5", "f1 .6 .42 2"] },
        gecmis: { etiket: '30 dakika önce', satir: [['m', 'Bu kablo ne işe yarıyor ki?'], ['m', 'Neyse. Çayın işi belli.']] },
        son: { video: 'son1', satir: [['t', 'Çaydanlığa ayrı priz çektik.'], ['m', 'Ekran da çay da çalışıyor. Demek istenince oluyormuş!']] },
    },
    {
        ad: 'Kırk bir gazoz', arayan: 'Vardiya amiri', yer: 'Vida fabrikası', yol: '25 dakika sonra',
        video: 'amir', yuz: [.53, .25, 1.5], kesit: .06, ton: 135, sahne: 's2', oran: .2,
        kart: 'Biz vida üretiyoruz, sistem gazoz diyor!',
        konusma: [
            ['m', 'Biz vida üretiyoruz, sistem gazoz diyor!'],
            ['m', 'Depoda kırk bir gazoz görünüyor! Biz hiçbir şeye dokunmadık!'],
            ['m', 'Siz nasıl sistem kuruyorsunuz?', 'ses2'],
        ],
        cevap: [
            ['Sade mi, portakallı mı?', 'Sade! Yani… sistem öyle diyor!'],
            ['Hemen bakıyoruz.', 'Çabuk olun, kırk iki oldu!'],
        ],
        durt: ['Kırk üç oldu!', 'Genel müdür gazoz siparişi verdi!', 'Vidaları kim sayacak?', 'Kırk dört! Kutlayalım mı?'],
        noktalar: [
            { x: .15, y: .125, ad: 'Ekran', b: 1, ozel: 'log', yazi: 'Kayıtlar tam on beş dakikada bir geliyor.', kim: 't', soz: 'Ne kadar disiplinli bir gazoz.' },
            { x: .38, y: .39, ad: 'Koliler', b: 2.6, yazi: 'Önünden geçen kolileri açtık. Hepsinin içi vida.', kim: 'e', soz: 'Tattım. Vida.' },
            { x: .71, y: .48, ad: 'Okuyucu', b: 2.8, yazi: 'Vida kolisi gösterdik, “VİDA” dedi. Hiç şaşırmadı.', kim: 't', soz: 'Ne gösterirsen onu söylüyor.' },
            { x: .62, y: .575, ad: 'Okuyucunun rafı', b: 1, ozel: 'halka', yazi: 'Rafın üstünde ıslak bir halka var. Yuvarlak, taze.', kim: 'e', soz: 'Burası fabrikanın en serin yeri.' },
            { x: .23, y: .44, ad: 'İşçi', b: 3, yazi: '“Ben bir şey görm… hık!”', kim: 't', soz: 'Geçmiş olsun.' },
        ],
        supheli: [
            { ad: 'Mola gazozu', alt: 'Serin yer seviyor', png: 'sise', dogru: true },
            { ad: 'Şaşkın okuyucu', alt: 'Vidayı gazoz sanıyor', png: 'okuyucu', yanlis: 'Yeni okuyucu taktık. Kırk beşinci gazozu daha hızlı okudu.' },
            { ad: 'Kaçak gazoz kolisi', alt: 'Vidaların arasına saklanmış', sahne: [.56, .39, 2.8], yanlis: 'Kırk koli açtık, kırk koli vida çıktı. Şimdi geri kapatıyoruz.' },
        ],
        tamir: { tur: 'surukle', sahne: 'f2', is: 'Şişeyi okuyucunun önünden çek, yere indir', nesne: 'sise', w: .15, bas: [.46, .47], son: [.2, .79], hedef: 'Buraya', bitti: 'Son okunan: VİDA' },
        olay: { "k": ["bant2.mp4 .5 .36 1 .5 .36 1", "s2 .17 .13 2.6", "f2 .6 .3 1.4"], "c": ["s2 .72 .4 2", "s2 .17 .13 2.9", "f2 .65 .3 1.6"], "s": ["f2 .7 .3 1.7 .55 .3 1.3", "s2b .17 .13 2.6", "f2 .25 .72 2 +sise .24 .74 .15"] },
        gecmis: { etiket: 'Bugün, 10.05', sahne: 'f2', nesne: ['sise', .46, .47, .15], satir: [['d', 'Serin serin dursun şurada.'], ['d', 'Bip!', null, 'Okuyucu']] },
        son: { satir: [['t', 'Okuyucu artık yalnız koli etiketini okuyor.'], ['m', 'Güzel. Peki kırk bir gazoz nerede?'], ['d', 'Hık.', null, 'İşçi']] },
    },
    {
        ad: 'Gece üçte kim var?', arayan: 'Müdür bey', yer: 'Dinlenme odası', yol: 'Ertesi sabah',
        video: 'mudur', yuz: [.42, .36, 1.15], kesit: .2, ton: 88, sahne: 's3', oran: 0,
        kart: 'Her gece üçte alarm çalıyor! Gidiyorum, kimse yok!',
        konusma: [
            ['m', 'Her gece üçte alarm çalıyor! Gidiyorum, kimse yok!'],
            ['m', 'Üç gecedir uyumadım! Siz nasıl sistem kuruyorsunuz?'],
            ['m', 'O odada hiçbir şeye dokunmadık!'],
        ],
        cevap: [
            ['Hırsız olmasın?', 'Hırsız olsa bir şey alır. Gelmiş, beğenmemiş!'],
            ['Belki çaya gelmiştir.', 'Bardaklar tamam. Saydım.'],
        ],
        durt: ['Buldunuz mu? Ben uyuyorum, sesli söyleyin!', 'Kapıya iki kilit taktım, yine girdi!', 'Yakalarsanız sorun, niye üçte?', 'Pastaya dokunmayın!'],
        balon: true,
        noktalar: [
            { x: .405, y: .08, ad: 'Alarm', b: 3, yazi: 'Hareket görünce çalıyor. Emre el salladı, çaldı.', kim: 't', soz: 'Sağlam. Biraz da alıngan.' },
            { x: .2, y: .3, ad: 'Kapı', b: 2.2, yazi: 'Kilit yerinde, zorlanmamış.', kim: 'e', soz: 'Gelen kimse, hiç çıkmamış.' },
            { x: .77, y: .085, ad: 'Klima', b: 2.2, yazi: 'Her gece saat üçte kendi açılıyor, beş dakika üflüyor.', kim: 't', soz: 'Kim kurduysa çok düzenli biri.' },
            { x: .5, y: .605, ad: 'Pasta', b: 3, yazi: 'Üç gün önceki doğum gününden. Yanında not: “Dokunmayın, benim.”', kim: 'e', soz: 'Hırsız bile dokunmamış.' },
            { x: .37, y: .43, ad: 'Çiçek', b: 2.8, yazi: 'Sulanmış, silinmiş. Dallarını salladık, alarm çalmadı: tam altında kalıyor, görmüyor.', kim: 't', soz: 'Onu kim suladıysa çok ince biri.' },
        ],
        supheli: [
            { ad: 'Doğum günü balonu', alt: 'Parti bitti, o kaldı', png: 'balon', dogru: true },
            { ad: 'İnce ruhlu hırsız', alt: 'Girer, bakar, gider', sahne: [.2, .3, 2], yanlis: 'Gece nöbet tuttuk. Üçte alarm çaldı. İçeride yalnız biz vardık, müdür bizden şüpheleniyor.' },
            { ad: 'Sallanan çiçek', alt: 'Rüzgâra hiç dayanamıyor', sahne: [.37, .42, 3], yanlis: 'Çiçeği koridora aldık. Üçte alarm yine çaldı. Çiçek dışarıda tek başına korktu.' },
        ],
        tamir: { tur: 'surukle', asagi: 1, sahne: 's3', is: 'Balonu kapıdan dışarı çıkar', nesne: 'balon', w: .2, bas: [.6, .24], son: [.2, .35], ip: true, bitti: 'Gece üç. Çıt yok.' },
        olay: { "k": ["s3 .405 .1 2.5", "s3 .25 .32 1.9", "s3 .5 .6 1.9"], "c": ["s3 .25 .32 1.8", "s3 .2 .3 2.3", "s3 .5 .6 2.2"], "s": ["s3 .5 .3 1.5 +balon .5 .3 .24", "s3 .5 .3 2.1 +balon .5 .3 .24", "s3 .5 .3 1.3"] },
        gecmis: { etiket: 'Dün gece, 03.00', sahne: 's3', gece: true, balon: true, satir: [['d', 'Fuuuu…', null, 'Klima'], ['d', 'YAKALADIM! YAKALADIM!', null, 'Alarm']] },
        son: { kimlik: 2, satir: [['e', 'Balonu niye atmadınız?'], ['m', 'Üstünde adım yazıyordu.'], ['m', 'Üç gecedir mesaiye geliyormuş. Kart çıkardık.']] },
    },
    {
        ad: 'Kırk yedi tur', arayan: 'Depocu', yer: 'Büyük depo', yol: '40 dakika sonra',
        video: 'depocu', yuz: [.47, .27, 1.6], kesit: .1, ton: 150, sahne: 's4', oran: .55, saha: true,
        kart: 'Robot iki saattir aynı yerde dönüyor!',
        konusma: [
            ['m', 'Abi robot iki saattir aynı yerde dönüyor! Koliler bekliyor!'],
            ['m', 'Siz nasıl sistem kuruyorsunuz?'],
            ['m', 'Yoluna hiç dokunmadık! Yani… yoluna dokunmadık.'],
        ],
        cevap: [
            ['Kaç tur attı?', 'Saymadım abi. Kırk yedi.'],
            ['Başı dönmüştür.', 'Onunki değil abi, bizimki döndü!'],
        ],
        durt: ['Kırk sekiz!', 'Abi bize bakıp bakıp dönüyor!', 'Kırk dokuz! Hızlandı mı bu?', 'Elli oldu, alkışladık!'],
        noktalar: [
            { x: .5, y: .69, ad: 'Robot', takip: true, b: 1, ozel: 'robot', yazi: 'Pili dolu, tekerleri sağlam. Yerdeki sarı çizgiyi izliyor.', kim: 't', soz: 'Görevini yapıyor. Görev neyse.' },
            { x: .84, y: .8, ad: 'Sarı çizgi', b: 1, ozel: 'cizgi', yazi: 'Bu çizgi bizim çizdiğimiz yol değil. Dünden kalma.', kim: 'e', soz: 'Biz düz çizmiştik. Bu köşeli.' },
            { x: .27, y: .43, ad: 'Paletler', b: 2.6, yazi: 'İki palet karşılıklı konmuş. Arası tam üç adım.', kim: 't', soz: 'Niye saydın bunu?' },
            { x: .15, y: .665, ad: 'Bant rulosu', koy: ['rulo', .17], b: 1, ozel: 'rulo', yazi: 'Yarısı kullanılmış. Üstünde kalemle “12.30, beşe beş” yazıyor.', kim: 'e', soz: 'Öğle arası. On kişi.' },
            { x: .87, y: .5, ad: 'Tablet', b: 1, ozel: 'harita', yazi: 'Robotun iki saatte çizdiği yol. Dikdörtgen, ortasında bir yuvarlak.', kim: 'e', soz: 'Ben bu şekli bir yerden biliyorum.' },
        ],
        supheli: [
            { ad: 'Silinen harita', alt: 'Yolunu unutmuş', ozel: 'harita0', yanlis: 'Haritayı baştan yükledik. Robot teşekkür etti, tura devam etti.' },
            { ad: 'Dans provası', alt: 'Yere adımlar çizilmiş', ozel: 'cizgi', yanlis: 'Müzik açtık. Robot ritme hiç uymadı, biz biraz uyduk.' },
            { ad: 'Öğle arası maçı', alt: 'Dün kaç kaç bitti?', png: 'top', dogru: true },
        ],
        tamir: { tur: 'sok', sahne: 's4', is: 'Parmağını çizgilerin üstünde gezdir, bandı sök', bitti: 'Robot işe döndü.' },
        olay: { "k": ["s4 .5 .72 1.45 robot", "s4 .5 .8 1.7 robot", "s4 .5 .62 1.3 robot"], "c": ["s4 .5 .74 1.5 robot", "s4 .5 .74 1.55 robot", "s4 .5 .8 1.8 robot"], "g": ["fb4 .8 .6 1.9", "fb4 .8 .85 2.1"], "s": ["ara4 .5 .6 1.1", "s4 .5 .74 1.5 robot", "ara4 .5 .68 1.7"] },
        gecmis: { etiket: 'Dün, 12.30', sahne: 'fb4', satir: [['m', 'Abi çizgi olmayınca “çıktı, çıkmadı” diye kavga oluyor.'], ['m', 'Bant da orada duruyordu.']] },
        son: { video: 'son4', satir: [['t', 'Bahçeye saha çizdik. Beyaz.'], ['m', 'Robot elli tur koştu, bir kere yorulmadı.'], ['m', 'Pazar maçına onu da yazdım.']] },
    },
    {
        ad: 'Gelecekten gelen koliler', arayan: 'Bilgi işlemci', yer: 'Hat başı ofisi', yol: '30 dakika sonra',
        video: 'bilgi', yuz: [.42, .49, 2], kesit: .36, ton: 120, sahne: 's5', oran: .25,
        kart: 'Depo kolilerimizi almıyor! Bunlar daha üretilmemiş diyor!',
        konusma: [
            ['m', 'Depo kolilerimizi almıyor! “Bunlar daha üretilmemiş” diyor!'],
            ['m', 'Koli elimde, nasıl üretilmemiş? Hiçbir ayara dokunmadık!'],
            ['m', 'Siz nasıl sistem kuruyorsunuz?', 'ses5'],
        ],
        cevap: [
            ['On dakika bekleyin.', 'Bekledik! O arada yenileri geldi, onlar da üretilmemiş!'],
            ['Gelecek nasılmış?', 'Kolide yazmıyor! Sadece saat var!'],
        ],
        durt: ['Koliler birikti, hepsi yarınmış gibi bakıyor!', 'Kapıda tır var, o bugünden!', 'Ben size demin mi dedim, birazdan mı?', 'Acele edin, servis kaçacak!'],
        noktalar: [
            { x: .55, y: .36, ad: 'Koli', b: 1, ozel: 'etiket', yazi: 'Etikette üretim saati 14.20. Emre’nin telefonu 14.10 diyor.', kim: 'e', soz: 'Bu koli bizden on dakika ileride.' },
            { x: .76, y: .15, ad: 'Kırmızı lamba', b: 3, yazi: 'Depo kapıyı kapatmış. Gerekçe: “Gelecekten mal alınmaz.”', kim: 't', soz: 'Açıkçası haklı.' },
            { x: .09, y: .5, ad: 'Sunucu', b: 2.4, yazi: 'Yazıcı da hat da saati aynı yerden alıyor.', kim: 't', soz: 'Biri şaşarsa hepsi beraber şaşar.' },
            { x: .88, y: .7, ad: 'Not', b: 3.4, yazi: '“SERVİS 18.00 KAÇMASIN!” Üç kere üstünden geçilmiş.', kim: 'e', soz: 'Bu acı yaşanmış.' },
            { x: .43, y: .68, ad: 'Bilgi işlemci', rx: .48, ry: .52, b: 1.9, yazi: '“Geçen hafta servis üç kere kaçtı. Bu hafta hiç!”', kim: 't', soz: 'Ne değişti?' },
        ],
        supheli: [
            { ad: 'Etiket yazıcısı', alt: 'Canı ne isterse basıyor', ozel: 'etiketk', yanlis: 'Yeni yazıcı taktık. O da on dakika sonrasını yazıyor, ama daha net.' },
            { ad: 'Duvar saati', alt: 'Fazla kendinden emin', sahne: [.279, .124, 4], dogru: true },
            { ad: 'Huysuz depo', alt: 'Bahane arıyor', sahne: [.76, .15, 3], yanlis: 'Depoyu ikna ettik, artık her şeyi alıyor. Az önce salı gününü teslim aldı.' },
        ],
        tamir: { tur: 'saat', sahne: 's5', is: 'Uzun kolu çevir, saati 14.10 yap', bitti: 'Koliler bugüne döndü.' },
        olay: { "k": ["s5 .73 .15 2.5", "#koli", "s5 .27 .1 2.6"], "c": ["s5 .27 .1 2.5", "s5 .73 .15 2.6", "#koli"], "s": ["ara5 .5 .45 1.1", "ara5 .5 .42 1.5", "ara5 .5 .42 1.9", "ara5 .5 .42 1.3", "ara5 .5 .42 2.1"] },
        gecmis: { etiket: 'Pazartesi, 17.58', sahne: 'fb5', ekran: true, satir: [['m', 'Saati on dakika ileri alırsam kimse servisi kaçırmaz.'], ['m', 'Dâhiyim.']] },
        son: { satir: [['t', 'Servis için ayrı zil kurduk. Saate kimse dokunmuyor.'], ['m', 'Saat kaç?'], ['e', 'Altıyı on geçiyor.'], ['m', 'Eski saatle mi, yeni saatle mi?'], ['e', 'Servis yeni saatle gitti.']] },
    },
    {
        ad: 'Ham domates', arayan: 'Salça ustası', yer: 'Domates ayırma bandı', yol: '2 saat sonra, sepetle',
        video: 'salca', yuz: [.45, .32, 1.5], kesit: .1, ton: 105, sahne: 's6', oran: .25,
        kart: 'Makine kıpkırmızı domatese ham diyor!',
        konusma: [
            ['m', 'Makine kıpkırmızı domatese ham diyor!'],
            ['m', 'İki kamyon domates bekliyor! Daha nasıl kızarsınlar?'],
            ['m', 'Biz bir şeye dokunmadık, süpürdük o kadar! Siz nasıl sistem kuruyorsunuz?'],
        ],
        cevap: [
            ['Belki domates utanmıştır.', 'Utansa kızarır! Makine ona da ham diyor!'],
            ['Hemen bakıyoruz.', 'Gelirken tuz getirin, bekleyenleri yiyoruz!'],
        ],
        durt: ['Kamyoncu salatalık yüklemeye gitti!', 'Turpu denedik, ona da ham dedi!', 'Salça kazanı boş kaynıyor!', 'Üçüncü kamyon kapıda, o da kırmızı!'],
        noktalar: [
            { x: .18, y: .585, ad: 'Domates', b: 4, yazi: 'Dışı kırmızı, içi kırmızı. Emre tuz istedi.', kim: 'e', soz: 'Bir tane daha inceleyeyim.' },
            { x: .32, y: .15, ad: 'Ekran', rx: .5, b: 1.5, yazi: 'Kameranın gördüğü domates yemyeşil.', kim: 't', soz: 'Gözü görüyor, ama yeşil görüyor.' },
            { x: .71, y: .41, ad: 'Kamera', b: 2.8, yazi: 'Camı tertemiz. Emre elini altına soktu, ekranda uzaylı eli çıktı.', kim: 'e', soz: 'Ben iyi miyim?' },
            { x: .92, y: .36, ad: 'Tavandan sarkan kablo', rx: .9, b: 3, yazi: 'Bir uçtan bir uca uzanıyor, yanıp sönüyor.', kim: 't', soz: 'Burası geçen hafta bu kadar neşeli değildi.' },
            { x: .25, y: .47, ad: 'Duvardaki yazı', b: 2, yazi: '“Mutlu Yıllar Salça Ailesi.” Yarısı inmiş, yarısı direniyor.', kim: 't', soz: 'Süsleri kim kaldırıyor? Belli ki kimse.' },
        ],
        supheli: [
            { ad: 'Çekingen domates', alt: 'Daha kızaracak', png: 'domates', yanlis: 'Üç gün beklettik. Artık salça istemiyor, sirke istiyor.' },
            { ad: 'Renk körü kamera', alt: 'Gözü bozulmuş', sahne: [.71, .42, 2.8], yanlis: 'Yeni kamera taktık. Domatesi daha net görüyor: net yeşil.' },
            { ad: 'Yılbaşı süsü', alt: 'Tatil bitti, o bitmedi', png: 'sus', dogru: true },
        ],
        tamir: { tur: 'surukle', sahne: 'f6', is: 'Yeşil ışıklı süsü kameranın önünden aşağı çek', nesne: 'sus', w: .5, bas: [.55, .43], son: [.5, .83], bitti: 'Olgun. Olgun. Olgun.' },
        olay: { "k": ["s6 .5 .17 1.6", "s6 .25 .65 2", "s6 .5 .5 1.5"], "c": ["s6 .5 .2 1.4", "f6 .55 .45 1.3", "s6 .3 .65 2.2"], "s": ["son6 .5 .3 1.3", "son6 .5 .5 1.1", "son6 .5 .5 1.5", "son6 .5 .5 1.9"] },
        gecmis: { etiket: '30 Aralık', sahne: 's6', satir: [['m', 'Şuraya da asalım, bant karanlık kalmasın.'], ['d', 'Ham.', null, 'Kamera']] },
        son: { satir: [['t', 'Kameraya kendi ışığını ve kapağını taktık.'], ['m', 'Süsü de yemekhaneye astık.'], ['e', 'Çorba niye yeşil?'], ['m', 'O ıspanak.']] },
    },
    {
        ad: 'Bizi tanımıyor', arayan: 'Ustabaşı', yer: 'Fabrika girişi', yol: '20 dakika sonra',
        video: 'ustabasi', yuz: [.46, .3, 1.6], kesit: .08, ton: 110, sahne: 's7', oran: .62,
        kart: 'Yirmi yıllık işçiyim, kapı beni tanımıyor!',
        konusma: [
            ['m', 'Yirmi yıllık işçiyim, kapı beni tanımıyor!'],
            ['m', 'Kimseyi tanımıyor! Dışarıda altmış kişiyiz!'],
            ['m', 'Siz nasıl sistem kuruyorsunuz? Parmağımızı bastık, o kadar!'],
        ],
        cevap: [
            ['Kendinizi tanıttınız mı?', 'Tanıttım! Babamın adını bile söyledim!'],
            ['Hemen geliyoruz.', 'Gelin de bizi bir tanıştırın!'],
        ],
        durt: ['Yetmiş kişi olduk!', 'Müdür de dışarıda, onu da tanımadı!', 'İçeride kim çalışıyor o zaman?', 'Yakında biz de birbirimizi unutacağız!'],
        noktalar: [
            { x: .725, y: .54, ad: 'Parmak izi okuyucusu', b: 4.2, ry: .525, yazi: 'Camı parlıyor. Fazla parlıyor.', kim: 'e', soz: 'Parmağım yapıştı. Yardım eder misin?' },
            { x: .38, y: .53, ad: 'Kuyruk', rx: .34, ry: .5, b: 1.9, yazi: 'Herkes parmağını üflüyor, basıyor, sonra yalıyor.', kim: 't', soz: 'Yaladıktan sonra niye gülümsüyorlar?' },
            { x: .09, y: .46, ad: 'Kayıt ekranı', resim: 'kayit7', tam: 1, yazi: '12.40’a kadar herkes tanınmış. Sonra hiç kimse.', kim: 't', soz: 'Öğle arasında hepsi değişmiş olamaz.' },
            { x: .9, y: .6, ad: 'Çöp kutusu', b: 3.4, yazi: 'Altı boş tepsi, içinde fıstık kırıntısı.', kim: 'e', soz: 'Altı tepsi. Bize ayırmamışlar.' },
            { x: .87, y: .39, ad: 'Pano', resim: 'pano7', tam: 1, yazi: '“Hayırlı olsun! Ustabaşımız şef oldu.”', kim: 't', soz: 'Kutlama bugünmüş.' },
        ],
        supheli: [
            { ad: 'Terfi baklavası', alt: 'Herkese ikram edilmiş', png: 'baklava', dogru: true },
            { ad: 'Kibirli okuyucu', alt: 'Kimseyi beğenmiyor', sahne: [.72, .525, 4.4], yanlis: 'Yenisini taktık. İlk basanı tanıdı, ikincide o da yapıştı.' },
            { ad: 'Çiçeği burnunda şef', alt: 'Sabah ustabaşıydı, yüzü değişti', sahne: [.38, .47, 3.4], yanlis: 'Ustabaşını eski işine döndürdük. Kapı onu yine tanımadı, şimdi o da bizi tanımıyor.' },
        ],
        tamir: { tur: 'sil', sahne: 'f7', is: 'Parmağını gezdir, camı sil', cam: [.498, .624, .131], bitti: 'Hoş geldin ustabaşı' },
        olay: { "k": ["f7 .5 .4 1.3", "f7 .5 .38 1.8", "f7 .5 .64 1.6"], "c": ["f7 .5 .4 1.2", "f7 .5 .38 1.9", "f7 .5 .64 1.4"], "s": ["ara7 .5 .4 1.2", "ara7 .5 .38 1.7", "ara7 .5 .4 1.4", "ara7 .5 .64 1.7"] },
        gecmis: { etiket: 'Bugün, 12.41', sahne: 'f7', satir: [['m', 'Ye ye, şef oldum! Elini sonra yıkarsın.'], ['d', 'Cık.', null, 'Okuyucu']] },
        son: { satir: [['t', 'Girişe ıslak mendil koyduk.'], ['m', 'Bir tepsi size ayırmıştım.'], ['e', 'Nerede?'], ['m', 'İçeride. Giremedik ki.']] },
    },
    {
        ad: 'Görünmez forklift', arayan: 'Bekçi', yer: 'Fabrika avlusu', yol: '35 dakika sonra',
        video: 'bekci', yuz: [.47, .35, 1.5], kesit: .1, ton: 92, sahne: 's8', oran: .5,
        kart: 'Avluda forklift var, göremiyoruz!',
        konusma: [
            ['m', 'Avluda forklift var, göremiyoruz!'],
            ['m', 'Geri geri geliyor, bip bip bip! Arkada hiçbir şey yok!'],
            ['m', 'Siz nasıl sistem kuruyorsunuz?'],
        ],
        cevap: [
            ['Ne renk forklift?', 'Görünmez diyorum! Görünmez renk!'],
            ['Kaçmayın, geliyoruz.', 'Siz de arkanıza bakarak gelin!'],
        ],
        durt: ['Yine geri geliyor!', 'Yükleme durdu, herkes duvara yapıştı!', 'Bir işçi görünmez forklifte yol verdi!', 'Sus bakayım. Size demedim.'],
        noktalar: [
            { x: .8, y: .52, ad: 'Forkliftler', rx: .76, ry: .5, b: 2, yazi: 'Üçü de park yerinde, anahtarları asılı. Yoldaki karpuz kamyonu da kapalı, şoförü uyuyor.', kim: 'e', soz: 'Dördüncüsü varsa çok iyi saklanıyor.' },
            { x: .09, y: .43, ad: 'Uyarı hoparlörü', b: 3.4, yazi: 'Fişini çektik. “Bip bip” yine geldi.', kim: 't', soz: 'Demek ses bundan çıkmıyor.' },
            { x: .36, y: .612, ad: 'Pencerenin önü', rx: .34, ry: .59, b: 4, yazi: 'Çekirdek kabukları. Hepsi çok küçük kırılmış.', kim: 't', soz: 'Bekçinin ağzı bu kadar küçük mü?' },
            { x: .13, y: .6, ad: 'Bekçinin masası', rx: .15, ry: .595, b: 4, yazi: 'Bir simit, iki bardak. Biri çay, biri su.', kim: 'e', soz: 'Su bardağı yüksük kadar.' },
            { x: .705, y: .63, ad: 'İşçi', ry: .57, b: 3.2, yazi: '“Bip bipten sonra ‘kolay gelsin’ de dedi.”', kim: 't', soz: 'Forkliftler kolay gelsin demez.' },
        ],
        supheli: [
            { ad: 'Azan hoparlör', alt: 'Kendi kendine ötüyor', sahne: [.09, .43, 3.6], yanlis: 'Hoparlörü söktük. Çantada sustu, avluda ötmeye devam ediyor.' },
            { ad: 'Karpuz kamyonu', alt: 'Geri geri satış yapıyor', sahne: [.43, .395, 3.6], yanlis: 'Kamyondan iki karpuz aldık, tatlı çıktı. Bip bip hâlâ avluda.' },
            { ad: 'Bekçinin misafiri', alt: 'Örtünün altında dinleniyor', sahne: [.37, .55, 3.6], dogru: true },
        ],
        tamir: { tur: 'surukle', sahne: 'f8', is: 'Çekirdeği kafese sürükle', nesne: 'cekirdek', w: .22, bas: [.5, .87], son: [.5, .5], bitti: 'Çıtır. Çıtır. Sessizlik.' },
        olay: { "k": ["s8 .25 .5 2.1", "s8 .2 .2 2", "s8 .25 .5 2.5"], "c": ["s8 .2 .3 2", "s8 .25 .5 2.2", "s8 .2 .2 2.3"], "s": ["f8 .5 .45 1.1", "f8 .5 .4 1.5", "f8 .5 .42 1.9"] },
        gecmis: { etiket: 'Geçen ay', sahne: 'f8', satir: [['m', 'Evde canı sıkılıyordu, yanıma aldım.'], ['d', 'Bip bip bip!', null, 'Papağan'], ['m', 'Aferin oğlum!']] },
        son: { satir: [['t', 'Forkliftlere sesin yanında mavi ışık da taktık.'], ['m', 'Papağan da arka odaya geçti.'], ['d', 'Siz nasıl sistem kuruyorsunuz?', null, 'Papağan']] },
    },
    {
        ad: 'Kibar robot', arayan: 'Üretim şefi', yer: 'Koli dizen robot kol', yol: '1 saat sonra',
        video: 'sef', yuz: [.5, .3, 1.5], kesit: .1, ton: 118, sahne: 's9', oran: .55,
        kart: 'Robot her koliden sonra bize el sallıyor!',
        konusma: [
            ['m', 'Robot her koliden sonra bize el sallıyor!'],
            ['m', 'Önce biz de salladık. Yedi yüz koli oldu, kolumuz koptu!'],
            ['m', 'Siz nasıl sistem kuruyorsunuz? Bu sabah açtık, böyleydi!'],
        ],
        cevap: [
            ['Karşılık vermeyin.', 'Veremiyoruz zaten, ayıp oluyor!'],
            ['Kime sallıyor?', 'Hepimize! Ayrım yapmıyor!'],
        ],
        durt: ['Şimdi de eğilip selam verdi!', 'Yarım iş çıkıyor, ama çok nazik!', 'Gece vardiyası bununla vedalaşamadı!', 'Sallamayın dedim, yüz buluyor!'],
        noktalar: [
            { x: .59, y: .2, ad: 'Robot kol', rx: .5, ry: .27, b: 1.7, yazi: 'Koliyi düzgün koyuyor, sonra üç kere el sallıyor. Hep üç.', kim: 't', soz: 'Bozuk kol böyle düzenli sallamaz.' },
            { x: .3, y: .775, ad: 'Boş alan', rx: .4, ry: .82, b: 1.7, yazi: 'El salladığı yerde kimse yok. Yerde tebeşirle “burada durun” yazıyor.', kim: 'e', soz: 'Yazı yere bu kadar yakın. Duranlar kısaymış.' },
            { x: .15, y: .56, ad: 'Kumanda panosu', resim: 'p9k', tam: 1, yazi: 'Seçme düğmesi 1’de değil, 2’de. Yanında yapışkan bir parmak izi.', kim: 't', soz: '1 iş. 2 gösteri. Kime?' },
            { x: .46, y: .655, ad: 'Robotun gövdesi', b: 4, yazi: 'Üstünde kalp şeklinde bir çıkartma var. Altında ne kablo var ne düğme.', kim: 'e', soz: 'Bunu biz yapıştırmadık. Keşke yapıştırsaydık.' },
            { x: .81, y: .8, ad: 'Yerde bir kâğıt', resim: 'resim9', tam: 1, yazi: 'Pastel boyayla robot resmi. Robotun kirpikleri var.', kim: 't', soz: 'Ressam ünlü değil. Henüz.' },
        ],
        supheli: [
            { ad: 'Yorulan motor', alt: 'Kolu uyuşmuş', sahne: [.3, .4, 3.4], yanlis: 'Motoru değiştirdik. Artık iki kat coşkulu sallıyor.' },
            { ad: 'Âşık robot', alt: 'Kalbini açık açık taşıyor', sahne: [.44, .65, 3.4], yanlis: 'Kalbi söktük. Robot yine salladı, ama kırgın. Geri yapıştırdık.' },
            { ad: 'Dünkü okul gezisi', alt: 'Kırk kişi, ikişerli sıra', sahne: [.81, .8, 3.2], dogru: true },
        ],
        tamir: { tur: 'cevir', sahne: 'p9', is: 'Düğmeyi 2’den 1’e çevir', nesne: 'dugme9', yer: [.5, .6525, .33], bas: 45, son: -45, bitti: 'Koli. Koli. Koli. Selam yok.' },
        olay: { "k": ["s9 .6 .25 1.6", "s9 .55 .4 1.2", "s9 .15 .58 2.2"], "c": ["s9 .5 .4 1.15", "s9 .65 .2 2", "s9 .5 .4 1.3"], "s": ["f9 .5 .45 1.2", "f9 .6 .45 1.6", "f9 .4 .5 1.3"] },
        gecmis: { etiket: 'Dün, 14.00', sahne: 's9', satir: [['d', 'Çocuklar, robota hoşça kal deyin.', null, 'Öğretmen'], ['m', 'O da size desin.']] },
        son: { satir: [['t', 'Gösteri artık bir saat sonra kendi kapanıyor.'], ['m', 'İş hızlandı. Ama sabahları biraz soğuk.'], ['e', 'Sabah ilk açılışta bir kere sallıyor. Onu bıraktık.']] },
    },
    {
        ad: 'Her şey Sakarya’ya', arayan: 'Sevkiyat sorumlusu', yer: 'Sevkiyat ofisi', yol: '45 dakika sonra',
        video: 'sevk', yuz: [.5, .33, 1.5], kesit: .1, ton: 124, sahne: 's10', oran: .45,
        kart: 'Bütün siparişler Sakarya’ya gidiyor!',
        konusma: [
            ['m', 'Bütün siparişler Sakarya’ya gidiyor!'],
            ['m', 'Trabzon’a çıkan tır Sakarya’da! Sakarya’da yer kalmadı!'],
            ['m', 'Ben bir şey değiştirmedim! Siz nasıl sistem kuruyorsunuz?'],
        ],
        cevap: [
            ['Sakarya ne diyor?', 'Teşekkür ediyor! Durun diyor!'],
            ['Yeni gönderim yapmayın.', 'Yapmıyorum! Kendi yazıyor!'],
        ],
        durt: ['Otoparkı da doldurmuşuz!', 'Ankara diyorum, Sakarya anlıyor!', 'Şoförler orada piknik yapıyor!', 'Sakarya’ya şube mi açsak?'],
        noktalar: [
            { x: .48, y: .47, ad: 'Sipariş ekranı', resim: 'ekran10', tam: 1, yazi: 'Şehir kutusunda “SSSSSSSSS” yazıyor. İlk öneri Sakarya.', kim: 't', soz: 'S ile başlayan ilk şehir o.' },
            { x: .18, y: .775, ad: 'Telefon', resim: 'tel10', tam: 1, yazi: 'Sakarya’daki müşteri bir koli çivi istemiş.', kim: 'e', soz: 'Üç yüz palet gitti. Ömür boyu çivi.' },
            { x: .8, y: .775, ad: 'Masa', rx: .8, ry: .805, b: 2.6, yazi: 'Peçetenin üstünde yarım simit.', kim: 'e', soz: 'Çıtır. Şahitlik yapabilir.' },
            { x: .4, y: .7, ad: 'Klavye', rx: .29, ry: .696, b: 4.6, yazi: 'Bir tuş ötekilerden biraz aşağıda duruyor.', kim: 't', soz: 'Altında bir şey var gibi.' },
            { x: .5, y: .235, ad: 'Duvardaki harita', rx: .5, ry: .165, b: 1.25, yazi: 'Sakarya’ya on dört raptiye batırılmış. Kutusu da on dörtlük, eksik yok.', kim: 'm', soz: 'Gidenleri işaretliyordum. Raptiye bitti.' },
        ],
        supheli: [
            { ad: 'Simidin susamı', alt: 'Küçük, ama çok çalışkan', png: 'susam', dogru: true },
            { ad: 'Hemşeri sistem', alt: 'Memleketini özlemiş', sahne: [.47, .47, 2.2], yanlis: 'Programı baştan kurduk. Açılır açılmaz Sakarya dedi, özlem büyükmüş.' },
            { ad: 'Kaçak raptiye', alt: 'Haritadan düşmüş olabilir', sahne: [.34, .17, 5], yanlis: 'Raptiyeleri söküp saydık: on dört, tamam. O sırada Sakarya’ya bir tır daha çıktı.' },
        ],
        tamir: { tur: 'surukle', sahne: 'f10', is: 'Susamı tuşun altından çek', nesne: 'susam', w: .1, bas: [.5, .555], son: [.5, .86], ust: [.36, .42, .64, .553], bitti: 'TRABZON. ANTALYA. ANKARA.' },
        olay: { "k": ["s10 .42 .17 1.8", "s10 .27 .17 2.8", "s10 .5 .52 1.6"], "c": ["s10 .45 .3 1.3", "s10 .27 .17 2.4", "s10 .5 .5 2"], "s": ["ara10 .5 .45 1.6", "ara10 .75 .82 2", "ara10 .5 .45 1.8", "ara10 .75 .82 2.3"] },
        gecmis: { etiket: 'Bu sabah, 08.10', sahne: 's10b', satir: [['m', 'Bir ısırık daha, sonra başlıyorum.'], ['d', 'Tık. Sssssssss.', null, 'Tuş']] },
        son: { satir: [['t', 'Şehri artık sipariş getiriyor. Çıkmadan bir de soruyor.'], ['m', 'Simit yiyebilir miyim?'], ['t', 'Yiyebilirsiniz.'], ['m', 'Sakarya teşekkür için simit yollamış.']] },
    },
    {
        ad: 'Üçüncü katın sırrı', arayan: 'Ambar şefi', yer: 'Dört katlı ambar', yol: '30 dakika sonra, merdivenle',
        video: 'ambar', yuz: [.66, .29, 1.6], kesit: .08, ton: 108, sahne: 's11', oran: .45,
        kart: 'Asansör üçüncü kata çıktı, bir daha inmedi!',
        konusma: [
            ['m', 'Yük asansörü üçüncü kata çıktı, bir daha inmedi!'],
            ['m', 'Çağırıyorum gelmiyor! Küs gibi!'],
            ['m', 'Kumandasını siz yaptınız! Siz nasıl sistem kuruyorsunuz? Asansöre elimizi sürmedik!'],
        ],
        cevap: [
            ['Güzellikle çağırdınız mı?', 'Çağırdım! İkinci kattan bana güldüler!'],
            ['Üçüncü katta kim var?', 'Yemekhane! Yemekhane asansörü niye tutsun?'],
        ],
        durt: ['Buzdolabını merdivenden çıkarıyoruz, acele edin!', 'Hâlâ üç yazıyor!', 'İkinci kattayız, dinleniyoruz!', 'Buzdolabı da yoruldu!'],
        noktalar: [
            { x: .645, y: .51, ad: 'Çağırma düğmesi', rx: .68, b: 4.4, yazi: 'Basınca ışığı yanıyor, yukarıdan “dınn” sesi geliyor. Buzdolabı daha hiç binmemiş, sırada.', kim: 't', soz: 'Duymuş. Gelemiyor.' },
            { x: .375, y: .305, ad: 'Kat göstergesi', resim: 'kat11', tam: 1, yazi: '3 yazıyor. Yanında küçük bir yazı: “KAPI AÇIK.”', kim: 'e', soz: 'Kapısı açık asansör inmez. Haklı.' },
            { x: .84, y: .69, ad: 'Merdiven', b: 3.2, yazi: 'Basamaklarda tuzlu su damlaları. Emre tattı: “Lahana.”', kim: 't', soz: 'Niye tadıyorsun?' },
            { x: .37, y: .69, ad: 'Aşçı', ry: .58, b: 2.1, yazi: '“Ben bir kere indirip çıkardım, ellerim doluydu.”', kim: 't', soz: 'Neyle doluydu?' },
            { x: .8, y: .345, ad: 'Yemek listesi', resim: 'menu11', tam: 1, yazi: 'Turşunun altı iki kere çizilmiş.', kim: 'e', soz: 'Çok iddialı bir menü.' },
        ],
        supheli: [
            { ad: 'Küskün asansör', alt: 'Gönlü alınmamış', resim: 'ara11', yer: [.375, .52, 2.2], yanlis: 'Üç kişi özür diledi. Işığı yandı, yerinden oynamadı.' },
            { ad: 'Turşu bidonu', alt: 'Yemekhanenin gözdesi', png: 'bidon', dogru: true },
            { ad: 'Ağır buzdolabı', alt: 'Asansörün gözünü korkutmuş', sahne: [.07, .61, 3], yanlis: 'Buzdolabını ikinci kata taşıdık. Asansör hâlâ üçte, belimiz de bizde değil.' },
        ],
        tamir: { tur: 'surukle', sahne: 'f11', is: 'Turşu bidonunu kapının arasından mutfağa it', nesne: 'bidon', w: .25, bas: [.32, .6], son: [.68, .79], bitti: '3… 2… 1… Dınn!' },
        olay: { "k": ["s11 .37 .3 2.4", "s11 .37 .3 3", "s11 .85 .55 2.4"], "c": ["s11 .37 .3 2.2", "s11 .85 .5 2.2", "s11 .84 .33 2.8"], "s": ["ara11 .4 .4 1.5", "ara11 .15 .68 2", "ara11 .15 .68 2.4", "ara11 .4 .4 1.3"] },
        gecmis: { etiket: 'Bugün, 09.20', sahne: 'f11', nesne: ['bidon', .32, .6, .25], satir: [['d', 'Sen şurada dur, kapı kapanmasın. Hemen dönüyorum.', null, 'Aşçı'], ['d', '(Durur.)', null, 'Bidon']] },
        son: { satir: [['t', 'Kapı iki dakika açık kalırsa artık yukarıda zil çalıyor.'], ['m', 'Buzdolabını da çıkardık.'], ['e', 'Kaça?'], ['m', 'Üçe. Turşu içinmiş.']] },
    },
    {
        ad: 'Bayılan terminaller', arayan: 'Mal kabulcü', yer: 'Deponun köşesi', yol: '50 dakika sonra',
        video: 'malkabul', yuz: [.52, .42, 1.5], kesit: .2, ton: 128, sahne: 's12', oran: .5,
        kart: 'Bu köşeye gelen el terminali bayılıyor!',
        konusma: [
            ['m', 'Bu köşeye gelen el terminali bayılıyor!'],
            ['m', 'Öbür tarafta turp gibi, burada gidiyor! Uğursuz köşe!'],
            ['m', 'Duvara kadar her yere baktık, biz bir şey yapmadık! Siz nasıl sistem kuruyorsunuz?'],
        ],
        cevap: [
            ['Ayağını yukarı kaldırın.', 'Kaldırdık! Altında marka yazıyormuş!'],
            ['O köşeye kimse girmesin.', 'Girmiyoruz zaten, selam verip geçiyoruz!'],
        ],
        durt: ['Bir terminal daha gitti!', 'Köşeye nazar boncuğu astım, yetmedi!', 'Güzel bir koku geliyor, siz de alıyor musunuz?', 'Ayıldı! Yok, yine gitti!'],
        noktalar: [
            { x: .375, y: .6, ad: 'El terminali', b: 3.6, yazi: 'Burada “BAĞLANTI YOK” diyor. İki adım ötede, nazar boncuğunun tam altında çekiyor.', kim: 'e', soz: 'Ben de pazartesileri böyleyim.' },
            { x: .525, y: .235, ad: 'Kablosuz ağ kutusu', ry: .2, b: 3, yazi: 'Tam tepede, ışığı yanıyor.', kim: 't', soz: 'Sağlam. Konuşuyor, ama biri lafını kesiyor.' },
            { x: .58, y: .45, ad: 'Duvar', b: 2.4, yazi: 'Arkasından uğultu geliyor, sonra “dınn”. Terminal o anda ayılıyor.', kim: 't', soz: '“Dınn” deyince düzeldi. Not al.' },
            { x: .8, y: .345, ad: 'Havalandırma', b: 3, yazi: 'İçinden yaprak sarma kokusu geliyor. Limonlu.', kim: 'e', soz: 'Delil bu yönde. Ben gidiyorum.' },
            { x: .74, y: .8, ad: 'Saklama kabı', resim: 'kap12', tam: 1, yazi: 'İçinde sarma var, kapağında bir not.', kim: 't', soz: 'Arkada bir mutfak var.' },
        ],
        supheli: [
            { ad: 'Tembel ağ kutusu', alt: 'Canı istemeyince çekmiyor', sahne: [.525, .2, 3.6], yanlis: 'Yenisini taktık. Öğlene kadar konuştu, sonra o da sustu.' },
            { ad: 'Eski mikrodalga', alt: 'Kapağı biraz yorgun', png: 'mikro', dogru: true },
            { ad: 'Nazar boncuğu', alt: 'Bütün çekimi üstüne almış', sahne: [.17, .32, 4.4], yanlis: 'Boncuğu indirdik. Terminal yine bayıldı, üstüne lamba patladı.' },
        ],
        tamir: { tur: 'surukle', sahne: 'f12', is: 'Mikrodalgayı mutfağın öbür ucuna taşı', nesne: 'mikro', w: .34, bas: [.25, .51], son: [.68, .55], bitti: 'BAĞLANDI' },
        olay: { "k": ["s12 .36 .6 2", "s12 .45 .5 1.3", "s12 .17 .33 2.6"], "c": ["s12 .36 .6 1.7", "s12 .36 .62 2.6", "s12 .3 .5 1.5"], "s": ["ara12 .5 .2 1.8", "ara12 .17 .33 2.4", "ara12 .72 .82 2.2"] },
        gecmis: { etiket: 'Bu sabah', sahne: 'f12', nesne: ['mikro', .25, .51, .34], satir: [['d', 'Kapağı tam kapanmıyor ama ısıtıyor.', null, 'Nermin hanım'], ['d', 'Vınnnn.', null, 'Fırın'], ['d', '(Bayılır.)', null, 'Terminal']] },
        son: { satir: [['t', 'Eski fırın çöpe gitti, yenisi uzak köşede. Ağı da karışmayan kanala aldık.'], ['m', 'Köşe artık uğurlu mu?'], ['e', 'Çok. Nermin hanım bir tabak bıraktı.']] },
    },
    {
        ad: 'Dondurma çorbası', arayan: 'Dondurmacı', yer: 'Soğuk hava deposu', yol: '15 dakika sonra, koşarak',
        video: 'dondurmaci', yuz: [.43, .28, 1.6], kesit: .07, ton: 112, sahne: 's13', oran: .5,
        kart: 'Ekran eksi otuz diyor, dondurmalar çorba oldu!',
        konusma: [
            ['m', 'Deponun ekranı eksi otuz diyor, dondurmalar çorba oldu!'],
            ['m', 'Soğutucu da çalışmıyor! “Yeterince soğuk” diyormuş!'],
            ['m', 'Siz nasıl sistem kuruyorsunuz? Ona kötü bir şey yapmadık, tam tersi!'],
        ],
        cevap: [
            ['Kaşıkla mı geliyoruz?', 'Kepçeyle gelin! Vanilya kapıya dayandı!'],
            ['Kapıyı kapalı tutun.', 'Kapalı! Altından çilek sızıyor!'],
        ],
        durt: ['Külahlar suya girdi!', 'Çikolatayla çilek birleşti, yeni bir şey oldu!', 'Mont giydim, terledim!', 'Limonlu dayanıyor, limonlu güçlü!'],
        noktalar: [
            { x: .255, y: .285, ad: 'Ekran', resim: 'ekran13', tam: 1, yazi: 'Eksi otuz yazıyor. Emre kazağını çıkardı.', kim: 'e', soz: 'Ben mi yanlışım, ekran mı?' },
            { x: .66, y: .285, ad: 'Soğutucu', rx: .75, ry: .25, b: 2.1, yazi: 'Sapasağlam, içi de boş. Ekrana bakıp dinleniyor.', kim: 't', soz: 'Soğuk sanıyor. Görevini bitirmiş.' },
            { x: .47, y: .7, ad: 'Dondurma', b: 1.5, yazi: 'Üç kova, tek göl. Emre kaşık istedi.', kim: 't', soz: 'Delil yenmez.' },
            { x: .155, y: .455, ad: 'Kayıt defteri', resim: 'kayit13', tam: 1, yazi: 'Alarm iki gün çalmış, üçüncü gün susmuş.', kim: 't', soz: 'Ateşi mi var?' },
            { x: .85, y: .52, ad: 'Atkı', ry: .44, b: 2, yazi: 'Ucu sarkıyor, damlıyor. Öbür ucu duvardaki küçük kutuya dolanmış.', kim: 'e', soz: 'Kutuya sarılmış. Şefkatle.' },
        ],
        supheli: [
            { ad: 'Mavi buz torbası', alt: 'İyilik olsun diye gelmiş', png: 'buz', dogru: true },
            { ad: 'Yalancı ekran', alt: 'Hava atıyor', sahne: [.255, .285, 2.8], yanlis: 'Ekranı değiştirdik. Eksi otuzu daha büyük yazıyor.' },
            { ad: 'Kaçak külah', alt: 'Soğutucuya sıkışmış olabilir', sahne: [.38, .785, 4], yanlis: 'Külahları topladık. İki taneydi, Emre’den sonra bir. Depo hâlâ sıcak.' },
        ],
        tamir: { tur: 'surukle', sahne: 'f13', sonra: 'f13b', is: 'Buz torbasını sensörün üstünden kaldır', nesne: 'buz', w: .78, bas: [.5, .55], son: [.5, .88], bitti: '+9 °C. Soğutucu uyandı.' },
        olay: { "k": ["s13 .3 .28 2.2", "s13 .75 .25 2", "s13 .5 .7 1.7"], "c": ["s13 .5 .5 1.2", "s13 .75 .72 2.2", "s13 .25 .74 2.2"], "s": ["ara13 .8 .4 1.9", "ara13 .5 .7 1.6", "ara13 .5 .7 2", "ara13 .5 .5 1.3"] },
        gecmis: { etiket: 'Perşembe', sahne: 'f13', nesne: ['buz', .5, .55, .78], satir: [['m', 'Yine ötüyor yavrum. Ateşin mi var senin?'], ['d', '(Susar.)', null, 'Sensör']] },
        son: { satir: [['t', 'Alarm, kapı açık kaldığı için çalıyormuş. Kapıya kendi kapanan kol taktık.'], ['m', 'Karışanı satmadım. Adını “Sürpriz” koydum.'], ['e', 'Kaç top kaldı?'], ['m', 'Üç bardak. Pipetle içiyorum.']] },
    },
    {
        ad: 'Halay çeken vidalar', arayan: 'Paketleme ustası', yer: 'Vida doldurma makinesi', yol: '40 dakika sonra',
        video: 'vidaci', yuz: [.56, .3, 1.5], kesit: .07, ton: 100, sahne: 's14', oran: .5,
        kart: 'Vidalar kutuya girmiyor, halay çekiyor!',
        konusma: [
            ['m', 'Vidalar kutuya girmiyor, kol kola halay çekiyor!'],
            ['m', 'Kutular boş gidiyor! Müşteri “vida nerede” diyor, “düğünde” mi diyeyim?'],
            ['m', 'Siz nasıl sistem kuruyorsunuz? Makineye dokunan yok, yanına bile yaklaşmadık!'],
        ],
        cevap: [
            ['Halay başı kim?', 'Uzun bir vida! Elinde mendil eksik!'],
            ['Makineyi durdurun.', 'Durdurdum! Vidalar durmuyor!'],
        ],
        durt: ['Somunlar da katıldı!', 'Anahtarım da gitti, geri gelmiyor!', 'Saatim durdu, onu da çağırıyorlar!', 'Takı töreni ne zaman?'],
        noktalar: [
            { x: .5, y: .5, ad: 'Vidalar', b: 2.8, yazi: 'Zincir gibi tutunmuşlar, hepsi kutunun aynı yanına eğiliyor.', kim: 't', soz: 'Hepsini aynı yerden biri çağırıyor.' },
            { x: .45, y: .34, ad: 'Doldurma ağzı', b: 2.2, yazi: 'Tam ortalı, sağlam. Vida düz düşüyor, kutuya yaklaşınca yana kaçıyor.', kim: 'e', soz: 'Son anda vazgeçiyor.' },
            { x: .19, y: .7, ad: 'Emre’nin cebi', rx: .27, ry: .68, b: 3.6, yazi: 'Anahtarlığı cebinden çıkmaya çalışıyor. Emre uzaklaştı, vidalar yine aynı yana eğildi.', kim: 'e', soz: 'Beni de düğüne çekiyor.' },
            { x: .47, y: .755, ad: 'Makinenin altı', b: 3.4, yazi: 'Tozda dört köşe bir iz, yanından bir kablo geçiyor.', kim: 't', soz: 'Buraya dün ağır bir şey koymuşlar.' },
            { x: .82, y: .72, ad: 'Usta', ry: .63, b: 1.9, yazi: 'Ayağıyla tempo tutuyor. “Ne dinliyorsunuz?” diye sorduk.', kim: 'm', soz: 'Makinenin sesini! Ritmi var!' },
        ],
        supheli: [
            { ad: 'Emre’nin anahtarlığı', alt: 'Cebinde duramıyor', sahne: [.31, .685, 4.6], yanlis: 'Emre’yi dışarı çıkardık. Halay bozulmadı, anahtarlık camdan bakıyor.' },
            { ad: 'Yapışkan vidalar', alt: 'Yağı fazla kaçmış', sahne: [.49, .5, 3.6], yanlis: 'Hepsini tek tek sildik. Tertemiz halay çekiyorlar.' },
            { ad: 'Ustanın hoparlörü', alt: 'Bası güzel geliyor', png: 'hoparlor', dogru: true },
        ],
        tamir: { tur: 'surukle', sahne: 'f14', is: 'Hoparlörü kutunun altından çek', nesne: 'hoparlor', w: .56, bas: [.5, .58], son: [.5, .87], bitti: 'Şıngır. Kutu dolu.' },
        olay: { "k": ["s14 .47 .47 2.5", "s14 .47 .42 2.8", "s14 .47 .3 2.5"], "c": ["s14 .45 .35 2.5", "s14 .47 .47 2.8", "s14 .47 .45 2.5"], "s": ["ara14 .75 .36 2", "ara14 .45 .4 1.5", "ara14 .5 .5 1.2", "ara14 .45 .55 2.2"] },
        gecmis: { etiket: 'Dün akşam', sahne: 'f14', nesne: ['hoparlor', .5, .58, .56], satir: [['m', 'Kasetçalar üstte dursa müdür görür. Altta dursun, bası da güzel gelir.'], ['d', 'Dum tıs.', null, 'Hoparlör'], ['d', '(İlk adımı atar.)', null, 'Vida']] },
        son: { satir: [['t', 'Hoparlörü makineden iki metre uzağa astık. Boş kutu da artık hatta geçmiyor.'], ['m', 'Müzik serbest mi?'], ['t', 'Serbest.'], ['m', 'Vidalar duymasın ama.']] },
    },
    {
        ad: 'Bu sefer biz aradık', arayan: 'Emre', yer: 'Bizim ofis', yol: 'Üç adım sonra',
        video: 'emre', yuz: [.45, .39, 1.6], kesit: .18, ton: 140, sahne: 's15', oran: .5,
        kart: 'Ofisin ışıkları on dakikada bir sönüyor!',
        konusma: [
            ['m', 'Ofisin ışıkları on dakikada bir sönüyor!'],
            ['m', 'Ben hiçbir şeye dokunmadım!'],
            ['m', 'Siz nasıl… Bunu biz kurmuştuk, değil mi?'],
        ],
        cevap: [
            ['Fişi takılı mı?', 'Ben dört yıllık teknik elemanım! Fiş ne alaka?'],
            ['Hemen geliyorum.', 'Yan masadasın zaten.'],
        ],
        durt: ['Yine söndü!', 'Karanlıkta yanlış çayı içtim!', 'Kantarcı dayıyı arayalım, o anlar!', 'Müşteriler böyle mi hissediyordu?'],
        noktalar: [
            { x: .48, y: .31, ad: 'Ampul', b: 3, yazi: 'Sağlam. Emre kalkıp bakınca kendi yandı.', kim: 'e', soz: 'Ben bakınca utandı.' },
            { x: .76, y: .24, ad: 'Tavandaki küçük göz', ry: .17, b: 4, yazi: 'Hareket görünce ışığı açıyor, görmeyince kapatıyor.', kim: 't', soz: 'Elektrik boşa gitmesin diye. Fikir benimdi.' },
            { x: .2, y: .62, ad: 'Yeni koltuklar', resim: 'etiket15', tam: 1, yazi: 'Etiketi hâlâ üstünde.', kim: 'e', soz: 'Doğru yazmışlar.' },
            { x: .42, y: .715, ad: 'Çay tepsisi', b: 4, yazi: 'Herkesin eli uzanacak yerde. Kimse kalkmıyor.', kim: 't', soz: 'Bunu da biz düzenledik.' },
            { x: .66, y: .74, ad: 'Telefon', rx: .61, ry: .738, b: 4.6, yazi: 'Dayı güldü: “Ben kimseye ah etmem evladım. Fişe baktınız mı?” Baktık, dedik.', kim: 'd', kimAd: 'Kantarcı dayı', soz: 'Kendinize baktınız mı?' },
        ],
        supheli: [
            { ad: 'Kantarcı dayının ahı', alt: 'Fişi sorduk diye tutmuş', sahne: [.6, .735, 5], yanlis: 'Dayıdan özür diledik. Affetti, ekmek istedi. Işık yine söndü.' },
            { ad: 'Bizim ekip', alt: 'Koltuklardan çok memnun', resim: 'ekip15', yer: [.5, .45, 1.15], dogru: true },
            { ad: 'Yorgun ampul', alt: 'Mesai bitmeden uyuyor', sahne: [.48, .28, 3.6], yanlis: 'Yenisini taktık. On dakika sonra o da uyudu.' },
        ],
        tamir: { tur: 'salla', sahne: 'f15', sonra: 's15', is: 'Parmağını sağa sola götür, tavana el salla', nesne: 'el15', w: .36, bas: [.5, .55], bitti: 'Işık geldi. Biz buradaymışız.' },
        olay: { "k": ["s15 .48 .28 1.8", "s15 .5 .7 1.7", "s15 .3 .6 1.7"], "c": ["s15 .5 .4 1.2", "s15 .48 .28 2.2", "s15 .8 .6 1.8"], "s": ["ara15 .48 .28 1.8", "ara15 .5 .72 1.8", "ara15 .5 .5 1.3", "ara15 .48 .28 2.4"] },
        gecmis: { etiket: 'On dakika önce', sahne: 'ekip15', satir: [['d', '(On dakikadır kimse kımıldamadı.)', null, 'Koltuklar'], ['d', 'Tık.', null, 'Lamba']] },
        son: { satir: [['t', 'Süreyi yarım saat yaptık.'], ['d', 'Siz nasıl sistem kuruyorsunuz?', null, 'Kantarcı dayı'], ['m', 'Dayı, biz hiçbir şeye dokunmadık.'], ['d', 'Ondan sönmüş zaten.', null, 'Kantarcı dayı']] },
    },
];
/* dosyası olan replikler: s/<ad>.mp3 (r + bölüm + satır harfi) */
const SESLER = Object.fromEntries("r1a r1b r1c r1e r1f r1g r1h r1i r1j r2a r2b r2c r2e r2f r2g r2i r2j r2k r3a r3b r3c r3e r3f r3h r3i r3j r3k r4a r4b r4c r4e r4f r4g r4h r4i r4j r4k r5a r5b r5c r5e r5f r5g r5h r5i r5j r5k r5l r5m".split(' ').map(a => [a, 1]));
'use strict';
{
    const app = document.getElementById('app'), canli = document.getElementById('canli');
    const KURU = new URLSearchParams(location.search).has('hizli'); // otomatik deneme için
    const bekle = ms => new Promise(r => setTimeout(r, KURU ? Math.min(ms, 30) : ms));
    const R = n => `s/${n}.webp`, V = n => `v/${n}.mp4`, P = n => `v/${n}.jpg`;
    const E = { m: null, e: 'Emre', t: 'Teknisyen', d: '' };
    /* ---------- çerezsiz ziyaret sayacı: yalnız yayındaki adreste, deneme girişleri sayılmaz; yüklenmezse oyun etkilenmez ---------- */
    const SAYAC = /github\.io$/.test(location.hostname) && !/[?&]deneme/.test(location.search), sayildi = new Set();
    const sayAc = () => { try {
        if (!SAYAC)
            return;
        const b = document.createElement('script');
        b.type = 'module';
        b.src = 'https://static.cloudflareinsights.com/beacon.min.js';
        b.setAttribute('data-cf-beacon', '{"token": "e8d4ba234d8b4fba9e95aefba3cc073d"}');
        document.body.append(b);
    }
    catch (_a) { } };
    const say_ = ad => { try {
        if (!SAYAC || sayildi.has(ad))
            return;
        sayildi.add(ad);
        const f = document.createElement('iframe');
        f.src = `say/${ad}/`;
        f.title = '';
        f.tabIndex = -1;
        f.setAttribute('aria-hidden', 'true');
        f.style.cssText = 'position:fixed;left:-9px;top:0;width:2px;height:2px;border:0;opacity:0;pointer-events:none';
        document.body.append(f);
    }
    catch (_a) { } };
    /* ---------- kayıt ---------- */
    const ANAHTAR = 'hatniyedurdu1';
    let kayit = { sonuc: {}, gunler: [], ses: true };
    try {
        kayit = Object.assign(Object.assign({}, kayit), JSON.parse(localStorage.getItem(ANAHTAR) || '{}'));
    }
    catch (_a) { }
    const yaz = () => { try {
        localStorage.setItem(ANAHTAR, JSON.stringify(kayit));
    }
    catch (_a) { } };
    const gunNo = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    const seri = () => { let n = 0, g = gunNo(); const s = new Set(kayit.gunler); if (!s.has(g))
        g--; while (s.has(g)) {
        n++;
        g--;
    } return n; };
    const acik = () => {
        if (!AYAR.yayin)
            return BOLUMLER.length;
        const dn = new URLSearchParams(location.search); // Instagram adresin sonuna kendi ekini koyar
        if (dn.has('deneme'))
            return Math.min(BOLUMLER.length, +dn.get('deneme') || 1); // yayin gununden once telefonda denemek icin
        const [y, a, g] = AYAR.yayin.split('-').map(Number);
        const n = gunNo() - Math.floor(Date.UTC(y, a - 1, g) / 864e5);
        return n < 0 ? 0 : Math.min(BOLUMLER.length, n + 2); // ilk gün iki arıza, sonra her gün bir yeni
    };
    /* ---------- ses: efektler kodla üretilir, replikler dosyadan; hepsi aynı ses yolundan çıkar ---------- */
    let ac = null;
    const ctx = () => { try {
        ac !== null && ac !== void 0 ? ac : (ac = new (window.AudioContext || window.webkitAudioContext)());
        if (ac.state === 'suspended')
            ac.resume();
        sessizKip();
    }
    catch (_a) { } return ac; };
    /* iPhone sessiz kipteyken kod sesleri duyulmaz: sessiz bir döngü çalınca telefon sayfayı video gibi sayar */
    let dongu = null;
    function sessizKip() {
        try {
            if (navigator.audioSession)
                navigator.audioSession.type = 'playback';
        }
        catch (_a) { }
        if (!/iP(hone|ad|od)/.test(navigator.userAgent))
            return;
        if (!dongu) {
            const n = 4410, b = new DataView(new ArrayBuffer(44 + n)), y = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
            y(0, 'RIFF');
            b.setUint32(4, 36 + n, true);
            y(8, 'WAVEfmt ');
            b.setUint32(16, 16, true);
            b.setUint16(20, 1, true);
            b.setUint16(22, 1, true);
            b.setUint32(24, 44100, true);
            b.setUint32(28, 44100, true);
            b.setUint16(32, 1, true);
            b.setUint16(34, 8, true);
            y(36, 'data');
            b.setUint32(40, n, true);
            for (let i = 0; i < n; i++)
                b.setUint8(44 + i, 128);
            dongu = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' })));
            dongu.loop = true;
        }
        if (dongu.paused && kayit.ses)
            dongu.play().catch(() => { });
    }
    document.addEventListener('visibilitychange', () => { if (!ac)
        return; if (document.hidden) {
        sus();
        app.querySelectorAll('.klip video').forEach(v => v.pause());
        dongu === null || dongu === void 0 ? void 0 : dongu.pause();
        ac.suspend();
    }
    else {
        ac.resume();
    } });
    function bip(f, s = .1, tur = 'sine', g = .12, t = 0, f2) {
        if (!kayit.ses || !ctx())
            return;
        const o = ac.createOscillator(), k = ac.createGain(), z = ac.currentTime + t;
        o.type = tur;
        o.frequency.setValueAtTime(f, z);
        if (f2)
            o.frequency.exponentialRampToValueAtTime(f2, z + s);
        k.gain.setValueAtTime(0.0001, z);
        k.gain.linearRampToValueAtTime(g, z + .008);
        k.gain.exponentialRampToValueAtTime(.0001, z + s);
        o.connect(k).connect(ac.destination);
        o.start(z);
        o.stop(z + s + .02);
    }
    const fx = {
        zil() { var _a; for (let i = 0; i < 6; i++) {
            bip(880, .07, 'square', .035, i * .09);
            bip(1108, .07, 'square', .035, i * .09 + .045);
        } (_a = navigator.vibrate) === null || _a === void 0 ? void 0 : _a.call(navigator, [200, 100, 200]); },
        tik() { bip(520, .06, 'triangle', .16, 0, 760); },
        bul() { bip(660, .1, 'triangle', .16); bip(990, .16, 'triangle', .16, .09); },
        hata() { bip(220, .2, 'sawtooth', .08, 0, 150); bip(150, .35, 'sawtooth', .08, .2, 90); },
        oldu() { [523, 659, 784, 1047].forEach((f, i) => bip(f, .22, 'triangle', .15, i * .1)); },
        sok() { bip(300 + Math.random() * 200, .12, 'sawtooth', .05, 0, 1400); },
        al() { bip(900, .15, 'square', .05); bip(650, .15, 'square', .05, .16); },
    };
    /* replikler: bölüm açılınca indirilir, karakterin ağzı sesin saatine bakar */
    const TAMPON = {};
    const tampon = n => { var _a; return (_a = TAMPON[n]) !== null && _a !== void 0 ? _a : (TAMPON[n] = fetch(`s/${n}.mp3`).then(r => { if (!r.ok)
        throw 0; return r.arrayBuffer(); }).then(b => new Promise((t, h) => ctx().decodeAudioData(b, t, h))).catch(() => { delete TAMPON[n]; return null; })); };
    let calan = null;
    function sus() { const c = calan; calan = null; if (c) {
        try {
            c.k.onended = null;
            c.k.stop();
        }
        catch (_a) { }
        c.bitti();
    } }
    function cal(b, ofs = 0, bitti = () => { }) {
        sus();
        const k = ac.createBufferSource();
        k.buffer = b;
        k.connect(ac.destination);
        const s = { k, t0: ac.currentTime - ofs, sure: b.duration, bitti };
        k.onended = () => { if (calan === s) {
            calan = null;
            bitti();
        } };
        k.start(0, ofs);
        return calan = s;
    }
    const gecen = s => ac.currentTime - s.t0 - (ac.outputLatency || ac.baseLatency || 0);
    BOLUMLER.forEach((B, i) => {
        const ver = (r, h) => { const n = `r${i + 1}${h}`; r[2] = n in SESLER ? n : null; };
        B.konusma.forEach((r, j) => ver(r, 'abc'[j]));
        B.cevap.forEach((r, j) => ver(r, 'ef'[j]));
        [...B.gecmis.satir, ...B.son.satir].forEach((r, j) => ver(r, 'ghijklmnop'[j]));
    });
    /* ---------- küçük yardımcılar ---------- */
    const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
    const IKON = {
        tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1 11.400 11.400 0 0 0 .57 3.600 1 1 0 0 1-.25 1z"/></svg>',
        ses: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="d" d="M17 9a4 4 0 0 1 0 6M19.500 6.500a8 8 0 0 1 0 11"/></svg>',
        sus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/></svg>',
        carpi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
        onay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13l6 6L21 5"/></svg>',
        cay: d => `<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M4 2h16c0 7-4 9-4 14s3 6 3 11c0 3-3 5-7 5s-7-2-7-5c0-5 3-6 3-11S4 9 4 2z" fill="${d ? '#c8321e' : 'none'}" stroke="${d ? '#7a1408' : '#b9a78f'}" stroke-width="2"/></svg>`,
    };
    let tekrarCiz = null, sayac = 0, SAHNE = null;
    function ekran(sinif, ic, cikis = true) {
        sayac++;
        sus();
        SAHNE = null;
        tekrarCiz && removeEventListener('resize', tekrarCiz);
        tekrarCiz = null;
        const s = el(`<section class="e ${sinif}">${ic}</section>`);
        const b = el(`<button class="ses" aria-label="Sesi aç veya kapat">${kayit.ses ? IKON.ses : IKON.sus}</button>`);
        b.onclick = ev => { ev.stopPropagation(); kayit.ses = !kayit.ses; yaz(); b.innerHTML = kayit.ses ? IKON.ses : IKON.sus; app.querySelectorAll('.klip video').forEach(v => { v.muted = !kayit.ses; }); if (!kayit.ses) {
            sus();
            dongu === null || dongu === void 0 ? void 0 : dongu.pause();
        }
        else
            fx.tik(); };
        s.append(b);
        if (cikis) {
            const c = el(`<button class="ses cik" aria-label="Ana sayfaya dön">${IKON.carpi}</button>`);
            c.onclick = ev => { ev.stopPropagation(); ev_(); };
            s.append(c);
        }
        app.replaceChildren(s);
        return s;
    }
    const canliMi = n => n === sayac;
    const video = n => `<div class="dolu"><video src="${V(n)}" poster="${P(n)}" muted loop autoplay playsinline></video></div>`;
    /* Söz gelirken konuşan yüz görünmez, olayın kendisi görünür. Tek istisna çekimde gerçekten söylenen söz (KLIP).
       kadraj: "resim x y yakınlık [x2 y2 yakınlık2] [robot] [+nesne x y en]" ya da "#özel"; x,y 0-1, odak ekranın üst yarısına gelir */
    function goster(kat, kod) {
        if (!kat || !kod || kat.dataset.kod === kod)
            return;
        kat.dataset.kod = kod;
        const d = el('<div class="dolu cek"></div>'), eski = [...kat.children];
        const bitir = () => { kat.append(d); requestAnimationFrame(() => requestAnimationFrame(() => eski.forEach(x => x.remove()))); };
        if (kod[0] === '#') {
            d.append(el(`<div class="ozelk">${OZEL[kod.slice(1)]()}</div>`));
            return bitir();
        }
        const [once, ek] = kod.split(' +'), P_ = once.split(' '), rob = P_.at(-1) === 'robot' && P_.pop(), [ad, ...q] = P_, vid = ad.endsWith('.mp4'), k = q.map(Number);
        const t = el(`<div class="tual">${vid ? `<video class="zemin" src="v/${ad}" poster="v/${ad.replace('mp4', 'jpg')}" muted playsinline autoplay></video>` : `<img class="zemin" src="${R(ad)}" alt="">`}</div>`);
        if (ek) {
            const [n, x, y, w] = ek.split(' ');
            t.append(el(`<img class="koy" src="${R(n)}" alt="" style="left:${x * 100}%;top:${y * 100}%;width:${w * 100}%">`));
        }
        d.append(t);
        bitir();
        const [x0, y0, b0, x1 = x0, y1 = y0, b1 = b0 * 1.1] = k, sure = 3600;
        let bas = performance.now();
        const f = z => {
            if (!t.isConnected && z - bas > 200)
                return;
            const a = Math.min(1, Math.max(0, (z - bas) / sure)), u = k.length > 3 ? a * a * (3 - 2 * a) : a, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, b = b0 + (b1 - b0) * u;
            const w = d.clientWidth, h = d.clientHeight, W = Math.max(w, h * 9 / 16) * b, H = W * 16 / 9, s = (v, L, l, o) => Math.max(l - L, Math.min(0, l * o - v * L));
            t.style.cssText = `width:${W}px;height:${H}px;left:${s(x, W, w, .5)}px;top:${rob ? h * .36 - y * H : s(y, H, h, .36)}px`;
            requestAnimationFrame(f);
        };
        f(bas);
        if (rob)
            robotYuru(t);
    }
    /* sahneyi çerçeveyi dolduracak biçimde yerleştirir; oran: dikey kırpmada üstten pay */
    function yerles(cer, tual, oran = .3) {
        const f = () => { const w = cer.clientWidth, h = cer.clientHeight, W = Math.max(w, h * 9 / 16), H = W * 16 / 9; tual.style.cssText += `;width:${W}px;height:${H}px;left:${(w - W) / 2}px;top:${(h - H) * oran}px`; };
        f();
        tekrarCiz = f;
        addEventListener('resize', f);
    }
    const yakinStil = (src, x, y, b) => `background-image:url(${src});background-size:${b * 100}% auto;background-position:${b > 1 ? Math.max(0, Math.min(100, (x * b - .5) / (b - 1) * 100)) : 50}% `;
    function yakin(d, src, x, y, b) {
        const f = () => { const w = d.clientWidth, h = d.clientHeight, W = Math.max(w * b, h * 9 / 16), H = W * 16 / 9; const s = (v, L, l) => Math.max(l - L, Math.min(0, l / 2 - v * L)); d.style.backgroundImage = `url(${src})`; d.style.backgroundSize = `${W}px ${H}px`; d.style.backgroundPosition = `${s(x, W, w)}px ${s(y, H, h)}px`; };
        requestAnimationFrame(f);
    }
    const yuz = B => { const [x, y, b] = B.yuz, H = b * 16 / 9, o = (v, L) => Math.max(0, Math.min(100, (v * L - .5) / (L - 1) * 100)); return `background-image:url(${P(B.video)});background-size:${b * 100}% auto;background-position:${o(x, b)}% ${o(y, H)}%`; };
    /* ---------- konuşma: replik çalar, yazı onunla birlikte gelir ---------- */
    async function soyle(kutu, B, [kim, yazi, ses, ad], kadraj) {
        const n = sayac, isim = ad || E[kim] || (kim === 'm' ? B.arayan : ''), S = SAHNE || {}, alan = app.firstElementChild;
        kutu.replaceChildren(el(`<div class="kim"></div>`), el(`<p class="soz ${kim}1"></p>`), el(`<button class="devam">Dokun, devam et</button>`));
        kutu.children[0].textContent = isim;
        const p = kutu.children[1];
        canli.textContent = `${isim}: ${yazi}`;
        const h = [...yazi];
        let i = 0, tamam = false, z;
        alan.onclick = null;
        const ciz = () => { p.textContent = h.slice(0, i).join(''); const u = document.createElement('u'); u.textContent = h.slice(i).join(''); p.append(u); };
        ciz();
        const v = kim === 'm' && yazi === KLIP.soz ? S.klip : null;
        let b = null, sure = 0;
        const gizle = () => { if (S.klip && !S.klip.hidden) {
            S.klip.pause();
            S.klip.hidden = true;
        } };
        if (v) { // çekimdeki söz: sesi de videonun içinde, o yüzden dudakla birlikte gider
            v.muted = !kayit.ses;
            v.currentTime = 0;
            if (await Promise.race([v.play().then(() => true, () => false), bekle(3000).then(() => false)])) {
                if (!canliMi(n))
                    return;
                v.hidden = false;
                sure = v.duration;
            }
            else
                v.pause();
            if (!canliMi(n))
                return;
        }
        if (!sure) {
            gizle();
            goster(S.kat, kadraj);
            b = ses && kayit.ses && !KURU && ctx() ? await Promise.race([tampon(ses), bekle(2500)]) : null;
            if (!canliMi(n))
                return;
            if (b) {
                cal(b);
                sure = b.duration;
            }
        }
        const ton = { m: B.ton, e: 170, t: 235, d: 190 }[kim];
        await new Promise(bit => {
            z = setInterval(() => {
                if (!canliMi(n)) {
                    clearInterval(z);
                    return;
                }
                i++;
                ciz();
                if (!sure && !ses && i % 2 && /\p{L}/u.test(h[i - 1] || ''))
                    bip(ton * (1 + (h[i - 1].codePointAt(0) % 7) / 16), .055, 'triangle', .1);
                if (i >= h.length) {
                    clearInterval(z);
                    tamam = true;
                }
            }, KURU ? 1 : sure ? Math.max(16, Math.min(60, sure * 880 / h.length)) : 30);
            alan.onclick = () => { if (!tamam) {
                clearInterval(z);
                i = h.length;
                ciz();
                tamam = true;
            }
            else {
                alan.onclick = null;
                sus();
                if (v)
                    v.pause();
                fx.tik();
                bit();
            } };
        });
    }
    async function konus(kutu, B, satirlar, kadraj = []) { const n = sayac; for (const [j, s] of satirlar.entries()) {
        await soyle(kutu, B, s, kadraj[j]);
        if (!canliMi(n))
            return false;
    } return true; }
    /* ---------- saha çizgileri (zemin perspektifi) ---------- */
    const KOSE = [[.3, .53], [.7, .53], [.95, .89], [.05, .89]];
    const zemin = (() => {
        const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = KOSE, dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / d, h = (dx1 * sy - sx * dy1) / d;
        const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, c = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
        return (u, v) => { const w = g * u + h * v + 1; return [(a * u + b * v + x0) / w, (c * u + e * v + y0) / w]; };
    })();
    function sahaCiz() {
        const q = [], k = .011, kv = .014;
        const par = (u0, v0, u1, v1, n) => { for (let i = 0; i < n; i++) {
            const a = i / n, b = (i + 1) / n, U0 = u0 + (u1 - u0) * a, V0 = v0 + (v1 - v0) * a, U1 = u0 + (u1 - u0) * b, V1 = v0 + (v1 - v0) * b;
            const L = Math.hypot(U1 - U0, V1 - V0), nx = -(V1 - V0) / L * k, ny = (U1 - U0) / L * kv;
            q.push([[U0 + nx, V0 + ny], [U1 + nx, V1 + ny], [U1 - nx, V1 - ny], [U0 - nx, V0 - ny]]);
        } };
        par(0, 0, 1, 0, 3);
        par(1, 0, 1, 1, 4);
        par(1, 1, 0, 1, 3);
        par(0, 1, 0, 0, 4);
        par(0, .5, 1, .5, 3);
        par(.3, 0, .3, .17, 1);
        par(.3, .17, .7, .17, 1);
        par(.7, .17, .7, 0, 1);
        const C = [];
        for (let i = 0; i <= 24; i++) {
            const t = i / 24 * 2 * Math.PI;
            C.push([.5 + .17 * Math.cos(t), .5 + .13 * Math.sin(t)]);
        }
        for (let p = 0; p < 4; p++) {
            const s = C.slice(p * 6, p * 6 + 7);
            q.push([...s, ...s.map(([u, v]) => [.5 + (u - .5) * .87, .5 + (v - .5) * .87]).reverse()]);
        }
        return `<svg class="svg" viewBox="0 0 900 1600" aria-hidden="true">${q.map(s => `<polygon class="b" points="${s.map(([u, v]) => { const [x, y] = zemin(u, v); return `${(x * 900).toFixed(1)},${(y * 1600).toFixed(1)}`; }).join(' ')}"/>`).join('')}</svg>`;
    }
    function robotYuru(tual, nokta) {
        const r = el(`<div class="rob"><img src="${R('robot')}" alt=""></div>`);
        tual.append(r);
        const n = sayac;
        let t0 = performance.now(), dur = false;
        const f = t => {
            if (!canliMi(n) || dur || !r.isConnected)
                return;
            const s = ((t - t0) / 15000 + .55) % 1 * 4, k = Math.floor(s), a = s - k, [u, v] = [[a, 0], [1, a], [1 - a, 1], [0, 1 - a]][k], [x, y] = zemin(u, v), w = .2 + (y - .53) / .36 * .24;
            r.style.cssText = `left:${x * 100}%;top:${y * 100}%;width:${w * 100}%`;
            if (nokta)
                nokta.style.cssText = `left:${x * 100}%;top:${y * 100 - w * 24}%`;
            requestAnimationFrame(f);
        };
        requestAnimationFrame(f);
        return { git() { dur = true; r.animate([{}, { left: '50%', top: '50%', width: '12%', opacity: 1, offset: .9 }, { left: '50%', top: '49%', width: '10%', opacity: 0 }], { duration: 1500, fill: 'forwards' }); } };
    }
    const harita = (k) => `<div class="ozel" style="background:#0e2a3a"><svg viewBox="0 0 320 220" width="100%" style="max-height:100%"><g stroke="#1f4a61">${Array.from({ length: 15 }, (_, i) => `<path d="M${i * 24} 0V220M0 ${i * 24}H340"/>`).join('')}</g>${k ? '<text x="160" y="140" text-anchor="middle" font-size="96" font-family="Paytone" fill="#ffd23f">?</text>' : '<g fill="none" stroke="#37e08b" stroke-width="5" stroke-linejoin="round"><path d="M50 35h220v150H50zM160 35v150"/><circle cx="160" cy="110" r="32"/><path d="M50 78h34v64H50M270 78h-34v64h34" /></g><circle cx="270" cy="150" r="10" fill="#fff"/>'}</svg></div>`;
    const OZEL = {
        log: () => '<div class="ozel log"><div>10.05 <b>GAZOZ</b><br>10.20 <b>GAZOZ</b><br>10.35 <b>GAZOZ</b><br>10.50 <b>GAZOZ</b><br>11.05 <b>GAZOZ</b></div></div>',
        halka: () => '<div class="ozel" style="background:linear-gradient(160deg,#eef1f4,#aeb6bf)"><svg viewBox="0 0 200 120" width="260"><ellipse cx="100" cy="60" rx="60" ry="38" fill="#fff6" stroke="#5f93ad" stroke-width="7" stroke-dasharray="210 12 60 8" opacity=".75"/><ellipse cx="100" cy="60" rx="52" ry="32" fill="none" stroke="#fff" stroke-width="2"/><circle cx="172" cy="88" r="6" fill="#8cbdd4"/><circle cx="28" cy="26" r="4" fill="#8cbdd4"/></svg></div>',
        robot: () => '<div class="ozel" style="background:#cfd6dd"><img src="s/robot.webp" alt="" style="height:min(30vh,235px)"></div>',
        rulo: () => '<div class="ozel" style="background:#cfd6dd"><img src="s/rulo.webp" alt="" style="height:min(24vh,190px)"></div>',
        cizgi: () => '<div class="ozel" style="background:linear-gradient(170deg,#d9d6d4,#b3aeab)"><svg viewBox="0 0 320 220" width="100%"><path d="M-10 176L214 158L150 -10" fill="none" stroke="#c98f00" stroke-width="31" stroke-linejoin="round" opacity=".5" transform="translate(2 4)"/><path d="M-10 176L214 158L150 -10" fill="none" stroke="#ffcb1f" stroke-width="30"/></svg></div>',
        harita: () => harita(0), harita0: () => harita(1),
        etiket: () => '<div class="ozel" style="background:#c99a63;grid-auto-flow:column;gap:16px"><div style="background:#fff;padding:12px 14px;border-radius:5px;transform:rotate(-3deg)"><small>Üretim saati</small><div style="font:400 44px/1 var(--b)">14.20</div><div style="height:34px;margin-top:8px;background:repeating-linear-gradient(90deg,#111 0 3px,#fff 3px 5px,#111 5px 6px,#fff 6px 10px)"></div></div><div style="background:#111;color:#fff;padding:20px 16px;border-radius:18px;transform:rotate(4deg);border:4px solid #444"><small>Emre’nin telefonu</small><div style="font:400 44px/1 var(--b);color:var(--mavi)">14.10</div></div></div>',
        koli: () => '<div class="ozel"><div style="background:#fff;color:#111;padding:12px 14px;border-radius:5px;transform:rotate(-3deg)"><small>Üretim saati</small><div style="font:400 44px/1 var(--b)">14.20</div><div style="height:34px;margin-top:8px;background:repeating-linear-gradient(90deg,#111 0 3px,#fff 3px 5px,#111 5px 6px,#fff 6px 10px)"></div></div></div>',
        etiketk: () => '<div class="ozel" style="background:#c99a63"><div style="background:#fff;color:#111;padding:8px 10px;border-radius:5px;transform:rotate(-4deg);font:400 30px/1 var(--b)">14.20</div></div>',
    };
    const ipSvg = '<svg viewBox="0 0 100 130"><path d="M50 0C38 35 64 60 48 90S56 120 50 130" fill="none" stroke="#fff" stroke-width="2.500"/></svg>';
    /* ================= EKRANLAR ================= */
    function ev_() {
        const A = acik(), son = Math.max(0, A - 1), bos = BOLUMLER.findIndex((_, i) => i < A && !kayit.sonuc[i]), siradaki = bos < 0 ? (AYAR.yayin ? son : 0) : AYAR.yayin && A > 2 && !kayit.sonuc[son] ? son : bos, S = seri(), B = BOLUMLER[siradaki];
        const s = ekran('ev', `
    <div class="afis"><h1>Hat niye durdu?</h1><p class="alt">Müşteri kızgın. Suçlu, üç şüpheliden biri. Her gün bir arıza.</p>
      <div class="sahneci"><img class="a" src="${R('emre')}" alt="Emre"><img class="k" src="${R('tek')}" alt="Teknisyen">${S ? `<div class="rozet">${S} gündür<br>iş başında</div>` : ''}</div>
      <div class="taban"><div class="tape"></div>${A ? `<button class="btn cal">${IKON.tel}<span>Telefonu aç</span></button>` : '<div class="acilis"><b></b><span></span></div>'}<small></small></div></div>
    <div class="defter"><h2>Arıza defteri</h2><div class="liste"></div><p></p></div>`, false);
        s.querySelector('small').textContent = A ? `${B.arayan} arıyor` : '';
        s.querySelector('.defter>p').textContent = AYAR.yayin ? `${A < BOLUMLER.length ? 'Yeni arıza her gece yarısı gelir.\n' : ''}${AYAR.hesap}\n©\u00a0Otomasyon\u00a0Dünyası, tüm\u00a0hakları\u00a0saklıdır.` : `Deneme sürümü: bütün arızalar açık. Yayında her gün bir tane açılacak.`;
        const L = s.querySelector('.liste');
        BOLUMLER.forEach((b, i) => {
            const k = kayit.sonuc[i], r = el(`<button class="satir" ${i < A ? '' : 'disabled'}><i style="${yuz(b)}"></i><div><b></b><span></span></div><em>${k ? [0, 1, 2].map(j => IKON.cay(j < cay(k))).join('') : ''}</em></button>`);
            r.querySelector('b').textContent = i < A ? b.kart : `${i + 1}. arıza`;
            r.querySelector('span').textContent = i < A ? b.arayan : 'Henüz aramadı';
            r.onclick = () => ara(i);
            L.append(r);
        });
        const ac_ = s.querySelector('.acilis');
        if (ac_) {
            say_('bekleme-ekrani'); // ilk bölümden önce: bozuk bağlantı sanılmasın, geri sayım görünsün
            const [y, a, g] = AYAR.yayin.split('-').map(Number), acilis = new Date(y, a - 1, g), n = sayac, gun = Math.round((acilis - new Date().setHours(0, 0, 0, 0)) / 864e5);
            ac_.firstChild.textContent = gun <= 1 ? 'Bu gece 00.00’da açılıyor' : `Oyun ${g} Ocak 00.00’da açılıyor`;
            const say = () => { if (!canliMi(n))
                return clearInterval(z); const k = Math.ceil((acilis - Date.now()) / 1000); if (k <= 0) {
                clearInterval(z);
                return ev_();
            } ac_.lastChild.textContent = `${k >= 3600 ? `${k / 3600 | 0} saat ` : ''}${k >= 60 ? `${k / 60 % 60 | 0} dakika ` : ''}${k % 60} saniye kaldı.`; };
            const z = setInterval(say, 1000);
            say();
        }
        const c = s.querySelector('.cal');
        if (c)
            c.onclick = () => ara(siradaki);
    }
    const onYukle = B => {
        if (kayit.ses && ctx())
            [...B.konusma, ...B.cevap, ...B.gecmis.satir, ...B.son.satir].forEach(r => r[2] && tampon(r[2]));
        [B.sahne, B.tamir.sahne, B.gecmis.sahne, ...Object.values(B.olay).flat().map(k => k.split(' ')[0])].filter(k => k && !/mp4|#/.test(k)).forEach(n => { new Image().src = R(n); });
    };
    async function ara(i, red = 0) {
        const B = BOLUMLER[i];
        ctx();
        onYukle(B);
        const s = ekran('caliyor', `<div class="dolu"><img src="${P(B.video)}" alt=""></div><div class="kimlik"><i style="${yuz(B)}"></i><h2></h2><p></p></div>
    <div class="tuslar"><button class="ret"><span><svg viewBox="0 0 24 24" style="transform:rotate(135deg)">${IKON.tel.match(/<path.*\/>/)[0]}</svg></span>Reddet</button><button class="ac"><span>${IKON.tel}</span>Aç</button></div>`, false);
        s.querySelector('h2').textContent = B.arayan;
        s.querySelector('p').textContent = ['arıyor…', 'yine arıyor…', 'hâlâ arıyor…', 'kapının önünde, arıyor…'][Math.min(red, 3)];
        const n = sayac;
        fx.zil();
        const z = setInterval(() => canliMi(n) ? fx.zil() : clearInterval(z), 1900);
        s.querySelector('.ret').onclick = () => { fx.hata(); ara(i, red + 1); };
        s.querySelector('.ac').onclick = () => { fx.tik(); telefon(i); };
    }
    async function telefon(i) {
        say_(`bolum-${i + 1}-basladi`);
        const B = BOLUMLER[i], O = B.olay, s = ekran('', `<div class="kat"></div>${KLIP[B.video] ? `<div class="dolu klip"><video src="${V(KLIP[B.video])}" playsinline preload="auto" hidden></video></div>` : ''}<div class="golge"></div><div class="hatta">${IKON.tel}<b></b><span>00.00</span></div><div class="konus"></div>`), k = s.querySelector('.konus'), n = sayac;
        const kat = s.querySelector('.kat'), klip = s.querySelector('.klip video');
        SAHNE = { kat, klip };
        s.querySelector('.hatta b').textContent = B.arayan;
        if (klip) {
            klip.muted = !kayit.ses;
            klip.play().then(() => { if (klip.hidden)
                klip.pause(); }, () => { });
            klip.pause();
        } // dokunuşun içinde izin al: sonra sesli oynayabilsin
        let sn = 0;
        const sy = setInterval(() => { if (!canliMi(n))
            return clearInterval(sy); sn++; s.querySelector('.hatta span').textContent = `00.${String(sn % 60).padStart(2, '0')}`.replace('00', String(sn / 60 | 0).padStart(2, '0')); }, 1000);
        if (!await konus(k, B, B.konusma, O.k))
            return;
        if (klip)
            klip.hidden = true;
        goster(kat, O.c[0]);
        const cvp = await new Promise(r => { k.replaceChildren(...B.cevap.map(([a], j) => { const b = el('<button class="btn"></button>'); b.textContent = a; if (j)
            b.classList.add('kr'); b.onclick = ev => { ev.stopPropagation(); fx.tik(); r(j); }; return b; })); });
        if (!await konus(k, B, [['m', B.cevap[cvp][1], B.cevap[cvp][2]]], [O.c[cvp + 1]]))
            return;
        const a = ekran('ara', `<h2></h2><div class="tape"></div><p></p>`, false), m = sayac;
        a.querySelector('h2').textContent = B.yol;
        a.querySelector('p').textContent = B.yer;
        await bekle(1500);
        if (canliMi(m))
            saha(i);
    }
    function saha(i) {
        const B = BOLUMLER[i], D = { bakilan: new Set(), yanlis: new Set() };
        const s = ekran('saha', `<div class="cerceve"><div class="tual"><img class="zemin" src="${R(B.sahne)}" alt="${B.yer}"></div></div>
    <div class="alt-serit"><div class="tape"></div><div class="say"><b>0</b>ipucu</div><button class="btn" disabled>Önce iki ipucu bul</button></div>`);
        s.querySelector('.cik').style.cssText = 'left:auto;right:10px;top:62px';
        const tual = s.querySelector('.tual'), dug = s.querySelector('.alt-serit .btn'), sy = s.querySelector('.say b');
        yerles(s.querySelector('.cerceve'), tual, B.oran);
        if (B.saha)
            tual.append(el(sahaCiz()));
        if (B.balon)
            tual.append(el(`<div class="balon" style="left:60%;top:24%"><img src="${R('balon')}" alt="">${ipSvg}</div>`));
        const durt = t => {
            var _a;
            (_a = s.querySelector('.durtu')) === null || _a === void 0 ? void 0 : _a.remove();
            const d = el(`<div class="durtu"><i style="${yuz(B)}"></i><p></p></div>`);
            d.querySelector('p').textContent = t;
            s.append(d);
            const yer = () => {
                const kut = [...s.querySelectorAll('.nokta')].map(k => k.getBoundingClientRect()), H = s.clientHeight, h = d.offsetHeight;
                let b = 134; // ipucu noktasının üstüne gelme
                while (b < H - h - 105 && kut.some(k => k.bottom > H - b - h - 4 && k.top < H - b + 4))
                    b += 8;
                d.style.bottom = (b < H - h - 105 ? b : 34) + 'px';
            };
            yer();
            requestAnimationFrame(() => requestAnimationFrame(yer));
            bip(700, .08, 'square', .03);
            setTimeout(() => d.remove(), 2600);
        };
        durt('Buyurun, bakın! Biz dokunmadık!');
        B.noktalar.forEach((N, j) => {
            if (N.koy)
                tual.append(el(`<img class="koy" src="${R(N.koy[0])}" alt="" style="left:${N.x * 100}%;top:${N.y * 100}%;width:${N.koy[1] * 100}%">`));
            const b = el(`<button class="nokta" aria-label="${N.ad}" style="left:${N.x * 100}%;top:${N.y * 100}%">${IKON.onay}</button>`);
            tual.append(b);
            if (N.takip)
                robotYuru(tual, b);
            b.onclick = () => {
                var _a, _b;
                fx.bul();
                D.bakilan.add(j);
                b.classList.add('bak');
                sy.textContent = D.bakilan.size;
                const p = el(`<div class="perde"><div class="kagit" role="dialog" aria-label="${N.ad}"><div class="yakin"></div><h2></h2><p class="y"></p><div class="yorum"><i class="${N.kim === 'm' ? '' : N.kim}"></i><p></p></div><button class="btn">Tamam</button></div></div>`);
                const y = p.querySelector('.yakin');
                if (N.ozel)
                    y.append(el(OZEL[N.ozel]()));
                else if (N.tam)
                    y.style.cssText = `background:#e9e2d4 url(${R(N.resim)}) center/contain no-repeat`;
                else
                    yakin(y, R(N.resim || B.sahne), (_a = N.rx) !== null && _a !== void 0 ? _a : N.x, (_b = N.ry) !== null && _b !== void 0 ? _b : N.y, N.b);
                if (N.kim === 'm')
                    p.querySelector('i').style.cssText = yuz(B);
                else if (N.kim === 'd')
                    p.querySelector('i').style.cssText = yuz(BOLUMLER[0]); // telefondaki kantarcı dayı
                p.querySelector('h2').textContent = N.ad;
                p.querySelector('.y').textContent = N.yazi;
                p.querySelector('.yorum p').textContent = N.soz;
                const kapa = () => { p.remove(); const k = D.bakilan.size; if (k >= 2) {
                    dug.disabled = false;
                    dug.textContent = 'Suçluyu buldum';
                }
                else
                    dug.textContent = 'Bir ipucu daha bul'; if (k >= 1 && !N._d) {
                    N._d = 1;
                    durt(B.durt[(k - 1) % B.durt.length]);
                } b.focus({ preventScroll: true }); };
                p.querySelector('.btn').onclick = () => { fx.tik(); kapa(); };
                p.onclick = ev => { if (ev.target === p)
                    kapa(); };
                s.append(p);
                p.querySelector('.btn').focus({ preventScroll: true });
            };
            N._d = 0;
        });
        dug.onclick = () => { fx.tik(); supheli(i, D, s); };
    }
    function supheli(i, D, alan) {
        const B = BOLUMLER[i], p = el(`<div class="e sup" style="z-index:25"><h2>Suçlu kim?</h2><p>Yanlış suçlarsan bir bardak çay gider.</p></div>`);
        const g = el(`<button class="btn kr">Biraz daha bakayım</button>`);
        g.onclick = () => { fx.tik(); p.remove(); };
        B.supheli.forEach((S, j) => {
            const k = el(`<button class="s-kart ${D.yanlis.has(j) ? 'olmadi' : ''}"><i></i><div><b></b><span></span></div></button>`), r = k.querySelector('i');
            k.querySelector('b').textContent = S.ad;
            k.querySelector('span').textContent = S.alt;
            if (S.png) {
                const z = el('<u></u>');
                r.append(z);
                yakin(z, R(B.sahne), ...(S.arka || [.5, .5, 1.6]));
                r.append(el(`<img src="${R(S.png)}" alt="">`));
            }
            else if (S.ozel)
                r.append(el(OZEL[S.ozel]()));
            else
                yakin(r, R(S.resim || B.sahne), ...(S.sahne || S.yer));
            k.onclick = () => {
                var _a, _b;
                var _c;
                if (S.dogru) {
                    fx.oldu();
                    (_a = (_c = kayit.sonuc)[i]) !== null && _a !== void 0 ? _a : (_c[i] = { i: D.bakilan.size, y: D.yanlis.size, t: B.noktalar.length });
                    const gn = gunNo();
                    if (!kayit.gunler.includes(gn))
                        kayit.gunler = [...kayit.gunler, gn].slice(-400);
                    D.sonuc = { i: D.bakilan.size, y: D.yanlis.size, t: B.noktalar.length };
                    yaz();
                    tamir(i, D);
                    return;
                }
                fx.hata();
                (_b = navigator.vibrate) === null || _b === void 0 ? void 0 : _b.call(navigator, 120);
                D.yanlis.add(j);
                const q = el(`<div class="perde" style="z-index:30"><div class="kagit" role="dialog"><h2>Değilmiş.</h2><p class="y"></p><div class="yorum"><i class="${D.yanlis.size > 1 ? 't' : 'e'}"></i><p></p></div><button class="btn">Bir daha düşünelim</button></div></div>`);
                q.querySelector('.y').textContent = S.yanlis;
                q.querySelector('.yorum p').textContent = D.yanlis.size > 1 ? 'Bunu rapora yazmayalım.' : 'Müşteriye bunu sen söyle.';
                q.querySelector('.btn').onclick = () => { fx.tik(); q.remove(); k.classList.add('olmadi'); };
                alan.append(q);
            };
            p.append(k);
        });
        p.append(g);
        alan.append(p);
    }
    document.addEventListener('dragstart', e => e.preventDefault());
    function tamir(i, D) {
        const B = BOLUMLER[i], T = B.tamir, s = ekran('saha', `<div class="cerceve" style="bottom:0"><div class="tual"><img class="zemin" src="${R(T.sahne)}" alt=""></div></div><div class="is"></div><button class="yap" hidden>Emre yapsın</button>`);
        s.querySelector('.cik').style.cssText = 'left:auto;right:10px;top:62px';
        s.querySelector('.is').textContent = T.is;
        if (T.asagi)
            s.querySelector('.is').classList.add('asagi');
        const tual = s.querySelector('.tual'), yap = s.querySelector('.yap'), n = sayac;
        yerles(s.querySelector('.cerceve'), tual, T.asagi ? 0 : .4);
        setTimeout(() => yap.hidden = false, 6000);
        let bitik = false;
        const bitir = async () => { var _a; if (bitik)
            return; bitik = true; yap.remove(); if (T.sonra)
            tual.append(el(`<img class="zemin sonra" src="${R(T.sonra)}" alt="">`)); fx.oldu(); (_a = navigator.vibrate) === null || _a === void 0 ? void 0 : _a.call(navigator, [40, 40, 80]); const b = el('<div class="bitti"></div>'); b.textContent = T.bitti; s.append(b); await bekle(1700); if (canliMi(n))
            gecmis(i, D); };
        if (T.tur === 'surukle') {
            const h = el(`<div class="hedef" style="left:${T.son[0] * 100}%;top:${T.son[1] * 100}%"></div>`), o = el(`<div class="surukle" style="left:${T.bas[0] * 100}%;top:${T.bas[1] * 100}%;width:${T.w * 100}%"><img src="${R(T.nesne)}" alt="">${T.ip ? ipSvg : ''}</div>`);
            let kb = null;
            if (T.kablo) {
                kb = el('<svg class="svg" viewBox="0 0 900 1600"><path fill="none" stroke="#9b9793" stroke-width="17" stroke-linecap="round"/></svg>');
                tual.append(kb);
            }
            const koy = (x, y) => { o.style.left = x * 100 + '%'; o.style.top = y * 100 + '%'; if (kb) {
                const a = T.kablo[0] * 900, b = T.kablo[1] * 1600, X = (x - T.w * .42) * 900, Y = y * 1600;
                kb.firstChild.setAttribute('d', `M${a} ${b}C${a + 30} ${b + 20} ${X - 70} ${Y + 50} ${X} ${Y}`);
            } };
            tual.append(h, o);
            if (T.ust)
                tual.append(el(`<img class="ustte" src="${R(T.sahne)}" alt="" style="clip-path:inset(${T.ust[1] * 100}% ${100 - T.ust[2] * 100}% ${100 - T.ust[3] * 100}% ${T.ust[0] * 100}% round 24px)">`));
            koy(...T.bas);
            let px = [...T.bas], tut = null;
            const otur = () => { koy(...T.son); h.remove(); o.classList.add('tut'); o.onpointerdown = null; if (T.nesne === 'balon')
                o.animate([{}, { opacity: 0, transform: 'scale(.4)' }], { duration: 700, fill: 'forwards' }); bitir(); };
            o.onpointerdown = e => { if (bitik)
                return; o.setPointerCapture(e.pointerId); o.classList.add('tut'); tut = [e.clientX, e.clientY, ...px]; fx.tik(); };
            o.onpointermove = e => { if (!tut || bitik)
                return; const r = tual.getBoundingClientRect(); px = [tut[2] + (e.clientX - tut[0]) / r.width, tut[3] + (e.clientY - tut[1]) / r.height]; koy(...px); if (Math.hypot((px[0] - T.son[0]) * 9, (px[1] - T.son[1]) * 16) < 1.1) {
                tut = null;
                otur();
            } };
            o.onpointerup = o.onpointercancel = () => { tut = null; if (!bitik)
                o.classList.remove('tut'); };
            yap.onclick = otur;
        }
        else if (T.tur === 'sil') { // cam silme: parmak gezdikçe şerbet gider
            const [x, y, r] = T.cam, c = el(`<canvas class="silme" width="300" height="300" style="left:${(x - r) * 100}%;top:${(y - r * 9 / 16) * 100}%;width:${r * 200}%"></canvas>`), g = c.getContext('2d', { willReadFrequently: true });
            tual.append(c);
            const rs = (i => () => (i = i * 16807 % 2147483647) / 2147483647)(7), leke = new Path2D();
            {
                let a = -20;
                leke.moveTo(-20, -10);
                leke.lineTo(-20, 150);
                for (const [q, u] of [[17, 205], [21, 268], [14, 190], [24, 292], [16, 222], [19, 258]]) {
                    const w = q * 2, y = 140;
                    leke.bezierCurveTo(a + 4, y, a + 12, y, a + 12, y + 22);
                    leke.lineTo(a + 12, u - q);
                    leke.bezierCurveTo(a + 8, u + 8, a + 16 + w, u + 8, a + 12 + w, u - q);
                    leke.lineTo(a + 12 + w, y + 16);
                    leke.bezierCurveTo(a + 12 + w, y, a + 20 + w, y, a + 24 + w, y);
                    a += 24 + w - 8;
                }
                leke.lineTo(330, 140);
                leke.lineTo(330, -10);
                leke.closePath();
            } // üstten akan şerbet
            g.save();
            g.beginPath();
            g.arc(150, 150, 150, 0, 7);
            g.clip();
            const sb = g.createLinearGradient(0, 20, 0, 290);
            sb.addColorStop(0, '#d98a1ce6');
            sb.addColorStop(.6, '#c06d0cec');
            sb.addColorStop(1, '#8f4a06f2');
            g.fillStyle = sb;
            g.fill(leke);
            g.clip(leke);
            g.strokeStyle = '#7a3d0488';
            g.lineWidth = 7;
            g.stroke(leke);
            g.fillStyle = sb;
            g.fill(leke);
            g.lineCap = 'round';
            g.strokeStyle = '#fff3cfb0';
            g.lineWidth = 6;
            for (const [a, b, c] of [[6, 166, 190], [59, 170, 246], [104, 160, 172], [144, 172, 268], [202, 165, 205], [246, 168, 238], [60, 60, 61], [112, 34, 42]]) {
                g.beginPath();
                g.moveTo(a, b);
                g.lineTo(a, c);
                g.stroke();
            }
            for (const [a, b, c] of [[92, 84, .5], [196, 138, -.7]]) {
                g.save();
                g.translate(a, b);
                g.rotate(c);
                g.fillStyle = '#4f7a22';
                g.fillRect(-11, -6, 22, 13);
                g.fillStyle = '#8fb94a';
                g.fillRect(-11, -6, 22, 6);
                g.restore();
            }
            g.restore();
            let e0 = null, son = 0;
            const kalan = () => { const d = g.getImageData(0, 0, 300, 300).data; let k = 0, t = 0; for (let b = 0; b < 300; b += 10)
                for (let a = 0; a < 300; a += 10)
                    if (Math.hypot(a - 150, b - 150) < 138) {
                        t++;
                        if (d[(b * 300 + a) * 4 + 3] > 60)
                            k++;
                    } return k / t; };
            const ilk = kalan();
            const sil = (a, b) => { g.globalCompositeOperation = 'destination-out'; g.lineCap = 'round'; g.lineWidth = 62; g.beginPath(); g.moveTo(...(e0 || [a, b])); g.lineTo(a + .1, b); g.stroke(); e0 = [a, b]; if (++son % 6 === 0) {
                bip(700 + rs() * 500, .05, 'sine', .05, 0, 1300);
                if (!bitik && kalan() < ilk * .14) {
                    c.style.opacity = 0;
                    bitir();
                }
            } };
            const yr = e => { const q = c.getBoundingClientRect(); return [(e.clientX - q.left) / q.width * 300, (e.clientY - q.top) / q.height * 300]; };
            tual.style.touchAction = 'none';
            tual.onpointerdown = e => { tual.setPointerCapture(e.pointerId); e0 = null; sil(...yr(e)); };
            tual.onpointermove = e => { if (e.buttons || e.pointerType === 'touch')
                sil(...yr(e)); };
            tual.onpointerup = tual.onpointercancel = () => { e0 = null; if (!bitik && kalan() < ilk * .22) {
                c.style.opacity = 0;
                bitir();
            } };
            yap.onclick = async () => { for (let b = 20; b < 300 && canliMi(n); b += 40)
                for (let a = 0; a <= 300; a += 50) {
                    sil(b / 40 % 2 < 1 ? a : 300 - a, b);
                    await bekle(12);
                } if (!bitik) {
                c.style.opacity = 0;
                bitir();
            } };
        }
        else if (T.tur === 'cevir') { // seçme düğmesi: parmakla döndür, yerine otursun
            const [x, y, w] = T.yer, c = el(`<div class="cevir" style="left:${x * 100}%;top:${y * 100}%;width:${w * 100}%"><img src="${R(T.nesne)}" alt=""></div>`), ok = el(`<svg class="svg cevirok" viewBox="0 0 900 1600"><path d="M${x * 900 + 95} ${y * 1600 - 225}Q${x * 900} ${y * 1600 - 300} ${x * 900 - 95} ${y * 1600 - 225}m6 -46l-6 46l46 6"/></svg>`);
            tual.append(ok, c);
            let a = T.bas, tut = null, os = 0;
            const koy = () => c.style.transform = `translate(-50%,-50%) rotate(${a}deg)`;
            koy();
            const aci = e => { const r = c.getBoundingClientRect(); return Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180 / Math.PI; };
            const otur = () => { a = T.son; c.style.transition = 'transform .15s'; koy(); ok.remove(); bip(240, .06, 'square', .14); bitir(); };
            c.onpointerdown = e => { c.setPointerCapture(e.pointerId); tut = aci(e); fx.tik(); };
            c.onpointermove = e => { if (tut === null || bitik)
                return; const q = aci(e); let d = q - tut; if (d > 180)
                d -= 360; if (d < -180)
                d += 360; tut = q; a = Math.max(T.son - 8, Math.min(T.bas + 12, a + d)); const k = Math.round(a / 15); if (k !== os) {
                os = k;
                bip(900, .02, 'square', .05);
            } koy(); if (a < T.son + 9) {
                tut = null;
                otur();
            } };
            c.onpointerup = c.onpointercancel = () => tut = null;
            yap.onclick = otur;
        }
        else if (T.tur === 'salla') { // tavandaki göze el salla: yön dört kere değişince ışık gelir
            const [x0, y0] = T.bas, c = el(`<div class="elsalla" style="left:${x0 * 100}%;top:${y0 * 100}%;width:${T.w * 100}%"><img src="${R(T.nesne)}" alt=""></div>`);
            tual.append(c);
            let tut = null, uc = 0, yon = 0, kez = 0, x = x0;
            const koy = () => { c.style.left = x * 100 + '%'; c.firstChild.style.transform = `rotate(${(x - .5) * 70}deg)`; };
            const git = q => { x = Math.max(.14, Math.min(.86, q)); koy(); if ((x - uc) * yon >= 0) {
                if (!yon && Math.abs(x - uc) > .05)
                    yon = Math.sign(x - uc);
                if (yon)
                    uc = x;
            }
            else if (Math.abs(x - uc) > .09) {
                yon = -yon;
                uc = x;
                bip(520 + kez * 110, .06, 'sine', .1);
                if (++kez >= 4 && !bitik) {
                    c.classList.add('git');
                    bitir();
                }
            } };
            tual.style.touchAction = 'none';
            tual.onpointerdown = e => { if (bitik)
                return; tual.setPointerCapture(e.pointerId); tut = e.clientX - x * tual.clientWidth; if (!yon)
                uc = x; };
            tual.onpointermove = e => { if (tut !== null && !bitik)
                git((e.clientX - tut) / tual.clientWidth); };
            tual.onpointerup = tual.onpointercancel = () => tut = null;
            yap.onclick = async () => { for (let k = 0; k < 90 && !bitik && canliMi(n); k++) {
                git(.5 + .3 * Math.sin(k / 4));
                await bekle(25);
            } };
        }
        else if (T.tur === 'sok') {
            s.classList.add('sok');
            tual.append(el(sahaCiz()));
            const rob = robotYuru(tual), hep = [...tual.querySelectorAll('.b')];
            let kal = hep.length;
            const sok = b => { if (!b || b.classList.contains('git'))
                return; b.classList.add('git'); fx.sok(); if (--kal <= 3) {
                hep.forEach(x => x.classList.add('git'));
                rob.git();
                bitir();
            } };
            const isle = e => { var _a; const k = document.elementFromPoint(e.clientX, e.clientY); if ((_a = k === null || k === void 0 ? void 0 : k.classList) === null || _a === void 0 ? void 0 : _a.contains('b'))
                sok(k); };
            tual.style.touchAction = 'none';
            tual.onpointerdown = e => { isle(e); };
            tual.onpointermove = e => { if (e.buttons || e.pointerType === 'touch')
                isle(e); };
            yap.onclick = () => hep.forEach((b, j) => setTimeout(() => sok(b), j * 50));
        }
        else {
            tual.firstElementChild.classList.add('bulanik');
            const c = el('<div class="bsaat"><i class="a"></i><i class="u"></i><b></b></div>');
            s.append(c);
            let dk = 20, tut = null;
            const koy = () => { c.children[1].style.transform = `rotate(${dk * 6}deg)`; c.children[0].style.transform = `rotate(${60 + dk / 2}deg)`; c.children[2].textContent = `14.${String(Math.round(dk)).padStart(2, '0')}`; };
            koy();
            const aci = e => { const r = c.getBoundingClientRect(); return Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180 / Math.PI; };
            c.onpointerdown = e => { c.setPointerCapture(e.pointerId); tut = aci(e); };
            let os = 20;
            c.onpointermove = e => { if (tut === null || bitik)
                return; const a = aci(e); let d = a - tut; if (d > 180)
                d -= 360; if (d < -180)
                d += 360; tut = a; dk = Math.max(0, Math.min(40, dk + d / 6)); if (Math.round(dk) !== os) {
                os = Math.round(dk);
                bip(1200, .02, 'square', .05);
            } koy(); };
            c.onpointerup = c.onpointercancel = () => { tut = null; if (Math.abs(dk - 10) < 1.3) {
                dk = 10;
                koy();
                bitir();
            } };
            yap.onclick = () => { dk = 10; koy(); bitir(); };
        }
    }
    async function gecmis(i, D) {
        var _a;
        const B = BOLUMLER[i], G = B.gecmis, s = ekran(`gecmis ${G.gece ? 'gece' : ''}`, `${B.olay.g ? '<div class="kat"></div>' : `<div class="dolu cerc"><div class="tual"><img class="zemin" src="${R(G.sahne)}" alt=""></div></div>`}<div class="etiketi"></div><div class="golge" style="z-index:2"></div><div class="konus" style="z-index:4"></div>`);
        s.querySelector('.etiketi').textContent = G.etiket;
        s.querySelector('.etiketi').style.top = '64px';
        bip(400, .5, 'sine', .08, 0, 130);
        const t = s.querySelector('.tual');
        if (t) {
            yerles(s.querySelector('.cerc'), t, G.gece ? 0 : .2);
            if (G.nesne) {
                const [a, x, y, w] = G.nesne;
                t.append(el(`<img class="koy" src="${R(a)}" alt="" style="left:${x * 100}%;top:${y * 100}%;width:${w * 100}%">`));
            }
            if (G.balon)
                t.append(el(`<div class="balon" style="left:50%;top:17%"><img src="${R('balon')}" alt="">${ipSvg}</div>`));
            if (G.ekran)
                t.append(el('<div style="position:absolute;left:31%;top:27%;width:58%;text-align:center;font:800 15px Fig">Sistem saati<div style="font:400 50px/1.1 var(--b)">17.58</div><div style="display:inline-block;background:#111;color:#fff;border-radius:8px;padding:6px 14px">+10 dakika</div></div>'));
        }
        const k = s.querySelector('.konus');
        const n = sayac;
        SAHNE = { kat: s.querySelector('.kat') };
        for (const [j, r] of G.satir.entries()) {
            let a;
            if (G.gece && r[3] === 'Alarm') {
                a = el('<div class="alarm alarmli"></div>');
                s.append(a);
                for (let q = 0; q < 5; q++)
                    setTimeout(() => canliMi(n) && !calan && fx.al(), q * 340);
            }
            if (r[3] === 'Lamba') {
                s.append(el('<div class="karar"></div>'));
                bip(180, .05, 'square', .14);
            }
            if (r[1] === 'Bip!')
                bip(1500, .18, 'square', .06);
            if (!await konus(k, B, [r], [(_a = B.olay.g) === null || _a === void 0 ? void 0 : _a[j]]))
                return;
        }
        son(i, D);
    }
    async function son(i, D) {
        const B = BOLUMLER[i], S = B.son, s = ekran('', `<div class="kat"></div><div class="golge"></div><div class="konus"></div>`), k = s.querySelector('.konus'), n = sayac;
        SAHNE = { kat: s.querySelector('.kat') };
        for (const [j, r] of S.satir.entries()) {
            if (S.kimlik === j)
                s.append(el(`<div class="kimlikk"><div class="ust">Personel kartı</div><img src="${R('balon')}" alt=""><b>Balon Bey</b><span>Gece vardiyası, 03.00</span></div>`));
            if (!await konus(k, B, [r], [B.olay.s[j]]))
                return;
        }
        if (S.video && !KURU) { // sözler bitti: sessiz çay
            k.replaceChildren();
            s.querySelector('.golge').remove();
            const d = el(video(S.video)), v = d.firstElementChild;
            v.loop = false;
            s.querySelector('.kat').append(d);
            await new Promise(r => { v.onended = r; v.onerror = r; s.onclick = r; setTimeout(r, 4500); });
            if (!canliMi(n))
                return;
        }
        kart(i, D);
    }
    /* ---------- sonuç ---------- */
    const cay = k => k.y ? (k.y === 1 ? 1 : 0) : k.i <= 3 ? 3 : 2;
    const unvan = k => k.y > 1 ? 'Önce herkesi suçladı' : k.y ? 'İkinci çayda çözdü' : k.i <= 2 ? 'Bakmadan bilen usta' : k.i === 3 ? 'Usta gözü' : k.i === 4 ? 'Sağlamcı' : 'Bakmadığı yer kalmadı';
    const resimYukle = u => new Promise((r, j) => { const m = new Image(); m.onload = () => r(m); m.onerror = j; m.src = u; });
    async function kartCiz(i, k) {
        const B = BOLUMLER[i], c = document.createElement('canvas');
        c.width = 1080;
        c.height = 1620;
        const g = c.getContext('2d');
        await Promise.all([document.fonts.load('80px Paytone', 'Hğşİ'), document.fonts.load('700 40px Fig', 'Hğşİ')]).catch(() => { });
        const sar = (t, w) => { const o = []; let s = ''; for (const a of t.split(' ')) {
            const d = s ? s + ' ' + a : a;
            if (g.measureText(d).width > w && s) {
                o.push(s);
                s = a;
            }
            else
                s = d;
        } return [...o, s]; };
        g.fillStyle = '#FF6148';
        g.fillRect(0, 0, 1080, 1620);
        const m = await resimYukle(P(B.video));
        const h = 820, sw = m.width, sh = sw * h / 1080;
        g.drawImage(m, 0, m.height * B.kesit, sw, sh, 0, 0, 1080, h);
        let q = g.createLinearGradient(0, 360, 0, h);
        q.addColorStop(0, '#0000');
        q.addColorStop(1, '#000d');
        g.fillStyle = q;
        g.fillRect(0, 0, 1080, h);
        g.textAlign = 'left';
        g.fillStyle = '#FFD23F';
        g.font = '56px Paytone';
        const st = sar('“' + B.kart + '”', 960);
        st.forEach((t, j) => g.fillText(t, 60, h - 54 - (st.length - 1 - j) * 68));
        g.save();
        g.beginPath();
        g.rect(0, h, 1080, 34);
        g.clip();
        g.fillStyle = '#FFD23F';
        g.fillRect(0, h, 1080, 34);
        g.fillStyle = '#17130f';
        for (let x = -60; x < 1140; x += 68) {
            g.beginPath();
            g.moveTo(x, h + 34);
            g.lineTo(x + 34, h);
            g.lineTo(x + 68, h);
            g.lineTo(x + 34, h + 34);
            g.fill();
        }
        g.restore();
        g.fillStyle = '#FFF6E9';
        g.font = '92px Paytone';
        g.fillText('Hat niye durdu?', 60, 985);
        g.font = '700 42px Fig';
        g.fillStyle = '#3a0d05';
        g.fillText(`${i + 1}. arıza, ${B.arayan}`, 62, 1046);
        g.fillStyle = '#17130f';
        g.beginPath();
        g.roundRect(60, 1092, 960, 340, 40);
        g.fill();
        g.fillStyle = '#FFD23F';
        let pt = 74;
        do {
            g.font = `${pt -= 2}px Paytone`;
        } while (g.measureText(unvan(k)).width > 870);
        g.fillText(unvan(k), 104, 1190);
        g.fillStyle = '#FFF6E9';
        g.font = '700 42px Fig';
        g.fillText(`${k.i} ipucu, ${k.y ? k.y + ' yanlış' : 'hiç yanlış yok'}`, 104, 1256);
        const S = seri();
        if (S > 1) {
            g.textAlign = 'right';
            g.fillText(`${S} gündür iş başında`, 976, 1386);
            g.textAlign = 'left';
        }
        for (let j = 0; j < 3; j++) {
            g.save();
            g.translate(104 + j * 96, 1290);
            g.scale(3.300, 3.300);
            const y = new Path2D('M4 2h16c0 7-4 9-4 14s3 6 3 11c0 3-3 5-7 5s-7-2-7-5c0-5 3-6 3-11S4 9 4 2z');
            if (j < cay(k)) {
                g.fillStyle = '#d8402a';
                g.fill(y);
            }
            g.strokeStyle = j < cay(k) ? '#ffd9c9' : '#6d645b';
            g.lineWidth = 1.600;
            g.stroke(y);
            g.restore();
        }
        g.fillStyle = '#FFF6E9';
        g.font = '54px Paytone';
        g.fillText('Sen bulabilir misin?', 60, 1530);
        g.fillStyle = '#3a0d05';
        g.font = '700 38px Fig';
        g.fillText(AYAR.hesap, 62, 1584);
        return c;
    }
    async function kart(i, D) {
        say_(`bolum-${i + 1}-bitti`);
        const k = D.sonuc, s = ekran('kart-e', `<small style="order:3"></small>`, false), n = sayac;
        const c = await kartCiz(i, k);
        if (!canliMi(n))
            return;
        let im = new Image();
        try {
            im.src = c.toDataURL('image/jpeg', .9);
        }
        catch (_a) {
            im = c;
        }
        im.alt = `Sonuç: ${unvan(k)}, ${k.i} ipucu, ${k.y} yanlış`;
        const metin = `Hat niye durdu? ${i + 1}. arıza\n${'🔎'.repeat(k.i)}${'❌'.repeat(k.y)}✅\n${unvan(k)}${AYAR.adres ? '\n' + AYAR.adres : ''}`;
        const d = el('<div class="ikili" style="order:2"><button class="btn">Paylaş</button><button class="btn kr"></button></div>'), [pay, ile] = d.children, not = s.querySelector('small');
        not.textContent = 'Hikâyende paylaşmak için resme basılı tut ya da ekran görüntüsü al.';
        pay.onclick = async () => {
            var _a;
            fx.tik();
            try {
                const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .9)), f = new File([b], 'hat-niye-durdu.jpg', { type: 'image/jpeg' });
                if ((_a = navigator.canShare) === null || _a === void 0 ? void 0 : _a.call(navigator, { files: [f] })) {
                    await navigator.share({ files: [f], text: metin });
                    return;
                }
            }
            catch (e) {
                if (e.name === 'AbortError')
                    return;
            }
            try {
                try {
                    await navigator.clipboard.writeText(metin);
                }
                catch (_b) {
                    const t = document.createElement('textarea');
                    t.value = metin;
                    t.style.cssText = 'position:fixed;opacity:0;user-select:text';
                    s.append(t);
                    t.select();
                    const o = document.execCommand('copy');
                    t.remove();
                    if (!o)
                        throw 0;
                }
                pay.textContent = 'Kopyalandı';
                not.textContent = 'Sonucun kopyalandı, istediğin yere yapıştır.';
            }
            catch (_c) {
                not.textContent = 'Kopyalanamadı. Ekran görüntüsü alıp paylaşabilirsin.';
            }
        };
        const sonraki = i + 1 < acik() ? i + 1 : -1;
        ile.textContent = sonraki > 0 && (!AYAR.yayin || !kayit.sonuc[sonraki]) ? 'Sıradaki arama' : 'Ana sayfa';
        ile.onclick = () => { fx.tik(); ile.textContent === 'Ana sayfa' ? ev_() : ara(sonraki); };
        if (AYAR.yayin && acik() < BOLUMLER.length) {
            const z = new Date();
            z.setHours(24, 0, 0, 0);
            const dk = Math.ceil((z - Date.now()) / 6e4);
            not.textContent += ` Yeni arıza ${Math.floor(dk / 60)} saat ${dk % 60} dakika sonra.`;
        }
        const ev = el('<button class="eve">Ana sayfa</button>');
        ev.onclick = ev_;
        if (ile.textContent === 'Ana sayfa')
            ev.hidden = true;
        s.append(im, d, ev);
        s.querySelector('.ses').hidden = true;
    }
    ev_();
    sayAc();
}
