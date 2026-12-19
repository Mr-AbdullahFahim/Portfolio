"use client";
import LocalTime from "./LocalTime";
import { profile } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 mx-auto mt-24 w-full max-w-[46rem] px-6 pb-16 sm:pb-36">
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/10 pt-6 text-sm text-mute">
        <p>
          &copy; {year} {profile.name}
        </p>
        <p>
          {profile.location} &middot; <LocalTime />
        </p>
      </div>
    </footer>
  );
}
