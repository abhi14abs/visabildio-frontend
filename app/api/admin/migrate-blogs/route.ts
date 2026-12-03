import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Blog from "@/models/Blog";
import builtInPosts from "@/data/blog-posts.json";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const adminEmails = process.env.ADMIN_EMAILS
      ? process.env.ADMIN_EMAILS.split(",").map((e) => e.trim().toLowerCase())
      : [];
    if (!session || !adminEmails.includes(session?.user?.email?.toLowerCase() || "")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const posts = (builtInPosts || []) as any[];

    const migrated = [];
    for (const post of posts) {
      const existing = await Blog.findOne({ slug: post.slug });
      if (!existing) {
        const p = await Blog.create({ ...post, isPublished: true });
        migrated.push(p.slug);
      }
    }
    return NextResponse.json({ success: true, migrated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
