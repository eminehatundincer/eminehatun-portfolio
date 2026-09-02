import React from 'react';
import Link from 'next/link';
import { ArrowRight, Code2, Brain, Cpu, Sparkles, BookOpen, Layers, ExternalLink } from 'lucide-react';
import { getAllPosts } from '@/lib/blog';
import { getAllProjects } from '@/lib/projects';
import BlogCard from '@/components/BlogCard';
import ProjectCard from '@/components/ProjectCard';
import MediumIcon from '@/components/icons/MediumIcon';

export default function HomePage() {
  const posts = getAllPosts();
  const projects = getAllProjects();

  // Get top 3 of each for homepage
  const featuredProjects = projects.slice(0, 3);
  const latestPosts = posts.slice(0, 3);

  const technologies = [
    { name: 'Python', category: 'Yapay Zekâ & Makine Öğrenmesi', icon: Brain },
    { name: 'Java', category: 'Yazılım Geliştirme', icon: Code2 },
    { name: 'C / C#', category: 'Sistem & Masaüstü Geliştirme', icon: Cpu },
    { name: 'JavaScript / TS', category: 'Web Geliştirme', icon: Layers },
    { name: 'SQL', category: 'Veri Tabanı Yönetimi', icon: Layers },
    { name: 'Git & GitHub', category: 'Versiyon Kontrol', icon: Code2 },
    { name: 'OpenCV', category: 'Bilgisayarlı Görü', icon: Brain },
    { name: 'YOLO', category: 'Nesne Tespiti', icon: Brain },
    { name: 'Unity', category: 'Oyun Geliştirme', icon: Cpu },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24 border-b border-zinc-100 dark:border-zinc-900/60">
        {/* Modern Accent Glow */}
        <div className="absolute top-1/4 left-1/2 -z-10 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[100px] dark:bg-indigo-600/5" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-xs font-semibold text-indigo-600 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-900/30">
            <Sparkles className="w-3.5 h-3.5" />
            Portfolyo & Blog
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
            Merhaba, ben <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 dark:from-indigo-400 dark:to-indigo-300">Emine Hatun</span>.
          </h1>
          
          <p className="text-lg sm:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Bilgisayar mühendisliği öğrencisi olarak yazılım, yapay zekâ ve teknoloji alanlarında öğreniyor, geliştiriyor ve üretiyorum.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/blog"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3.5 transition-colors shadow-sm"
            >
              Blog Yazılarını Keşfet
              <BookOpen className="w-4 h-4" />
            </Link>
            <Link
              href="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 text-zinc-900 dark:text-zinc-50 font-semibold px-6 py-3.5 transition-colors"
            >
              Projelerimi Gör
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://medium.com/@eminehatundincer6464"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 text-zinc-900 dark:text-zinc-50 font-semibold px-5 py-3.5 transition-colors"
            >
              <MediumIcon className="w-4 h-4" />
              Medium
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Hakkımda Özeti Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-1">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">Hakkımda</h2>
            <div className="h-1 w-12 bg-indigo-600 mt-2 rounded-full" />
          </div>
          <div className="md:col-span-2 space-y-6">
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-base">
              Bilgisayar mühendisliği öğrencisi olarak yazılım tasarımı, veri analizleri ve yapay zekâ uygulamalarına derin bir ilgi duyuyorum. 
              Sınıfta edindiğim teorik altyapıyı; ödüllü yapay zeka araçları geliştirerek, TÜBİTAK araştırma projelerinde yer alarak ve 2B oyun mekanikleri tasarlayarak pekiştiriyorum.
            </p>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-base">
              Sürekli öğrenmeyi ve paylaşmayı kendime ilke edindim. Geliştirdiğim projelerin detaylarını, siber güvenlik analizlerimi ve yapay zeka araştırmalarımı blog ve Medium sayfam üzerinden paylaşıyorum.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
              >
                Daha Fazlasını Öğren
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Teknolojiler Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">Kullandığım Teknolojiler</h2>
            <div className="h-1 w-12 bg-indigo-600 mt-2 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {technologies.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="flex items-center gap-4 rounded-xl border border-zinc-200/60 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30 p-4 transition-all hover:border-zinc-300 dark:hover:border-zinc-700/80"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm leading-none mb-1">
                      {tech.name}
                    </h3>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 font-medium">
                      {tech.category}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Öne Çıkan Projeler Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">Öne Çıkan Projeler</h2>
              <div className="h-1 w-12 bg-indigo-600 mt-2 rounded-full" />
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
            >
              Tüm Projeleri Gör
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Öne Çıkan Yazılar Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">Öne Çıkan Yazılar</h2>
              <div className="h-1 w-12 bg-indigo-600 mt-2 rounded-full" />
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://medium.com/@eminehatundincer6464"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <MediumIcon className="w-4 h-4" />
                Medium
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
              >
                Tüm Yazıları Gör
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>

          {/* Medium Banner Showcase */}
          <div className="p-6 sm:p-8 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-gradient-to-r from-zinc-50 via-indigo-50/20 to-zinc-50 dark:from-zinc-900/50 dark:via-indigo-950/20 dark:to-zinc-900/50 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 flex items-center justify-center shrink-0 shadow-md">
                <MediumIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  Medium Üzerinden Teknik Yazılarımı Takip Edin
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed">
                  Yapay zekâ modellerinde güvenlik açıklarından üyelik çıkarım saldırılarına ve otonom ajan risklerine kadar teknik araştırmalarımı Medium&apos;da yayınlıyorum.
                </p>
              </div>
            </div>
            <a
              href="https://medium.com/@eminehatundincer6464"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-semibold px-5 py-3 text-xs sm:text-sm transition-all shadow-sm shrink-0"
            >
              <span>Medium&apos;da Oku (@eminehatundincer6464)</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
