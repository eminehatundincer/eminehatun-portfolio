---
title: "Java Swing Ders Kayıt Sistemi"
description: "Java Swing arayüz kütüphanesi kullanılarak geliştirilmiş, nesne yönelimli programlama (OOP) prensiplerine uygun öğrenci ve ders kayıt yönetim sistemi."
date: "2026-05-27"
category: "Masaüstü Uygulaması"
technologies: ["Java", "Java Swing", "OOP", "File I/O"]
image: "/images/projects/course-reg.jpg"
problem: "Okullarda öğrencilerin ders seçimi ve idari ders açma/kapama süreçlerinin düzenli bir şekilde yönetilebileceği, verilerin kalıcı olarak saklandığı bir masaüstü uygulaması ihtiyacı."
solution: "Java Swing ile geliştirilen bu sistem, öğrenci ve akademisyen panellerinden oluşmaktadır. Ders ekleme/çıkarma, öğrenci kayıt ve not durum takibi gibi temel işlevleri OOP standartlarına (Kapsülleme, Kalıtım, Çok Biçimlilik) uygun olarak gerçekleştirir."
role: "Kullanıcı arayüz tasarımı, OOP sınıf tasarımı ve dosya tabanlı veri saklama (serialization/deserialization) işlemlerinin geliştirilmesi."
githubUrl: "https://github.com/eminehatundincer/java-swing-course-registration"
demoUrl: ""
status: "Tamamlandı"
---

Bu proje, Java programlama dili ve Swing grafik arayüz (GUI) kütüphanesi kullanılarak geliştirilmiş bir okul otomasyonu/ders kayıt prototipidir. Nesne Yönelimli Programlama (OOP) ilkelerini pekiştirmek amacıyla tasarlanmıştır.

### Öne Çıkan Özellikler

- **Çift Rol Desteği:** Öğrenciler için ders seçimi ve not görüntüleme arayüzü; akademisyenler/yöneticiler için yeni ders açma ve öğrenci listeleme modülleri.
- **Nesne Yönelimli Tasarım (OOP):** `Student`, `Instructor`, `Course` ve `Department` sınıflarının temiz bir hiyerarşiyle (Kalıtım ve Çok Biçimlilik) tasarlanması.
- **Kalıcı Veri Yönetimi:** Kaydedilen öğrencilerin, derslerin ve kayıt verilerinin program kapatıldığında kaybolmaması için dosya okuma/yazma (File I/O) yöntemleriyle yerel olarak saklanması.
