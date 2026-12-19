"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { ShellContext } from "./ShellContext";
import { ToastProvider } from "./ui/Toast";
import ScrollProgress from "./ScrollProgress";
import CustomCursor from "./CustomCursor";
import Dock from "./Dock";
import MobileNav from "./MobileNav";
import TopBar from "./TopBar";
import Footer from "./Footer";
import CommandPalette from "./CommandPalette";
import Preloader from "./Preloader";

// Going back to the home page from another page must land on the hero. Next
// otherwise scrolls to the first block it finds, which can be the About section.
function useHomeScrollFix() {
  const pathname = usePathname();
  const prev = useRef(pathname);
  useEffect(() => {
    const from = prev.current;
    prev.current = pathname;
    if (pathname !== "/" || from === "/" || window.location.hash) return;
    const top = () => window.scrollTo({ top: 0, behavior: "instant" });
    top();
    const raf = requestAnimationFrame(top);
    const t = setTimeout(top, 150);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [pathname]);
}

export default function Shell({ children }) {
  useHomeScrollFix();
  const [ready, setReady] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const lift = useCallback(() => setReady(true), []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // A small hello for anyone who opens the console.
  useEffect(() => {
    console.log(
      "%cHey, fellow developer.%c\nThis portfolio is built with Next.js and Framer Motion.\nPress Ctrl/Cmd + K to try the command palette.",
      "color:#C9B28A;font-size:16px",
      "color:#8B95B2;font-size:12px"
    );
  }, []);

  const value = useMemo(() => ({ ready, openPalette }), [ready, openPalette]);

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <ShellContext.Provider value={value}>
          <Link
            href="#main"
            className="fixed left-4 top-4 z-[120] -translate-y-20 rounded-md bg-saffron px-4 py-2 text-sm font-medium text-night transition-transform focus:translate-y-0"
          >
            Skip to content
          </Link>
          <ScrollProgress />
          <CustomCursor />
          <TopBar />
          <main id="main" className="relative z-10">
            {children}
          </main>
          <Footer />
          <Dock />
          <MobileNav />
          <CommandPalette open={paletteOpen} onClose={closePalette} />
          <Preloader onLift={lift} />
        </ShellContext.Provider>
      </ToastProvider>
    </MotionConfig>
  );
}
