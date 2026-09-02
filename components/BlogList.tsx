'use client';

import React, { useState, useMemo } from 'react';
import { BlogPost } from '../types';
import BlogCard from './BlogCard';
import { Search, Tag, ExternalLink } from 'lucide-react';
import MediumIcon from './icons/MediumIcon';

interface BlogListProps {
  initialPosts: BlogPost[];
}

export default function BlogList({ initialPosts }: BlogListProps) {
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyMedium, setShowOnlyMedium] = useState(false);

  // Extract all unique categories
  const categories = useMemo(() => {
    const cats = new Set(initialPosts.map((post) => post.category));
    return ['Tümü', ...Array.from(cats)];
  }, [initialPosts]);

  // Extract top tags (all unique tags)
  const tags = useMemo(() => {
    const allTags = initialPosts.flatMap((post) => post.tags);
    return Array.from(new Set(allTags)).slice(0, 14);
  }, [initialPosts]);

  // Filter blog posts
  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      const matchesMedium = !showOnlyMedium || Boolean(post.mediumUrl || post.isMedium);
      const matchesCategory =
        selectedCategory === 'Tümü' || post.category === selectedCategory;
      const matchesTag = !selectedTag || post.tags.includes(selectedTag);
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesMedium && matchesCategory && matchesTag && matchesSearch;
    });
  }, [initialPosts, showOnlyMedium, selectedCategory, selectedTag, searchQuery]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Left 3 columns: Blog List */}
      <div className="lg:col-span-3 space-y-8">
        {/* Search and Category Filter controls */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Category selection & Medium toggle */}
          <div className="flex flex-wrap gap-2 w-full sm:w-auto items-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setSelectedTag(null);
                  setShowOnlyMedium(false);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200 ${
                  selectedCategory === category && !selectedTag && !showOnlyMedium
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/60'
                }`}
              >
                {category}
              </button>
            ))}

            <button
              onClick={() => {
                setShowOnlyMedium(!showOnlyMedium);
                if (!showOnlyMedium) {
                  setSelectedCategory('Tümü');
                  setSelectedTag(null);
                }
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200 ${
                showOnlyMedium
                  ? 'bg-zinc-950 dark:bg-zinc-100 border-zinc-950 dark:border-zinc-100 text-white dark:text-zinc-950 shadow-sm'
                  : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/60'
              }`}
            >
              <MediumIcon className="w-3.5 h-3.5" />
              Medium Yazıları
            </button>
          </div>
        </div>

        {/* Blog Post cards Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
            <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
              Kriterlerinize uygun blog yazısı bulunamadı.
            </p>
          </div>
        )}
      </div>

      {/* Right Column: Sidebar (Search & Tags cloud & Medium Card) */}
      <div className="lg:col-span-1 space-y-6">
        {/* Search */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
            Arama
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400 dark:text-zinc-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Yazılarda ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:focus:ring-indigo-400/30 transition-all duration-200"
            />
          </div>
        </div>

        {/* Medium Profile Card */}
        <div className="p-4 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-gradient-to-br from-zinc-50 to-zinc-100/50 dark:from-zinc-900/40 dark:to-zinc-900/20 space-y-3">
          <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
            <MediumIcon className="w-5 h-5" />
            <h3 className="font-bold text-sm">Medium&apos;da Takip Edin</h3>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Yapay zekâ güvenliği, derin öğrenme ve modern yazılım mimarileri üzerine güncel yazılarım.
          </p>
          <a
            href="https://medium.com/@eminehatundincer6464"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-semibold hover:opacity-90 transition-opacity shadow-sm"
          >
            <span>@eminehatundincer6464</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Tags Cloud */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
            Etiketler
          </span>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => {
              const isSelected = selectedTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => {
                    if (isSelected) {
                      setSelectedTag(null);
                    } else {
                      setSelectedTag(tag);
                      setSelectedCategory('Tümü');
                      setShowOnlyMedium(false);
                    }
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium border transition-colors duration-200 ${
                    isSelected
                      ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-600 dark:text-indigo-400'
                      : 'bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200/60 dark:border-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <Tag className="w-3 h-3 opacity-60" />
                  {tag}
                </button>
              );
            })}
          </div>
          {selectedTag && (
            <button
              onClick={() => setSelectedTag(null)}
              className="text-xs font-semibold text-rose-500 hover:underline block mt-1"
            >
              Filtreyi Temizle
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
