"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../Icon";
import { projectCategories, projects } from "@/data/site";

function Row({ p, open, onToggle }) {
  return (
    <li className="border-b border-line/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        data-cursor={open ? "Close" : "Open"}
        className="group flex w-full items-center gap-4 py-4 text-left"
      >
        <Icon name={p.icon} className={`w-4 text-sm transition-colors duration-300 ${open ? "text-saffron" : "text-mute group-hover:text-ink"}`} />
        <span className="min-w-0 flex-1 text-ink transition-transform duration-300 group-hover:translate-x-1">{p.title}</span>
        <span className="shrink-0 text-sm text-mute max-sm:hidden">{p.category}</span>
        <Icon name="chevronRight" className={`text-[10px] text-mute transition-transform duration-300 ${open ? "rotate-90" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-6 pl-8">
              <p className="text-pretty max-w-[56ch] text-[0.95rem] text-ink/75">{p.description}</p>
              <p className="mt-3 text-sm text-mute">{p.tech.join(", ")}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <Link href={`/webportfolio/${p.id}`} data-cursor="Open" className="group/d inline-flex items-center gap-1.5 text-ink">
                  <span className="link-draw">View details</span>
                  <Icon name="arrowRight" className="text-[10px] transition-transform duration-300 group-hover/d:translate-x-1" />
                </Link>
                {p.link ? (
                  <Link href={p.link} target="_blank" rel="noopener noreferrer" data-cursor="Visit" className="group/l inline-flex items-center gap-1.5 text-saffron">
                    <span className="link-draw">Visit project</span>
                    <Icon name="external" className="text-[10px] transition-transform duration-300 group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-mute">
                    <Icon name="flask" className="text-xs" />
                    Ongoing project
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function ProjectsGrid() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const shown = cat === "All" ? projects : projects.filter((p) => p.category === cat);

  return (
    <section className="mx-auto max-w-[46rem] px-6 pb-8">
      <div role="tablist" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {projectCategories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => {
              setCat(c);
              setOpen(null);
            }}
            className={`relative pb-1 transition-colors ${cat === c ? "text-ink" : "text-mute hover:text-ink"}`}
          >
            {c}
            {cat === c && <motion.span layoutId="proj-filter" className="absolute inset-x-0 -bottom-px h-px bg-saffron" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
          </button>
        ))}
      </div>
      <ul className="border-t border-line/10">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((p) => (
            <motion.div key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <Row p={p} open={open === p.id} onToggle={() => setOpen((o) => (o === p.id ? null : p.id))} />
            </motion.div>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
