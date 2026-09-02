import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import hljs from 'highlight.js';
import { BlogPost } from '../types';

const blogDirectory = path.join(process.cwd(), 'content/blog');

// Configure marked with a custom renderer that integrates highlight.js for syntax highlighting
const renderer = new marked.Renderer();
renderer.code = function (codeOrObj: { text?: string; lang?: string } | string, infostring?: string) {
  let code = '';
  let lang = '';
  
  if (typeof codeOrObj === 'object' && codeOrObj !== null) {
    code = codeOrObj.text || '';
    lang = codeOrObj.lang || '';
  } else {
    code = codeOrObj || '';
    lang = infostring || '';
  }
  
  const language = lang && hljs.getLanguage(lang) ? lang : 'plaintext';
  try {
    const highlighted = hljs.highlight(code, { language }).value;
    return `<pre class="my-6 overflow-x-auto rounded-xl bg-zinc-950 dark:bg-black p-5 text-sm font-mono leading-relaxed text-zinc-100 border border-zinc-800"><code class="hljs language-${language}">${highlighted}</code></pre>`;
  } catch {
    return `<pre class="my-6 overflow-x-auto rounded-xl bg-zinc-950 dark:bg-black p-5 text-sm font-mono leading-relaxed text-zinc-100 border border-zinc-800"><code class="hljs">${code}</code></pre>`;
  }
};

marked.use({ renderer });

export function getAllPosts(): BlogPost[] {
  // Ensure the directory exists
  if (!fs.existsSync(blogDirectory)) {
    fs.mkdirSync(blogDirectory, { recursive: true });
    return [];
  }
  
  const fileNames = fs.readdirSync(blogDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(blogDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || '',
        description: data.description || '',
        date: data.date || '',
        category: data.category || 'Teknoloji',
        tags: data.tags || [],
        image: data.image || '',
        readingTime: data.readingTime || '5 dk',
        content: content,
        mediumUrl: data.mediumUrl || undefined,
        isMedium: Boolean(data.isMedium || data.mediumUrl),
        source: data.source || (data.mediumUrl ? 'medium' : 'local'),
      } as BlogPost;
    });

  // Sort posts by date (descending)
  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const fullPath = path.join(blogDirectory, `${slug}.md`);
    if (!fs.existsSync(fullPath)) return null;
    
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    const htmlContent = await marked.parse(content);

    return {
      slug,
      title: data.title || '',
      description: data.description || '',
      date: data.date || '',
      category: data.category || 'Teknoloji',
      tags: data.tags || [],
      image: data.image || '',
      readingTime: data.readingTime || '5 dk',
      content: htmlContent,
      mediumUrl: data.mediumUrl || undefined,
      isMedium: Boolean(data.isMedium || data.mediumUrl),
      source: data.source || (data.mediumUrl ? 'medium' : 'local'),
    } as BlogPost;
  } catch (error) {
    console.error(`Error reading blog post ${slug}:`, error);
    return null;
  }
}
