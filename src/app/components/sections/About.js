"use client";
import Link from "next/link";
import LocalTime from "../LocalTime";
import Section from "../ui/Section";
import AudioControl from "../ui/AudioControl";
import { about } from "@/data/site";

export default function About() {
  return (
    <Section id="About" title="About" aside={<AudioControl src="/speach.wav" />}>
      <div className="space-y-4 text-pretty text-ink/80">
        {about.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <dl className="dim-list-dl mt-10 divide-y divide-line/10 border-y border-line/10">
        {about.facts.map((f) => (
          <div key={f.label} className="grid gap-1 py-3.5 text-[0.95rem] sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="text-mute">{f.label}</dt>
            <dd className="text-ink/90">
              {f.value}
              {f.link && (
                <>
                  {" "}
                  <Link href={f.link.href} target="_blank" rel="noopener noreferrer" className="link-draw text-saffron">
                    {f.link.text}
                  </Link>
                </>
              )}
              {f.live === "time" && (
                <span className="ml-2 text-mute">
                  <LocalTime />
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
