import React from 'react';
import Link from 'next/link';
import { Calendar, Clock, ChevronRight, ExternalLink } from 'lucide-react';
import { BlogPost } from '../types';
import MediumIcon from './icons/MediumIcon';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  // Create a nice gradient based on the category for placeholder fallback
  const getGradientClass = (category: string) => {
    switch (category) {
      case 'Yapay Zekâ':
        return 'from-violet-500 to-indigo-600';
      case 'Yazılım':
        return 'from-blue-500 to-cyan-500';
      case 'Optimizasyon':
        return 'from-emerald-500 to-teal-600';
      case 'Öğrenme Günlüğü':
        return 'from-amber-500 to-orange-500';
      default:
        return 'from-indigo-500 to-rose-500';
    }
  };

  const formattedDate = new Date(post.date).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const isMediumPost = Boolean(post.isMedium || post.mediumUrl);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 dark:hover:border-zinc-700/80 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      {/* Cover Image/Gradient Area */}
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        {post.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <>
            <div className={`absolute inset-0 bg-gradient-to-br ${getGradientClass(post.category)} opacity-80 mix-blend-multiply group-hover:scale-105 transition-transform duration-500`} />
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff20_1px,transparent_1px)] [background-size:16px_16px]" />
          </>
        )}
        
        {/* Category & Source tags overlaid */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 items-center">
          <span className="rounded-full bg-white/95 dark:bg-zinc-950/95 px-3 py-1 text-xs font-semibold text-zinc-900 dark:text-zinc-50 border border-zinc-100/50 dark:border-zinc-800/50 tracking-wide shadow-sm">
            {post.category}
          </span>
          {isMediumPost && (
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-950/90 dark:bg-zinc-100/95 text-white dark:text-zinc-950 px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur-sm">
              <MediumIcon className="w-3 h-3" />
              Medium
            </span>
          )}
        </div>
      </Link>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-6">
        {/* Meta Info */}
        <div className="flex items-center gap-4 text-xs text-zinc-400 dark:text-zinc-500 mb-3 font-medium">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {formattedDate}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {post.readingTime}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight leading-snug mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
          <Link href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-3 mb-5 leading-relaxed">
          {post.description}
        </p>

        {/* CTA (Link) */}
        <div className="mt-auto flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800/60">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
          >
            Detayları Oku
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          {post.mediumUrl && (
            <a
              href={post.mediumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
              title="Medium'da Oku"
            >
              Medium&apos;da Aç
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
