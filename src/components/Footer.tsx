import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, studioConfig } from '../config/studioConfig';
import type { AppRoute } from './Navbar';
import { StudioApertureMark } from './Navbar';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#171717] text-[#F4F0E8] border-t border-[#171717]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-14 border-b border-[#F4F0E8]/15">
          {/* Studio Identity */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <StudioApertureMark className="w-6 h-6 text-[#D8C9B5]" />
              <div>
                <p className="font-serif text-2xl font-medium tracking-tight text-[#FFFFFF]">
                  {studioConfig.businessName}
                </p>
                <p className="text-xs tracking-[0.18em] uppercase text-[#D8C9B5] mt-0.5">
                  {studioConfig.brandSubtitle}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#D8C9B5] max-w-md">
              Capturing life&apos;s most precious memories with care, creativity and timeless
              photography in Samarth Nagar, Chhatrapati Sambhajinagar.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={studioConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#F4F0E8]/25 text-xs tracking-wider uppercase text-[#F4F0E8] hover:bg-[#F4F0E8] hover:text-[#171717] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{studioConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D8C9B5] text-[#171717] text-xs font-medium tracking-wider uppercase hover:bg-[#FFFFFF] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-xs tracking-[0.18em] uppercase text-[#D8C9B5]">
              Explore
            </h2>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Home', route: '/' as const },
                { label: 'Portfolio Gallery', route: '/gallery' as const },
                { label: 'Photography Services', route: '/services' as const },
                { label: 'About the Studio', route: '/about' as const },
                { label: 'Contact & Booking', route: '/contact' as const },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="text-[#F4F0E8]/85 hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs tracking-[0.18em] uppercase text-[#D8C9B5]">
              Visit Us
            </h2>
            <div className="space-y-3 text-sm text-[#F4F0E8]/85 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D8C9B5] shrink-0 mt-1" aria-hidden="true" />
                <span>{studioConfig.location.fullAddress}</span>
              </div>
              <a
                href={studioConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs tracking-wider uppercase text-[#D8C9B5] hover:text-[#FFFFFF] transition-colors pt-1"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-3 border-t border-[#F4F0E8]/10 space-y-1.5 text-xs text-[#D8C9B5]">
              {studioConfig.hours.entries.map((entry) => (
                <div key={entry.days} className="flex justify-between gap-4">
                  <span>{entry.days}</span>
                  <span className="text-right text-[#F4F0E8]/80">{entry.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quiet Editorial Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D8C9B5]">
          <p>
            © {currentYear} {studioConfig.businessName}. Samarth Nagar, Chhatrapati Sambhajinagar.
          </p>
          <p className="text-[#D8C9B5]/80">
            By appointment &amp; studio inquiry · {studioConfig.contact.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
