import { createPageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { ResponsiveHeroImage } from "@/components/responsive-hero-image";
import { SectionKicker } from "@/components/section-kicker";
import { SiteHeader } from "@/components/site-header";
import { verifiedContactDetails } from "@/data/business-verification";
import { dealerLocatorEnabled, dealerNetworkTitle } from "@/lib/dealer-network";
import DealerSearch from "./dealer-search";

export const metadata = createPageMetadata({
  title: "ARS Dealer Network | ARS Green Steel",
  description: "Find an authorised ARS Green Steel dealer near your project.",
  path: "/our-network",
});

const salesPhone = `tel:${verifiedContactDetails.mobile.replace(/\s/g, "")}`;

async function DealerDirectory() {
  const { dealers } = await import("@/data/dealers");
  return (
    <>
      <DealerSearch dealers={dealers} />
      <section className="bg-brand-blue py-16 text-white lg:py-20">
        <div className="ars-container grid gap-8 lg:grid-cols-[0.78fr_auto] lg:items-center">
          <div>
            <SectionKicker variant="light">Need dealer support?</SectionKicker>
            <h2 className="section-title section-title-light mt-5 max-w-3xl">
              Share your project need and let ARS guide the next step.
            </h2>
            <p className="section-copy section-copy-light mt-5 max-w-2xl">
              If the nearest dealer record needs confirmation, the ARS team can help with product,
              location, and quote support.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              className="focus-ring inline-flex h-13 items-center justify-center gap-3 rounded-full bg-brand-red px-7 text-base font-bold text-white shadow-[0_18px_44px_rgba(222,18,26,0.22)] transition hover:-translate-y-0.5 hover:bg-brand-red-dark"
              href="/request-quote"
            >
              Request quote <ArrowRight size={18} />
            </Link>
            <a
              className="focus-ring inline-flex h-13 items-center justify-center gap-3 rounded-full border border-white/24 bg-white/8 px-7 text-base font-bold text-white transition hover:bg-white/12"
              href={salesPhone}
            >
              <Phone size={18} />
              Call ARS
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function DealerAssistance() {
  return (
    <section id="dealer-search" aria-labelledby="dealer-assistance" className="scroll-mt-20 bg-white py-16 lg:py-20">
      <div className="ars-container grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20">
        <div>
          <SectionKicker>Authorised ARS dealers</SectionKicker>
          <h2 id="dealer-assistance" className="section-title mt-5 max-w-lg">Contact Sales for Dealer Assistance</h2>
          <p className="section-copy">
            Share your site’s city, district or PIN code with our sales team. We’ll help you find
            an authorised ARS dealer serving your area and check availability before you order.
          </p>
          <p className="section-copy">
            For a quote, include the TMT bar grade, sizes, approximate quantity and delivery location.
          </p>
        </div>
        <div className="border-y border-brand-blue/20">
          <a href={salesPhone} className="focus-ring flex items-center gap-5 border-b border-brand-blue/20 py-6 text-brand-blue hover:underline">
            <Phone aria-hidden="true" className="shrink-0" size={24} />
            <span>
              <span className="block text-sm font-semibold text-steel-700">Call ARS sales</span>
              <span className="font-display text-2xl font-bold sm:text-3xl">{verifiedContactDetails.mobile}</span>
            </span>
          </a>
          <Link href="/request-quote" className="focus-ring flex items-center gap-5 py-6 text-brand-blue hover:underline">
            <ArrowRight aria-hidden="true" className="shrink-0" size={24} />
            <span>
              <span className="block text-sm font-semibold text-steel-700">Send your project details online</span>
              <span className="font-display text-2xl font-bold sm:text-3xl">Request a Quote</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function DealerLocatorPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-background text-ink-900">
      <SiteHeader />

      <section className="ars-page-hero min-h-[560px] md:min-h-[600px] lg:h-[680px] lg:min-h-[680px] lg:max-h-[680px] relative overflow-hidden bg-[#071226] text-white">
        <ResponsiveHeroImage
          desktopSrc="/ars-assets/Contact_banner.png"
          mobileSrc="/ars-assets/Contact_banner.png"
          alt="ARS dealer support"
          className="object-cover opacity-[0.58]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,13,30,0.92)_0%,rgba(6,13,30,0.72)_42%,rgba(6,13,30,0.34)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(222,18,26,0.22),transparent_28%),linear-gradient(180deg,rgba(6,13,30,0.1),rgba(6,13,30,0.5))]" />

        <div className="ars-page-hero-content h-full ars-container relative z-10 flex items-center py-16 lg:py-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/10 px-4 py-2 text-sm font-bold text-white/82 backdrop-blur">
              <MapPin size={16} aria-hidden="true" />
              {dealerNetworkTitle}
            </div>
            <h1 className="mt-7 font-display text-[clamp(2.65rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-normal text-white">
              Find ARS steel <span className="whitespace-nowrap">near you.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/90 lg:text-xl lg:leading-9">
              {dealerLocatorEnabled
                ? "Search the ARS dealer list by city, district, pincode, or dealer name and move from product interest to local purchase support faster."
                : "Looking for an authorised ARS TMT steel dealer in South India? Contact our sales team for local dealer details, pricing and delivery options for your project."}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                className="focus-ring inline-flex h-13 items-center justify-center gap-3 rounded-full bg-brand-red px-7 text-base font-bold text-white shadow-[0_18px_44px_rgba(222,18,26,0.24)] transition hover:-translate-y-0.5 hover:bg-brand-red-dark"
                href={dealerLocatorEnabled ? "#dealer-search" : salesPhone}
              >
                {dealerLocatorEnabled ? (
                  <>Search dealers <ArrowRight size={18} aria-hidden="true" /></>
                ) : (
                  <><Phone size={18} aria-hidden="true" /> Call Sales</>
                )}
              </a>
              <Link
                className="focus-ring inline-flex h-13 items-center justify-center gap-3 rounded-full border border-white/24 bg-white/8 px-7 text-base font-bold text-white backdrop-blur transition hover:border-white/42 hover:bg-white/12"
                href="/request-quote"
              >
                Request quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {dealerLocatorEnabled ? <DealerDirectory /> : <DealerAssistance />}
    </main>
  );
}
