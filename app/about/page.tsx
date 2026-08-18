import React from 'react';
import { Calendar, GraduationCap, Award, Target, Briefcase, Heart, BookOpen } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hakkımda',
  description: 'Emine Hatun Dinçer kimdir? Eğitim durumu, teknik yetenekleri, ilgi alanları, sertifikaları ve kariyer hedefleri.',
};

export default function AboutPage() {
  const education = [
    {
      school: 'Bilgisayar Mühendisliği',
      degree: 'Lisans Derecesi (Devam Ediyor)',
      date: '2023 - Present',
      details: 'Algoritmalar, veri yapıları, veri tabanı yönetim sistemleri, yapay zekaya giriş ve yazılım mühendisliği tasarımı dersleri odaklı eğitim süreci.',
    },
  ];

  const skillGroups = [
    {
      title: 'Programlama Dilleri',
      skills: ['Python', 'Java', 'C', 'C#', 'SQL', 'JavaScript', 'TypeScript'],
    },
    {
      title: 'Yapay Zekâ & Bilgisayarlı Görü',
      skills: ['YOLO (v3/v5/v8)', 'OpenCV', 'PyTorch', 'Machine Learning', 'Data Analysis (Pandas, NumPy)'],
    },
    {
      title: 'Araçlar & Teknolojiler',
      skills: ['Git & GitHub', 'Unity', 'VS Code', 'PostgreSQL', 'Docker (Temel)'],
    },
  ];

  const certificates = [
    {
      title: 'Yapay Zekâ ve Veri Bilimi Eğitimi',
      issuer: 'Teknoloji Akademisi',
      date: '2025',
    },
    {
      title: 'Görüntü İşleme ve Nesne Tespiti Sertifikası',
      issuer: 'Online Learning Platform',
      date: '2024',
    },
    {
      title: 'SQL ve Veri Tabanı Eğitimi',
      issuer: 'BTK Akademi',
      date: '2024',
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
          Ben Emine Hatun Dinçer. Bilgisayar mühendisliği öğrencisiyim. Öğrenmeyi, kodlamayı ve teknolojik çözümler tasarlamayı seviyorum.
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
            Küçük yaşlardan itibaren teknoloji ve bilgisayarların nasıl çalıştığına dair duyduğum merak, beni bilgisayar mühendisliği okumaya yönlendirdi. Üniversite hayatım boyunca sadece akademik derslerle yetinmeyip, gerçek dünyadaki problemleri çözebilecek projelere odaklandım.
          </p>
          <p>
            Yazılım geliştirme sürecinin yanı sıra, yapay zekâ, makine öğrenmesi, optimizasyon modelleri ve bilgisayarlı görü (image processing) gibi veri odaklı alanlara yoğunlaştım. Bu alanlar, teorik matematik ile yazılım dünyasını birleştirmesi açısından beni her zaman heyecanlandırıyor.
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

      {/* 4. Technical Skills */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-zinc-100 dark:border-zinc-900/60 pt-10">
        <div className="md:col-span-1">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-indigo-600" /> Teknik Yetenekler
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

      {/* 5. Certificates */}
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

      {/* 6. Career Goals & Interests */}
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
                Kısa vadede, lisans eğitimimi tamamlayarak yapay zekâ ve optimizasyon alanlarında pratik projeler geliştiren yetkin bir bilgisayar mühendisi olmak. Uzun vadede ise, endüstriyel problemleri çözebilecek ileri düzey makine öğrenmesi sistemleri tasarlamak ve literatüre katkıda bulunmak.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <Heart className="w-8 h-8 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-base mb-1">Teknik İlgi Alanları</h3>
              <p>
                Görüntü işleme teknolojileri ile nesne tespiti, otonom araçlar için yön bulma algoritmaları, tedarik zinciri lojistiğinde rotalama ve kapasite optimizasyonları, zaman serisi veri tahminleme yöntemleri.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
