"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/site";

// Plays once per browser session: the name fades in, then the screen fades out.
export default function Preloader({ onLift }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("af-intro") === "1";
    } catch {}
    if (seen) {
      setShow(false);
      onLift();
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(
      () => {
        try {
          sessionStorage.setItem("af-intro", "1");
        } catch {}
        setShow(false);
        onLift();
      },
      reduce ? 150 : 1300
    );
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="preloader fixed inset-0 z-[100] grid place-items-center bg-night"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <motion.p
            initial={{ opacity: 0, filter: "blur(8px)", letterSpacing: "0.08em" }}
            animate={{ opacity: 1, filter: "blur(0px)", letterSpacing: "0em" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="head text-4xl text-ink sm:text-5xl"
          >
            {profile.name}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
