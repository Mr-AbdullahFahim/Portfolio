"use client";
import Image from "next/image";
import { forwardRef, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { profile } from "@/data/site";

const LENS = 86; // lens diameter in px
const ZOOM = 2.6;

function Photo({ broken, onError, className = "", sizes = "64px", priority = false }) {
  if (broken) {
    return (
      <div className={`grid h-full w-full place-items-center bg-gradient-to-br from-panel2 to-panel ${className}`}>
        <span className="head text-2xl text-saffron">
          AF
        </span>
      </div>
    );
  }
  return (
    <div className="relative h-full w-full">
      <Image
        src={profile.photo}
        alt={`${profile.name}, profile picture`}
        fill
        sizes={sizes}
        priority={priority}
        draggable={false}
        onError={onError}
        className={`select-none object-cover object-top ${className}`}
      />
    </div>
  );
}

// Circular profile picture. Hover: a magnifier lens follows the pointer.
const ProfileAvatar = forwardRef(function ProfileAvatar({ className = "" }, outerRef) {
  const boxRef = useRef(null);
  const [broken, setBroken] = useState(false);
  const [hover, setHover] = useState(false);
  const [boxSize, setBoxSize] = useState(360);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const lensX = useTransform(mx, (v) => v - LENS / 2);
  const lensY = useTransform(my, (v) => v - LENS / 2);
  const innerTransform = useMotionTemplate`translate(${useTransform(mx, (v) => LENS / 2 - v * ZOOM)}px, ${useTransform(
    my,
    (v) => LENS / 2 - v * ZOOM
  )}px) scale(${ZOOM})`;

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = boxRef.current.getBoundingClientRect();
    let x = e.clientX - r.left;
    let y = e.clientY - r.top;
    // keep the lens centre inside the circle
    const cx = r.width / 2;
    const cy = r.height / 2;
    const dx = x - cx;
    const dy = y - cy;
    const dist = Math.hypot(dx, dy);
    const max = cx * 0.94;
    if (dist > max) {
      x = cx + (dx / dist) * max;
      y = cy + (dy / dist) * max;
    }
    mx.set(x);
    my.set(y);
  };

  return (
    <div ref={outerRef} className={`relative ${className}`}>
      <div
        ref={boxRef}
        className="relative aspect-square w-full"
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          setBoxSize(boxRef.current.offsetWidth);
          setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
        onPointerMove={onMove}
      >
        <div
          className="absolute inset-0 overflow-hidden rounded-full bg-gradient-to-b from-panel2 to-panel ring-1 ring-line/15 transition-shadow duration-300 hover:ring-saffron/60"
        >
          <Photo broken={broken} onError={() => setBroken(true)} priority />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgb(var(--line)/0.08)]"
          />
        </div>

        {/* the magnifier */}
        <AnimatePresence>
          {hover && !broken && (
            <motion.div
              key="lens"
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 overflow-hidden rounded-full"
              style={{
                x: lensX,
                y: lensY,
                width: LENS,
                height: LENS,
                boxShadow:
                  "0 0 0 2px rgb(var(--saffron)), 0 14px 30px -8px rgb(0 0 0 / 0.7), inset 0 0 14px rgb(0 0 0 / 0.35)",
              }}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
            >
              <motion.div
                className="absolute left-0 top-0 origin-top-left"
                style={{
                  width: boxSize,
                  height: boxSize,
                  transform: innerTransform,
                }}
              >
                <div className="h-full w-full bg-gradient-to-b from-panel2 to-panel">
                  <Photo broken={false} onError={() => setBroken(true)} sizes="200px" />
                </div>
              </motion.div>
              {/* glass highlight */}
              <span
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 30% 25%, rgb(255 255 255 / 0.28), transparent 38%)",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
});

export default ProfileAvatar;
