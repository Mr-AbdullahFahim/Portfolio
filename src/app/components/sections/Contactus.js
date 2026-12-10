"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "../Icon";
import LocalTime from "../LocalTime";
import Section from "../ui/Section";
import { useToast } from "../ui/Toast";
import { contact } from "@/data/site";

const empty = { name: "", email: "", subject: "", description: "" };
const MAX = 1200;

function ContactRow({ icon, label, display, href, copy, external = true }) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(copy);
      setCopied(true);
      toast(`${label} copied`, "success");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast(`Could not copy. Select it manually: ${copy}`, "error");
    }
  };
  const inner = (
    <>
      <Icon name={icon} className="w-4 text-mute transition-colors duration-300 group-hover:text-saffron" />
      <span className="w-20 shrink-0 text-sm text-mute">{label}</span>
      <span className="min-w-0 truncate text-ink">{display}</span>
    </>
  );
  return (
    <li className="group flex items-center gap-3 py-3">
      {href ? (
        <Link href={href} target={external ? "_blank" : undefined} rel="noopener noreferrer" className="flex min-w-0 flex-1 items-center gap-3">
          {inner}
        </Link>
      ) : (
        <div className="flex min-w-0 flex-1 items-center gap-3">{inner}</div>
      )}
      {copy && (
        <button
          type="button"
          onClick={onCopy}
          aria-label={`Copy ${label}`}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-xs text-mute transition-colors hover:bg-line/[0.07] hover:text-ink"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={copied ? "c" : "n"} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: 0.15 }}>
              <Icon name={copied ? "check" : "copy"} className={copied ? "text-ok" : ""} />
            </motion.span>
          </AnimatePresence>
        </button>
      )}
    </li>
  );
}

function Field({ id, label, placeholder, as = "input", children, ...props }) {
  const Comp = as;
  return (
    <div className="group relative pt-6">
      <Comp
        id={id}
        name={id}
        placeholder={placeholder}
        className="peer w-full border-0 border-b border-line/15 bg-transparent pb-2 pt-1 text-base text-ink outline-none transition-colors placeholder:text-transparent focus:placeholder:text-mute/60"
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-[1.9rem] origin-left text-mute transition-all duration-300 peer-focus:-translate-y-[1.6rem] peer-focus:scale-[0.8] peer-focus:text-saffron peer-[:not(:placeholder-shown)]:-translate-y-[1.6rem] peer-[:not(:placeholder-shown)]:scale-[0.8]"
      >
        {label}
      </label>
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-saffron transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] peer-focus:scale-x-100"
      />
      {children}
    </div>
  );
}

function Burst() {
  // a small spray of dots from the button when a message goes through
  const dots = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    const d = 46 + (i % 3) * 16;
    return { x: Math.cos(a) * d, y: Math.sin(a) * d * 0.7, c: i % 2 ? "bg-night" : "bg-ink" };
  });
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className={`absolute h-1.5 w-1.5 rounded-full ${d.c}`}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: d.x, y: d.y, opacity: 0, scale: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      ))}
    </span>
  );
}

export default function Contactus() {
  const { toast } = useToast();
  const formRef = useRef(null);
  const [data, setData] = useState(empty);
  const [honeypot, setHoneypot] = useState(""); // honeypot
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const onChange = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const send = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, hp_check: honeypot }),
      });
      if (res.ok) {
        setData(empty);
        setStatus("sent");
        toast("Email sent successfully!", "success", 5000);
        setTimeout(() => setStatus("idle"), 3200);
      } else {
        const errData = await res.json().catch(() => ({}));
        setStatus("idle");
        toast(errData?.error || "Email failed to send.", "error", 5000);
      }
    } catch (err) {
      console.error("FAILED...", err);
      setStatus("idle");
      toast("A network error occurred.", "error", 5000);
    }
  };

  return (
    <Section id="Contactus" title="Contact">
      <p className="text-pretty max-w-[46ch] text-ink/80">
        Feel free to reach out for collaboration or just a friendly chat. I&apos;d love to hear from you!
      </p>

      <ul className="mt-6 divide-y divide-line/10 border-y border-line/10">
        <ContactRow icon="whatsapp" label="WhatsApp" display={contact.phoneDisplay} href={contact.whatsapp} copy={contact.phoneDisplay} />
        <ContactRow icon="envelope" label="Email" display={contact.email} href={`mailto:${contact.email}`} copy={contact.email} external={false} />
        <ContactRow icon="linkedin" label="LinkedIn" display={contact.linkedinDisplay} href={contact.linkedin} copy={contact.linkedin} />
        <ContactRow
          icon="locationDot"
          label="Location"
          display={
            <>
              {contact.location}, <LocalTime />
            </>
          }
        />
      </ul>

      <form ref={formRef} onSubmit={send} className="mt-12">
        {/* bots fill this in; people never see it */}
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="hp_check">Leave this field empty</label>
          <input
            id="hp_check"
            name="hp_check"
            tabIndex={-1}
            autoComplete="off"
            data-lpignore="true"
            data-1p-ignore="true"
            data-bwignore="true"
            data-form-type="other"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid gap-1">
          <Field id="name" label="Name" placeholder="Enter your name" type="text" required autoComplete="name" value={data.name} onChange={onChange} />
          <Field id="email" label="Email" placeholder="Enter the mail" type="email" required autoComplete="email" value={data.email} onChange={onChange} />
          <Field id="subject" label="Subject" placeholder="Enter the subject" type="text" required value={data.subject} onChange={onChange} />
          <Field
            id="description"
            as="textarea"
            label="Message"
            placeholder="Give a short description about the project"
            rows={4}
            maxLength={MAX}
            value={data.description}
            onChange={onChange}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === "Enter") formRef.current?.requestSubmit();
            }}
          >
            <span className="absolute -bottom-6 right-0 text-xs text-mute tnum">
              {data.description.length}/{MAX}
            </span>
          </Field>
        </div>

        <div className="mt-12 flex items-center gap-5">
          <button
            type="submit"
            disabled={status === "sending"}
            data-cursor={status === "idle" ? "Send" : undefined}
            className={`group relative flex h-11 min-w-[8.5rem] items-center justify-center gap-2 rounded-md px-6 text-sm font-medium transition-colors duration-300 active:scale-[0.97] ${
              status === "sent" ? "bg-ok text-night" : "bg-ink text-night hover:bg-saffron disabled:bg-ink/60"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === "idle" && (
                <motion.span key="i" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} className="flex items-center gap-2">
                  Send message
                  <Icon name="paperPlane" className="text-xs transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </motion.span>
              )}
              {status === "sending" && (
                <motion.span key="s" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-night/30 border-t-night" />
                  Sending
                </motion.span>
              )}
              {status === "sent" && (
                <motion.span key="d" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} className="flex items-center gap-2">
                  <Icon name="check" />
                  Sent
                </motion.span>
              )}
            </AnimatePresence>
            {status === "sent" && <Burst />}
          </button>
          <p className="text-xs text-mute max-sm:hidden">Ctrl or Cmd + Enter also sends.</p>
        </div>
      </form>
    </Section>
  );
}
