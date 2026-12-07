import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/site-data";
import { ArrowLeft, ArrowRight, Terminal, Sparkles } from "lucide-react";
import { ShareButton } from "@/components/blog/ShareButton";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { GlowRing } from "@/components/fx/GlowRing";
import { SectionDivider } from "@/components/fx/CircuitLine";
import { RevealGroup, RevealItem } from "@/components/fx/RevealGroup";

const CAT_STYLES: Record<string, { accent: "neon" | "amber" | "sky" | "emerald"; border: string; pill: string; text: string }> = {
  Product: { accent: "neon", border: "border-l-neon", pill: "border-neon/35 bg-surface-deep/50 text-neon", text: "text-neon" },
  Safety: { accent: "amber", border: "border-l-amber-400/80", pill: "border-amber-400/35 bg-amber-950/40 text-amber-300", text: "text-amber-300" },
  Engineering: { accent: "sky", border: "border-l-sky-400/80", pill: "border-sky-400/35 bg-sky-950/40 text-sky-300", text: "text-sky-300" },
  Architecture: { accent: "emerald", border: "border-l-emerald-400/80", pill: "border-emerald-400/35 bg-emerald-950/40 text-emerald-300", text: "text-emerald-300" },
};

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const catStyle = CAT_STYLES[post.category] || CAT_STYLES.Product;
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const sameCategory = others.filter((p) => p.category === post.category);
  const related = [...sameCategory, ...others.filter((p) => p.category !== post.category)].slice(0, 2);

  return (
    <article className="relative mx-auto max-w-4xl overflow-x-clip px-4 py-16 sm:px-6">
      <GlowRing className="-top-40 right-[-15%] h-[500px] w-[500px] opacity-30" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <MagneticButton href="/blog" variant="secondary" size="sm">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Blog
        </MagneticButton>
        <span className={`rounded-full border px-3 py-1 font-mono text-xs ${catStyle.pill}`}>
          {post.category} · {post.readTime}
        </span>
      </div>

      <header className="relative z-10 mt-8 space-y-5">
        <SplitTextReveal
          as="h1"
          text={post.title}
          className="heading-section text-3xl font-bold sm:text-5xl"
        />

        <div className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-card border-l-2 border-l-neon/60 px-5 py-3.5 text-xs text-ink-body">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-neon/40 bg-surface-deep/60 font-mono text-xs font-bold text-neon">
              {post.author.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
            <div>
              <p className="font-semibold text-white">{post.author.name}</p>
              <p className="font-mono text-xs text-ink-muted">
                {post.author.role} · {post.date}
              </p>
            </div>
          </div>
          <ShareButton title={post.title} />
        </div>
      </header>

      <div className="relative z-10 mt-8 space-y-6 text-base leading-relaxed text-ink-body">
        <SpotlightCard accent={catStyle.accent} className={`border-l-2 ${catStyle.border} p-6`}>
          <div className={`flex items-center gap-2 font-mono text-xs uppercase ${catStyle.text}`}>
            <Sparkles className="h-3.5 w-3.5" />
            Key Principle
          </div>
          <p className="mt-2 text-sm font-medium text-white">{post.callout}</p>
        </SpotlightCard>

        <div className="glass-card space-y-5 rounded-card p-6 sm:p-8">
          {post.body.map((para, i) => (
            <p key={i} className="text-base leading-7 text-ink-body">
              {para}
            </p>
          ))}
        </div>

        <div className="overflow-hidden rounded-card border border-neon/30 bg-black/95 shadow-glass">
          <div className="flex items-center justify-between border-b border-white/10 bg-surface px-4 py-2.5 font-mono text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5 text-neon">
              <Terminal className="h-3.5 w-3.5" />
              aios-trace // snippet
            </span>
            <span>{post.category}</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-xs text-neon">
            <code>{post.codeSnippet}</code>
          </pre>
        </div>
      </div>

      <SectionDivider className="my-12" />

      <section className="relative z-10">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="heading-display text-2xl font-bold text-white">Related Posts</h2>
          <MagneticButton href="/blog" variant="ghost" size="sm">
            All articles <ArrowRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
        <RevealGroup className="grid items-stretch gap-5 sm:grid-cols-2">
          {related.map((r) => {
            const relStyle = CAT_STYLES[r.category] || CAT_STYLES.Product;
            return (
              <RevealItem key={r.slug} className="flex h-full">
                <Link href={`/blog/${r.slug}`} className="flex h-full w-full flex-col">
                  <SpotlightCard
                    accent={relStyle.accent}
                    className={`flex-1 border-l-2 ${relStyle.border} p-6`}
                    cursorLabel="Read"
                    tilt3d
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-xs">
                          <span className={`rounded-full border px-2.5 py-0.5 ${relStyle.pill}`}>
                            {r.category}
                          </span>
                          <span className="text-ink-muted">{r.readTime}</span>
                        </div>
                        <h3 className="mt-3 text-base font-bold text-white">{r.title}</h3>
                        <p className="mt-2 line-clamp-2 text-sm text-ink-body">{r.excerpt}</p>
                      </div>
                      <span className={`mt-4 inline-flex items-center gap-1.5 font-mono text-xs ${relStyle.text}`}>
                        Read article <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </SpotlightCard>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </section>
    </article>
  );
}
