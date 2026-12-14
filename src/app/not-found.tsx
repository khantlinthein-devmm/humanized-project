"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { locale } = useLanguage();

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--sage-soft)] text-[var(--sage-dark)]">
        <Compass className="h-7 w-7" />
      </div>
      <p className="text-xs font-bold uppercase tracking-widest text-[var(--earth)]">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold text-[var(--navy)] sm:text-3xl">
        {locale === "my"
          ? "စာမျက်နှာကို ရှာမတွေ့ပါ"
          : "Page Not Found"}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
        {locale === "my"
          ? "သင်ရှာဖွေနေသော စာမျက်နှာသည် ပြောင်းရွှေ့သွားခြင်း သို့မဟုတ် မရှိတော့ခြင်း ဖြစ်နိုင်ပါသည်။"
          : "The page you are looking for may have been moved or does not exist."}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--sage)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--sage-dark)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>
          {locale === "my" ? "ပင်မစာမျက်နှာသို့ ပြန်သွားရန်" : "Back to Home"}
        </span>
      </Link>
    </div>
  );
}
