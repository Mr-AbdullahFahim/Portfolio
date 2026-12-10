"use client";
import Reveal from "./Reveal";

// Shared frame for every home-page block: a plain head title, then content.
export default function Section({ id, title, aside, children }) {
  return (
    <section id={id} className="mx-auto w-full max-w-[46rem] px-6 pt-24 sm:pt-28">
      <Reveal>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="head text-xl text-ink">{title}</h2>
          {aside}
        </div>
      </Reveal>
      <Reveal delay={0.08} className="mt-6">
        {children}
      </Reveal>
    </section>
  );
}
