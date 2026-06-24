"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";

export function Navbar() {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/discover", label: t("discover") },
    { href: "/map", label: t("map") },
    { href: "/owners", label: t("owners") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-burgundy-600 bg-burgundy-700 text-cream-100">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="font-display text-2xl font-bold tracking-wide text-cream-100"
        >
          Sufra
          <span className="text-gold">.</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-cream-200/90 transition-colors hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="text-sm font-medium text-cream-200/90 transition-colors hover:text-gold"
          >
            {t("login")}
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-burgundy-800 transition-colors hover:bg-gold-soft"
          >
            {t("signup")}
          </Link>
          <LocaleSwitcher />
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <LocaleSwitcher />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <div className="space-y-1.5">
              <span className="block h-0.5 w-6 bg-cream-100" />
              <span className="block h-0.5 w-6 bg-cream-100" />
              <span className="block h-0.5 w-6 bg-cream-100" />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-burgundy-600 px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-1 pt-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-medium text-cream-200/90 hover:bg-burgundy-600 hover:text-gold"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2 text-sm font-medium text-cream-200/90 hover:bg-burgundy-600 hover:text-gold"
            >
              {t("login")}
            </Link>
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-gold px-4 py-2 text-center text-sm font-semibold text-burgundy-800 hover:bg-gold-soft"
            >
              {t("signup")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
