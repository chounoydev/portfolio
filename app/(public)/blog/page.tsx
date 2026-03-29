"use client";

import Link from "next/link";
import { Section } from "@/components/common/Section";
import { ArrowRight } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
}

// Example blog posts
const BLOG_POSTS: BlogPost[] = [
  {
    id: "getting-started-nextjs",
    title: "Getting Started with Next.js",
    excerpt:
      "Learn how to set up Next.js with Tailwind CSS and TypeScript for modern web apps.",
    date: "March 20, 2026",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    id: "tailwind-tips",
    title: "Tailwind CSS Tips",
    excerpt:
      "Build responsive layouts and beautiful components with Tailwind utilities.",
    date: "March 18, 2026",
    tags: ["Tailwind CSS", "CSS", "Web Design"],
  },
  {
    id: "portfolio-design",
    title: "Portfolio Design Best Practices",
    excerpt:
      "Learn how to make your portfolio professional, modern, and user-friendly.",
    date: "March 15, 2026",
    tags: ["UI/UX", "Portfolio", "Web Design"],
  },
];

export default function BlogPage() {
  return (
    <Section>
      <div className="max-w-6xl mx-auto space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            My Blog
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Insights, tutorials, and tips on web development, React, Next.js, and
            Tailwind CSS.
          </p>
        </div>

        {/* Blog Posts */}
        <div className="grid gap-8 md:grid-cols-2">
          {BLOG_POSTS.map((post, index) => (
            <article
              key={post.id}
              className={`bg-card text-card-foreground rounded-xl p-6 shadow-md transform transition-all hover:shadow-xl hover:-translate-y-2 animate-fadeIn`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
              <p className="text-muted-foreground mb-4">{post.excerpt}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>{post.date}</span>
                <Link href={`/blog/${post.id}`}>
                  <button className="flex items-center text-primary font-medium hover:underline transition">
                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                  </button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}