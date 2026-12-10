"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Dot + trailing ring. Grows over links, shows a label where an element has
// data-cursor="Label", and steps aside over text fields. Fine pointers only.
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState("idle"); // idle | link | label | text
  const [label, setLabel] = useState("");
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 480, damping: 36, mass: 0.35 });
  const ry = useSpring(y, { stiffness: 480, damping: 36, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const labelled = t.closest("[data-cursor]");
      if (t.closest("input, textarea, select")) {
        setMode("text");
      } else if (labelled) {
        setMode("label");
        setLabel(labelled.getAttribute("data-cursor") || "");
      } else if (t.closest("a, button, [role='button'], summary, label")) {
        setMode("link");
      } else {
        setMode("idle");
      }
    };
    const leave = () => setVisible(false);
    const dn = () => setDown(true);
    const up = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
    };
  }, [x, y]);

  if (!enabled) return null;

  const hidden = !visible || mode === "text";
  const ringSize = mode === "label" ? 84 : mode === "link" ? 54 : 34;

  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[110]">
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.div
          className="absolute grid place-items-center rounded-full"
          style={{ translate: "-50% -50%" }}
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: hidden ? 0 : 1,
            scale: down ? 0.86 : 1,
            backgroundColor:
              mode === "label" ? "rgb(201 178 138)" : mode === "link" ? "rgb(201 178 138 / 0.14)" : "rgb(201 178 138 / 0)",
            borderColor: mode === "label" ? "rgb(201 178 138)" : "rgb(232 232 230 / 0.5)",
          }}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
        >
          <span
            className="absolute inset-0 rounded-full border"
            style={{ borderColor: mode === "label" ? "transparent" : "rgb(232 232 230 / 0.45)" }}
          />
          {mode === "label" && (
            <span className="relative text-[13px] font-semibold leading-none text-night">{label}</span>
          )}
        </motion.div>
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-saffron"
        style={{ x, y, translate: "-50% -50%" }}
        animate={{ opacity: hidden || mode === "label" ? 0 : 1, scale: mode === "link" ? 0.5 : 1 }}
      />
    </div>
  );
}
