"use client";

import React from "react";

export function SkeletonCards({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-4 py-2" aria-busy="true" aria-label="Loading content">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)]/60 p-5"
        >
          <div className="flex items-start gap-3">
            <div className="h-7 w-7 shrink-0 rounded-full bg-[var(--bg-sand)]" />
            <div className="flex-1 space-y-2.5">
              <div className="h-3.5 w-2/3 rounded-full bg-[var(--bg-sand)]" />
              <div className="h-3 w-full rounded-full bg-[var(--bg-sand)]" />
              <div className="h-3 w-4/5 rounded-full bg-[var(--bg-sand)]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
