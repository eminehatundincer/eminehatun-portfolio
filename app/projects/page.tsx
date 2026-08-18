import React from 'react';
import { getAllProjects } from '@/lib/projects';
import ProjectList from '@/components/ProjectList';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projeler',
  description: 'Emine Hatun Dinçer tarafından geliştirilen yapay zekâ, bilgisayarlı görü, optimizasyon ve yazılım projeleri.',
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="max-w-5xl mx-auto px-4 py-16 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          Projelerim
        </h1>
        <p className="text-lg text-zinc-500 dark:text-zinc-400 font-medium max-w-2xl leading-relaxed">
          Yazılım geliştirme, yapay zekâ ve optimizasyon alanlarında geliştirdiğim projeler.
        </p>
        <div className="h-1 w-16 bg-indigo-600 rounded-full" />
      </div>

      <ProjectList initialProjects={projects} />
    </div>
  );
}
