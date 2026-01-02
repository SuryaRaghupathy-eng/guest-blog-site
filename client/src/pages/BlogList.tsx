import { usePosts } from "@/hooks/use-posts";
import { PostCard } from "@/components/PostCard";
import { CategoryBadge } from "@/components/CategoryBadge";
import { Loader2 } from "lucide-react";
import { CATEGORIES } from "@shared/schema";

interface BlogListProps {
  category?: string;
}

export default function BlogList({ category }: BlogListProps) {
  const { data: posts, isLoading, error } = usePosts(category);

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
        <h2 className="text-2xl font-bold mb-4">Error loading posts</h2>
        <p className="text-muted-foreground">Please try again later.</p>
      </div>
    );
  }

  const displayPosts = posts || [];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container-wide">
        
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 capitalize">
            {category ? category : "All Stories"}
          </h1>
          <p className="text-xl text-muted-foreground font-serif max-w-2xl mx-auto mb-10">
            {category 
              ? `Exploring the latest insights and trends in ${category}.`
              : "A collection of thoughts, ideas, and stories from our team."
            }
          </p>

          {/* Categories Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {!category && (
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-primary text-primary-foreground shadow-md cursor-default">
                All
              </span>
            )}
            {category && <CategoryBadge category="All" />}
            
            {CATEGORIES.map((cat) => (
              category !== cat && (
                <CategoryBadge 
                  key={cat} 
                  category={cat} 
                  isActive={category === cat}
                />
              )
            ))}
            {category && CATEGORIES.includes(category as any) && (
               /* Hidden "active" badge just to maintain stable logic if needed, but handled by map above */
               null
            )}
          </div>
        </div>

        {/* Posts Grid */}
        {displayPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {displayPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-secondary/30 rounded-2xl">
            <h3 className="text-2xl font-display font-bold text-muted-foreground">No posts found</h3>
            <p className="mt-2 text-muted-foreground">Check back later for new stories in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
