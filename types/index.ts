export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  readingTime: string;
  content: string;
  mediumUrl?: string;
  isMedium?: boolean;
  source?: 'medium' | 'local';
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  technologies: string[];
  image: string;
  problem: string;
  solution: string;
  role: string;
  screenshots?: string[];
  githubUrl?: string;
  demoUrl?: string;
  status?: string;
  content: string;
}
