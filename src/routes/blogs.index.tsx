import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { BlogShell } from "@/components/site/blog-shell";
import { blogCategories, blogPosts, type BlogCategory } from "@/data/blog";

export const Route = createFileRoute("/blogs/")({
  head: () => ({
    meta: [
      { title: "Blogs — Roe by Windsec" },
      {
        name: "description",
        content:
          "Launch news, guides and field notes on prompt injection, hidden instructions and AI agent security.",
      },
    ],
  }),
  component: BlogsPage,
});

const filters = ["All", ...blogCategories] as const;

function BlogsPage() {
  const [filter, setFilter] = useState<"All" | BlogCategory>("All");
  const posts = blogPosts.filter((post) => filter === "All" || post.category === filter);

  return (
    <BlogShell>
      <main className="blog-index">
        <p className="blog-label">Blogs</p>
        <h1>
          Notes on what <em>agents see.</em>
        </h1>
        <p className="blog-intro">
          Launch news, guides and field notes on prompt injection, hidden instructions and the
          attacks aimed at your AI agents.
        </p>

        <div className="blog-filters" role="group" aria-label="Filter posts by category">
          {filters.map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div aria-live="polite">
          {posts.length > 0 ? (
            <ul className="blog-grid">
              {posts.map((post) => (
                <li key={post.to}>
                  <Link className="blog-card" to={post.to}>
                    <span className="blog-label">{post.category}</span>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                    <span className="blog-card-more">
                      Read post <ArrowRight aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="blog-empty">No posts on {filter} yet.</p>
          )}
        </div>
      </main>
    </BlogShell>
  );
}
