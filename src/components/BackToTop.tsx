"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-warm)] bg-white/95 text-[var(--navy)] shadow-md backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[var(--sage)] hover:bg-[var(--sage)] hover:text-white cursor-pointer"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
