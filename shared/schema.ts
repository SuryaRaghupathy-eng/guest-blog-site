import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We will use a database table for metadata to ensure fast querying,
// but content can be synced/hydrated from markdown files if needed.
// For this MVP, we'll store the "markdown content" in the content column.

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  content: text("content").notNull(), // The Markdown content
  category: text("category").notNull(),
  author: text("author").notNull(),
  date: text("date").notNull(), // Storing as ISO string for simplicity in file-based systems
  featuredImage: text("featured_image"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPostSchema = createInsertSchema(posts).omit({ id: true, createdAt: true });

export type Post = typeof posts.$inferSelect;
export type InsertPost = z.infer<typeof insertPostSchema>;

// Categories are fixed as per requirement
export const CATEGORIES = [
  "Technology",
  "Lifestyle",
  "Business",
  "Education",
  "Real Estate"
] as const;

export type Category = typeof CATEGORIES[number];
