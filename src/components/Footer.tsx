"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { locale, t } = useLanguage();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/teachings", label: t.nav.teachings },
    { href: "/faiths", label: t.nav.faiths },
    { href: "/scriptures", label: locale === "my" ? "ကျမ်းစာများ" : "Scriptures" },
    { href: "/forum", label: locale === "my" ? "ဆွေးနွေးခန်း" : "Forum" },
    { href: "/about", label: t.nav.about },
    { href: "/join", label: t.nav.join },
  ];

  return (
    <footer className="border-t border-[var(--border-warm)] bg-[var(--bg-sand)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand Summary */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="relative h-8 w-8 overflow-hidden rounded-full border border-[var(--border-warm)] bg-white">
                <Image src="/logo.png" alt="Agape" fill className="object-cover" />
              </div>
              <span className="text-base font-semibold text-[var(--navy)]">
                {t.brand.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              {t.footer.summary}
            </p>
          </div>

          {/* Pages */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-[var(--navy)]">
              {t.footer.linksTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-muted)] transition-colors hover:text-[var(--sage-dark)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Focus */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-[var(--navy)]">
              {t.footer.focusTitle}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              {t.footer.focusItems.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--sage)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 border-t border-[var(--border-warm)] pt-6 text-center text-xs text-[var(--text-muted)]">
          <span>{t.footer.copyright}</span>
          <span aria-hidden="true">•</span>
          <Link
            href="/privacy"
            className="font-medium text-[var(--navy)] underline-offset-2 hover:text-[var(--sage-dark)] hover:underline"
          >
            {locale === "my" ? "Privacy Policy (ကိုယ်ရေးမူဝါဒ)" : "Privacy Policy"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
