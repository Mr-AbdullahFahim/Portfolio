"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../Icon";

const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function Shot({ img, aspect = "16/9", fit = "cover", onOpen, priority }) {
  const [failed, setFailed] = useState(false);
  return (
    <button
      type="button"
      onClick={() => !failed && onOpen(img)}
      data-cursor={failed ? undefined : "Zoom"}
      aria-label={`Enlarge image: ${img.alt}`}
      disabled={failed}
      className="group relative block w-full overflow-hidden rounded-md bg-panel text-left"
      style={{ aspectRatio: aspect }}
    >
      {failed ? (
        <span className="absolute inset-0 grid place-items-center p-4 text-center text-xs text-mute">{img.alt}</span>
      ) : (
        <Image
          src={img.src}
          alt={img.alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 736px, 100vw"
          onError={() => setFailed(true)}
          className={`transition-transform duration-700 ease-out group-hover:scale-[1.02] ${fit === "contain" ? "object-contain" : "object-cover"}`}
        />
      )}
    </button>
  );
}

function Lightbox({ img, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <motion.div
      className="fixed inset-0 z-[98] grid place-items-center bg-night/90 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={img.alt}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.98, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-[82vh] w-full max-w-6xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-contain" />
      </motion.div>
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        autoFocus
        className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-md border border-line/10 bg-panel/80 transition-colors hover:bg-line/10"
      >
        <Icon name="xmark" />
      </button>
    </motion.div>
  );
}

export default function StoryBlocks({ blocks }) {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="prose-post">
        {blocks.map((b, k) => {
          switch (b.type) {
            case "h":
              return (
                <h3 key={k} id={slug(b.text)}>
                  {b.text}
                </h3>
              );
            case "p":
              return <p key={k}>{b.text}</p>;
            case "list":
              return (
                <ul key={k}>
                  {b.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              );
            case "image":
              return (
                <figure key={k} className="my-9 max-w-none">
                  <Shot img={b} aspect={b.aspect} fit={b.fit} onOpen={setOpen} />
                  {b.caption && <figcaption className="mt-2.5 text-sm text-mute">{b.caption}</figcaption>}
                </figure>
              );
            case "gallery":
              return (
                <div key={k} className={`my-9 grid gap-3 ${b.images.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                  {b.images.map((im) => (
                    <Shot key={im.src} img={im} aspect={b.aspect || "4/3"} fit={b.fit} onOpen={setOpen} />
                  ))}
                </div>
              );
            default:
              return null;
          }
        })}
      </div>
      <AnimatePresence>{open && <Lightbox img={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  );
}
