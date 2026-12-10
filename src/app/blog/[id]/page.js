import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "../../components/Icon";
import { ReadingProgress, ShareButton, TableOfContents } from "../../components/blog/PostTools";
import { blogPosts } from "../data";
import { readMinutes } from "@/lib/readTime";

const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function generateStaticParams() {
  return blogPosts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = blogPosts.find((p) => p.id === id);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function BlogPost({ params }) {
  const { id } = await params;
  const i = blogPosts.findIndex((p) => p.id === id);
  if (i < 0) return notFound();
  const post = blogPosts[i];
  const prev = blogPosts[i + 1]; // list is newest first
  const next = blogPosts[i - 1];
  const toc = post.content.filter((b) => b.type === "h3").map((b) => ({ id: slug(b.text), text: b.text }));

  return (
    <>
      <ReadingProgress targetId="post-body" />
      <div className="relative mx-auto max-w-[46rem] px-6 pb-8 pt-24">
        <Link href="/blog" data-cursor="Back" className="group inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-ink">
          <Icon name="arrowLeft" className="text-xs transition-transform duration-300 group-hover:-translate-x-1" />
          Writing
        </Link>

        <header className="mt-8">
          <p className="text-sm text-saffron">{post.category}</p>
          <h1 className="text-balance head mt-2 text-[clamp(1.9rem,5.5vw,2.5rem)] leading-[1.1]">{post.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mute">
            <span>{post.date}</span>
            <span>{readMinutes(post)} min read</span>
            <ShareButton title={post.title} />
          </div>
        </header>

        <article id="post-body" className="prose-post mt-12 min-w-0">
          {post.content.map((b, k) =>
            b.type === "h3" ? (
              <h3 key={k} id={slug(b.text)}>{b.text}</h3>
            ) : (
              <p key={k}>{b.text}</p>
            )
          )}
        </article>

        {/* the outline lives in the margin on wide screens only */}
        <aside className="absolute left-full top-40 ml-10 hidden h-[calc(100%-10rem)] w-48 xl:block">
          <div className="sticky top-24">
            <TableOfContents items={toc} />
          </div>
        </aside>

        <nav aria-label="More articles" className="mt-16 grid gap-6 border-t border-line/10 pt-8 text-sm sm:grid-cols-2">
          {[{ p: prev, dir: "Older", icon: "arrowLeft" }, { p: next, dir: "Newer", icon: "arrowRight" }].map(({ p, dir, icon }) =>
            p ? (
              <Link key={dir} href={`/blog/${p.id}`} data-cursor="Read" className={`group ${dir === "Newer" ? "sm:text-right" : ""}`}>
                <p className={`flex items-center gap-2 text-mute ${dir === "Newer" ? "sm:justify-end" : ""}`}>
                  {dir === "Older" && <Icon name={icon} className="text-xs transition-transform group-hover:-translate-x-1" />}
                  {dir}
                  {dir === "Newer" && <Icon name={icon} className="text-xs transition-transform group-hover:translate-x-1" />}
                </p>
                <p className="mt-1 text-base text-ink transition-colors group-hover:text-saffron">{p.title}</p>
              </Link>
            ) : <div key={dir} />
          )}
        </nav>
      </div>
    </>
  );
}
