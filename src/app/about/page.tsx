"use client";

import React from "react";
import { Compass, Heart, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FacilitatorKit } from "@/components/FacilitatorKit";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-[var(--navy)] sm:text-4xl">
          {t.aboutPage.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {t.aboutPage.subtitle}
        </p>
      </div>

      {/* Mission & Why Interfaith */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs sm:p-8">
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--sage-soft)] text-[var(--sage-dark)]">
            <Heart className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold text-[var(--navy)]">
            {t.aboutPage.missionTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {t.aboutPage.missionText}
          </p>
        </section>

        <section className="rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs sm:p-8">
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-sand)] text-[var(--earth)]">
            <Compass className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold text-[var(--navy)]">
            {t.aboutPage.whyInterfaithTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {t.aboutPage.whyInterfaithText}
          </p>
        </section>
      </div>

      {/* Community Guidelines / Principles of Dialogue */}
      <section className="mt-12 rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs sm:p-10">
        <div className="flex items-start gap-3">
          <div className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--sage-soft)] text-[var(--sage-dark)]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[var(--navy)]">
              {t.aboutPage.guidelinesTitle}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {t.aboutPage.guidelinesSubtitle}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {t.aboutPage.guidelines.map((rule) => (
            <div
              key={rule.title}
              className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-cream)] p-5"
            >
              <h3 className="text-base font-semibold text-[var(--navy)]">
                {rule.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {rule.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <FacilitatorKit />
    </div>
  );
}
