import { BlogBackLink } from "@/components/blog/BlogBackLink";
import { getBlogPost, blogPosts } from "@/lib/blog-posts";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Article" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <article>
      <header className="bg-navy text-white pt-32 pb-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <BlogBackLink />
          <span className="text-gold text-xs font-semibold uppercase tracking-wider">
            {post.category}
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold mt-3 leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-white/80 text-lg">{post.excerpt}</p>
          <p className="mt-6 text-sm text-white/60">
            {post.date} · {post.readTime} de lecture
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-8 py-16 max-w-3xl">
        <div className="space-y-10">
          {post.sections.map((section, i) => (
            <div key={i}>
              {section.heading && (
                <h2 className="text-xl font-bold text-navy mb-4">{section.heading}</h2>
              )}
              {section.paragraphs.map((p, j) => (
                <p key={j} className="text-navy/80 leading-relaxed mb-4 last:mb-0">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-2xl bg-slate-50 border border-navy/10 text-center">
          <p className="font-semibold text-navy">Un projet ou une question ?</p>
          <p className="mt-2 text-sm text-navy/70">
            NEXA vous accompagne en conseil, études et formation.
          </p>
          <Link
            href="/#contact"
            className="mt-6 inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </article>
  );
}
