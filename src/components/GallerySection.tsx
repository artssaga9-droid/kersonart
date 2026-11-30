import { ArrowUpRight, Expand, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/workshopData';

interface GallerySectionProps {
  onRequestSimilar: (serviceName: string, projectTitle: string) => void;
}

function VectorShowcaseArtwork({ variant }: { variant: 'labels' | 'signage-board' }) {
  if (variant === 'labels') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#141414] p-6">
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full max-w-[340px]"
          role="img"
          aria-label="Custom product packaging labels artwork sample"
        >
          <rect x="20" y="25" width="168" height="250" rx="10" fill="#FAFAFA" />
          <rect x="20" y="25" width="168" height="62" rx="10" fill="#FF5500" />
          <rect x="20" y="72" width="168" height="15" fill="#FF5500" />
          <text x="36" y="62" fill="#0A0A0A" fontSize="16" fontWeight="800" fontFamily="sans-serif">
            MANNAR SPICE
          </text>
          <text x="36" y="116" fill="#0A0A0A" fontSize="13" fontWeight="700" fontFamily="sans-serif">
            Roasted Curry Blend
          </text>
          <text x="36" y="136" fill="#52525B" fontSize="10" fontFamily="sans-serif">
            Net Weight · 250g · Pesalai
          </text>
          <line x1="36" y1="154" x2="172" y2="154" stroke="#E4E4E7" strokeWidth="1" />
          <rect x="36" y="170" width="136" height="44" rx="4" fill="#F4F4F5" />
          <text x="48" y="190" fill="#18181B" fontSize="10" fontWeight="600" fontFamily="monospace">
            BATCH · KRS-204
          </text>
          <text x="48" y="205" fill="#52525B" fontSize="9" fontFamily="monospace">
            WATERPROOF MATTE PP
          </text>
          {/* Barcode bars */}
          <g fill="#0A0A0A" transform="translate(36, 228)">
            <rect x="0" y="0" width="3" height="28" />
            <rect x="6" y="0" width="2" height="28" />
            <rect x="11" y="0" width="5" height="28" />
            <rect x="19" y="0" width="2" height="28" />
            <rect x="25" y="0" width="4" height="28" />
            <rect x="32" y="0" width="2" height="28" />
            <rect x="38" y="0" width="6" height="28" />
            <rect x="47" y="0" width="2" height="28" />
            <rect x="53" y="0" width="4" height="28" />
            <rect x="60" y="0" width="3" height="28" />
            <rect x="67" y="0" width="5" height="28" />
            <rect x="76" y="0" width="2" height="28" />
            <rect x="82" y="0" width="4" height="28" />
          </g>

          {/* Circular jar seal sticker */}
          <circle cx="295" cy="115" r="72" fill="#0A0A0A" stroke="#FF5500" strokeWidth="4" />
          <circle cx="295" cy="115" r="58" fill="none" stroke="#27272A" strokeWidth="1.5" />
          <text
            x="295"
            y="102"
            textAnchor="middle"
            fill="#FF5500"
            fontSize="12"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            PURE QUALITY
          </text>
          <text
            x="295"
            y="125"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="17"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            COASTAL
          </text>
          <text
            x="295"
            y="144"
            textAnchor="middle"
            fill="#A1A1AA"
            fontSize="10"
            fontFamily="monospace"
          >
            PESALAI · LK
          </text>

          {/* Rectangular small seal */}
          <rect x="220" y="210" width="155" height="58" rx="8" fill="#FF5500" />
          <text
            x="297"
            y="237"
            textAnchor="middle"
            fill="#0A0A0A"
            fontSize="13"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            DIE-CUT LABELS
          </text>
          <text
            x="297"
            y="255"
            textAnchor="middle"
            fill="#0A0A0A"
            fontSize="10"
            fontWeight="600"
            fontFamily="monospace"
          >
            CUSTOM ROLLS &amp; SHEETS
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#141414] p-6">
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full max-w-[340px]"
        role="img"
        aria-label="Trilingual business signage and nameboard layout sample"
      >
        {/* Architectural mounting frame */}
        <rect x="24" y="34" width="352" height="220" rx="8" fill="#0A0A0A" stroke="#3F3F46" strokeWidth="2" />
        {/* Mounting studs */}
        <circle cx="42" cy="52" r="4" fill="#71717A" />
        <circle cx="358" cy="52" r="4" fill="#71717A" />
        <circle cx="42" cy="236" r="4" fill="#71717A" />
        <circle cx="358" cy="236" r="4" fill="#71717A" />

        {/* Orange brand bar */}
        <rect x="44" y="70" width="312" height="6" rx="2" fill="#FF5500" />

        <text x="44" y="108" fill="#FFFFFF" fontSize="24" fontWeight="800" fontFamily="sans-serif">
          CENTRAL HARDWARE
        </text>
        <text x="44" y="132" fill="#FF7A33" fontSize="13" fontWeight="600" fontFamily="sans-serif">
          PESALAI MAIN ROAD · MANNAR
        </text>

        <line x1="44" y1="154" x2="356" y2="154" stroke="#27272A" strokeWidth="1.5" />

        <text x="44" y="180" fill="#D4D4D8" fontSize="12" fontWeight="500" fontFamily="sans-serif">
          Tools · Marine Paint · Building Supplies
        </text>
        <text x="44" y="202" fill="#A1A1AA" fontSize="11" fontFamily="monospace">
          ALUMINUM COMPOSITE · REFLECTIVE VINYL
        </text>

        <rect x="44" y="218" width="134" height="20" rx="3" fill="#FF5500" />
        <text x="111" y="232" textAnchor="middle" fill="#0A0A0A" fontSize="10" fontWeight="800" fontFamily="monospace">
          TEL · 0779706616
        </text>
      </svg>
    </div>
  );
}

