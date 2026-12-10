"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import Section from "../ui/Section";
import { experience, formatDuration, monthsBetween } from "@/data/site";

function OrgLogo({ logo, badge, org }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(logo && !failed);
  return (
    <span
      className="inline-grid aspect-square h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-md border border-line/10 bg-line/[0.05] text-[11px] text-saffron grayscale transition-[filter] duration-500 group-hover:grayscale-0"
      aria-hidden={!showImage}
    >
      {showImage ? (
        <Image src={logo} alt={`${org} logo`} width={36} height={36} onError={() => setFailed(true)} className="h-full w-full object-cover" />
      ) : (
        <span>{badge}</span>
      )}
    </span>
  );
}

export default function Experience() {
  return (
    <Section id="Experience" title="Experience">
      <ul className="dim-list">
        {experience.map((item) => {
          const months = monthsBetween(item.start, item.end);
          const current = !item.end;
          return (
            <li key={item.role + item.start} className="group flex items-start gap-4 py-3.5">
              <OrgLogo logo={item.logo} badge={item.badge} org={item.org} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-3">
                  <p className="flex min-w-0 flex-wrap items-center gap-x-2 text-ink">
                    {item.role}
                    {current && (
                      <span className="relative flex h-1.5 w-1.5" title="Current">
                        <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-ok" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ok" />
                      </span>
                    )}
                  </p>
                  <span aria-hidden className="min-w-4 flex-1 translate-y-[-0.25em] self-end border-b-[1.5px] border-dotted border-line/30 transition-colors duration-300 group-hover:border-saffron/60" />
                  <p className="shrink-0 text-sm text-mute">{item.period}</p>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-sm text-mute">
                    {item.org}
                    {item.link && (
                      <>
                        {" "}
                        <Link href={item.link.href} target="_blank" rel="noopener noreferrer" className="link-draw text-saffron">
                          {item.link.text}
                        </Link>
                      </>
                    )}
                  </p>
                  <p className="shrink-0 text-xs text-mute opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-sm:opacity-100">
                    {formatDuration(months)}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
