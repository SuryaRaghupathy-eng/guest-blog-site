import { usePosts } from "@/hooks/use-posts";
import { PostCard } from "@/components/PostCard";
import { Link } from "wouter";
import { ArrowRight, Loader2 } from "lucide-react";

export default function Home() {
  const { data: posts, isLoading, error } = usePosts();

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-24 container-wide text-center">
        <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
        <p className="text-muted-foreground">Unable to load posts. Please try again later.</p>
      </div>
    );
  }

  const allPosts = posts || [];
  const featuredPost = allPosts[0]; // Assume first post is featured for now
  const recentPosts = allPosts.slice(1, 7); // Next 6 posts

  return (
    <div className="min-h-screen pt-24 pb-12">
      
      {/* Hero / Featured Section */}
      <section className="container-wide mb-20">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight">
            The Editorial
          </h1>
          <p className="text-xl text-muted-foreground font-serif">
            Curated thoughts on technology, life, and the future of work.
          </p>
        </div>
        
        {featuredPost && <PostCard post={featuredPost} featured />}
      </section>

      {/* Recent Posts Grid */}
      <section className="container-wide">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-display font-bold">Latest Stories</h2>
          <Link href="/blog" className="hidden md:flex items-center gap-2 text-sm font-bold border-b border-primary pb-0.5 hover:opacity-70 transition-opacity">
            View Archive <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {recentPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        <div className="mt-16 text-center md:hidden">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold border-b border-primary pb-0.5">
            View Archive <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="container-wide mt-32">
        <div className="bg-primary text-primary-foreground rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
          {/* Abstract background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 max-w-xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-5xl font-display font-bold">Stay in the loop</h2>
            <p className="text-primary-foreground/80 text-lg font-serif">
              Join 10,000+ readers receiving our weekly digest. No spam, just substance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur-sm"
              />
              <button className="px-8 py-4 bg-white text-primary font-bold rounded-xl hover:bg-white/90 transition-colors">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-primary-foreground/50 mt-4">
              By subscribing, you agree to our Terms and Privacy Policy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
