"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icon";
import { useShell } from "./ShellContext";
import { useGoTo } from "@/lib/useGoTo";
import { useTheme } from "@/lib/useTheme";
import { useActive } from "./Dock";
import { cv, profile } from "@/data/site";
import { useToast } from "./ui/Toast";

// Phone navigation: a hamburger button fixed at the top right that opens the
// whole menu as a full-page overlay. Shown below the `sm` breakpoint only; the
// floating dock takes over above it.
export default function MobileNav() {
  const pathname = usePathname();
  const router = useRouter();
  const goTo = useGoTo();
  const { openPalette, ready } = useShell();
  const { toast } = useToast();
  const active = useActive(pathname);
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);

  // Escape closes the menu, and the page behind it stops scrolling while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close first, then navigate, so the scroll target is visible again.
  const run = (fn) => () => {
    setOpen(false);
    setTimeout(fn, 60);
  };
  const home = () => (pathname === "/" ? window.scrollTo({ top: 0, behavior: "smooth" }) : router.push("/"));
  const downloadCv = () => {
    const a = document.createElement("a");
    a.href = cv.href;
    a.download = cv.downloadName;
    a.click();
    toast("Downloading CV", "success");
  };

  const links = [
    { id: "home", label: "Home", icon: "house", run: home },
    { id: "about", label: "About", icon: "user", run: () => goTo("About") },
    { id: "work", label: "Portfolio of work", icon: "folder", run: () => goTo("Portfolio") },
    { id: "experience", label: "Experience", icon: "briefcase", run: () => goTo("Experience") },
    { id: "education", label: "Education", icon: "graduationCap", run: () => goTo("Education") },
    { id: "blog", label: "Writing", icon: "book", run: () => router.push("/blog") },
    { id: "contact", label: "Contact", icon: "envelope", run: () => goTo("Contactus") },
  ];
  const tools = [
    { id: "search", label: "Search", icon: "search", run: run(openPalette) },
    { id: "cv", label: "Download CV", icon: "download", run: run(downloadCv) },
    { id: "theme", label: theme === "dark" ? "Light mode" : "Dark mode", icon: theme === "dark" ? "sun" : "moon", run: toggleTheme },
  ];

  return (
    <div className="sm:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-night px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-[calc(1.5rem+env(safe-area-inset-top))]"
          >
            <p className="flex h-10 items-center text-sm text-mute">{profile.name}</p>
            <ul className="mt-8 flex-1">
              {links.map((it, i) => (
                <motion.li
                  key={it.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line/10 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={run(it.run)}
                    aria-current={active === it.id ? "page" : undefined}
                    className="flex min-h-[3.75rem] w-full items-center gap-4 text-left active:opacity-60"
                  >
                    <Icon name={it.icon} className={`w-5 text-base ${active === it.id ? "text-saffron" : "text-mute"}`} />
                    <span className={`head text-[1.55rem] ${active === it.id ? "text-ink" : "text-ink/80"}`}>{it.label}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-line/10 pt-5">
              {tools.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={it.run}
                  className="flex min-h-[4.5rem] flex-col items-center justify-center gap-1.5 rounded-md border border-line/10 text-xs text-ink/85 active:bg-line/[0.07]"
                >
                  <Icon name={it.icon} className="text-sm text-mute" />
                  {it.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        style={{ top: "calc(1.5rem + env(safe-area-inset-top))" }}
        className={`fixed right-6 z-[95] grid h-10 w-10 place-items-center rounded-md border border-line/10 text-ink transition-colors active:bg-line/[0.1] ${open ? "bg-transparent" : "bg-night/80 backdrop-blur-md"}`}
      >
        <Icon name={open ? "xmark" : "bars"} className="text-[16px]" />
      </motion.button>
    </div>
  );
}
