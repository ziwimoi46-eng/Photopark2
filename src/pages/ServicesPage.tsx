import { ArrowRight } from 'lucide-react';
import { studioConfig, type GalleryCategory } from '../config/studioConfig';
import type { AppRoute } from '../components/Navbar';
import { Reveal } from '../components/Reveal';
import { StudioImage } from '../components/StudioImage';

interface ServicesPageProps {
  onNavigate: (route: AppRoute, options?: { category?: GalleryCategory; service?: string }) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
      {/* Header */}
      <div className="max-w-3xl pb-12 border-b border-[#171717]/12">
        <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
          Studio Offerings
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#171717] mt-3 leading-[1.12]">
          Photography Services
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#4A4640] leading-relaxed">
          Thoughtfully composed portrait and commercial sessions in Samarth Nagar,
          Chhatrapati Sambhajinagar. Reach out to discuss session themes, styling, and studio
          availability.
        </p>
      </div>

      {/* Alternating Editorial Service Sections */}
      <div className="divide-y divide-[#171717]/12">
        {studioConfig.services.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.slug}
              className="py-16 md:py-24"
            >
              <Reveal>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Image Composition */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="grid grid-cols-12 gap-4 items-end group">
                      <div className="col-span-8 overflow-hidden bg-[#EAE3D5] aspect-[4/5]">
                        <StudioImage
                          src={service.imageSrc}
                          alt={service.imageAlt}
                          className="w-full h-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      {service.secondaryImageSrc && (
                        <div className="col-span-4 overflow-hidden bg-[#EAE3D5] aspect-[3/4] mb-6">
                          <StudioImage
                            src={service.secondaryImageSrc}
                            alt={service.secondaryImageAlt || service.title}
                            className="w-full h-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Copy */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                    }`}
                  >
                    <span className="text-xs tracking-[0.2em] text-[#4A4640] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-2">
                      {service.title}
                    </h2>
                    <p className="mt-2 font-serif italic text-lg text-[#4A4640]">
                      {service.subtitle}
                    </p>
                    <p className="mt-5 text-base leading-[1.75] text-[#4A4640]">
                      {service.description}
                    </p>

                    <div className="mt-7 pt-6 border-t border-[#171717]/10">
                      <p className="text-xs tracking-[0.18em] uppercase text-[#4A4640] mb-3">
                        Session Focus
                      </p>
                      <ul className="space-y-2 text-sm text-[#171717]">
                        {service.sessionFocus.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span aria-hidden="true" className="text-[#8B7355] mt-0.5">
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('/contact', { service: service.title })}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#171717] text-[#F4F0E8] text-xs font-medium tracking-wider uppercase hover:bg-[#2F2C28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Inquire About This Session</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('/gallery', { category: service.category })}
                        className="editorial-link text-xs font-medium tracking-wider uppercase text-[#171717] py-2 cursor-pointer"
                      >
                        View {service.category} Work
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            </section>
          );
        })}
      </div>

      {/* Transparent Inquiry Note */}
      <div className="mt-6 p-8 sm:p-10 bg-[#ECE6DA] border border-[#171717]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h3 className="font-serif text-2xl text-[#171717]">
            Custom Session Details &amp; Consultation
          </h3>
          <p className="mt-2 text-sm text-[#4A4640] leading-relaxed">
            Session durations, outfit guidance, and pricing details are shared directly upon inquiry
            to match your family&apos;s or brand&apos;s exact needs.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/contact')}
          className="px-7 py-3.5 bg-[#171717] text-[#F4F0E8] text-xs font-medium tracking-wider uppercase hover:bg-[#2F2C28] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
        >
          Contact Studio
        </button>
      </div>
    </div>
  );
}
