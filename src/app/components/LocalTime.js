"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data/site";

// Live clock for Kandy. Renders nothing until mounted to avoid a hydration mismatch.
export default function LocalTime({ withSeconds = false, className = "" }) {
  const [text, setText] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: profile.timeZone,
      hour: "numeric",
      minute: "2-digit",
      ...(withSeconds ? { second: "2-digit" } : {}),
    });
    const tick = () => setText(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, withSeconds ? 1000 : 15000);
    return () => clearInterval(id);
  }, [withSeconds]);
  return <span className={`tnum ${className}`}>{text || " "}</span>;
}
