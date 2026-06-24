import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="border-t border-burgundy-600 bg-burgundy-800 text-cream-200">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <span className="font-display text-xl font-bold text-cream-100">
            Sufra<span className="text-gold">.</span>
          </span>
          <p className="mt-2 text-sm text-cream-200/70">{t("tagline")}</p>
        </div>

        <div className="flex gap-12 text-sm">
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-cream-100">{t("explore")}</span>
            <Link href="/discover" className="text-cream-200/70 hover:text-gold">
              {t("discover")}
            </Link>
            <Link href="/map" className="text-cream-200/70 hover:text-gold">
              {t("map")}
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-cream-100">
              {t("restaurants")}
            </span>
            <Link href="/owners" className="text-cream-200/70 hover:text-gold">
              {t("owners")}
            </Link>
            <Link href="/register" className="text-cream-200/70 hover:text-gold">
              {t("listPlace")}
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-burgundy-700 px-4 py-4 text-center text-xs text-cream-200/50 sm:px-6">
        {t("copyright", { year: new Date().getFullYear() })}
      </div>
    </footer>
  );
}
