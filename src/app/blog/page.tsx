"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/site-data";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { GlowRing } from "@/components/fx/GlowRing";
import { CircuitLine, SectionDivider } from "@/components/fx/CircuitLine";
import { RevealGroup, RevealItem } from "@/components/fx/RevealGroup";
import { StatusBadge } from "@/components/ui/badge";
import { Search, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, BookOpen } from "lucide-react";

const CATEGORIES = ["All", "Product", "Safety", "Engineering", "Architecture"] as const;

const CAT_STYLES: Record<string, { accent: "neon" | "amber" | "sky" | "emerald"; border: string; pill: string }> = {
  Product: { accent: "neon", border: "border-l-neon", pill: "border-neon/35 bg-surface-deep/50 text-neon" },
  Safety: { accent: "amber", border: "border-l-amber-400/80", pill: "border-amber-400/35 bg-amber-950/40 text-amber-300" },
  Engineering: { accent: "sky", border: "border-l-sky-400/80", pill: "border-sky-400/35 bg-sky-950/40 text-sky-300" },
  Architecture: { accent: "emerald", border: "border-l-emerald-400/80", pill: "border-emerald-400/35 bg-emerald-950/40 text-emerald-300" },
};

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
    <div className="relative mx-auto max-w-7xl overflow-x-clip px-4 py-16 sm:px-6 lg:px-8">
      <GlowRing className="-top-44 right-[-10%] h-[540px] w-[540px] opacity-35" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <MagneticButton href="/" variant="ghost" size="sm">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to home
        </MagneticButton>
        <StatusBadge status="available" />
      </div>

      <div className="relative z-10 mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl space-y-3">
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

        <div className="glass-card flex items-center gap-3 self-start rounded-card border-l-2 border-l-sky-400/80 px-4 py-3 md:self-end">
          <BookOpen className="h-4 w-4 text-sky-300" />
          <span className="font-mono text-xs text-white">
            {BLOG_POSTS.length} Deep Dives · Architecture &amp; Safety
          </span>
        </div>
      </div>

      {/* Featured Post */}
      {featured && featuredMatches && (
        <Link href={`/blog/${featured.slug}`} className="mt-10 block">
          <SpotlightCard className="border-l-2 border-l-neon p-6 sm:p-8" cursorLabel="Read" tilt3d>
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

      <CircuitLine className="my-8 opacity-65" />

      {/* Filter Pills + Search */}
      <div className="glass-card flex flex-col justify-between gap-4 rounded-card p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => { setCategory(c); setPage(1); }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                category === c
                  ? "border-neon bg-neon font-semibold text-black shadow-neon"
                  : "border-white/15 bg-black/50 text-ink-body hover:border-neon/40 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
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

      {/* 3-Column Grid — equal height, aligned title/excerpt/footer */}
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
          <RevealGroup className="grid items-stretch gap-6 md:grid-cols-3">
            {paginated.map((post) => {
              const catStyle = CAT_STYLES[post.category] || CAT_STYLES.Product;
              return (
                <RevealItem key={post.slug} className="flex h-full">
                  <Link href={`/blog/${post.slug}`} className="flex h-full w-full flex-col">
                    <SpotlightCard accent={catStyle.accent} className={`flex-1 border-l-2 ${catStyle.border} p-6`} cursorLabel="Read" tilt3d>
                      <div className="flex h-full flex-col">
                        <div className="flex items-center justify-between gap-2 font-mono text-xs">
                          <span className={`rounded-full border px-2.5 py-0.5 ${catStyle.pill}`}>
                            {post.category}
                          </span>
                          <span className="text-ink-muted">{post.readTime}</span>
                        </div>
                        <h3 className="mt-4 min-h-[56px] text-lg font-bold leading-snug text-white">
                          {post.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 flex-1 text-sm text-ink-body">
                          {post.excerpt}
                        </p>
                        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-xs text-ink-muted">
                          <span>{post.author.name}</span>
                          <span className="text-neon">{post.date}</span>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealGroup>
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

      <SectionDivider className="my-12" />
    </div>
  );
}
