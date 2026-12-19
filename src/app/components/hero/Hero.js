"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "../Icon";
import LocalTime from "../LocalTime";
import ProfileAvatar from "./ProfileAvatar";
import Hint, { HintLink } from "../ui/Hint";
import { useShell } from "../ShellContext";
import { contact, profile, socials } from "@/data/site";
import Image from "next/image"

const EASE = [0.22, 1, 0.36, 1];

function greeting(h) {
  if (h >= 5 && h < 12) return "Good morning!";
  if (h >= 12 && h < 17) return "Good afternoon!";
  if (h >= 17 && h < 21) return "Good evening!";
  return "Good evening!";
}

function useGreeting() {
  const [g, setG] = useState("");
  useEffect(() => {
    const tick = () => setG(greeting(new Date().getHours()));
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);
  return g;
}

function SriLankaFlag({ className = "" }) {
  return (
    <Image src="/srilankaflag.png" width="24" height="18" alt="Sri Lanka Flag"/>
  );
}

export default function Hero() {
  const { ready } = useShell();
  const hello = useGreeting();
  const item = {
    hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
    show: (d = 0) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, delay: d, ease: EASE } }),
  };
  const play = ready ? "show" : "hidden";
  const m = (d) => ({ variants: item, custom: d, initial: "hidden", animate: play });

  return (
    <section id="heroSection" className="relative mx-auto w-full">
      <div className="mx-auto flex min-h-[86svh] max-w-[46rem] flex-col justify-center px-6 pb-10 pt-28">
        <motion.div {...m(0.05)}>
          <ProfileAvatar className="h-16 w-16" />
        </motion.div>

        <motion.p {...m(0.2)} className="mt-8 min-h-[1.75rem] text-lg text-mute">
          {hello}
        </motion.p>
        <motion.h1 {...m(0.3)} className="mt-1 text-[clamp(1.9rem,5.4vw,2.6rem)] leading-[1.1] text-ink">
          I&rsquo;m {profile.name}
        </motion.h1>

        <motion.p {...m(0.45)} className="mt-3 flex flex-wrap items-center gap-2 text-sm text-mute">
          <Icon name="locationDot" className="text-xs" aria-hidden />
          <span>{profile.location}</span>
          <SriLankaFlag className="h-3 w-6 shrink-0 rounded-[2px] ring-1 ring-line/15" />
          <span className="text-line/20">/</span>
          <LocalTime />
        </motion.p>

        <motion.p {...m(0.6)} className="text-pretty mt-9 max-w-[58ch] text-[1.1rem] leading-[1.85] text-ink/80">
          I&rsquo;m a{" "}
          <Hint label="software developer">
            <HintLink href="/webportfolio" icon={<Icon name="code" className="w-4 text-mute" />}>Technical projects</HintLink>
            <HintLink href={contact.github} external icon={<Icon name="github" className="w-4 text-mute" />}>GitHub</HintLink>
          </Hint>{" "}
          and{" "}
          <Hint label="graphic designer">
            <HintLink href="/designportfolio" icon={<Icon name="penNib" className="w-4 text-mute" />}>Design gallery</HintLink>
          </Hint>
          . I build scalable{" "}
          <Hint label="web and mobile applications" width={200}>
            <HintLink href="/webportfolio" icon={<Icon name="code" className="w-4 text-mute" />}>See the products</HintLink>
          </Hint>{" "}
          from the database to the interface, and craft{" "}
          <Hint label="brand visuals">
            <HintLink href="/designportfolio" icon={<Icon name="penNib" className="w-4 text-mute" />}>Browse the work</HintLink>
          </Hint>{" "}
          that help businesses get noticed. I recently finished a developer internship at{" "}
          <Hint label="OCTICK">
            <span className="block px-2 py-1 text-ink/90">Software Developer Intern</span>
            <span className="block px-2 pb-1 text-xs text-mute">Jul 2026 &ndash; Dec 2026</span>
          </Hint>{" "}
          and now run my own freelance work as{" "}
          <Hint label="uicorner">
            <HintLink href="https://www.uicorner.com" external>uicorner.com</HintLink>
          </Hint>
          . I also research{" "}
          <Hint label="network and cyber security" width={230}>
            <HintLink href="/blog" icon={<Icon name="book" className="w-4 text-mute" />}>Read my notes</HintLink>
          </Hint>
          . Feel free to say{" "}
          <Hint label="hello" width={176}>
            <span className="flex items-center justify-between gap-1">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  target={s.label === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="grid h-9 w-9 place-items-center rounded-md text-mute transition-all hover:-translate-y-0.5 hover:bg-line/[0.08] hover:text-ink"
                >
                  <Icon name={s.icon} className="text-[15px]" />
                </Link>
              ))}
            </span>
          </Hint>
          .
        </motion.p>

        <motion.p {...m(0.75)} className="mt-10 flex items-center gap-2.5 text-sm text-mute">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-ok" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ok" />
          </span>
          Open to collaborate
        </motion.p>
      </div>
    </section>
  );
}
