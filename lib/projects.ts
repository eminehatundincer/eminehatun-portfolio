import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { Project } from '../types';

const projectsDirectory = path.join(process.cwd(), 'content/projects');

export function getAllProjects(): Project[] {
  // Ensure the directory exists
  if (!fs.existsSync(projectsDirectory)) {
    fs.mkdirSync(projectsDirectory, { recursive: true });
    return [];
  }
  
  const fileNames = fs.readdirSync(projectsDirectory);
  const allProjectsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(projectsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || '',
        description: data.description || '',
        date: data.date || '',
        category: data.category || 'Yazılım',
        technologies: data.technologies || [],
        image: data.image || '',
        problem: data.problem || '',
        solution: data.solution || '',
        role: data.role || '',
        githubUrl: data.githubUrl || '',
        demoUrl: data.demoUrl || '',
        status: data.status || '',
        content: content,
      } as Project;
    });

  // Sort projects by date (descending)
  return allProjectsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const fullPath = path.join(projectsDirectory, `${slug}.md`);
    if (!fs.existsSync(fullPath)) return null;
    
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    const htmlContent = await marked.parse(content);

    return {
      slug,
      title: data.title || '',
      description: data.description || '',
      date: data.date || '',
      category: data.category || 'Yazılım',
      technologies: data.technologies || [],
      image: data.image || '',
      problem: data.problem || '',
      solution: data.solution || '',
      role: data.role || '',
      githubUrl: data.githubUrl || '',
      demoUrl: data.demoUrl || '',
      status: data.status || '',
      content: htmlContent,
    } as Project;
  } catch (error) {
    console.error(`Error reading project ${slug}:`, error);
    return null;
  }
}
