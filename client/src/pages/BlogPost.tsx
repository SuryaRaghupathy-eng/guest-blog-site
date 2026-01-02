import { usePost } from "@/hooks/use-posts";
import { Link, useRoute } from "wouter";
import ReactMarkdown from "react-markdown";
import { Helmet } from "react-helmet";
import { Loader2, ArrowLeft, Calendar, User, Tag } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";
  const { data: post, isLoading, error } = usePost(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen pt-32 container-content text-center">
        <h2 className="text-3xl font-bold mb-6">Post not found</h2>
        <p className="text-muted-foreground mb-8">The article you are looking for doesn't exist or has been moved.</p>
        <Button asChild>
          <Link href="/blog">Back to Blog</Link>
        </Button>
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <>
      <Helmet>
        <title>{post.title} | Editorial</title>
        <meta name="description" content={post.description} />
      </Helmet>

      <article className="min-h-screen pt-32 pb-24">
        {/* Article Header */}
        <header className="container-content mb-12">
          <Link href="/blog" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 text-sm font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to all posts
          </Link>
          
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
               <span className="bg-secondary px-3 py-1 rounded-full text-secondary-foreground font-semibold text-xs uppercase tracking-wider">
                 {post.category}
               </span>
               <span className="flex items-center gap-1">
                 <Calendar className="w-4 h-4" /> {formattedDate}
               </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight text-foreground">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-4 pt-4 border-t border-border/50">
              <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                {post.author.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{post.author}</p>
                <p className="text-xs text-muted-foreground">Author & Editor</p>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="container-wide mb-16">
          <div className="aspect-[21/9] rounded-2xl overflow-hidden bg-secondary">
            {post.featuredImage ? (
               <img 
                 src={post.featuredImage} 
                 alt={post.title} 
                 className="w-full h-full object-cover"
               />
            ) : (
              /* modern office architecture minimal */
              <>
                 {/* This HTML comment preserves the unsplash context */}
                 <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80&fit=crop" 
                    alt="Featured" 
                    className="w-full h-full object-cover"
                 />
              </>
            )}
          </div>
        </div>

        {/* Markdown Content */}
        <div className="container-content">
          <div className="prose prose-lg prose-neutral max-w-none prose-headings:font-display prose-headings:font-bold prose-p:font-serif prose-p:text-muted-foreground prose-img:rounded-xl prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
          
          {/* Post Footer / Share */}
          <div className="mt-16 pt-8 border-t border-border">
             <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
               <div className="flex gap-2">
                 <Tag className="w-5 h-5 text-muted-foreground" />
                 <span className="text-sm text-muted-foreground">Filed under: <span className="text-foreground font-medium">{post.category}</span></span>
               </div>
               
               <div className="flex gap-4">
                 <Button variant="outline" size="sm">Share on Twitter</Button>
                 <Button variant="outline" size="sm">Share on LinkedIn</Button>
               </div>
             </div>
          </div>
        </div>
      </article>
    </>
  );
}
