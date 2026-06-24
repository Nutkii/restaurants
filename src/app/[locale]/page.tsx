import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Home");

  const features = [
    { t: t("vibeTitle"), d: t("vibeDesc") },
    { t: t("parkingTitle"), d: t("parkingDesc") },
    { t: t("outdoorTitle"), d: t("outdoorDesc") },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <section className="flex flex-col items-center gap-6 py-20 text-center sm:py-28">
        <span className="rounded-full border border-rose-soft/40 bg-cream-200 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-burgundy-600">
          {t("badge")}
        </span>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-burgundy-700 sm:text-6xl">
          {t("title")}
        </h1>
        <p className="max-w-xl text-lg text-foreground/70">{t("subtitle")}</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/discover"
            className="rounded-full bg-burgundy-700 px-6 py-3 text-sm font-semibold text-cream-100 transition-colors hover:bg-burgundy-600"
          >
            {t("ctaExplore")}
          </Link>
          <Link
            href="/owners"
            className="rounded-full border border-burgundy-300 px-6 py-3 text-sm font-semibold text-burgundy-700 transition-colors hover:bg-cream-200"
          >
            {t("ctaOwner")}
          </Link>
        </div>
      </section>

      <section className="grid gap-4 pb-24 sm:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.t}
            className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
          >
            <h3 className="text-xl font-semibold text-burgundy-700">{f.t}</h3>
            <p className="mt-2 text-sm text-foreground/70">{f.d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
