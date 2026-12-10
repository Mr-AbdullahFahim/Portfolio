"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "../Icon";
import { readMinutes } from "@/lib/readTime";

export default function BlogExplorer({ posts }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = useMemo(() => ["All", ...new Set(posts.map((p) => p.category))], [posts]);
  const shown = posts.filter((p) => {
    const hay = `${p.title} ${p.excerpt} ${p.category}`.toLowerCase();
    return (cat === "All" || p.category === cat) && q.toLowerCase().split(/\s+/).filter(Boolean).every((t) => hay.includes(t));
  });

  return (
    <section className="mx-auto max-w-[46rem] px-6 pb-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {cats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`relative pb-1 transition-colors ${cat === c ? "text-ink" : "text-mute hover:text-ink"}`}
            >
              {c}
              {cat === c && <motion.span layoutId="blog-filter" className="absolute inset-x-0 -bottom-px h-px bg-saffron" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            </button>
          ))}
        </div>
        <label className="group relative block w-full sm:w-52">
          <span className="sr-only">Search articles</span>
          <Icon name="search" className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-xs text-mute transition-colors group-focus-within:text-saffron" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search"
            className="w-full border-0 border-b border-line/15 bg-transparent py-1.5 pl-6 text-sm outline-none transition-colors placeholder:text-mute focus:border-saffron"
          />
        </label>
      </div>

      <ul className="dim-list border-t border-line/10">
        {shown.map((p) => (
          <li key={p.id} className="border-b border-line/10">
            <Link href={`/blog/${p.id}`} data-cursor="Read" className="group block py-5">
              <span className="flex items-baseline justify-between gap-6">
                <span className="text-lg text-ink transition-transform duration-300 group-hover:translate-x-1.5">{p.title}</span>
                <span className="tnum shrink-0 text-sm text-mute max-sm:hidden">{p.date}</span>
              </span>
              <span className="mt-1 line-clamp-2 block max-w-[54ch] text-sm text-mute">{p.excerpt}</span>
              <span className="mt-2 block text-xs text-mute/80">
                {p.category} &middot; {readMinutes(p)} min read
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <p className="py-14 text-center text-sm text-mute">
          No articles match that search.{" "}
          <button className="text-saffron underline" onClick={() => { setQ(""); setCat("All"); }}>Clear filters</button>
        </p>
      )}
    </section>
  );
}
