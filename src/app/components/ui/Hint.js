"use client";
import Link from "next/link";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// A word in running text with a dotted underline. Hover (or focus / tap)
// opens a small card with an action. Keeps itself inside the viewport.
export default function Hint({ label, children, width = 220 }) {
  const [open, setOpen] = useState(false);
  const [dx, setDx] = useState(0);
  const wrap = useRef(null);
  const card = useRef(null);
  const timer = useRef(null);
  const id = useId();

  const show = useCallback(() => {
    clearTimeout(timer.current);
    setOpen(true);
  }, []);
  const hide = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 140);
  }, []);

  useLayoutEffect(() => {
    if (!open || !card.current) return;
    const r = card.current.getBoundingClientRect();
    const margin = 12;
    const shift = r.left - dx < margin ? margin - (r.left - dx) : r.right - dx > window.innerWidth - margin ? window.innerWidth - margin - (r.right - dx) : 0;
    if (Math.abs(shift - dx) > 0.5) setDx(shift);
  }, [open, dx]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => wrap.current && !wrap.current.contains(e.target) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <span ref={wrap} className="relative inline" onPointerEnter={(e) => e.pointerType === "mouse" && show()} onPointerLeave={(e) => e.pointerType === "mouse" && hide()} onFocus={show} onBlur={(e) => !wrap.current?.contains(e.relatedTarget) && hide()}>
      <button type="button" className="hint" aria-expanded={open} aria-controls={id} onClick={show}>
        {label}
      </button>
      <AnimatePresence>
        {open && (
          <motion.span
            ref={card}
            id={id}
            role="group"
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{ width, left: `calc(50% - ${width / 2}px + ${dx}px)` }}
            className="absolute bottom-full z-30 block pb-2 text-left text-sm font-normal leading-normal"
          >
            <span className="block rounded-lg border border-line/10 bg-panel p-3 text-ink shadow-[0_16px_40px_-12px_rgb(0_0_0/0.8)]">{children}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

// Small building blocks for card content.
export function HintLink({ href, icon, children, external }) {
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-ink/90 transition-colors hover:bg-line/[0.07] hover:text-ink"
    >
      <span className="flex items-center gap-2">{icon}{children}</span>
      <span aria-hidden className="text-mute transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
    </Link>
  );
}
