"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const labels: Record<string, string> = {
  en: "EN",
  ka: "ქარ",
};

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="flex items-center gap-1 text-xs font-semibold">
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span className="text-cream-200/40">/</span>}
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: l })}
            className={
              l === locale
                ? "text-gold"
                : "text-cream-200/70 transition-colors hover:text-gold"
            }
            aria-current={l === locale}
          >
            {labels[l] ?? l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
