"use client";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/site";
import { useShell } from "./ShellContext";

// Quiet brand mark. Scrolls away with the page instead of following it.
export default function TopBar() {
  const { openPalette } = useShell();
  return (
    <header className="absolute inset-x-0 top-0 z-[50]">
      <div className="mx-auto flex max-w-[46rem] items-center justify-between px-6 pt-6">
        <Link href="/" data-cursor="Home" aria-label={`${profile.name}, home`} className="group flex items-center gap-2.5 text-sm text-ink">
          <span className="grid h-6 w-6 place-items-center overflow-hidden rounded-[5px] bg-panel2 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
            <Image src={profile.photo} alt="" width={24} height={24} draggable={false} className="h-full w-full object-cover object-top" />
          </span>
          <span>{profile.name}</span>
        </Link>
        <button
          type="button"
          onClick={openPalette}
          className="flex items-center gap-2 text-sm text-mute transition-colors hover:text-ink max-sm:hidden"
        >
          Search
          <kbd className="rounded-[5px] border border-line/10 px-1.5 py-0.5 font-sans text-[11px] leading-none">Ctrl K</kbd>
        </button>
      </div>
    </header>
  );
}
