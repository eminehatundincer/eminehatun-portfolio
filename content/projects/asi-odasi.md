---
title: "Aşı Odası Otomasyon Sistemi"
description: "C# dili kullanılarak geliştirilmiş, hastaların aşı odalarına atamalarını, randevu kuyruklarını ve aşı envanterini yöneten masaüstü otomasyon uygulaması."
date: "2025-12-15"
category: "Masaüstü Uygulaması"
technologies: ["C#", ".NET", "Windows Forms", "OOP", "Data Structures"]
image: "/images/projects/asi-odasi.jpg"
problem: "Sağlık merkezlerinde hastaların aşı önceliklerine, randevu saatlerine ve aşı odası kapasitelerine göre kuyruk yönetiminin manuel yapılması, karmaşaya ve bekleme sürelerinin uzamasına yol açmaktadır."
solution: "C# ve OOP prensipleri kullanılarak geliştirilen Aşı Odası Otomasyonu; hastaları yaş, öncelik ve aşı türlerine göre sınıflandırarak en uygun aşı odasına otomatik olarak atar. Sistem aynı zamanda aşı stok takibini ve randevu kuyruğunu dinamik olarak yönetir."
role: "C# Windows Forms arayüz tasarımı, nesne yönelimli programlama (OOP) mimarisinin kurulması ve randevu kuyruk (Queue) yapısının kurgulanması."
githubUrl: "https://github.com/eminehatundincer/asi-odasi"
demoUrl: ""
status: "Tamamlandı"
---

C# nesne yönelimli programlama ve veri yapıları prensiplerini pekiştirmek amacıyla geliştirdiğimiz **Aşı Odası Otomasyon Sistemi**, sağlık merkezlerinde aşı randevusu ve kuyruk yönetimini dijitalleştiren masaüstü tabanlı bir C# uygulamasıdır.

### Proje Özellikleri ve Yetenekleri

- **Kuyruk Yönetimi (Queue Structure):** Gelen hastaların aşı önceliğine (yaş grupları, kronik hastalıklar vb.) göre aşı sırasına alınması ve dinamik olarak aşı odalarına atanması.
- **Aşı ve Oda Yönetimi:** Farklı aşı türlerinin (BioNTech, Sinovac vb.) envanter stok takibinin yapılması ve aktif aşı odalarının doluluk oranlarına göre yönetilmesi.
- **Nesne Yönelimli Programlama (OOP):** `Hasta`, `Hemsire`, `Asi` ve `Poliklinik` sınıfları aracılığıyla temiz ve genişletilebilir bir kod yapısı.
- **Kullanıcı Dostu GUI:** Windows Forms kullanılarak tasarlanmış, hemşire ve yöneticiler için kolay kullanımlı arayüz panelleri.
