import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { type InsertPost } from "@shared/schema";

async function seedContent() {
  const posts = await storage.getPosts();
  if (posts.length > 0) return;

  console.log("Seeding sample content...");

  const samplePosts: InsertPost[] = [
    // Technology
    {
      slug: "future-of-ai-2025",
      title: "The Future of AI in 2025",
      description: "How artificial intelligence will reshape our daily lives and industries in the coming year.",
      content: "## The AI Revolution\n\nArtificial Intelligence is evolving at a breakneck pace. From predictive analytics to generative art, the applications are endless.\n\n### Key Trends\n\n1. **Hyper-personalization**: Services will know what you want before you do.\n2. **Autonomous Systems**: Self-driving logistics will become the norm.\n3. **Healthcare**: Early diagnosis through AI imaging.\n\n> 'The best way to predict the future is to invent it.'",
      category: "Technology",
      author: "Alex Tech",
      date: "2024-12-01",
      featuredImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1000",
    },
    {
      slug: "web-development-trends",
      title: "Modern Web Development Stack",
      description: "Why TypeScript, React, and Tailwind CSS are dominating the web landscape.",
      content: "## The Holy Trinity of Web Dev\n\nDevelopers crave efficiency and type safety. Enter the modern stack.\n\n- **TypeScript**: Catches errors at compile time.\n- **React**: Component-based architecture.\n- **Tailwind**: Utility-first CSS for rapid UI development.\n\nBuilding robust applications has never been easier.",
      category: "Technology",
      author: "Sarah Code",
      date: "2024-12-05",
      featuredImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000",
    },
    // Lifestyle
    {
      slug: "minimalist-living",
      title: "The Art of Minimalist Living",
      description: "Decluttering your life for better mental clarity and focus.",
      content: "## Less is More\n\nMinimalism isn't just about having fewer things; it's about making room for what matters.\n\n### Steps to Start\n\n1. Audit your possessions.\n2. Digitize paperwork.\n3. Value experiences over objects.",
      category: "Lifestyle",
      author: "Zen Master",
      date: "2024-11-20",
      featuredImage: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&q=80&w=1000",
    },
    {
      slug: "morning-routine",
      title: "Optimizing Your Morning Routine",
      description: "Start your day with purpose and energy.",
      content: "## Wake Up and Win\n\nYour morning sets the tone for the entire day. Hydrate, move, and plan.\n\n* Drink water immediately.\n* 10 minutes of stretching.\n* Review top 3 goals.",
      category: "Lifestyle",
      author: "Life Coach",
      date: "2024-11-25",
      featuredImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1000",
    },
    // Business
    {
      slug: "startup-funding-guide",
      title: "A Guide to Startup Funding",
      description: "Navigating the complex world of VC and angel investing.",
      content: "## Show Me the Money\n\nRaising capital is a full-time job. Understand the stages:\n\n1. **Pre-seed**: Family and friends.\n2. **Seed**: Angel investors.\n3. **Series A**: Product-market fit scaling.",
      category: "Business",
      author: "Venture Vik",
      date: "2024-10-15",
      featuredImage: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=1000",
    },
    {
      slug: "remote-work-culture",
      title: "Building Culture in Remote Teams",
      description: "Keeping your distributed team connected and motivated.",
      content: "## Connected but Apart\n\nRemote work is here to stay. Culture must be intentional.\n\n- Weekly town halls.\n- Virtual coffee chats.\n- Explicit documentation.",
      category: "Business",
      author: "HR Pro",
      date: "2024-10-20",
      featuredImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000",
    },
    // Education
    {
      slug: "online-learning-revolution",
      title: "The Online Learning Revolution",
      description: "How MOOCs and digital platforms are democratizing education.",
      content: "## Education for All\n\nAccess to knowledge is no longer gated by geography or tuition fees.\n\n### Top Platforms\n\n* Coursera\n* edX\n* Udacity",
      category: "Education",
      author: "Prof. Smart",
      date: "2024-09-10",
      featuredImage: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1000",
    },
    {
      slug: "learning-techniques",
      title: "Effective Learning Techniques",
      description: "Study smarter, not harder with these proven methods.",
      content: "## Active Recall & Spaced Repetition\n\nDon't just re-read. Test yourself. Space out your reviews. Science backs this up.",
      category: "Education",
      author: "Study Buddy",
      date: "2024-09-15",
      featuredImage: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000",
    },
    // Real Estate
    {
      slug: "investing-in-property",
      title: "Investing in Property 101",
      description: "Basics of building wealth through real estate assets.",
      content: "## Bricks and Mortar\n\nReal estate has historically been a safe hedge against inflation.\n\n### Key Metrics\n\n- Cap Rate\n- Cash on Cash Return\n- Appreciation potential",
      category: "Real Estate",
      author: "Realtor Rick",
      date: "2024-08-05",
      featuredImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000",
    },
    {
      slug: "home-staging-tips",
      title: "Top Home Staging Tips",
      description: "Sell your home faster with these design tricks.",
      content: "## First Impressions Count\n\n1. De-clutter.\n2. Neutral paint colors.\n3. Maximize natural light.",
      category: "Real Estate",
      author: "Designer Dee",
      date: "2024-08-10",
      featuredImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=1000",
    }
  ];

  for (const post of samplePosts) {
    await storage.createPost(post);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Initialize content
  await seedContent();

  app.get(api.posts.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    if (category) {
      const posts = await storage.getPostsByCategory(category);
      res.json(posts);
    } else {
      const posts = await storage.getPosts();
      res.json(posts);
    }
  });

  app.get(api.posts.get.path, async (req, res) => {
    const post = await storage.getPost(req.params.slug);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(post);
  });

  return httpServer;
}
