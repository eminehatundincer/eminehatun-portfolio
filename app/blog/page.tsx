import React from 'react';
import { getAllPosts } from '@/lib/blog';
import BlogList from '@/components/BlogList';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Emine Hatun Dinçer tarafından yazılan teknoloji, yapay zekâ, yazılım geliştirme ve öğrenme günlüğü makaleleri.',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Teknik Günlük & Blog
        </h1>
        <p className="text-lg text-zinc-500 dark:text-zinc-400 font-medium max-w-2xl leading-relaxed">
          Yazılım geliştirme, yapay zekâ ve optimizasyon alanlarında edindiğim tecrübeler, ders notları ve teknik analizler.
        </p>
        <div className="h-1 w-16 bg-indigo-600 rounded-full" />
      </div>

      <BlogList initialPosts={posts} />
    </div>
  );
}
