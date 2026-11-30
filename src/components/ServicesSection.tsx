import { ArrowUpRight, Check, Edit3, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { ServiceOffering } from '../data/workshopData';

interface ServicesSectionProps {
  services: ServiceOffering[];
  selectedServiceName: string;
  onSelectServiceForQuote: (serviceName: string) => void;
  onUpdateService: (id: string, patch: Partial<ServiceOffering>) => void;
  onResetServices: () => void;
}

export function ServicesSection({
  services,
  selectedServiceName,
  onSelectServiceForQuote,
  onUpdateService,
  onResetServices,
}: ServicesSectionProps) {
  const [editMode, setEditMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const visibleServices = editMode ? services : services.filter((s) => s.active);

  return (
    <section id="services" className="border-b border-neutral-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-neutral-200 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#C2410C]">
              Workshop Capabilities · Customizable Offerings
            </p>
            <h2
              className="font-display mt-2 font-extrabold tracking-tight text-neutral-950 text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)', lineHeight: 1.12 }}
            >
              Stickers, signage, and print tailored to your brief.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              Every service listed below is offered as a customizable workshop project—adapted to
              your dimensions, material preference, and quantity. Select any offering to request a
              tailored quote.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setEditMode((prev) => !prev);
                setEditingId(null);
              }}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                editMode
                  ? 'border-neutral-950 bg-neutral-950 text-white'
                  : 'border-neutral-300 bg-white text-neutral-800 hover:border-neutral-900'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{editMode ? 'Done Editing Offerings' : 'Customize Offerings'}</span>
            </button>

            {editMode && (
              <button
                type="button"
                onClick={() => {
                  onResetServices();
                  setEditingId(null);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-neutral-300 bg-neutral-50 px-3 py-2 text-xs font-medium text-neutral-700 whitespace-nowrap shrink-0 hover:bg-neutral-100 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>
            )}
          </div>
        </div>

        {/* Editorial Notice when Customize mode is active */}
        {editMode && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-700">
            <p>
              Workshop Catalog Editor: Toggle active offerings or update specification notes to
              reflect current Pesalai workshop availability. Changes save locally in your browser.
            </p>
          </div>
        )}

        {/* Asymmetric Bento Grid: Marquee featured items span 2 cols on desktop */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const isSelected = selectedServiceName === service.name;
            const isEditingThis = editMode && editingId === service.id;

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-xl border p-6 transition-colors duration-150 ${
                  service.featured && !editMode ? 'lg:col-span-1' : ''
                } ${
                  !service.active
                    ? 'border-dashed border-neutral-300 bg-neutral-50 opacity-65'
                    : isSelected
                    ? 'border-[#FF5500] bg-neutral-950 text-white'
                    : 'border-neutral-200 bg-white text-neutral-950 hover:border-neutral-400'
                }`}
              >
                <div>
                  {/* Top metadata line: unboxed text with typographic separator */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex items-center gap-2 text-xs font-medium ${
                        isSelected ? 'text-neutral-300' : 'text-neutral-500'
                      }`}
                    >
                      <span className="font-mono tabular-nums text-[#FF5500]">{service.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.category}</span>
                    </div>

                    {editMode && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setEditingId(isEditingThis ? null : service.id)
                          }
                          aria-label={`Edit ${service.name} details`}
                          className="inline-flex h-8 items-center gap-1 rounded border border-neutral-300 bg-white px-2.5 text-xs font-medium text-neutral-800 hover:bg-neutral-100 cursor-pointer"
                        >
                          <Edit3 className="h-3 w-3" aria-hidden="true" />
                          <span>{isEditingThis ? 'Close' : 'Edit'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateService(service.id, { active: !service.active })
                          }
                          className={`inline-flex h-8 items-center rounded px-2.5 text-xs font-semibold cursor-pointer ${
                            service.active
                              ? 'bg-neutral-900 text-white'
                              : 'border border-neutral-300 bg-white text-neutral-600'
                          }`}
                        >
                          {service.active ? 'Offered' : 'Paused'}
                        </button>
                      </div>
                    )}
                  </div>

                  {isEditingThis ? (
                    <div className="mt-4 space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-neutral-600">
                          Offering Title
                        </label>
                        <input
                          type="text"
                          value={service.name}
                          onChange={(e) =>
                            onUpdateService(service.id, { name: e.target.value })
                          }
                          className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-950 focus:border-[#FF5500] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-600">
                          Description
                        </label>
                        <textarea
                          rows={3}
                          value={service.summary}
                          onChange={(e) =>
                            onUpdateService(service.id, { summary: e.target.value })
                          }
                          className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-950 focus:border-[#FF5500] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-neutral-600">
                          Materials &amp; Finishes
                        </label>
                        <input
                          type="text"
                          value={service.specs}
                          onChange={(e) =>
                            onUpdateService(service.id, { specs: e.target.value })
                          }
                          className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-950 focus:border-[#FF5500] focus:outline-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="font-display mt-3 text-xl font-bold tracking-tight">
                        {service.name}
                      </h3>

                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isSelected ? 'text-neutral-300' : 'text-neutral-600'
                        }`}
                      >
                        {service.summary}
                      </p>
                    </>
                  )}
                </div>

                {!isEditingThis && (
                  <div
                    className={`mt-6 border-t pt-4 ${
                      isSelected ? 'border-neutral-800' : 'border-neutral-100'
                    }`}
                  >
                    <p
                      className={`text-xs ${
                        isSelected ? 'text-neutral-400' : 'text-neutral-500'
                      }`}
                    >
                      {service.specs}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-medium ${
                          isSelected ? 'text-neutral-300' : 'text-neutral-700'
                        }`}
                      >
                        {service.active ? 'Custom quote per brief' : 'Currently paused'}
                      </span>

                      <button
                        type="button"
                        disabled={!service.active}
                        onClick={() => onSelectServiceForQuote(service.name)}
                        className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                          isSelected
                            ? 'bg-[#FF5500] text-neutral-950'
                            : 'bg-neutral-100 text-neutral-950 hover:bg-[#FF5500] hover:text-neutral-950'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Selected</span>
                          </>
                        ) : (
                          <>
                            <span>Request Quote</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
