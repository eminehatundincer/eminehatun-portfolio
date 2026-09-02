---
title: "Modeliniz Konuşuyor: Bir Yapay Zekâ Modeli Eğitim Verisini Nasıl Ele Verir?"
description: "Shokri, Stronati, Song ve Shmatikov’un “Membership Inference Attacks Against Machine Learning Models” çalışması üzerine makine öğrenmesinde üyelik çıkarım saldırıları ve model gizliliği analizi."
date: "2026-08-31"
category: "Yapay Zekâ"
tags: ["Makine Öğrenmesi", "Siber Güvenlik", "Yapay Zekâ", "Model Güvenliği", "Gizlilik"]
image: "https://cdn-images-1.medium.com/max/975/1*JtN8u3mJOT-VtsjTIA_FzQ.png"
readingTime: "6 dk"
mediumUrl: "https://medium.com/@eminehatundincer6464/modeliniz-konu%C5%9Fuyor-bir-yapay-zek%C3%A2-modeli-e%C4%9Fitim-verisini-nas%C4%B1l-ele-verir-d278f6a6b70f"
isMedium: true
source: "medium"
---

*Shokri, Stronati, Song ve Shmatikov’un “Membership Inference Attacks Against Machine Learning Models” (IEEE S&P, 2017) çalışması üzerine*

