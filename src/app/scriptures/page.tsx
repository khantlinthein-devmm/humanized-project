"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { FaithId } from "@/data/teachings";
import { ScriptureReader } from "@/components/ScriptureReader";

function ScripturesContent() {
  const { locale } = useLanguage();
  const searchParams = useSearchParams();
  const paramFaith = searchParams.get("faith") as FaithId | null;
  const validFaiths: FaithId[] = ["buddhism", "christianity", "islam", "hinduism"];
  const initialFaith: FaithId =
    paramFaith && validFaiths.includes(paramFaith) ? paramFaith : "buddhism";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-[var(--navy)] sm:text-4xl">
          {locale === "my"
            ? "ကျမ်းစာအပြည့်အစုံ ဖတ်ရှုရန် (Full Scripture Reader)"
            : "Full Scripture Reader"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {locale === "my"
            ? "တိပိဋက (SuttaCentral)၊ သမ္မာကျမ်းစာ (၆၆ စောင်)၊ ကျမ်းတော်မြတ်ကုရ်အာန် (၁၁၄ စူရာဟ် - မြန်မာ/English/Arabic) နှင့် ဘဂဝါဒ်ဂီတာ (၁၈ ခန်း) တို့ကို အခန်းအလိုက် တိုက်ရိုက်ဖတ်ရှုနိုင်ပါသည်။"
            : "Read complete chapters from the Tipitaka (SuttaCentral), Holy Bible (66 Books), Holy Quran (114 Surahs in Arabic, Burmese & English), and Bhagavad Gita (18 Chapters)."}
        </p>
      </div>

      <ScriptureReader initialFaith={initialFaith} />
    </div>
  );
}

export default function ScripturesPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
      <ScripturesContent />
    </Suspense>
  );
}
