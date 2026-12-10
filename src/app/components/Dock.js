"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Icon from "./Icon";
import { useShell } from "./ShellContext";
import { useGoTo } from "@/lib/useGoTo";
import { cv } from "@/data/site";
import { useToast } from "./ui/Toast";

const SECTIONS = ["heroSection", "About", "Portfolio", "Experience", "Education", "Contactus"];
const SECTION_TAB = { heroSection: "home", About: "about", Portfolio: "work", Experience: "experience", Education: "education", Contactus: "contact" };

function useActive(pathname) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (pathname !== "/") return;
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(SECTION_TAB[hit.target.id]);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.3, 1] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  if (pathname.startsWith("/blog")) return "blog";
  if (pathname.startsWith("/webportfolio") || pathname.startsWith("/designportfolio")) return "work";
  return pathname === "/" ? active : null;
}

const BASE = 40;
const PEAK = 58;
const REACH = 110;

function DockItem({ item, mouseX, active, fine }) {
  const ref = useRef(null);
  const [tip, setTip] = useState(false);
  const dist = useTransform(mouseX, (x) => {
    const el = ref.current;
    if (!el || x === Infinity) return REACH * 2;
    const r = el.getBoundingClientRect();
    return x - (r.left + r.width / 2);
  });
  const size = useSpring(useTransform(dist, [-REACH, 0, REACH], [BASE, fine ? PEAK : BASE, BASE]), { stiffness: 380, damping: 26, mass: 0.4 });

  return (
    <div className="relative flex flex-col items-center" onPointerEnter={() => setTip(true)} onPointerLeave={() => setTip(false)}>
      <AnimatePresence>
        {tip && fine && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-[5px] border border-line/10 bg-panel px-2 py-1 text-xs text-ink"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
      <motion.button
        ref={ref}
        type="button"
        onClick={item.run}
        aria-label={item.label}
        aria-current={active ? "page" : undefined}
        style={{ width: size, height: size }}
        whileTap={{ scale: 0.9 }}
        className={`grid place-items-center rounded-md transition-colors ${
          active ? "bg-line/[0.09] text-ink" : "text-mute hover:text-ink"
        }`}
      >
        <Icon name={item.icon} className="text-[15px]" />
      </motion.button>
      <span
        aria-hidden
        className={`mt-1 h-[3px] w-[3px] rounded-full transition-all duration-300 ${active ? "scale-100 bg-saffron" : "scale-0 bg-transparent"}`}
      />
    </div>
  );
}

export default function Dock() {
  const pathname = usePathname();
  const router = useRouter();
  const goTo = useGoTo();
  const { openPalette, ready } = useShell();
  const { toast } = useToast();
  const active = useActive(pathname);
  const mouseX = useMotionValue(Infinity);
  const [fine, setFine] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const home = () => (pathname === "/" ? window.scrollTo({ top: 0, behavior: "smooth" }) : router.push("/"));
  const downloadCv = () => {
    const a = document.createElement("a");
    a.href = cv.href;
    a.download = cv.downloadName;
    a.click();
    toast("Downloading CV", "success");
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "light") document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("af-theme", next);
    } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#f4f4f2" : "#141414");
  };

  const items = [
    { id: "home", label: "Home", icon: "house", run: home },
    { id: "about", label: "About", icon: "user", run: () => goTo("About") },
    { id: "work", label: "Portfolio of work", icon: "folder", run: () => goTo("Portfolio") },
    { id: "experience", label: "Experience", icon: "briefcase", run: () => goTo("Experience") },
    { id: "education", label: "Education", icon: "graduationCap", run: () => goTo("Education") },
    { id: "blog", label: "Writing", icon: "book", run: () => router.push("/blog") },
    { id: "contact", label: "Contact", icon: "envelope", run: () => goTo("Contactus") },
  ];
  const tools = [
    { id: "cv", label: "Download CV", icon: "download", run: downloadCv },
    { id: "search", label: "Search (Ctrl K)", icon: "search", run: openPalette },
    { id: "theme", label: theme === "dark" ? "Light mode" : "Dark mode", icon: theme === "dark" ? "sun" : "moon", run: toggleTheme },
  ];

  return (
    <motion.nav
      aria-label="Primary"
      initial={{ y: 80, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: 80, opacity: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 24, delay: 0.5 }}
      className="fixed inset-x-0 bottom-4 z-[55] flex justify-center px-3"
    >
      <div
        onPointerMove={(e) => e.pointerType === "mouse" && mouseX.set(e.clientX)}
        onPointerLeave={() => mouseX.set(Infinity)}
        className="flex items-end gap-1 rounded-lg border border-line/10 bg-night/70 px-2 pb-1.5 pt-2 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl"
      >
        {items.map((it) => (
          <DockItem key={it.id} item={it} mouseX={mouseX} active={active === it.id} fine={fine} />
        ))}
        <span aria-hidden className="mx-1 mb-[11px] h-5 w-px self-end bg-line/10" />
        {tools.map((it) => (
          <DockItem key={it.id} item={it} mouseX={mouseX} active={false} fine={fine} />
        ))}
      </div>
    </motion.nav>
  );
}
