import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/site-data";
import { ArrowLeft } from "lucide-react";
import { ShareButton } from "@/components/blog/ShareButton";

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

  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const sameCategory = others.filter((p) => p.category === post.category);
  const related = [...sameCategory, ...others.filter((p) => p.category !== post.category)].slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link href="/blog" className="inline-flex items-center gap-2 font-mono text-xs text-neon hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Blog
      </Link>

      <header className="mt-6 space-y-4">
        <p className="font-mono text-xs text-neon">{post.category} · {post.date} · {post.readTime}</p>
        <h1 className="heading-display text-3xl font-bold sm:text-4xl">{post.title}</h1>
        <div className="flex items-center justify-between border-y border-white/10 py-3 text-xs text-ink-body">
          <span>{post.author.name} — {post.author.role}</span>
          <ShareButton title={post.title} />
        </div>
      </header>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-ink-body">
        <div className="rounded-card border border-neon/40 bg-surface-deep/30 p-5 text-sm text-white">
          <p className="font-mono text-xs uppercase text-neon">Key Principle</p>
          <p className="mt-1">{post.callout}</p>
        </div>

        {post.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}

        <pre className="overflow-x-auto rounded-card border border-neon/25 bg-black p-5 font-mono text-xs text-neon">
          <code>{post.codeSnippet}</code>
        </pre>
      </div>

      <section className="mt-16 border-t border-white/10 pt-10">
        <h2 className="heading-display text-lg font-bold">Related Posts</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {related.map((r) => (
            <Link key={r.slug} href={`/blog/${r.slug}`} className="glass-card-hover rounded-card p-5">
              <p className="font-mono text-xs text-neon">{r.category}</p>
              <h3 className="mt-1 text-sm font-bold text-white">{r.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
