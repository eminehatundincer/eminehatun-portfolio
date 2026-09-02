import React from 'react';
import { Calendar, GraduationCap, Award, Target, Briefcase, Heart, BookOpen, Layers, ExternalLink } from 'lucide-react';
import { Metadata } from 'next';
import MediumIcon from '@/components/icons/MediumIcon';

export const metadata: Metadata = {
  title: 'Hakkımda',
  description: 'Emine Hatun Dinçer kimdir? Eğitim durumu, staj ve deneyimleri, teknik yetenekleri, sertifikaları ve ilgi alanları.',
};

export default function AboutPage() {
  const education = [
    {
      school: 'Süleyman Demirel Üniversitesi',
      degree: 'Bilgisayar Mühendisliği (Lisans)',
      date: '2024 - Devam Ediyor',
      details: 'Lisans Eğitimi | GANO: 3.44 / 4.00 | Isparta, Türkiye',
    },
    {
      school: 'İstanbul Üniversitesi - AUZEF',
      degree: 'Yönetim Bilişim Sistemleri (Lisans - Açıköğretim)',
      date: '2024 - Devam Ediyor',
      details: 'Açıköğretim Lisans Eğitimi | İstanbul, Türkiye',
    },
  ];

  const experience = [
    {
      role: 'Yazılım Stajyeri',
      company: 'T.C. Cumhurbaşkanlığı İletişim Başkanlığı',
      date: 'Temmuz 2026 - Ağustos 2026',
      details: 'Kurum bünyesindeki yazılım projelerinde aktif rol alarak web teknolojileri, veri yönetimi ve sistem hata giderme (debugging) süreçlerine katkı sağladım.',
    },
    {
      role: 'Stajyer Araştırmacı – TÜBİTAK 2247-C STAR Bursiyeri',
      company: 'İlimera Teknoloji',
      date: 'Mart 2026 - Devam Ediyor',
      details: 'Frigolive projesi kapsamında, yapay zeka destekli gerçek zamanlı soğuk zincir güvenliği takip ve kayıt sistemi üzerinde araştırma ve geliştirme çalışmaları yürütüyorum.',
    },
    {
      role: 'Yönetim Kurulu Üyesi',
      company: 'Robotik ve İnovasyon Topluluğu, Süleyman Demirel Üniversitesi',
      date: 'Ocak 2024 - Devam Ediyor',
      details: 'Kulübün etkinlik, proje ve organizasyon süreçlerinin planlanması ve yürütülmesinde aktif rol alıyorum.',
    },
  ];

  const skillGroups = [
    {
      title: 'Programlama Dilleri',
      skills: ['Java', 'C', 'C#', 'Python (Veri Analizi & Makine Öğrenmesi)'],
    },
    {
      title: 'Oyun Geliştirme & Teknolojiler',
      skills: ['Unity (C# Scripting)', 'Git & GitHub', 'GitHub API', 'API Kullanımı'],
    },
    {
      title: 'Diller',
      skills: ['İngilizce (B1 - Orta Seviye)'],
    },
  ];

  const certificates = [
    {
      title: 'Unity ile 2D Platform Oyunu Geliştirme Atölyesi',
      issuer: 'BTK Akademi (Yüz Yüze Eğitim)',
      date: '2025',
    },
    {
      title: 'Java Masterclass: 100+ Proje, 50 Soru, Gerçek Hayat Çözümleri',
      issuer: 'Udemy',
      date: '2025',
    },
    {
      title: 'Teknolojide Fırsat Eşitliği Başarı Sertifikası',
      issuer: 'Yapı Kredi & BAUGO',
      date: '2024',
    },
    {
      title: 'Globally Check Katılım Sınırı Belgesi',
      issuer: 'TalentCoders TechCamp',
      date: '2024',
    },
    {
      title: 'SolveX AI Hackathon 2026 - Katılım Belgesi',
      issuer: 'İSUBÜ',
      date: '2026',
    },
    {
      title: 'KALKAN Projesi - Organizasyon Katkı Sertifikası',
      issuer: 'Robotik ve İnovasyon Topluluğu',
      date: '2026',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-16">
      {/* 1. Header & Intro */}
      <section className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Hakkımda
        </h1>
        <p className="text-lg text-zinc-500 dark:text-zinc-400 font-medium max-w-2xl leading-relaxed">
          Ben Emine Hatun Dinçer. Süleyman Demirel Üniversitesi Bilgisayar Mühendisliği öğrencisiyim. Yapay zekâ, veri analizi ve veri odaklı yazılım geliştirme alanlarıyla ilgileniyorum.
        </p>
        <div className="h-1 w-16 bg-indigo-600 rounded-full" />
      </section>

      {/* 2. Biography */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-zinc-100 dark:border-zinc-900/60 pt-10">
        <div className="md:col-span-1">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" /> Biyografi
          </h2>
        </div>
        <div className="md:col-span-2 text-zinc-600 dark:text-zinc-300 space-y-4 leading-relaxed">
          <p>
            Süleyman Demirel Üniversitesi Bilgisayar Mühendisliği 3. sınıf öğrencisiyim. Yapay zeka, veri analizi ve veri odaklı yazılım geliştirme alanlarına ilgi duyuyorum.
          </p>
          <p>
            Java, C ve API kullanımı üzerine edindiğim temel bilgileri projelerle pekiştirirken, Python ile makine öğrenmesi alanında kendimi geliştirmeye odaklanıyorum. Analitik düşünme ve problem çözme becerilerimi geliştirmeye önem veriyor, takım çalışmasına yatkın bir şekilde projelerde aktif rol alıyorum. Staj yaparak teorik bilgilerimi gerçek dünya uygulamalarıyla pekiştirmeyi hedefliyorum.
          </p>
          <p>
            Ayrıca yapay zekâ model güvenliği, üyelik çıkarım saldırıları (membership inference attacks) ve otonom AI ajanları üzerine teknik analizlerimi ve araştırmalarımı <a href="https://medium.com/@eminehatundincer6464" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">Medium hesabım<ExternalLink className="w-3.5 h-3.5" /></a> üzerinden düzenli olarak paylaşıyorum.
          </p>
        </div>
      </section>

      {/* 3. Education Timeline */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-zinc-100 dark:border-zinc-900/60 pt-10">
        <div className="md:col-span-1">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" /> Eğitim
          </h2>
        </div>
        <div className="md:col-span-2 space-y-6">
          {education.map((edu, idx) => (
            <div key={idx} className="relative pl-6 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-2">
              <div className="absolute w-3.5 h-3.5 bg-indigo-600 rounded-full -left-[8px] top-1.5 ring-4 ring-white dark:ring-zinc-950" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="font-bold text-zinc-900 dark:text-zinc-50">{edu.school}</h3>
                <span className="inline-flex items-center gap-1 text-xs text-zinc-400 font-medium">
                  <Calendar className="w-3 h-3" />
                  {edu.date}
                </span>
              </div>
              <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{edu.degree}</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{edu.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Experience Timeline */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-zinc-100 dark:border-zinc-900/60 pt-10">
        <div className="md:col-span-1">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-indigo-600" /> Deneyim
          </h2>
        </div>
        <div className="md:col-span-2 space-y-6">
          {experience.map((exp, idx) => (
            <div key={idx} className="relative pl-6 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-2">
              <div className="absolute w-3.5 h-3.5 bg-indigo-600 rounded-full -left-[8px] top-1.5 ring-4 ring-white dark:ring-zinc-950" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="font-bold text-zinc-900 dark:text-zinc-50">{exp.role}</h3>
                <span className="inline-flex items-center gap-1 text-xs text-zinc-400 font-medium">
                  <Calendar className="w-3 h-3" />
                  {exp.date}
                </span>
              </div>
              <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{exp.company}</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{exp.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Technical Skills */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-zinc-100 dark:border-zinc-900/60 pt-10">
        <div className="md:col-span-1">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600" /> Yetenekler
          </h2>
        </div>
        <div className="md:col-span-2 space-y-6">
          {skillGroups.map((group, idx) => (
            <div key={idx} className="space-y-2.5">
              <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 tracking-wide uppercase">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-zinc-100 dark:bg-zinc-900/60 px-3 py-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200/20 dark:border-zinc-800/40"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Certificates */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-zinc-100 dark:border-zinc-900/60 pt-10">
        <div className="md:col-span-1">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-600" /> Sertifikalar
          </h2>
        </div>
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-zinc-200/60 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/20 space-y-2"
            >
              <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-sm leading-tight">
                {cert.title}
              </h3>
              <div className="flex justify-between items-center text-xs text-zinc-400 font-medium">
                <span>{cert.issuer}</span>
                <span>{cert.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Career Goals & Interests */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-zinc-100 dark:border-zinc-900/60 pt-10">
        <div className="md:col-span-1">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-600" /> Kariyer & İlgi Alanları
          </h2>
        </div>
        <div className="md:col-span-2 space-y-6 text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm">
          <div className="flex gap-4">
            <Target className="w-8 h-8 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-base mb-1">Gelecek Hedefleri</h3>
              <p>
                Akademik ve teorik eğitimimi sürdürürken, yapay zekâ, makine öğrenmesi ve veri odaklı yazılım geliştirme alanlarında pratik projeler üreterek kendimi geliştirmeyi sürdürmek. Staj ve araştırma bursları ile gerçek dünya tecrübelerimi artırmak ve mezuniyet sonrası bu alanlarda katma değerli çözümler üreten ekiplerde yer almak.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <Heart className="w-8 h-8 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-base mb-1">Teknik İlgi Alanları</h3>
              <p>
                Makine öğrenmesi modelleri, yapay zeka entegreli yazılım araçları, Unity ile 2D platform oyun geliştirme, C# scripting, Java swing tabanlı GUI otomasyonları ve Git/GitHub API entegrasyonları.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Medium Yazarlık & Yayınlar */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-zinc-100 dark:border-zinc-900/60 pt-10">
        <div className="md:col-span-1">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <MediumIcon className="w-5 h-5 text-indigo-600" /> Teknik Yazarlık
          </h2>
        </div>
        <div className="md:col-span-2 space-y-4">
          <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm">
            Makine öğrenmesi modellerinin gizlilik ve güvenliği, üyelik çıkarım saldırıları (membership inference attacks), otonom AI ajanları ve güncel siber güvenlik gelişmeleri üzerine derinlemesine teknik incelemeler kaleme alıyorum. Tüm makalelerime Medium hesabımdan ulaşabilirsiniz.
          </p>
          <a
            href="https://medium.com/@eminehatundincer6464"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-indigo-500 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors shadow-sm"
          >
            <MediumIcon className="w-4 h-4" />
            Medium Profilini Ziyaret Et (@eminehatundincer6464)
            <ExternalLink className="w-3.5 h-3.5 opacity-60 ml-1" />
          </a>
        </div>
      </section>
    </div>
  );
}
