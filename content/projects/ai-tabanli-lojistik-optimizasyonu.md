---
title: "AI Tabanlı Lojistik Optimizasyonu"
description: "Değişken taşıma taleplerini tahmin ederek sabit ve spot araç kapasitesinin minimum maliyetle planlanmasını amaçlayan yapay zekâ ve optimizasyon projesi."
date: "2026-07-20"
category: "Optimizasyon"
technologies: ["Python", "Machine Learning", "Optimization", "Pandas"]
image: "/images/projects/logistic-opt.jpg"
problem: "Lojistik firmalarının taşıma taleplerindeki dalgalanmaları önceden öngörememesi, aşırı araç kiralama maliyetlerine veya kapasite yetersizliği nedeniyle siparişlerin gecikmesine sebep olmaktadır. Sabit sözleşmeli araçlar ile spot piyasadan anlık kiralanan araçların dengesini kurmak karmaşık bir optimizasyon problemidir."
solution: "Geçmiş lojistik verilerinden yararlanarak XGBoost ve LSTM tabanlı makine öğrenmesi modelleri ile gelecekteki haftalık taşıma talepleri tahmin edilmiştir. Bu tahminler doğrultusunda, karma tamsayılı doğrusal programlama (MILP) modeli kullanılarak toplam taşıma maliyetini (sabit sözleşme + spot kiralama + gecikme cezası) minimize edecek araç planlaması yapılmıştır."
role: "Veri analizi, talep tahminleme modellerinin eğitilmesi, Python PuLP kütüphanesi ile optimizasyon matematiksel modelinin kurulması ve test senaryolarının çalıştırılması."
githubUrl: "https://github.com/eminehatundincer/ai-logistic-optimization"
demoUrl: ""
status: "Tamamlandı"
---

Lojistik sektörü, verimliliğin en küçük oranlarda bile artırılmasının milyonlarca liralık tasarruf sağlayabildiği kritik bir alandır. Bu projede, veri bilimi ve yöneylem araştırması yöntemlerini birleştirerek uçtan uca bir araç kapasite planlama sistemi tasarladık.

### Metodoloji ve Teknik Detaylar

Proje iki ana aşamadan oluşmaktadır:

1. **Talep Tahminleme (Demand Forecasting)**: 
   - Geçmiş 3 yıllık sevkiyat verileri, hava durumu verileri ve resmi tatil günleri gibi dışsal faktörler kullanılarak özellik mühendisliği (feature engineering) yapılmıştır.
   - Zaman serisi analizinde **XGBoost Regressor** ve **LSTM** modelleri eğitilmiştir. Modellerimizin hata oranları (MAPE) %8.4 seviyesine indirilmiştir.

2. **Kapasite Optimizasyonu (Capacity Planning)**:
   - Tahmin edilen sevkiyat hacimleri doğrultusunda, her rota için günlük kaç araç gerektiği hesaplanmıştır.
   - Matematiksel model, sabit kiralık araçların günlük taahhüt maliyetleri ile spot piyasadan anlık kiralanan araçların değişken maliyetlerini minimize etmeyi hedefler.
   - Çözücü olarak **PuLP** ve **COIN-OR CBC** kullanılmıştır.

### Elde Edilen Çıktılar

Geliştirilen bu sistem gerçek veriler üzerinde test edildiğinde:
- Toplam operasyonel taşıma maliyetlerinde **%12 ila %15 oranında tasarruf** sağladığı gözlemlenmiştir.
- Kapasite yetersizliğinden kaynaklanan teslimat gecikmeleri **%40 oranında azaltılmıştır**.
- Şirket içi planlamacıların manuel planlama süreleri haftalık 4 saatten 10 dakikaya düşürülmüştür.
