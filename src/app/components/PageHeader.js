"use client";
import Link from "next/link";
import Icon from "./Icon";

export default function PageHeader({ title, body, back = { href: "/", label: "Home" } }) {
  return (
    <header className="mx-auto max-w-[46rem] px-6 pb-10 pt-24">
      <Link href={back.href} data-cursor="Back" className="group inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-ink">
        <Icon name="arrowLeft" className="text-xs transition-transform duration-300 group-hover:-translate-x-1" />
        {back.label}
      </Link>
      <h1 className="head mt-8 text-[clamp(2rem,6vw,2.75rem)] leading-[1.08]">{title}</h1>
      {body && <p className="text-pretty mt-4 max-w-[52ch] text-mute">{body}</p>}
    </header>
  );
}
