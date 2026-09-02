import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostBySlug, getAllPosts } from '@/lib/blog';
import { Calendar, Clock, ArrowLeft, Tag, BookOpen, ExternalLink } from 'lucide-react';
import { Metadata } from 'next';
import BlogCard from '@/components/BlogCard';
import MediumIcon from '@/components/icons/MediumIcon';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: 'Yazı Bulunamadı' };
  }
  return {
    title: post.title,
    description: post.description,
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({
    slug: p.slug,
  }));
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllPosts();
  // Find related posts (same category or sharing tags, excluding current post)
  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug && (p.category === post.category || p.tags.some(t => post.tags.includes(t))))
    .slice(0, 2);

  // Fallback to latest posts if no matching category/tag found
  const displayRelated = relatedPosts.length > 0 
    ? relatedPosts 
    : allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const formattedDate = new Date(post.date).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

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

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      {/* 1. Back Navigation */}
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Yazılara Geri Dön
        </Link>
      </div>

      {/* 2. Article Header */}
      <header className="space-y-6">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-xs font-semibold text-indigo-600 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-900/30">
            {post.category}
          </span>
          {post.mediumUrl && (
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-900 px-3 py-1 text-xs font-semibold">
              <MediumIcon className="w-3 h-3" />
              Medium&apos;da Yayınlandı
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
          {post.title}
        </h1>

        {/* Author / Date / Read Time */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 dark:text-zinc-500 font-medium pb-6 border-b border-zinc-100 dark:border-zinc-900/60">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {formattedDate}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {post.readingTime}
          </span>
          <span className="text-zinc-300 dark:text-zinc-700">|</span>
          <span className="font-semibold text-zinc-700 dark:text-zinc-300">
            Emine Hatun Dinçer
          </span>
        </div>
      </header>

      {/* Medium Callout (Top) */}
      {post.mediumUrl && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center shrink-0">
              <MediumIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Bu makale aslen Medium&apos;da yayınlanmıştır
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Orijinal yazıyı görüntülemek veya alkışlamak için Medium üzerinden erişebilirsiniz.
              </p>
            </div>
          </div>
          <a
            href={post.mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold transition-colors shrink-0 shadow-sm"
          >
            Medium&apos;da Oku
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* 3. Hero Visual Backdrop */}
      <div className="relative aspect-[21/9] w-full overflow-hidden rounded-3xl bg-zinc-100 dark:bg-zinc-800">
        {post.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <div className={`absolute inset-0 bg-gradient-to-br ${getGradientClass(post.category)} opacity-80 mix-blend-multiply`} />
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff20_1px,transparent_1px)] [background-size:20px_20px]" />
          </>
        )}
      </div>

      {/* 4. Article Content Area */}
      <article className="prose dark:prose-dark max-w-none">
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>

      {/* Medium Follow / Clap Card (Bottom) */}
      {post.mediumUrl && (
        <div className="p-6 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-gradient-to-r from-zinc-50 to-indigo-50/20 dark:from-zinc-900/60 dark:to-indigo-950/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
              ED
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Emine Hatun Dinçer
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Medium üzerinde yapay zekâ, siber güvenlik ve yazılım makaleleri paylaşıyor.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={post.mediumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold hover:opacity-90 transition-opacity shadow-sm"
            >
              <MediumIcon className="w-3.5 h-3.5" />
              Medium&apos;da Alkışla
              <ExternalLink className="w-3 h-3 ml-0.5" />
            </a>
            <a
              href="https://medium.com/@eminehatundincer6464"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Takip Et
            </a>
          </div>
        </div>
      )}

      {/* 5. Article Tags */}
      <div className="pt-6 border-t border-zinc-100 dark:border-zinc-900/60 space-y-3">
        <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
          Etiketler
        </span>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 text-xs font-medium border border-zinc-200/50 dark:border-zinc-800/50"
            >
              <Tag className="w-3 h-3 text-indigo-500" />
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* 6. Related Posts */}
      <div className="pt-16 border-t border-zinc-100 dark:border-zinc-900/60 space-y-8">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            İlginizi Çekebilecek Diğer Yazılar
          </h2>
        </div>

        {displayRelated.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {displayRelated.map((related) => (
              <BlogCard key={related.slug} post={related} />
            ))}
          </div>
        ) : (
          <p className="text-zinc-500 text-sm">Önerilecek başka yazı bulunmamaktadır.</p>
        )}
      </div>
    </div>
  );
}
