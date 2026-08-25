---
title: "Java ile Adam Asmaca Oyunu"
description: "Java programlama dili ile yazılmış, kelime veritabanı içeren ve konsol üzerinden oynanan klasik Adam Asmaca (Hangman) oyunu."
date: "2026-05-25"
category: "Oyun Geliştirme / Konsol"
technologies: ["Java", "OOP", "Algoritma"]
image: "/images/projects/hangman.jpg"
problem: "Klasik bir kelime tahmin oyununun mantıksal döngüsünü, kullanıcı hata haklarını ve dinamik durum çizimini Java'da nesne tabanlı mimariyle kurmak."
solution: "Geliştirilen bu Java projesi, kullanıcının rastgele seçilen kelimeleri harf tahminleriyle bulmasını sağlar. Hatalı tahminlerde görsel olarak sehpa/adam çizimini konsolda günceller."
role: "Tek geliştirici. Oyun mantığının kurulması, kelime listesi yönetimi ve oyun döngüsü optimizasyonları."
githubUrl: "https://github.com/eminehatundincer/AdamAsmacaOyunu"
demoUrl: ""
status: "Tamamlandı"
---

Java dilini öğrenme ve pratik yapma aşamasında geliştirdiğim **AdamAsmacaOyunu**, konsol ortamında çalışan interaktif bir kelime tahmin oyunudur.

### Detaylar ve Geliştirme Süreci

- **Oyun Döngüsü:** Kullanıcıdan harf girdileri alma, girdileri doğrulama ve kelimede bulunup bulunmadığını kontrol eden döngüsel mantık.
- **Dinamik Çizim:** Kullanıcı hata yaptıkça konsolda karakter çiziminin (sehpa, baş, gövde, kollar, bacaklar) adım adım güncellenmesi.
- **Rastgele Kelime Seçimi:** Önceden tanımlanmış bir kelime dizisinden veya dosyasından rastgele kelime seçen algoritma.
- **Clean Code & OOP:** Kodun sınıflara (örneğin kelime seçici, oyun tahtası, ana oyun motoru) bölünerek nesne yönelimli standartlara uygun hale getirilmesi.
