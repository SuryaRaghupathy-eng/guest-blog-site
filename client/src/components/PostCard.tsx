import { Link } from "wouter";
import type { Post } from "@shared/schema";
import { format } from "date-fns";
import { ArrowRight } from "lucide-react";

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export function PostCard({ post, featured = false }: PostCardProps) {
  // Format date safely
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  if (featured) {
    return (
      <article className="group relative grid md:grid-cols-2 gap-8 items-center bg-card rounded-2xl overflow-hidden mb-16">
        <Link href={`/blog/${post.slug}`} className="block overflow-hidden rounded-2xl aspect-[16/10] md:aspect-auto md:h-full">
          {/* Using a placeholder if no image provided - in real app, use post.featuredImage */}
          <div className="w-full h-full bg-secondary relative overflow-hidden">
             {post.featuredImage ? (
                <img 
                  src={post.featuredImage} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
             ) : (
               /* editorial office desk minimal */
               <>
                 {/* This HTML comment preserves the unsplash context */}
                 <img 
                    src="https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=1600&auto=format&fit=crop"
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                 />
               </>
             )}
          </div>
        </Link>
        <div className="py-4 md:pr-8">
          <div className="flex items-center gap-4 mb-4 text-xs font-bold tracking-wider uppercase">
            <Link href={`/category/${post.category}`} className="text-primary hover:text-primary/70">
              {post.category}
            </Link>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground">{formattedDate}</span>
          </div>
          <Link href={`/blog/${post.slug}`}>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 leading-tight group-hover:text-muted-foreground transition-colors">
              {post.title}
            </h2>
          </Link>
          <p className="text-muted-foreground text-lg mb-6 line-clamp-3 font-serif leading-relaxed">
            {post.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">By {post.author}</span>
            <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm font-bold hover:gap-3 transition-all">
              Read Article <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col h-full bg-card rounded-xl overflow-hidden hover:bg-secondary/30 transition-colors p-4 -mx-4">
      <Link href={`/blog/${post.slug}`} className="block overflow-hidden rounded-lg aspect-[3/2] mb-6">
        <div className="w-full h-full bg-secondary relative">
          {post.featuredImage ? (
             <img 
               src={post.featuredImage} 
               alt={post.title}
               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
             />
          ) : (
            /* minimal workspace abstract */
            <>
              {/* This HTML comment preserves the unsplash context */}
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80&fit=crop"
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              />
            </>
          )}
        </div>
      </Link>
      
      <div className="flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-3 text-xs font-bold tracking-wider uppercase">
          <Link href={`/category/${post.category}`} className="text-primary hover:text-primary/70">
            {post.category}
          </Link>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground">{formattedDate}</span>
        </div>
        
        <Link href={`/blog/${post.slug}`}>
          <h3 className="text-xl font-display font-bold mb-3 leading-snug group-hover:text-muted-foreground transition-colors">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-muted-foreground text-base mb-4 line-clamp-2 flex-grow font-serif">
          {post.description}
        </p>
        
        <div className="pt-4 mt-auto border-t border-border/50 flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">By {post.author}</span>
        </div>
      </div>
    </article>
  );
}
