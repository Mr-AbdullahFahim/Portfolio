"use client";
import Link from "next/link";
import Icon from "../Icon";
import Section from "../ui/Section";
import { portfolioPanels, projects } from "@/data/site";
import { blogPosts } from "../../blog/data";

// Three plain rows. Hover one and the others step back.
export default function PortfolioPanels() {
  const rows = [
    { ...portfolioPanels[0], meta: `${projects.length} projects` },
    { ...portfolioPanels[1], meta: "Gallery" },
    { title: "Writing", blurb: "Notes on development, network security and design.", path: "/blog", cursor: "Read", meta: `${blogPosts.length} articles` },
  ];
  return (
    <Section id="Portfolio" title="Portfolio of work">
      <ul className="dim-list divide-y divide-line/10 border-y border-line/10">
        {rows.map((r) => (
          <li key={r.path}>
            <Link href={r.path} data-cursor={r.cursor} className="group flex items-center justify-between gap-6 py-5">
              <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-1.5">
                <span className="block text-lg text-ink">{r.title}</span>
                <span className="mt-0.5 block text-sm text-mute">{r.blurb}</span>
              </span>
              <span className="flex shrink-0 items-center gap-3 text-sm text-mute">
                <span className="tnum max-sm:hidden">{r.meta}</span>
                <Icon name="arrowRight" className="text-xs transition-all duration-300 group-hover:-rotate-45 group-hover:text-saffron" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
