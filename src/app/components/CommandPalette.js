"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icon";
import { useGoTo } from "@/lib/useGoTo";
import { useToast } from "./ui/Toast";
import { contact, cv, projects } from "@/data/site";
import { blogPosts } from "../blog/data";

export default function CommandPalette({ open, onClose }) {
  const router = useRouter();
  const goTo = useGoTo();
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const lastFocus = useRef(null);

  const items = useMemo(() => {
    const go = (fn) => () => {
      onClose();
      setTimeout(fn, 180);
    };
    const open_ = (url) => () => window.open(url, "_blank", "noopener,noreferrer");
    return [
      { group: "Go to", label: "Home", icon: "arrowUp", run: go(() => (location.pathname === "/" ? window.scrollTo({ top: 0, behavior: "smooth" }) : router.push("/"))) },
      { group: "Go to", label: "About", icon: "hash", run: go(() => goTo("About")) },
      { group: "Go to", label: "Portfolio of work", icon: "hash", run: go(() => goTo("Portfolio")) },
      { group: "Go to", label: "Experience", icon: "hash", run: go(() => goTo("Experience")) },
      { group: "Go to", label: "Education & certifications", icon: "graduationCap", run: go(() => goTo("Education")) },
      { group: "Go to", label: "Contact Us", icon: "envelope", run: go(() => goTo("Contactus")) },
      { group: "Go to", label: "Projects & Course work", hint: "page", icon: "code", keywords: "technical web", run: go(() => router.push("/webportfolio")) },
      { group: "Go to", label: "Graphic Design Works", hint: "page", icon: "images", keywords: "gallery design", run: go(() => router.push("/designportfolio")) },
      { group: "Go to", label: "Blogs", hint: "page", icon: "book", keywords: "articles writing", run: go(() => router.push("/blog")) },
      ...blogPosts.map((p) => ({
        group: "Blog posts",
        label: p.title,
        hint: p.category,
        icon: "book",
        run: go(() => router.push(`/blog/${p.id}`)),
      })),
      ...projects.map((p) => ({
        group: "Projects",
        label: p.title,
        hint: p.category,
        icon: p.link ? "code" : "flask",
        keywords: p.tech.join(" ") + " " + p.category,
        run: go(() => router.push(`/webportfolio/${p.id}`)),
      })),
      { group: "Actions", label: "Download CV", icon: "download", run: go(() => {
          const a = document.createElement("a");
          a.href = cv.href;
          a.download = cv.downloadName;
          a.click();
          toast("Downloading CV", "success");
        }) },
      { group: "Actions", label: "Copy email address", hint: contact.email, icon: "copy", run: go(async () => {
          try {
            await navigator.clipboard.writeText(contact.email);
            toast("Email copied", "success");
          } catch {
            toast("Could not copy. Email: " + contact.email, "error");
          }
        }) },
      { group: "Actions", label: "Chat on WhatsApp", icon: "whatsapp", run: go(open_(contact.whatsapp)) },
      { group: "Actions", label: "Open LinkedIn", icon: "linkedin", run: go(open_(contact.linkedin)) },
      { group: "Actions", label: "Open GitHub", icon: "github", run: go(open_(contact.github)) },
    ];
  }, [goTo, onClose, router, toast]);

  const filtered = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return items;
    return items.filter((it) => {
      const hay = `${it.label} ${it.group} ${it.hint || ""} ${it.keywords || ""}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [items, query]);

  // Reset when opened; restore focus when closed.
  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement;
      setQuery("");
      setIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    } else if (lastFocus.current instanceof HTMLElement) {
      lastFocus.current.focus?.();
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-idx="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[index]?.run();
    }
  };

  // group while keeping a flat index for the keyboard
  let flat = -1;
  const groups = [];
  filtered.forEach((it) => {
    let g = groups.find((x) => x.name === it.group);
    if (!g) groups.push((g = { name: it.group, items: [] }));
    g.items.push({ ...it, idx: ++flat });
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="palette"
          className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div className="absolute inset-0 bg-night/70 backdrop-blur-md" onClick={onClose} aria-hidden />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="relative w-full max-w-xl overflow-hidden rounded-lg border border-line/10 bg-panel shadow-2xl shadow-black/60"
          >
            <div className="flex items-center gap-3 border-b border-line/10 px-5">
              <Icon name="search" className="text-mute" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                role="combobox"
                aria-expanded="true"
                aria-controls="cmd-list"
                aria-activedescendant={`cmd-${index}`}
                placeholder="Search sections, projects, posts, actions"
                className="h-14 w-full bg-transparent text-base text-ink outline-none placeholder:text-mute"
              />
              <kbd className="rounded-md bg-line/10 px-2 py-1 text-[11px] leading-none text-mute">Esc</kbd>
            </div>
            <ul id="cmd-list" role="listbox" ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
              {groups.map((g) => (
                <li key={g.name} role="presentation" className="mb-1">
                  <p className="px-3 pb-1 pt-3 text-xs font-medium text-mute">{g.name}</p>
                  <ul role="presentation">
                    {g.items.map((it) => (
                      <li
                        key={g.name + it.label}
                        id={`cmd-${it.idx}`}
                        data-idx={it.idx}
                        role="option"
                        aria-selected={it.idx === index}
                        onMouseMove={() => setIndex(it.idx)}
                        onClick={it.run}
                        className="relative flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm"
                      >
                        {it.idx === index && (
                          <motion.span
                            layoutId="cmd-active"
                            className="absolute inset-0 rounded-md bg-line/[0.07]"
                            transition={{ type: "spring", stiffness: 500, damping: 40 }}
                          />
                        )}
                        <Icon name={it.icon} className={`relative w-4 text-center ${it.idx === index ? "text-saffron" : "text-mute"}`} />
                        <span className="relative line-clamp-1 flex-1">{it.label}</span>
                        {it.hint && <span className="relative max-w-[40%] truncate text-xs text-mute">{it.hint}</span>}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
              {!filtered.length && (
                <li className="px-4 py-10 text-center text-sm text-mute" role="presentation">
                  Nothing matches &ldquo;{query}&rdquo;. Try a section name like &ldquo;experience&rdquo; or a technology like &ldquo;Laravel&rdquo;.
                </li>
              )}
            </ul>
            <div className="flex items-center gap-4 border-t border-line/10 px-5 py-3 text-xs text-mute">
              <span>Up and down to move</span>
              <span>Enter to open</span>
              <span className="ml-auto">Ctrl or Cmd + K toggles this</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
