import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { Post } from "@shared/schema";

// GET /api/posts - Optional category filter
export function usePosts(category?: string) {
  const queryKey = category 
    ? [api.posts.list.path, { category }] 
    : [api.posts.list.path];

  return useQuery({
    queryKey,
    queryFn: async () => {
      const url = category 
        ? `${api.posts.list.path}?category=${encodeURIComponent(category)}`
        : api.posts.list.path;
        
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch posts");
      return api.posts.list.responses[200].parse(await res.json());
    },
  });
}

// GET /api/posts/:slug
export function usePost(slug: string) {
  return useQuery({
    queryKey: [api.posts.get.path, slug],
    queryFn: async () => {
      const url = buildUrl(api.posts.get.path, { slug });
      const res = await fetch(url, { credentials: "include" });
      
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch post");
      
      return api.posts.get.responses[200].parse(await res.json());
    },
  });
}
