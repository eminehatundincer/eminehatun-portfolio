import React from 'react';
import { getAllPosts } from '@/lib/blog';
import BlogList from '@/components/BlogList';
import { Metadata } from 'next';
import MediumIcon from '@/components/icons/MediumIcon';
import { ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Emine Hatun Dinçer tarafından yazılan teknoloji, yapay zekâ, model güvenliği, yazılım geliştirme ve öğrenme günlüğü makaleleri.',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-8">
      {/* Header & Medium Highlight Box */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
            Teknik Günlük & Blog
          </h1>
          <p className="text-lg text-zinc-500 dark:text-zinc-400 font-medium max-w-2xl leading-relaxed">
            Yapay zekâ model güvenliği, veri analitiği, optimizasyon ve yazılım mimarileri üzerine araştırmalarım, teknik analizler ve notlar.
          </p>
          <div className="h-1 w-16 bg-indigo-600 rounded-full" />
        </div>

        {/* Medium Badge & Quick Link */}
        <a
          href="https://medium.com/@eminehatundincer6464"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-all duration-200 group shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 flex items-center justify-center shrink-0 shadow-sm">
            <MediumIcon className="w-5 h-5" />
          </div>
          <div className="text-left">
            <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
              Medium Yazıları
            </span>
            <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex items-center gap-1">
              @eminehatundincer6464
              <ExternalLink className="w-3 h-3 opacity-60" />
            </span>
          </div>
        </a>
      </div>

      <BlogList initialPosts={posts} />
    </div>
  );
}
