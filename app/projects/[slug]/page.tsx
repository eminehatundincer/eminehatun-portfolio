import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectBySlug, getAllProjects } from '@/lib/projects';
import { Github, ExternalLink, ArrowLeft, Code2, ShieldAlert, Cpu } from 'lucide-react';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: 'Proje Bulunamadı' };
  }
  return {
    title: project.title,
    description: project.description,
  };
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const formattedDate = new Date(project.date).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      {/* 1. Navigation Back */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Projelere Geri Dön
        </Link>
      </div>

      {/* 2. Header Area */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-900/30">
            {project.category}
          </span>
          <span className="rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            {project.status || 'Tamamlandı'}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          {project.title}
        </h1>

        <p className="text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
          {project.description}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 pt-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 font-semibold px-5 py-3 transition-colors text-sm"
            >
              <Github className="w-4 h-4" />
              GitHub deposunu Gör
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 text-zinc-900 dark:text-zinc-50 font-semibold px-5 py-3 transition-colors text-sm"
            >
              <ExternalLink className="w-4 h-4" />
              Canlı Demoyu İzle
            </a>
          )}
        </div>
      </div>

      {/* 3. Structured Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-zinc-100 dark:border-zinc-900/60">
        {/* Left main info */}
        <div className="md:col-span-2 space-y-8">
          {/* Problem Section */}
          {project.problem && (
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-indigo-600 shrink-0" />
                Problem
              </h2>
              <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm">
                {project.problem}
              </p>
            </div>
          )}

          {/* Solution Section */}
          {project.solution && (
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-indigo-600 shrink-0" />
                Çözüm
              </h2>
              <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed text-sm">
                {project.solution}
              </p>
            </div>
          )}

          {/* Detailed Markdown Content */}
          <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-900/60">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
              Proje Detayları
            </h2>
            <div
              className="prose dark:prose-dark max-w-none text-sm"
              dangerouslySetInnerHTML={{ __html: project.content }}
            />
          </div>
        </div>

        {/* Right Sidebar specs */}
        <div className="md:col-span-1 space-y-6">
          <div className="p-5 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/20 space-y-5">
            {/* Role */}
            {project.role && (
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                  Projedeki Rolüm
                </span>
                <span className="text-zinc-700 dark:text-zinc-200 text-sm font-medium leading-relaxed block">
                  {project.role}
                </span>
              </div>
            )}

            {/* Date */}
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                Tarih
              </span>
              <span className="text-zinc-700 dark:text-zinc-200 text-sm font-medium block">
                {formattedDate}
              </span>
            </div>

            {/* Technologies */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                Kullanılan Teknolojiler
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-semibold px-2 py-1 border border-zinc-200/60 dark:border-zinc-700/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
