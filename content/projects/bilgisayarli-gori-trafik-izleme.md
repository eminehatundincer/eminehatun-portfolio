---
title: "Bilgisayarlı Görü Tabanlı Trafik İzleme ve Yoğunluk Analizi"
description: "YOLOv8 ve OpenCV kullanılarak şehir içi kameralardan araç tespiti, sınıflandırılması ve şerit bazlı trafik yoğunluğunun gerçek zamanlı hesaplanması projesi."
date: "2026-05-15"
category: "Yapay Zekâ"
technologies: ["Python", "YOLOv8", "OpenCV", "PyTorch"]
image: "/images/projects/traffic-monitoring.jpg"
problem: "Şehir içi trafik yönetimi sistemlerinin akıllı hale getirilmesi için kameralardan elde edilen video akışlarının otomatik olarak işlenmesi ve şeritlerdeki araç yoğunluğunun anlık olarak belirlenmesi gerekmektedir. Manuel izleme yetersiz, maliyetli ve yavaştır."
solution: "YOLOv8 algoritması kullanılarak otomobil, otobüs, kamyon ve motosiklet gibi araç tipleri yüksek doğrulukla tespit edilmiştir. Belirlenen ilgi alanları (ROI - Region of Interest) üzerinde araç sayımı yapılarak şerit bazlı doluluk oranları hesaplanmış ve trafik sinyalizasyon sürelerinin dinamik ayarlanmasına girdi sağlayacak veri akışı tasarlanmıştır."
role: "YOLOv8 model entegrasyonu, OpenCV ile şerit tespiti ve bölge maskeleme algoritmalarının geliştirilmesi, video işleme hattının (pipeline) optimize edilmesi."
githubUrl: "https://github.com/eminehatundincer/cv-traffic-monitoring"
demoUrl: ""
status: "Tamamlandı"
---

Akıllı şehir çözümleri kapsamında geliştirilen bu proje, şehir içi kameralardan gelen canlı video akışlarını işleyerek kavşak ve şerit bazlı yoğunluk analizi gerçekleştiren bir bilgisayarlı görü yazılımıdır. 

### Teknik Detaylar ve Geliştirme Süreci

Proje geliştirilirken aşağıdaki teknik adımlar takip edilmiştir:

1. **Model Eğitimi ve Entegrasyon**:
   - COCO veri seti üzerinde önceden eğitilmiş **YOLOv8** modeli kullanılmıştır. Model, OpenCV `dnn` yerine PyTorch entegrasyonu üzerinden doğrudan çalıştırılarak CUDA desteği ile GPU üzerinde yüksek hızlarda (30+ FPS) çalışması sağlanmıştır.
   - Araçlar otomobil, kamyon, otobüs ve motosiklet olarak 4 ana sınıfa ayrıştırılmıştır.

2. **İlgi Alanı (ROI) ve Takip**:
   - OpenCV kullanılarak kameradaki şerit sınırları çizilmiş ve bu şeritler özel poligonlar olarak tanımlanmıştır.
   - Poligonların içine giren ve çıkan araçları takip etmek için **ByteTrack** algoritması entegre edilmiştir. Bu sayede aynı aracın birden fazla kez sayılmasının önüne geçilmiştir.

3. **Yoğunluk Hesaplama**:
   - Her şeritteki araç sayısı ve araçların şerit içindeki kapladığı tahmini alan hesaplanarak **Dinamik Yoğunluk İndeksi** oluşturulmuştur. Bu indeks, akıllı trafik ışıklarına veri göndererek yeşil ışık sürelerinin otomatik ayarlanmasında kullanılabilmektedir.

### Sonuçlar

- Geliştirilen sistem, gece ve gündüz farklı ışık koşullarında **%94.2 tespit doğruluğuna** ulaşmıştır.
- Araç takip modülü sayesinde sayım hataları %3 seviyesine düşürülmüştür.
- Proje, prototip olarak yerel bir belediyenin test kamerasından alınan canlı yayın üzerinde başarıyla çalıştırılmıştır.
