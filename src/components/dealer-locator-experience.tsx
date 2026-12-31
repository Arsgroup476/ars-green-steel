"use client";

import { Fragment, useDeferredValue, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Navigation, Phone, Search, SlidersHorizontal, X } from "lucide-react";
import { SectionKicker } from "@/components/section-kicker";
import { searchDealers } from "@/lib/dealer-search";
import type { Dealer } from "@/data/dealers";
import { motion, useReducedMotion } from "framer-motion";

type DealerLocatorExperienceProps = {
  dealers: Dealer[];
};

const INITIAL_VISIBLE_COUNT = 24;
const LOAD_MORE_COUNT = 24;

const topCityHints = ["Chennai", "Coimbatore", "Madurai", "Tiruvallur", "Kanchipuram", "Salem", "Vellore"];

const cityGuides = [
  {
    city: "Chennai",
    id: "chennai-dealers",
    description: "Enter your six-digit delivery PIN above to narrow the list. If you know the shop name, you can search for it directly.",
  },
  {
    city: "Coimbatore",
    id: "coimbatore-dealers",
    description: "Search by PIN or dealer name. Check the shop address before you travel and call ahead to confirm the bar sizes you need.",
  },
];

const cityClass = "focus-ring rounded-full border border-brand-blue/10 bg-white px-4 py-2 text-sm font-bold text-brand-blue transition hover:border-brand-blue/30 hover:bg-[#edf5ff]";

function cityFromHash() {
  return cityGuides.find(({ id }) => window.location.hash === `#${id}`)?.city;
}

function clearCityHash() {
  if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search);
}

function uniqueSorted(values: string[]) {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) => a.localeCompare(b));
}

function dealerPhones(value: string) {
  // Some workbook cells contain two numbers, a country code or non-phone text.
  return value.split("/").flatMap((part) => {
    const match = /^(?:\+?91)?(\d{10})$/.exec(part.replace(/\s/g, ""));
    return match ? [match[1]] : [];
  });
}

function dealerLocation(dealer: Dealer) {
  return [dealer.city, dealer.district, dealer.state, dealer.pincode].filter(Boolean).join(", ");
}