![Model Güvenliği](https://cdn-images-1.medium.com/max/975/1*JtN8u3mJOT-VtsjTIA_FzQ.png)

Bir hastane, taburcu kayıtlarıyla bir model eğitiyor. Veri hiçbir yere sızmıyor: model bulutta eğitiliyor, dışarıya sadece bir API açılıyor. Ağırlıklar görünmüyor, kayıtlar indirilemiyor. Yapabildiğiniz tek şey girdi verip bir olasılık vektörü almak.

Şimdi soru şu: **Elimde birinin tam kaydı varsa, o kişinin bu modelin eğitim verisinde olup olmadığını anlayabilir miyim?**

2017'de dört araştırmacı “evet” dedi ve nasıl olduğunu gösterdi. Cevap önemliydi, çünkü hassas veride **üyeliğin kendisi zaten sırdır**. Birinin kaydının bir şizofreni tedavi modelini eğitmekte kullanıldığını öğrenmek, o kişi hakkında modelin asla açıkça söylemediği bir şeyi söyler.

### Modeller Tanıdıklarına Farklı Davranır

Saldırının tamamı tek bir gözleme dayanıyor: **bir model, eğitildiği veriyle ilk kez gördüğü veri karşısında farklı davranır.**

Ezberlenmiş bir kayıt geldiğinde model kendinden emindir — olasılık kütlesi doğru sınıfın üzerinde toplanır, entropi düşüktür. Daha önce görmediği bir kayıtta dağılım biraz yayılır, güven biraz düşer. Bazen uçurum, bazen sadece istatistiksel bir eğilim. Ama vardır.

Yazarların hamlesi bu farkı elle yakalamaya çalışmak yerine **makine öğrenmesini makine öğrenmesine karşı kullanmak** oldu. Üyelik çıkarımını bir sınıflandırma problemine çevirdiler: girdisi *(doğru etiket + hedef modelin tahmin vektörü)*, çıktısı “içeride” veya “dışarıda” olan ikili bir sınıflandırıcı. Adı: **saldırı modeli**.

![Saldırı Modeli](https://cdn-images-1.medium.com/max/975/1*-RPTGz7NGNW8tufsnCiq2w.png)

### Asıl Problem: Saldırı Modelini Neyle Eğiteceksiniz?

Burada bir tavuk-yumurta durumu var. Saldırı modelini eğitmek için “bu çıktı bir üyeye ait, bu değil” diye etiketlenmiş örnekler lazım. Ama hedefin eğitim kümesini bilseydiniz zaten saldırıya ihtiyacınız olmazdı.

Çalışmanın teknik kalbi burada: **Gölge Modeller (Shadow Models)**.

Fikir basit ve zarif. Hedef modelin verisine benzer dağılımdan gelen verilerle, *kendi kontrolünüzdeki* onlarca model eğitirsiniz. Bunların eğitim kümelerini siz belirlediğiniz için hangi kaydın içeride hangisinin dışarıda olduğunu tam olarak bilirsiniz. Sonra her gölge modeli iki kez sorgularsınız: kendi eğitim verisiyle (çıktıları “içeride” etiketleyin) ve ayrık bir test kümesiyle (çıktıları “dışarıda” etiketleyin).

Elinizde artık etiketli bir veri kümesi var. Dayanak varsayım şu: aynı serviste benzer veriyle eğitilmiş benzer modeller benzer davranır. Gölge modellerde üyeliği ayırt etmeyi öğrenen bir sınıflandırıcı, hedef modelde de çalışır.

![Gölge Modeller](https://cdn-images-1.medium.com/max/975/1*vs9QyK8GcMjoss8eVRU7lg.png)

Peki gölge modeller için veri nereden gelir? Üç senaryo:

- **Gürültülü gerçek veri** — benzer bir veri kümeniz var ama tam aynısı değil.
- **İstatistik tabanlı sentez** — sadece popülasyonun marjinal dağılımlarını biliyorsunuz, her özelliği ayrı ayrı örnekliyorsunuz.
- **Model tabanlı sentez** — hiçbir şey bilmiyorsunuz. Bu durumda sentetik veriyi hedef modelin kendisinden çıkarıyorsunuz: bir tepe tırmanma algoritmasıyla, modelin yüksek güvenle sınıflandırdığı kayıtları arıyorsunuz. Mantık şu: modelin çok emin olduğu kayıtlar muhtemelen eğitim verisine benziyordur.

### Rakamlar ve Deney Sonuçları

Değerlendirme üye ve üye olmayan kayıtların eşit sayıda olduğu bir kümede yapılıyor, yani **rastgele tahminin doğruluğu 0.5**. Google Prediction API ile eğitilmiş modellere karşı sonuçlar:

![Deney Tablosu](https://cdn-images-1.medium.com/max/1024/1*6CnEclKpjHxN7aIYbE2hjQ.png)

Tablonun en çarpıcı yanı Purchase satırları. Veri hep aynı, değişen tek şey sınıf sayısı. 2 sınıfta saldırı rastgele tahminden ayırt edilemiyor; 100 sınıfta **0.935**.

![Hassasiyet Grafiği](https://cdn-images-1.medium.com/max/975/1*Wg8QLQOLrk_bu0ESCzoJmg.png)

Sentetik veri de işini görüyor: gerçek veriyle 0.935 olan hassasiyet, tamamen hedef modelden üretilen yapay veriyle 0.896'ya iniyor sadece. Yani saldırgan hedef veri hakkında hiçbir şey bilmese de saldırı büyük ölçüde ayakta kalıyor.

### Neden Çalışıyor?

1. **Aşırı Öğrenme (Overfitting)**: Eğitim-test farkı büyüdükçe sızıntı artıyor. Adult satırına bakın: eğitim 0.848, test 0.842. Fark yok, saldırı da çöküyor. Ancak makalenin ısrarla altını çizdiği nokta şu: **aşırı öğrenme tek sebep değil.** Farklı model mimarileri eğitim verileri hakkında farklı miktarda bilgi "hatırlıyor".
2. **Sınıf Sayısı**: Sınıf sayısı arttıkça model, girdileri ayırabilmek için veriden daha ayırt edici özellikler çıkarmak zorunda kalıyor. Çok sınıflı modeller daha çok ezberlemek zorunda, dolayısıyla daha çok sızdırıyor.
3. **Sınıf Başına Veri Miktarı**: Bir sınıfa ne kadar az örnek düşüyorsa, o sınıf için saldırı o kadar isabetli.

### Savunmalar (ve İşe Yaramayanlar)

Makale dört mitigasyon deniyor: tahmin vektörünü ilk *k* sınıfla sınırlamak, olasılıkları yuvarlamak, softmax sıcaklığıyla entropiyi artırmak ve L2 düzenlileştirme.

![Savunma Yöntemleri](https://cdn-images-1.medium.com/max/975/1*U8cRtraHhxoRQQqdjz3Jcg.png)

En çarpıcısı: model **yalnızca en olası sınıfın etiketini** döndürdüğünde — bir sınıflandırıcının işe yarar kalabilmesi için verebileceği mutlak minimum çıktı — hassasiyet hâlâ **0.60**.

Prensipteki gerçek çözüm **diferansiyel gizlilik (differential privacy)**. Tanımı gereği, belirli bir kaydı içeren ve içermeyen veri kümelerinden aynı modelin üretilme olasılıkları birbirine yakın olduğu için bu saldırıların başarı ihtimalini sınırlıyor.

### Pratikte Kalan Dersler

1. **Genelleme ile gizlilik aynı yöne bakıyor.** Eğitim-test farkını kapatmak sadece daha iyi bir model değil, daha az sızdıran bir model demek.
2. **Çıktıyı kısmak yetmiyor.** Sadece etiket döndürmek bile saldırıyı durdurmuyor. Savunma çıktı katmanında değil, eğitim sürecinde kurulmalı.
3. **Sınıf sayısı ve sınıf dengesizliği birer risk göstergesi.** Yüzlerce sınıflı, bazı sınıflarında bir avuç örnek olan modellere iki kere bakın.
4. **Hassas veriyle model eğitiyorsanız üyelik çıkarımını bir test olarak çalıştırın.** Saldırının kendisi bir metrik.

*Ve belki en temel olanı:* **Modelin ağırlıklarını gizlemek, veriyi gizlemek değil. Model, öğrendiği şeyi verdiği cevapların tonuyla ele veriyor.**

---
*Kaynak: R. Shokri, M. Stronati, C. Song, V. Shmatikov, “Membership Inference Attacks Against Machine Learning Models”, 2017 IEEE Symposium on Security and Privacy. DOI: 10.1109/SP.2017.41*
