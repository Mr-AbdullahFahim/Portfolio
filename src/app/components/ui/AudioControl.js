"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../Icon";
import { useToast } from "./Toast";

// Reads the About text aloud. Starts as one speaker button; once playing it
// shows pause / play and stop.
export default function AudioControl({ src }) {
  const audio = useRef(null);
  const [state, setState] = useState("idle"); // idle | playing | paused
  const { toast } = useToast();

  useEffect(() => {
    const el = audio.current;
    return () => el?.pause();
  }, []);

  const start = async () => {
    try {
      await audio.current.play();
      setState("playing");
    } catch {
      setState("idle");
      toast("The audio could not be played.", "error");
    }
  };
  const toggle = () => {
    const el = audio.current;
    if (el.paused) {
      el.play();
      setState("playing");
    } else {
      el.pause();
      setState("paused");
    }
  };
  const stop = () => {
    const el = audio.current;
    el.pause();
    el.currentTime = 0;
    setState("idle");
  };

  const btn =
    "grid h-8 w-8 place-items-center rounded-md border border-line/10 text-xs text-mute transition-colors hover:bg-line/10 hover:text-ink active:scale-95";

  return (
    <div className="flex items-center gap-1.5">
      <audio ref={audio} src={src} preload="none" onEnded={() => setState("idle")} />
      <AnimatePresence mode="popLayout" initial={false}>
        {state === "idle" ? (
          <motion.button
            key="speaker"
            type="button"
            onClick={start}
            aria-label="Listen to this section"
            data-cursor="Listen"
            className={btn}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
          >
            <Icon name="volume" />
          </motion.button>
        ) : (
          <motion.div
            key="controls"
            className="flex items-center gap-1.5"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.2 }}
          >
            <button type="button" onClick={toggle} aria-label={state === "playing" ? "Pause" : "Resume"} className={`${btn} ${state === "playing" ? "text-saffron" : ""}`}>
              <Icon name={state === "playing" ? "pause" : "play"} />
            </button>
            <button type="button" onClick={stop} aria-label="Stop" className={btn}>
              <Icon name="stop" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
