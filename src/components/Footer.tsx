import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-burgundy-600 bg-burgundy-800 text-cream-200">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <span className="font-display text-xl font-bold text-cream-100">
            Sufra<span className="text-gold">.</span>
          </span>
          <p className="mt-2 text-sm text-cream-200/70">
            Find your table in Tbilisi by vibe, parking, seating and more.
          </p>
        </div>

        <div className="flex gap-12 text-sm">
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-cream-100">Explore</span>
            <Link href="/discover" className="text-cream-200/70 hover:text-gold">
              Discover
            </Link>
            <Link href="/map" className="text-cream-200/70 hover:text-gold">
              Map
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-cream-100">Restaurants</span>
            <Link href="/owners" className="text-cream-200/70 hover:text-gold">
              For Owners
            </Link>
            <Link href="/register" className="text-cream-200/70 hover:text-gold">
              List your place
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-burgundy-700 px-4 py-4 text-center text-xs text-cream-200/50 sm:px-6">
        © {new Date().getFullYear()} Sufra. Made for Tbilisi.
      </div>
    </footer>
  );
}
