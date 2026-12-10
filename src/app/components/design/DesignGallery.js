"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../Icon";

function Thumb({ file, index, onOpen }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(index)}
      data-cursor="Zoom"
      aria-label={`Open design ${index + 1}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-md bg-panel text-left"
    >
      <div className={`${loaded ? "" : "aspect-[4/5] animate-shimmer bg-[linear-gradient(110deg,rgb(var(--panel)),rgb(var(--panel2)),rgb(var(--panel)))] bg-[length:200%_100%]"}`}>
        <Image
          src={`/designs/${file}`}
          alt={`Design work ${index + 1}`}
          width={0}
          height={0}
          sizes="(min-width: 768px) 33vw, 50vw"
          onLoad={() => setLoaded(true)}
          className={`h-auto w-full transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-110 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      </div>
    </motion.button>
  );
}

function Lightbox({ files, index, setIndex, onClose }) {
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const file = files[index];
  const prev = useCallback(() => { setZoom(false); setIndex((i) => (i - 1 + files.length) % files.length); }, [files.length, setIndex]);
  const next = useCallback(() => { setZoom(false); setIndex((i) => (i + 1) % files.length); }, [files.length, setIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, prev, next]);

  const track = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[98] flex flex-col bg-night/92 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Design viewer"
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <p className="tnum text-sm text-mute">
          {index + 1} / {files.length}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => setZoom((z) => !z)} aria-label={zoom ? "Zoom out" : "Zoom in"} className="grid h-11 w-11 place-items-center rounded-md border border-line/10 transition-colors hover:bg-line/10">
            <Icon name={zoom ? "zoomOut" : "zoomIn"} />
          </button>
          <Link href={`/designs/${file}`} download prefetch={false} aria-label="Download this design" className="grid h-11 w-11 place-items-center rounded-md border border-line/10 transition-colors hover:bg-line/10">
            <Icon name="download" />
          </Link>
          <button type="button" onClick={onClose} aria-label="Close" autoFocus className="grid h-11 w-11 place-items-center rounded-md border border-line/10 transition-colors hover:bg-line/10">
            <Icon name="xmark" />
          </button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <button type="button" onClick={prev} aria-label="Previous design" className="absolute left-3 z-10 grid h-12 w-12 place-items-center rounded-md border border-line/10 bg-panel/70 backdrop-blur transition-all hover:-translate-x-0.5 hover:bg-line/10 sm:left-6">
          <Icon name="chevronLeft" />
        </button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={file}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="max-h-full overflow-hidden rounded-lg shadow-2xl"
            style={{ cursor: zoom ? "zoom-out" : "zoom-in" }}
            onClick={() => setZoom((z) => !z)}
            onPointerMove={zoom ? track : undefined}
          >
            <Image
              src={`/designs/${file}`}
              alt={`Design work ${index + 1}, enlarged`}
              width={0}
              height={0}
              sizes="90vw"
              draggable={false}
              className="max-h-[78vh] w-auto max-w-full object-contain transition-transform duration-300 ease-out"
              style={{ width: "auto", height: "auto", transform: zoom ? "scale(2.4)" : "scale(1)", transformOrigin: origin }}
            />
          </motion.div>
        </AnimatePresence>
        <button type="button" onClick={next} aria-label="Next design" className="absolute right-3 z-10 grid h-12 w-12 place-items-center rounded-md border border-line/10 bg-panel/70 backdrop-blur transition-all hover:translate-x-0.5 hover:bg-line/10 sm:right-6">
          <Icon name="chevronRight" />
        </button>
      </div>
      <p className="py-4 text-center text-xs text-mute">Arrow keys to browse. Click the image to zoom, move to pan. Esc to close.</p>
    </motion.div>
  );
}

export default function DesignGallery() {
  const [files, setFiles] = useState(null); // null = loading
  const [open, setOpen] = useState(null);

  useEffect(() => {
    fetch("/api/designs")
      .then((r) => r.json())
      .then((d) => setFiles(d.files || []))
      .catch((e) => {
        console.error("Failed to fetch images:", e);
        setFiles([]);
      });
  }, []);

  const close = useCallback(() => setOpen(null), []);

  return (
    <section className="mx-auto max-w-5xl px-6 pb-8">
      {files === null && (
        <p className="flex flex-col items-center gap-3 py-16 text-mute">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-line/20 border-t-saffron" />
          Loading gallery...
        </p>
      )}
      {files?.length === 0 && (
        <p className="py-16 text-center text-mute">
          No designs found yet. Add image files to <code className="text-ink">public/designs</code> and they appear here.
        </p>
      )}
      {files?.length > 0 && (
        <div className="columns-2 gap-4 md:columns-3">
          {files.map((f, i) => (
            <Thumb key={f} file={f} index={i} onOpen={setOpen} />
          ))}
        </div>
      )}
      <AnimatePresence>
        {open !== null && files && <Lightbox files={files} index={open} setIndex={setOpen} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
