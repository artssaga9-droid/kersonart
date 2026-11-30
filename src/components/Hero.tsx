import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO, getPhoneLink, getWhatsAppLink } from '../data/workshopData';

interface HeroProps {
  onRequestQuote: () => void;
}

export function Hero({ onRequestQuote }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-[1200px] px-4 pt-10 pb-14 sm:px-6 lg:pt-16 lg:pb-20">
        {/* 2-Column Split: items-stretch so left typography and right studio media match height */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium tracking-wide text-[#FF7A33]">
                {BUSINESS_INFO.locationFull}
              </p>

              <h1
                className="font-display mt-4 font-extrabold tracking-tight text-white text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', lineHeight: 1.08 }}
              >
                Precision stickers, shop branding, and custom print built in Pesalai.
              </h1>

              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-neutral-300 sm:text-lg">
                Kerson Art helps local shops, vehicle owners, and event organizers across Mannar
                District stand out with weatherproof vinyl decals, crisp storefront signage, and
                custom print production.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#FF5500] px-6 py-3 text-sm font-semibold text-neutral-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#ff6a1f] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500] cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-neutral-700 bg-neutral-900 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-neutral-500 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />
                <span>WhatsApp {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={getPhoneLink()}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md px-3 py-3 text-sm font-medium text-neutral-300 whitespace-nowrap shrink-0 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="h-4 w-4 text-neutral-400" aria-hidden="true" />
                <span className="font-mono tabular-nums">Call Now</span>
              </a>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 sm:min-h-[360px]">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_workshop_studio_1796057981247.jpg"
                  alt="Kerson Art sticker cutting plotter and printing workshop in Pesalai, Mannar"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 p-8 text-center">
                  <div className="h-12 w-12 rounded-md bg-[#FF5500]" />
                  <p className="font-display mt-4 text-xl font-bold text-white">
                    Kerson Art Workshop
                  </p>
                  <p className="mt-1 text-sm text-neutral-400">
                    Vinyl Plotting · Signage · Printing · Pesalai
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-200">
                <span className="font-medium text-white">In-House Plotter &amp; Print Studio</span>
                <span className="font-mono tabular-nums text-neutral-300">
                  Pesalai · Mannar District
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width capability & proof strip below the hero split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-neutral-800 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-bold tabular-nums text-white">9 Core Crafts</p>
            <p className="mt-1 text-sm text-neutral-400">
              Vehicle decals, shop branding, banners, labels, signage &amp; print
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-white">Weatherproof Vinyl</p>
            <p className="mt-1 text-sm text-neutral-400">
              UV-resistant outdoor stock suited for Mannar’s coastal climate
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-white">Custom Sizing</p>
            <p className="mt-1 text-sm text-neutral-400">
              Single custom decals to full retail storefront &amp; fleet branding
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold tabular-nums text-[#FF7A33]">
              {BUSINESS_INFO.phoneDisplay}
            </p>
            <p className="mt-1 text-sm text-neutral-400">
              Direct WhatsApp &amp; phone desk · {BUSINESS_INFO.hours}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
