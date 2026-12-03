import { cache } from "react";
import { applyReviewedBlogContent } from "./reviewed-blog-content";
import connectToDatabase from "@/lib/mongodb";
import BlogModel from "@/models/Blog";
import { mergeBlogPosts } from "./merge-blog-posts";
import builtInPosts from "@/data/blog-posts.json";

// Define the Blog Post type
export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  updatedAt?: string;
  author: string;
  content: string;
  featuredImage?: string;
  keywords?: string[];
}

// Read both sources independently: publishing a CMS post must not hide built-in guides.
export const getBlogPosts = cache(async (): Promise<BlogPost[]> => {
  let localPosts: BlogPost[] = (builtInPosts || []) as BlogPost[];
  let databasePosts: (BlogPost & { isPublished?: boolean })[] = [];

  try {
    if (process.env.MONGODB_URI) {
      await connectToDatabase();
      // Include publication state so a draft override cannot expose its built-in version.
      const posts = await BlogModel.find().lean();
      databasePosts = JSON.parse(JSON.stringify(posts));
    }
  } catch (error) {
    if (process.env.MONGODB_URI) console.error("Blog database unavailable; using built-in content.");
  }

  return applyReviewedBlogContent(mergeBlogPosts(localPosts, databasePosts));
});