export function GallerySection({ onRequestSimilar }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All Work');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeCategory === 'All Work'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="border-b border-neutral-200 bg-[#F4F4F5] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#C2410C]">Selected Workshop Portfolio</p>
            <h2
              className="font-display mt-2 font-extrabold tracking-tight text-neutral-950 text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)', lineHeight: 1.12 }}
            >
              Craftsmanship built for roads, storefronts, and local events.
            </h2>
          </div>

          {/* Interactive Filter Tabs (Functional buttons) */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-neutral-200 bg-white p-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-neutral-950 text-white'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const hasImage = item.imagePath && !failedImages[item.id];
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-colors duration-150 hover:border-neutral-400"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`View details for ${item.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
                >
                  {hasImage ? (
                    <img
                      src={item.imagePath}
                      alt={`${item.title} — ${item.category} by Kerson Art`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : item.vectorVariant ? (
                    <VectorShowcaseArtwork variant={item.vectorVariant} />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-900 p-6 text-center text-white">
                      <span className="font-display text-lg font-bold">{item.title}</span>
                      <span className="mt-1 text-xs text-neutral-400">{item.category}</span>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-neutral-950/90 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                    <span>Inspect Project</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <span className="font-semibold text-[#C2410C]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.clientType}</span>
                    </div>
                    <h3 className="font-display mt-2 text-lg font-bold tracking-tight text-neutral-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-neutral-100 pt-3">
                    <span className="truncate text-xs text-neutral-500">{item.materialSpec}</span>
                    <button
                      type="button"
                      onClick={() => onRequestSimilar(item.serviceRef, item.title)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-950 whitespace-nowrap shrink-0 hover:text-[#C2410C] cursor-pointer"
                    >
                      <span>Quote Similar</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close project preview"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md bg-black/75 text-white transition-colors hover:bg-[#FF5500] hover:text-neutral-950 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-neutral-900">
              {selectedItem.imagePath && !failedImages[selectedItem.id] ? (
                <img
                  src={selectedItem.imagePath}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : selectedItem.vectorVariant ? (
                <VectorShowcaseArtwork variant={selectedItem.vectorVariant} />
              ) : null}
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
                <span className="font-semibold text-[#FF7A33]">{selectedItem.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedItem.clientType}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedItem.materialSpec}</span>
              </div>

              <h3 id="lightbox-title" className="font-display mt-2 text-2xl font-bold text-white">
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                {selectedItem.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-800 pt-4">
                <span className="text-xs text-neutral-400">
                  Produced at Kerson Art · Pesalai, Mannar District
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedItem;
                    setSelectedItem(null);
                    onRequestSimilar(target.serviceRef, target.title);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#FF5500] px-5 py-2.5 text-sm font-semibold text-neutral-950 whitespace-nowrap shrink-0 transition-colors hover:bg-[#ff6a1f] cursor-pointer"
                >
                  <span>Request Similar Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