function mapUrl(dealer: Dealer) {
  const query = dealer.geo || dealer.address || dealerLocation(dealer);
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function DealerLocatorExperience({ dealers }: DealerLocatorExperienceProps) {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const deferredQuery = useDeferredValue(query);
  const deferredCity = useDeferredValue(city);
  const deferredState = useDeferredValue(state);

  const cities = useMemo(
    () => uniqueSorted(dealers.filter((dealer) => !state || dealer.state === state).map((dealer) => dealer.city)),
    [dealers, state],
  );
  const states = useMemo(() => uniqueSorted(dealers.map((dealer) => dealer.state)), [dealers]);

  const { matches: filteredDealers, primaryCount, broaderCount } = useMemo(
    () => searchDealers(dealers, deferredQuery, deferredState, deferredCity),
    [dealers, deferredCity, deferredQuery, deferredState],
  );

  const hasActiveFilters = Boolean(query.trim() || city || state);
  const isFiltering = query !== deferredQuery || city !== deferredCity || state !== deferredState;
  const visibleDealers = hasActiveFilters && !isFiltering
    ? filteredDealers.slice(0, visibleCount).map((dealer) => ({ dealer, phones: dealerPhones(dealer.phone) }))
    : [];

  function applyCityHint(nextCity: string, nextState: string) {
    setQuery("");
    setState(nextState);
    setCity(nextCity);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }

  function resetFilters() {
    clearCityHash();
    applyCityHint("", "");
  }

  useEffect(() => {
    function syncCity() {
      const selected = cityFromHash();
      applyCityHint(selected ?? "", selected ? "Tamil Nadu" : "");
    }

    const frame = cityFromHash() ? window.requestAnimationFrame(syncCity) : undefined;
    window.addEventListener("hashchange", syncCity);
    window.addEventListener("popstate", syncCity);
    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", syncCity);
      window.removeEventListener("popstate", syncCity);
    };
  }, []);

  return (
    <section className="bg-white py-16 lg:py-20" id="dealer-search">
      <noscript><style>{"[data-dealer-motion] { opacity: 1 !important; transform: none !important; }"}</style></noscript>
      <div className="ars-container">
        <motion.div data-dealer-motion initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={reduceMotion ? { duration: 0 } : { duration: 0.58, ease: [0.22, 1, 0.36, 1] }} className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <SectionKicker>Search dealers</SectionKicker>
            <h2 className="section-title mt-5 max-w-3xl">Find ARS dealer records by location.</h2>
          </div>
          <p className="section-copy section-copy-flush max-w-2xl lg:justify-self-end">
            Search by city, district, pincode, or dealer name.
          </p>
        </motion.div>

        <motion.div data-dealer-motion initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={reduceMotion ? { duration: 0 } : { duration: 0.58, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="mt-10 rounded-[24px] border border-brand-blue/10 bg-surface-50 p-4 shadow-[0_22px_70px_rgba(13,43,110,0.1)] lg:p-6">
          <div className="grid gap-3 lg:grid-cols-[1.5fr_0.8fr_0.7fr_auto]">
            <label className="relative block">
              <span className="sr-only">Search dealers</span>
              <Search className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-brand-blue" size={20} />
              <input
                className="focus-ring h-14 w-full rounded-full border border-brand-blue/10 bg-white pl-13 pr-5 text-base font-semibold text-ink-900 outline-none transition placeholder:text-steel-700/55"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
                placeholder="City, PIN or dealer name"
                type="search"
              />
            </label>

            <label className="block">
              <span className="sr-only">Filter by state</span>
              <select
                className="focus-ring h-14 w-full rounded-full border border-brand-blue/10 bg-white px-5 text-base font-bold text-brand-blue outline-none"
                value={state}
                onChange={(event) => {
                  clearCityHash();
                  setState(event.target.value);
                  setCity("");
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
              >
                <option value="">All states</option>
                {states.map((stateOption) => (
                  <option key={stateOption} value={stateOption}>
                    {stateOption}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="sr-only">Filter by city</span>
              <select
                className="focus-ring h-14 w-full rounded-full border border-brand-blue/10 bg-white px-5 text-base font-bold text-brand-blue outline-none"
                value={city}
                onChange={(event) => {
                  clearCityHash();
                  setCity(event.target.value);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
              >
                <option value="">All cities</option>
                {cities.map((cityOption) => (
                  <option key={cityOption} value={cityOption}>
                    {cityOption}
                  </option>
                ))}
              </select>
            </label>

            <button
              className="focus-ring inline-flex h-14 items-center justify-center gap-2 rounded-full border border-brand-blue/10 bg-white px-5 text-base font-bold text-brand-blue transition hover:border-brand-blue/30 hover:bg-[#edf5ff]"
              onClick={resetFilters}
              type="button"
            >
              {hasActiveFilters ? <X size={18} /> : <SlidersHorizontal size={18} />}
              Reset
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-bold text-steel-700">Popular cities:</span>
            {topCityHints.map((hint) => {
              const guide = cityGuides.find(({ city }) => city === hint);
              if (guide) return (
                <a
                  key={hint}
                  className={cityClass}
                  href={`#${guide.id}`}
                  onClick={(event) => {
                    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                      applyCityHint(hint, "Tamil Nadu");
                    }
                  }}
                >
                  {hint}
                </a>
              );
              return cities.includes(hint) && (
                <button
                  className={cityClass}
                  key={hint}
                  onClick={() => {
                    clearCityHash();
                    applyCityHint(hint, state);
                  }}
                  type="button"
                >
                  {hint}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Match the selected layout before hydration so direct links stay below the header. */}
        <div className={hasActiveFilters ? "" : "grid gap-x-10 md:grid-cols-2 has-[:target]:block [&:has(>:target)>:not(:target)]:hidden"}>
          {cityGuides.map((guide) => (
            <section
              key={guide.id}
              id={guide.id}
              aria-labelledby={`${guide.id}-title`}
              tabIndex={-1}
              className={`mt-8 scroll-mt-24 border-t-2 border-brand-blue/15 pt-5 target:border-brand-blue ${
                hasActiveFilters && city !== guide.city ? "hidden target:block" : ""
              }`}
            >
              <h2 id={`${guide.id}-title`} className="font-display text-xl font-bold text-ink-900 lg:text-2xl">
                Find an ARS steel dealer in {guide.city}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-steel-700">{guide.description}</p>
              <p className="mt-3">
                <Link className="focus-ring inline-flex items-center gap-2 text-sm font-bold text-brand-blue underline underline-offset-4" href="/contact">
                  Ask ARS about delivery in {guide.city} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </p>
            </section>
          ))}
        </div>

        {hasActiveFilters ? <div className="mt-8 flex flex-col gap-3 border-b border-brand-blue/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p role="status" className="font-display text-2xl font-bold text-ink-900">
              {isFiltering ? "Searching dealers…" : `${filteredDealers.length.toLocaleString("en-IN")} dealer ${filteredDealers.length === 1 ? "record" : "records"} found${city ? ` in ${city}` : ""}`}
            </p>
            {!isFiltering ? <p className="mt-1 text-sm font-medium text-steel-700">
              {primaryCount >= visibleCount && broaderCount > 0 && `${broaderCount} other address or district matches follow the city results. `}
              Showing {visibleDealers.length.toLocaleString("en-IN")} {visibleDealers.length === 1 ? "record" : "records"}.
            </p> : null}
          </div>
          <Link
            className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-red px-6 text-sm font-bold text-white transition hover:bg-brand-red-dark"
            href="/request-quote"
          >
            Need ARS help? <ArrowRight size={17} />
          </Link>
        </div> : <div className="mt-8 border-t border-brand-blue/10 pt-6 text-steel-700" role="status">Enter a pincode or dealer name, or choose a state or city to see matching dealers.</div>}

        {hasActiveFilters && !isFiltering && visibleDealers.length > 0 ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleDealers.map(({ dealer, phones }, index) => (
              <Fragment key={dealer.code}>
                {index === 0 && primaryCount > 0 && broaderCount > 0 && (
                  <h3 className="col-span-full font-display text-xl font-bold text-ink-900">City matches ({primaryCount})</h3>
                )}
                {index === primaryCount && broaderCount > 0 && (
                  <h3 className="col-span-full font-display text-xl font-bold text-ink-900">Other address or district matches ({broaderCount})</h3>
                )}
                <article
                  className="flex min-h-[310px] flex-col rounded-[18px] border border-brand-blue/10 bg-white p-6 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-[0_24px_70px_rgba(13,43,110,0.13)]"
                >
                  <h3 className="font-display text-2xl font-bold leading-tight text-ink-900">{dealer.name}</h3>
                  <p className="mt-3 flex items-start gap-2 text-sm font-bold leading-6 text-brand-blue">
                    <MapPin className="mt-1 shrink-0" size={17} />
                    {dealerLocation(dealer) || "Location details available in dealer record"}
                  </p>
                  <p className="mt-4 line-clamp-3 text-sm leading-7 text-steel-700">{dealer.address}</p>

                  <div className="mt-auto grid gap-2 pt-6 sm:grid-cols-2">
                    {phones.length > 0 ? (
                      <a
                        className="focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-blue px-4 text-sm font-bold text-white transition hover:bg-brand-blue-dark"
                        href={`tel:+91${phones[0]}`}
                      >
                        <Phone size={16} />
                        Call
                      </a>
                    ) : (
                      <Link
                        className="focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-blue px-4 text-sm font-bold text-white transition hover:bg-brand-blue-dark"
                        href="/contact"
                      >
                        Contact ARS
                      </Link>
                    )}
                    <a
                      className="focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-full border border-brand-blue/15 bg-white px-4 text-sm font-bold text-brand-blue transition hover:border-brand-blue/35 hover:bg-[#edf5ff]"
                      href={mapUrl(dealer)}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <Navigation size={16} />
                      Directions
                    </a>
                  </div>

                  {phones.length > 0 ? (
                    <p className="mt-3 text-center text-xs font-semibold text-steel-700">
                      {phones.map((phone) => `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`).join(" / ")}
                    </p>
                  ) : null}
                </article>
              </Fragment>
            ))}
          </div>
        ) : hasActiveFilters && !isFiltering ? (
          <div className="mt-8 rounded-[22px] border border-brand-blue/10 bg-surface-50 p-8 text-center shadow-[var(--shadow-soft)]">
            <h3 className="font-display text-3xl font-bold text-ink-900">No matching dealer found.</h3>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-steel-700">
              Try another city, pincode, or district. If the project is urgent, send the requirement to ARS and the team can guide the nearest support route.
            </p>
            <Link
              className="focus-ring mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-red px-6 text-sm font-bold text-white transition hover:bg-brand-red-dark"
              href="/request-quote"
            >
              Request support <ArrowRight size={17} />
            </Link>
          </div>
        ) : null}

        {hasActiveFilters && !isFiltering && visibleCount < filteredDealers.length ? (
          <div className="mt-10 flex justify-center">
            <button
              className="focus-ring inline-flex h-13 items-center justify-center rounded-full border border-brand-blue/15 bg-white px-8 text-base font-bold text-brand-blue shadow-[var(--shadow-soft)] transition hover:border-brand-blue/35 hover:bg-[#edf5ff]"
              onClick={() => setVisibleCount((count) => count + LOAD_MORE_COUNT)}
              type="button"
            >
              Load more dealers
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
