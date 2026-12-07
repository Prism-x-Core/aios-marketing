"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/site-data";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { StatusBadge } from "@/components/ui/badge";
import { Search, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const CATEGORIES = ["All", "Product", "Safety", "Engineering", "Architecture"] as const;

export default function BlogPage() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);
  const pageSize = 3;

  const featured = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  const featuredMatches = useMemo(() => {
    if (!featured) return false;
    const catMatch = category === "All" || featured.category === category;
    const q = query.trim().toLowerCase();
    const qMatch = !q || featured.title.toLowerCase().includes(q) || featured.excerpt.toLowerCase().includes(q);
    return catMatch && qMatch;
  }, [category, featured, query]);

  // Exclude featured post from the grid so it isn't duplicated
  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((p) => {
      if (featured && p.slug === featured.slug) return false;
      const catMatch = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const qMatch = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [category, featured, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const goToPage = (n: number) => {
    setPage(n);
    gridRef.current?.focus({ preventScroll: false });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <MagneticButton href="/" variant="ghost" size="sm">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to home
        </MagneticButton>
        <StatusBadge status="available" />
      </div>

      <div className="mt-6 max-w-2xl space-y-3">
        <ScrambleText text="PRISM ENGINEERING & PRODUCT" className="tech-label" />
        <SplitTextReveal
          as="h1"
          text="Engineering Journal"
          accentWord="Journal"
          className="heading-hero"
        />
        <p className="text-base text-ink-body">
          Deep dives into sub-5ms OS actuation, Rust UI Automation, local memory graphs, and
          Zero-Trust desktop guardrails.
        </p>
      </div>

      {/* Featured Post (hidden when active filters don't match it) */}
      {featured && featuredMatches && (
        <Link href={`/blog/${featured.slug}`} className="mt-10 block">
          <SpotlightCard className="border-l-2 border-l-neon p-6 sm:p-8" cursorLabel="Read">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-neon">
              <span className="rounded-full bg-neon px-2.5 py-0.5 font-bold text-black">FEATURED</span>
              <span className="rounded-full border border-neon/35 bg-surface-deep/50 px-2.5 py-0.5">
                {featured.category}
              </span>
              <span className="text-ink-muted">· {featured.date} · {featured.readTime}</span>
            </div>
            <h2 className="heading-display mt-4 text-2xl font-bold text-white sm:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-3 max-w-3xl text-sm text-ink-body">{featured.excerpt}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
              <span className="font-mono text-xs text-ink-muted">
                {featured.author.name} — {featured.author.role}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-neon">
                Read article <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </SpotlightCard>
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
                  ? "border-neon bg-neon font-semibold text-black shadow-neon"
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
      <div ref={gridRef} tabIndex={-1} className="mt-8 outline-none">
        {paginated.length === 0 && !featuredMatches ? (
          <div className="glass-card rounded-card p-10 text-center">
            <p className="font-mono text-sm text-white">No posts match your filter.</p>
            <button
              type="button"
              onClick={() => { setCategory("All"); setQuery(""); setPage(1); }}
              className="mt-3 font-mono text-xs text-neon hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid items-stretch gap-6 md:grid-cols-3">
            {paginated.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="block h-full">
                <SpotlightCard className="h-full border-l-2 border-l-neon/60 p-6" cursorLabel="Read">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="rounded-full border border-neon/30 bg-surface-deep/50 px-2.5 py-0.5 text-neon">
                          {post.category}
                        </span>
                        <span className="text-ink-muted">{post.readTime}</span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-white">{post.title}</h3>
                      <p className="mt-2 text-sm text-ink-body">{post.excerpt}</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-xs text-ink-muted">
                      <span>{post.author.name}</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav aria-label="Blog pagination" className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => goToPage(page - 1)}
            aria-label="Previous page"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-ink-body disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={page === n ? "page" : undefined}
              onClick={() => goToPage(n)}
              className={`h-9 w-9 rounded-full border font-mono text-xs ${
                page === n ? "border-neon bg-neon font-bold text-black" : "border-white/15 text-ink-body"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => goToPage(page + 1)}
            aria-label="Next page"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-ink-body disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
