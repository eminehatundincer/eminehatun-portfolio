---
title: "Yapay Zekâ Projelerinde YOLO Kullanımı"
description: "Nesne tespiti projelerinde popüler olan YOLO algoritmasının çalışma mantığı ve Python + OpenCV ile basit bir uygulamasının adımları."
date: "2026-08-12"
category: "Yapay Zekâ"
tags: ["YOLO", "Yapay Zekâ", "Python", "OpenCV", "Bilgisayarlı Görü"]
image: "/images/blog/yolo-usage.jpg"
readingTime: "7 dk"
---

Bilgisayarlı görü (computer vision) alanının en popüler ve etkileyici konularından biri **nesne tespitidir** (object detection). Bu alanda hız ve doğruluk dengesiyle öne çıkan en güçlü algoritmalardan biri ise **YOLO (You Only Look Once)**'dur. Bu yazıda YOLO'nun temel çalışma mantığına değinecek ve OpenCV kullanarak Python ile nasıl nesne tespiti yapabileceğimizi inceleyeceğiz.

## YOLO Nedir ve Neden Popülerdir?

Geleneksel nesne tespiti yöntemleri, bir görsel üzerinde farklı bölgeleri tarayıp her bölgeyi ayrı ayrı sınıflandırmaya çalışırken; YOLO, tüm görseli tek bir sinir ağından geçirir. Görseli bir ızgaraya (grid) böler ve her bir hücre için sınırlayıcı kutular (bounding boxes) ve sınıf olasılıkları tahmin eder. 

Bu sayede:
- **Muazzam Hızlıdır**: Gerçek zamanlı (real-time) video akışlarında yüksek FPS değerlerine ulaşabilir.
- **Global Context'i Yakalar**: Görselin tamamına baktığı için arka plan hatalarını (background errors) diğer yöntemlere göre daha az yapar.

## Python ve OpenCV ile YOLO Uygulaması

YOLO modelini kendi projelerimizde kullanmak oldukça basittir. OpenCV kütüphanesinin `dnn` (Deep Neural Network) modülü, önceden eğitilmiş YOLO ağırlıklarını yüklememize izin verir.

İşte basit bir kurulum ve nesne tespiti kod örneği:

```python
import cv2
import numpy as np

# Ağırlık ve konfigürasyon dosyalarını yükle
net = cv2.dnn.readNet("yolov3.weights", "yolov3.cfg")
classes = []
with open("coco.names", "r") as f:
    classes = [line.strip() for line in f.readlines()]

# Katman isimlerini al
layer_names = net.getLayerNames()
output_layers = [layer_names[i - 1] for i in net.getUnconnectedOutLayers()]

# Görseli oku ve hazırla
img = cv2.imread("image.jpg")
height, width, channels = img.shape

# Giriş görselini ağa uygun formata getir (Blob)
blob = cv2.dnn.blobFromImage(img, 0.00392, (416, 416), (0, 0, 0), True, crop=False)
net.setInput(blob)
outs = net.forward(output_layers)

# Bounding box ve sınıf etiketlerini işleme
for out in outs:
    for detection in out:
        scores = detection[5:]
        class_id = np.argmax(scores)
        confidence = scores[class_id]
        if confidence > 0.5:
            # Nesne tespit edildi, koordinatları hesapla
            center_x = int(detection[0] * width)
            center_y = int(detection[1] * height)
            w = int(detection[2] * width)
            h = int(detection[3] * height)
            
            # Kutuyu çiz
            x = int(center_x - w / 2)
            y = int(center_y - h / 2)
            cv2.rectangle(img, (x, y), (x + w, y + h), (0, 255, 0), 2)
            cv2.putText(img, classes[class_id], (x, y - 5), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)

cv2.imshow("Image", img)
cv2.waitKey(0)
cv2.destroyAllWindows()
```

## Sonuç

YOLO, otonom araçlardan güvenlik sistemlerine kadar endüstride çok geniş bir kullanım alanına sahiptir. Projelerimizde hazır ağırlıkları kullanabileceğimiz gibi, kendi veri setimizi toplayıp (custom dataset) YOLO'yu özel nesneleri tanımak üzere de eğitebiliriz. Lojistik ve bilgisayarlı görü projelerinde bu algoritmayı kullanmak, çözümlerin hızını ve verimliliğini üst düzeye taşımaktadır.
