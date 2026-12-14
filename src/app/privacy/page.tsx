"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPage() {
  const { locale } = useLanguage();

  const sections =
    locale === "my"
      ? [
          {
            title: "၁။ ကျွန်ုပ်တို့ စုဆောင်းသော အချက်အလက်များ",
            body: "Agape ဝက်ဘ်ဆိုဒ်ကို အကောင့်မဝင်ဘဲ ပုံမှန်ဖတ်ရှုအသုံးပြုရာတွင် ကိုယ်ရေးကိုယ်တာ အချက်အလက် မလိုအပ်ပါ။ Google Sign-In ဖြင့် Personal Sanctuary (/sanctuary) သို့ ဝင်ရောက်အသုံးပြုပါက သင်၏ အမည်၊ အီးမေးလ်လိပ်စာနှင့် သင်ကိုယ်တိုင် မှတ်တမ်းတင်သော တရားထိုင်မှတ်တမ်း၊ ပြက္ခဒိန်နှင့် ကိုယ်ပိုင်မှတ်စုများကိုသာ သိမ်းဆည်းပါသည်။",
          },
          {
            title: "၂။ အချက်အလက်များကို အသုံးပြုပုံ",
            body: "သင်၏ အချက်အလက်များကို Personal Sanctuary ရှိ Streak, Missions, Calendar နှင့် Private Notes များကို စက်ပစ္စည်းအသီးသီးတွင် ပြန်လည်ဖွင့်ကြည့်နိုင်ရန်နှင့် Community Forum တွင် ပါဝင်ဆွေးနွေးနိုင်ရန်အတွက်သာ အသုံးပြုပါသည်။ မည်သည့်ကြော်ငြာကုမ္ပဏီ သို့မဟုတ် ပြင်ပအဖွဲ့အစည်းထံသို့မျှ ရောင်းချမျှဝေခြင်း လုံးဝမပြုလုပ်ပါ။",
          },
          {
            title: "၃။ အချက်အလက် လုံခြုံရေး (Data Security)",
            body: "သင်၏ ကိုယ်ပိုင်မှတ်စုများ၊ ပြက္ခဒိန်နှင့် နေ့စဉ်ကျင့်စဉ်မှတ်တမ်းများကို Supabase PostgreSQL Database တွင် Row-Level Security (RLS) စနစ်ဖြင့် သိမ်းဆည်းထားသဖြင့် သင်တစ်ဦးတည်းသာ ကြည့်ရှုပြင်ဆင်နိုင်ပါသည်။",
          },
          {
            title: "၄။ အချက်အလက် ဖျက်သိမ်းခြင်းနှင့် ဆက်သွယ်ရန်",
            body: "သင်၏ ကိုယ်ပိုင်မှတ်စုများနှင့် ပြက္ခဒိန်အစီအစဉ်များကို /sanctuary စာမျက်နှာမှ အချိန်မရွေး ကိုယ်တိုင်ဖျက်သိမ်းနိုင်ပါသည်။ အကောင့်တစ်ခုလုံး ဖျက်သိမ်းလိုပါက Join & Connect (/join) စာမျက်နှာမှတစ်ဆင့် ဆက်သွယ်တောင်းဆိုနိုင်ပါသည်။",
          },
        ]
      : [
          {
            title: "1. Information We Collect",
            body: "You can browse Agape's public teachings, faiths, scriptures, and forum without signing in. When you choose to sign in with Google to use Personal Sanctuary (/sanctuary), we store only your Google display name, email address, and the private practice logs, calendar events, and personal notes you explicitly create.",
          },
          {
            title: "2. How We Use Your Information",
            body: "We use your data solely to provide your Personal Sanctuary (Streaks, Missions, Calendar, and Private Notes), maintain your session via Supabase Authentication, and display posts you voluntarily publish in the Community Forum. We never sell, rent, or share your personal data with advertisers or third parties.",
          },
          {
            title: "3. Data Protection & Security",
            body: "Personal Sanctuary records are stored in Supabase PostgreSQL protected by strict Row-Level Security (RLS) policies, ensuring that only your authenticated account can read, update, or delete your private notes, calendar events, and practice logs.",
          },
          {
            title: "4. Data Deletion & Contact",
            body: "You may delete your notes and calendar entries at any time directly inside /sanctuary. To request full account deletion or ask privacy questions, please contact us via the Join & Connect page (/join).",
          },
        ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-3xl border border-[var(--border-warm)] bg-white p-6 shadow-xs sm:p-10">
        <div className="flex items-center gap-3 border-b border-[var(--border-warm)] pb-6">
          <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--sage-soft)] text-[var(--sage-dark)]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--navy)] sm:text-3xl">
              {locale === "my"
                ? "ကိုယ်ရေးအချက်အလက် မူဝါဒ (Privacy Policy)"
                : "Privacy Policy"}
            </h1>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {locale === "my"
                ? "Agape — နောက်ဆုံးအပ်ဒိတ်: 2026-12-14"
                : "Agape — Last updated: December 14, 2026"}
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {sections.map((sec) => (
            <section key={sec.title}>
              <h2 className="text-base font-bold text-[var(--navy)] sm:text-lg">
                {sec.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-10 border-t border-[var(--border-warm)] pt-6 text-xs text-[var(--text-muted)]">
          <Link
            href="/join"
            className="font-semibold text-[var(--sage-dark)] underline underline-offset-2"
          >
            {locale === "my" ? "ဆက်သွယ်ရန် (Join & Connect)" : "Contact Us (Join & Connect)"}
          </Link>
        </div>
      </div>
    </div>
  );
}
