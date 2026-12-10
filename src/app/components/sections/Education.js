"use client";
import Section from "../ui/Section";
import { education } from "@/data/site";

function Group({ label, items }) {
  return (
    <div>
      <p className="mb-1 text-sm text-mute">{label}</p>
      <ul className="dim-list">
        {items.map((d) => (
          <li key={d.title} className="py-3.5">
            <div className="flex items-baseline gap-3">
              <p className="min-w-0 text-ink">{d.title}</p>
              <span aria-hidden className="min-w-4 flex-1 translate-y-[-0.25em] self-end border-b-[1.5px] border-dotted border-line/30" />
              <p className="shrink-0 text-sm text-mute">{d.period}</p>
            </div>
            <p className="text-sm text-mute">{d.place}</p>
            {d.note && <p className="mt-1.5 max-w-[48ch] text-sm text-mute/80">{d.note}</p>}
            {d.details?.map((t) => (
              <p key={t} className="mt-0.5 text-sm text-ink/85">
                {t}
              </p>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Education() {
  return (
    <Section id="Education" title="Education">
      <div className="space-y-8">
        <Group label="Degree" items={education.degrees} />
        {/* <Group label="Training" items={education.certifications} /> */}
      </div>
    </Section>
  );
}
