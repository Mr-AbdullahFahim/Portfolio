"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Icon from "../Icon";
import { useToast } from "../ui/Toast";

export function ReadingProgress({ targetId }) {
  const p = useMotionValue(0);
  const scaleX = useSpring(p, { stiffness: 160, damping: 30 });
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const calc = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      p.set(Math.min(1, Math.max(0, -r.top / Math.max(total, 1))));
    };
    calc();
    window.addEventListener("scroll", calc, { passive: true });
    window.addEventListener("resize", calc);
    return () => {
      window.removeEventListener("scroll", calc);
      window.removeEventListener("resize", calc);
    };
  }, [targetId, p]);
  return (
    <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-[1px] z-[59] h-px origin-left bg-ice" />
  );
}

export function TableOfContents({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  if (!items.length) return null;
  return (
    <nav aria-label="In this article" className="text-sm">
      <p className="mb-3 text-mute">In this article</p>
      <ul className="space-y-1 border-l border-line/10">
        {items.map((i) => (
          <li key={i.id}>
            <Link
              href={`#${i.id}`}
              className={`-ml-px block border-l-2 py-1.5 pl-4 transition-colors ${active === i.id ? "border-saffron text-saffron" : "border-transparent text-ink/65 hover:text-ink"}`}
            >
              {i.text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function ShareButton({ title }) {
  const { toast } = useToast();
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast("Link copied", "success");
      }
    } catch (e) {
      if (e?.name !== "AbortError") toast("Could not share this link", "error");
    }
  };
  return (
    <button type="button" onClick={share} className="inline-flex items-center gap-1.5 text-sm text-mute transition-colors hover:text-ink">
      <Icon name="share" className="text-xs" />
      Share
    </button>
  );
}
