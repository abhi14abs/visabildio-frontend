import dns from "node:dns";
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (e) {}

import mongoose from "mongoose";
import fs from "fs";
import path from "path";

// Load .env.local without external dependencies
try {
  if (typeof process.loadEnvFile === "function" && fs.existsSync(".env.local")) {
    process.loadEnvFile(".env.local");
  } else if (fs.existsSync(".env.local")) {
    const lines = fs.readFileSync(".env.local", "utf8").split("\n");
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx !== -1) {
        const key = trimmed.slice(0, eqIdx).trim();
        const val = trimmed.slice(eqIdx + 1).trim();
        if (!process.env[key]) process.env[key] = val;
      }
    }
  }
} catch (e) {}

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://Visabildio_db_user:wUYyx4YDKUrbM09D@Visabildio.wyu7lax.mongodb.net/Visabildio?retryWrites=true&w=majority";

const BlogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, default: "Visabildio Editorial Team" },
    date: { type: String, default: () => new Date().toISOString().split("T")[0] },
    featuredImage: { type: String },
    keywords: [{ type: String }],
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Blog = mongoose.models.Blog || mongoose.model("Blog", BlogSchema);

async function seed() {
  console.log("Connecting to MongoDB Atlas...");
  await mongoose.connect(MONGODB_URI);
  console.log("Connected successfully to MongoDB Atlas!");

  const dataPath = path.join(process.cwd(), "data", "blog-posts.json");
  const posts = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  console.log(`Found ${posts.length} posts to publish into database.\n`);

  let inserted = 0;
  let skipped = 0;

  for (const post of posts) {
    const existing = await Blog.findOne({ slug: post.slug });
    if (!existing) {
      await Blog.create({
        ...post,
        isPublished: true,
      });
      console.log(`✔ Published: ${post.title} (${post.slug})`);
      inserted++;
    } else {
      console.log(`ℹ Already in DB: ${post.slug}`);
      skipped++;
    }
  }

  console.log(`\nFinished! Successfully published ${inserted} posts (${skipped} existing).`);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Migration error:", err.message);
  process.exit(1);
});
