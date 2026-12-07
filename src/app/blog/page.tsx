"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/site-data";
import { Search, ArrowRight } from "lucide-react";

const CATEGORIES = ["All", "Product", "Safety", "Engineering", "Architecture"] as const;

export default function BlogPage() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 3;

  const featured = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((p) => {
      const catMatch = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const qMatch = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-neon">Prism Engineering &amp; Product</p>
        <h1 className="heading-display text-4xl font-extrabold sm:text-5xl">Blog</h1>
      </div>

      {/* Featured Post */}
      {featured && (
        <Link href={`/blog/${featured.slug}`} className="glass-card-hover mt-10 block rounded-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-neon">
            <span className="rounded-full bg-neon px-2.5 py-0.5 font-bold text-black">FEATURED</span>
            <span>{featured.category}</span>
            <span className="text-ink-muted">· {featured.date} · {featured.readTime}</span>
          </div>
          <h2 className="heading-display mt-3 text-2xl font-bold sm:text-3xl">{featured.title}</h2>
          <p className="mt-3 max-w-3xl text-sm text-ink-body">{featured.excerpt}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-neon">
            Read article <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      )}

      {/* Filter Pills + Search */}
      <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => { setCategory(c); setPage(1); }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                category === c
                  ? "border-neon bg-neon text-black font-semibold"
                  : "border-white/15 text-ink-body hover:border-neon/40 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Search posts…"
            aria-label="Search blog posts"
            className="h-10 w-full rounded-full border border-neon/25 bg-black/80 pl-10 pr-4 text-xs text-white placeholder:text-ink-muted focus:border-neon focus:outline-none"
          />
        </div>
      </div>

      {/* 3-Column Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {paginated.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="glass-card-hover flex flex-col justify-between rounded-card p-6">
            <div>
              <p className="font-mono text-[11px] text-neon">{post.category} · {post.readTime}</p>
              <h3 className="mt-2 text-lg font-bold text-white">{post.title}</h3>
              <p className="mt-2 text-sm text-ink-body">{post.excerpt}</p>
            </div>
            <p className="mt-5 font-mono text-xs text-ink-muted">{post.date} · {post.author.name}</p>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`h-9 w-9 rounded-full border font-mono text-xs ${
                page === n ? "border-neon bg-neon text-black font-bold" : "border-white/15 text-ink-body"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
