import { Facebook, Instagram, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, getPhoneLink, getWhatsAppLink } from '../data/workshopData';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-800 bg-[#050505] py-12 text-neutral-400">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="font-display text-xl font-extrabold text-white">
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-400">
              Sticker workshop, graphic design studio, business signage, and custom printing
              located in {BUSINESS_INFO.locationFull}.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={getPhoneLink()}
                className="inline-flex items-center gap-1.5 font-mono tabular-nums text-neutral-200 hover:text-[#FF7A33]"
              >
                <Phone className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="text-neutral-700">
                ·
              </span>
              <span>{BUSINESS_INFO.locationShort}</span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-neutral-200">
              Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-neutral-200">
              Connect
            </h3>
            <div className="mt-3 flex items-center gap-3">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kerson Art on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-800 bg-neutral-900 text-neutral-200 transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Kerson Art Facebook page placeholder"
                title="Facebook (Connect via 0779706616)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-800 bg-neutral-900 text-neutral-200 transition-colors hover:border-neutral-600 hover:text-white"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Kerson Art Instagram page placeholder"
                title="Instagram (Connect via 0779706616)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-800 bg-neutral-900 text-neutral-200 transition-colors hover:border-neutral-600 hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-3 text-xs text-neutral-500">
              WhatsApp direct: {BUSINESS_INFO.phoneInternational}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-neutral-900 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>
            © {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.locationFull}</p>
        </div>
      </div>
    </footer>
  );
}
