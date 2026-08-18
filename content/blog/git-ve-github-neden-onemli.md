---
title: "Bir Projede Git ve GitHub Neden Önemli?"
description: "Yazılım projelerinde versiyon kontrol sistemlerinin rolü, Git komutları ve GitHub'ın ekip çalışması ile kişisel portfolyo üzerindeki etkileri."
date: "2026-08-14"
category: "Yazılım"
tags: ["Git", "GitHub", "Versiyon Kontrol", "Yazılım Geliştirme"]
image: "/images/blog/git-github.jpg"
readingTime: "4 dk"
---

Yazılıma yeni başlayanların sıklıkla karşılaştığı ve bazen önemini tam olarak kavrayamadığı konulardan biri **versiyon kontrol sistemleridir**. "Ben zaten tek başıma proje geliştiriyorum, yedeklerimi zip dosyası olarak alıyorum, neden Git kullanmalıyım?" sorusuna bu yazıda yanıt arayacağız ve Git ile GitHub'ın modern yazılım geliştirmedeki vazgeçilmez yerini inceleyeceğiz.

## Versiyon Kontrol Sistemi Nedir?

Git, projenizin dosya geçmişini kaydeden dağıtık bir versiyon kontrol sistemidir. Yaptığınız her değişikliği (commit) adım adım kaydeder. 

Zip dosyalarıyla yedek almanın aksine Git:
- Hangi satırı, kimin, ne zaman ve neden değiştirdiğini gösterir.
- İstediğiniz zaman projenin 3 gün, 3 ay veya 3 yıl önceki haline sorunsuz dönmenizi sağlar.
- **Branching (Dallanma)** özelliği sayesinde ana kod yapısını (main/master) bozmadan yeni özellikler denemenize imkan verir.

## Git ve GitHub Farkı

En temel kafa karışıklıklarından biri bu ikisini aynı şey sanmaktır:
- **Git**: Bilgisayarınızda yerel olarak çalışan yazılımdır (Araçtır).
- **GitHub**: Git repolarınızı internet üzerinde barındıran, ekip içi işbirliği (Pull Request, Issues, Actions) ve sosyal kodlama imkanı sunan bir bulut platformudur (Servistir).

## Temel Git Komutları

Bir yazılımcının günlük hayatta en çok kullandığı Git iş akışı şu şekildedir:

```bash
# Projeyi Git reposu haline getirme
git init

# Değişiklikleri takip listesine (staging area) ekleme
git add .

# Değişiklikleri mesajla birlikte kaydetme
git commit -m "Özellik: İletişim formu validasyonu eklendi"

# Yerel repoyu uzak sunucuya bağlama ve gönderme
git remote add origin https://github.com/kullanici/repo-adi.git
git push -u origin main
```

## Kişisel Portfolyo Olarak GitHub

Biz bilgisayar mühendisliği öğrencileri ve yazılım geliştiriciler için GitHub sadece bir depolama alanı değil, aynı zamanda bizim **dijital CV'mizdir**. 
Temiz kod yazma alışkanlığımız, commit düzenimiz, açık kaynak projelere katkılarımız ve README dosyalarını yazma kalitemiz, potansiyel işverenler ve çalışma arkadaşları için en değerli referanstır.

Projenizi ne kadar iyi yazarsanız yazın, onu Git ve GitHub ile düzgün bir şekilde yönetip sunmadığınız sürece görünürlüğünü ve profesyonelliğini eksik bırakmış olursunuz.
