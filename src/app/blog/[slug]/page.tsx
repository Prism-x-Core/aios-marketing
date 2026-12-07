import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/site-data";
import { ArrowLeft, Share2 } from "lucide-react";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link href="/blog" className="inline-flex items-center gap-2 font-mono text-xs text-neon hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Blog
      </Link>

      <header className="mt-6 space-y-4">
        <p className="font-mono text-xs text-neon">{post.category} · {post.date} · {post.readTime}</p>
        <h1 className="heading-display text-3xl font-extrabold sm:text-4xl">{post.title}</h1>
        <div className="flex items-center justify-between border-y border-white/10 py-3 text-xs text-ink-body">
          <span>{post.author.name} — {post.author.role}</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-neon">
            <Share2 className="h-3.5 w-3.5" /> Share
          </span>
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
              <p className="font-mono text-[11px] text-neon">{r.category}</p>
              <h3 className="mt-1 text-sm font-bold text-white">{r.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
