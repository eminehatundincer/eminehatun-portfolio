import React from 'react';
import Link from 'next/link';
import { Github, ArrowRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const getGradientClass = (category: string) => {
    switch (category) {
      case 'Yapay Zekâ':
        return 'from-violet-500/80 to-purple-600/85';
      case 'Optimizasyon':
        return 'from-emerald-500/80 to-teal-600/85';
      case 'Web':
        return 'from-sky-500/80 to-blue-600/85';
      case 'Yazılım':
        return 'from-cyan-500/80 to-blue-500/85';
      default:
        return 'from-zinc-600/80 to-zinc-800/85';
    }
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 dark:hover:border-zinc-700/80 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      {/* Visual Area */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <div className={`absolute inset-0 bg-gradient-to-br ${getGradientClass(project.category)} mix-blend-multiply group-hover:scale-105 transition-transform duration-500`} />
        {/* Pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:16px_16px]" />
        
        {/* Category tag */}
        <span className="absolute top-4 left-4 rounded-full bg-white/95 dark:bg-zinc-950/95 px-3 py-1 text-xs font-semibold text-zinc-900 dark:text-zinc-50 border border-zinc-100/50 dark:border-zinc-800/50 shadow-sm">
          {project.category}
        </span>

        {/* Status Tag */}
        {project.status && (
          <span className="absolute top-4 right-4 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 backdrop-blur-sm">
            {project.status}
          </span>
        )}
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-6">
        {/* Title */}
        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          <Link href={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-3 mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-zinc-100 dark:bg-zinc-800/60 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="rounded-md bg-zinc-100 dark:bg-zinc-800/60 px-2 py-0.5 text-xs font-medium text-zinc-400">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800/60">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Detayları Gör
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
              title="GitHub Kod Deposu"
            >
              <Github className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
