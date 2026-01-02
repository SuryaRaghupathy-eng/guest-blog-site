import { type Post, type InsertPost } from "@shared/schema";
import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";

export interface IStorage {
  getPosts(): Promise<Post[]>;
  getPost(slug: string): Promise<Post | undefined>;
  getPostsByCategory(category: string): Promise<Post[]>;
  createPost(post: InsertPost): Promise<Post>; // For seeding/compat
}

const CONTENT_DIR = path.join(process.cwd(), "server/content");

export class FileStorage implements IStorage {
  constructor() {
    // Ensure content directory exists
    fs.mkdir(CONTENT_DIR, { recursive: true }).catch(err => console.error("Failed to create content dir:", err));
  }

  async getPosts(): Promise<Post[]> {
    try {
      const files = await fs.readdir(CONTENT_DIR);
      const posts: Post[] = [];

      for (const file of files) {
        if (!file.endsWith('.md')) continue;
        
        const content = await fs.readFile(path.join(CONTENT_DIR, file), 'utf-8');
        const parsed = matter(content);
        
        // If the frontmatter is missing fields, we try to use the parsed data
        // but if it's "Untitled", it means the hydration logic in routes.ts might be failing
        // or the storage is returning raw data.
        
        posts.push({
          id: 0,
          slug: parsed.data.slug || file.replace('.md', ''),
          title: parsed.data.title || 'Untitled',
          description: parsed.data.description || '',
          content: parsed.content,
          category: parsed.data.category || 'Uncategorized',
          author: parsed.data.author || 'Anonymous',
          date: parsed.data.date || new Date().toISOString(),
          featuredImage: parsed.data.featuredImage || null,
          createdAt: new Date(),
        } as Post);
      }

      // Sort by date desc
      return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } catch (error) {
      console.error("Error reading posts:", error);
      return [];
    }
  }

  async getPost(slug: string): Promise<Post | undefined> {
    const posts = await this.getPosts();
    return posts.find(p => p.slug === slug);
  }

  async getPostsByCategory(category: string): Promise<Post[]> {
    const posts = await this.getPosts();
    return posts.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  async createPost(post: InsertPost): Promise<Post> {
    const filePath = path.join(CONTENT_DIR, `${post.slug}.md`);
    
    const frontmatter = {
      title: post.title,
      slug: post.slug,
      description: post.description,
      category: post.category,
      author: post.author,
      date: post.date,
      featuredImage: post.featuredImage
    };

    const fileContent = matter.stringify(post.content, frontmatter);
    await fs.writeFile(filePath, fileContent);

    return { ...post, id: 0, createdAt: new Date() } as Post;
  }
}

export const storage = new FileStorage();
