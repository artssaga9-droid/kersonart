import { MapPin } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO, WORKSHOP_PROCESS } from '../data/workshopData';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="border-b border-neutral-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* 2-Column Split: Studio Photo + Local Workshop Story */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
              {!imgError ? (
                <img
                  src="/src/assets/images/about_workshop_craft_1796057982024.jpg"
                  alt="Designers inspecting freshly cut vinyl stickers and color proofs at Kerson Art"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-neutral-950 p-8 text-center text-white">
                  <p className="font-display text-xl font-bold">Kerson Art · Pesalai</p>
                  <p className="mt-1 text-sm text-neutral-400">
                    Crafted Locally in Mannar District
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-[#C2410C]">About Kerson Art</p>
              <h2
                className="font-display mt-2 font-extrabold tracking-tight text-neutral-950 text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)', lineHeight: 1.12 }}
              >
                A dedicated creative workshop serving Pesalai and Mannar District.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-neutral-600">
                Based right in Pesalai, Kerson Art bridges clean graphic design with hands-on
                sticker cutting, shopfront signage, and print production. Whether you run a busy
                grocery store, drive a three-wheeler or delivery van, launch a home-based food
                brand, or organize a local community feast, we handle your artwork and production
                under one roof.
              </p>

              <p className="mt-3 text-base leading-relaxed text-neutral-600">
                Instead of ordering blind from distant print brokers, local customers work directly
                with our workshop—checking vinyl colors, reviewing proofs in Tamil, Sinhala, or
                English, and getting durable finishes built for coastal sun and salt air.
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-neutral-200 bg-neutral-50 p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5500]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-bold text-neutral-950">
                    Local Service Coverage
                  </h3>
                  <p className="mt-1 text-sm text-neutral-600">
                    {BUSINESS_INFO.serviceAreas.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Step Studio Workflow */}
        <div className="mt-16 border-t border-neutral-200 pt-12">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#C2410C]">How We Work</p>
            <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-neutral-950">
              From WhatsApp brief to finished sticker or signboard.
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORKSHOP_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-neutral-200 bg-white p-6"
              >
                <span className="font-mono text-sm font-medium tabular-nums text-[#C2410C]">
                  {item.step}.
                </span>
                <h4 className="font-display mt-2 text-lg font-bold text-neutral-950">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
