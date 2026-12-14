"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ForumClient } from "@/components/ForumClient";

export default function ForumPage() {
  const { locale } = useLanguage();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-[var(--navy)] sm:text-4xl">
          {locale === "my"
            ? "အပြန်အလှန် ဆွေးနွေးခန်း (Community Forum)"
            : "Community Dialogue Forum"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {locale === "my"
            ? "မတူညီသော ယုံကြည်မှုများအကြား လေးစားစွာ မေးမြန်းဖလှယ်ရန်၊ အဆုံးအမများ ဆင်ခြင်ရန်နှင့် ပရဟိတလှုပ်ရှားမှုများ အတူစီစဉ်နိုင်မည့် နေရာဖြစ်ပါသည်။"
            : "A welcoming space to ask respectful questions, reflect on shared wisdom, and coordinate interfaith community initiatives."}
        </p>
      </div>

      <ForumClient />
    </div>
  );
}
