# 🚀 Emine Hatun Dinçer - Kişisel Blog & Portfolyo

Bu proje, bilgisayar mühendisliği eğitimi, yazılım projeleri, yapay zekâ çalışmaları ve kişisel gelişim süreçlerimi paylaştığım; modern, sade ve kullanıcı dostu bir kişisel blog ve portfolyo platformudur.

🌐 **Canlı Site Linki:** [eminehatundincer.vercel.app](https://eminehatun-portfolio.vercel.app) *(Not: Eğer canlı linkiniz farklıysa lütfen bu kısmı güncelleyin)*

---

## ✨ Özellikler

- **📱 Tam Duyarlı (Responsive) Tasarım:** Mobil, tablet ve masaüstü cihazlar için optimize edilmiş arayüz.
- **🌓 Koyu/Açık Tema (Dark/Light Mode):** Kullanıcı tercihine göre değişen ve tarayıcıda saklanan tema desteği (`next-themes`).
- **✍️ Markdown Tabanlı İçerik Yönetimi:** Blog yazıları ve projelerin Markdown (.md) dosyaları üzerinden kolayca yönetimi.
- **🔍 SEO Uyumlu:** Arama motorları için optimize edilmiş başlıklar, meta açıklamaları ve semantik HTML yapısı.
- **💻 Teknik Yazılar & Kod Blokları:** Yazılım ve yapay zekâ yazılarına özel, `highlight.js` ile renklendirilmiş kod blokları.
- **✉️ İletişim Sayfası:** Ziyaretçilerin doğrudan iletişim kurabileceği ve sosyal medya hesaplarıma (GitHub, LinkedIn) ulaşabileceği alan.

---

## 🛠️ Kullanılan Teknolojiler

- **Çatı (Framework):** [Next.js](https://nextjs.org/) (App Router & TypeScript)
- **Kütüphane:** [React 19](https://react.dev/)
- **Stil Yönetimi (CSS):** [Tailwind CSS v4](https://tailwindcss.com/)
- **İçerik İşleme:** [gray-matter](https://github.com/jonschlinkert/gray-matter) & [marked](https://marked.js.org/)
- **Kod Renklendirme:** [highlight.js](https://highlightjs.org/)
- **İkon Tasarımı:** [Lucide React](https://lucide.dev/)

---

## 📂 Proje Yapısı

```text
├── app/                  # Next.js App Router sayfaları (Hakkımda, Blog, Projeler, İletişim)
├── components/           # Tekrar kullanılabilir arayüz bileşenleri (Navbar, Footer, Kartlar)
├── content/              # Markdown formatındaki blog yazıları ve proje detayları
│   ├── blog/             # Blog yazıları (.md)
│   └── projects/         # Proje dosyaları (.md)
├── public/               # Statik varlıklar (Görseller, logolar)
├── types/                # TypeScript tip tanımlamaları
└── package.json          # Proje bağımlılıkları ve betikleri
```

---

## 🚀 Başlangıç

Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları takip edebilirsiniz.

### 📋 Ön Gereksinimler

Bilgisayarınızda **Node.js** (v18+) yüklü olmalıdır.

### ⚙️ Kurulum

1. Bu depoyu klonlayın:
   ```bash
   git clone https://github.com/eminehatundincer/eminehatun-portfolio.git
   cd eminehatun-portfolio
   ```

2. Gerekli bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

3. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```

4. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresine giderek projeyi görüntüleyin.

---

## 📝 Yeni Blog Yazısı Veya Proje Ekleme

Yeni bir içerik eklemek oldukça kolaydır:

1. **Blog Yazısı Ekleme:** `content/blog/` klasörü altında `.md` uzantılı yeni bir dosya oluşturun ve şu şablona göre doldurun:
   ```markdown
   ---
   title: "Yazı Başlığı"
   date: "YYYY-MM-DD"
   category: "Yazılım"
   excerpt: "Yazı hakkında kısa bir özet."
   coverImage: "/images/blog/resim.jpg"
   readingTime: "5 dk"
   ---
   Yazı içeriği buraya gelecek...
   ```

2. **Proje Ekleme:** `content/projects/` klasörü altında `.md` uzantılı yeni bir dosya oluşturun ve şu şablona göre doldurun:
   ```markdown
   ---
   title: "Proje Adı"
   status: "Tamamlandı"
   technologies: ["Next.js", "Tailwind CSS", "TypeScript"]
   githubUrl: "https://github.com/.../..."
   demoUrl: "https://..."
   image: "/images/projects/resim.jpg"
   featured: true
   ---
   Projenin detaylı açıklaması buraya gelecek...
   ```

---

## 📬 İletişim

- **LinkedIn:** [Emine Hatun Dinçer](https://linkedin.com/in/eminehatundincer)
- **GitHub:** [@eminehatundincer](https://github.com/eminehatundincer)
