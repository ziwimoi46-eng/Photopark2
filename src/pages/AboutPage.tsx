import { ArrowRight } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import type { AppRoute } from '../components/Navbar';
import { Reveal } from '../components/Reveal';
import { StudioImage } from '../components/StudioImage';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { about } = studioConfig;

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
      {/* 1. Studio Story Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-16 md:pb-24 border-b border-[#171717]/12">
        <div className="lg:col-span-6">
          <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
            {about.storyEyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl leading-[1.12] text-[#171717] mt-3">
            {about.storyHeadline}
          </h1>
          <div className="mt-7 space-y-5 text-base sm:text-[17px] leading-[1.78] text-[#4A4640]">
            {about.storyParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-[#171717]/10 flex flex-wrap gap-8 text-xs text-[#4A4640]">
            <div>
              <p className="uppercase tracking-wider text-[#171717] font-medium">Studio</p>
              <p className="mt-1">{studioConfig.businessName}</p>
            </div>
            <div>
              <p className="uppercase tracking-wider text-[#171717] font-medium">Location</p>
              <p className="mt-1">
                {studioConfig.location.neighborhood}, {studioConfig.location.city}
              </p>
            </div>
            <div>
              <p className="uppercase tracking-wider text-[#171717] font-medium">Direct Line</p>
              <a
                href={studioConfig.contact.phoneHref}
                className="mt-1 inline-block text-[#171717] hover:underline"
              >
                {studioConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
          <div className="col-span-7 overflow-hidden bg-[#EAE3D5] aspect-[4/5]">
            <StudioImage
              src={studioConfig.portfolioItems[3].src}
              alt={studioConfig.portfolioItems[3].alt}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="col-span-5 overflow-hidden bg-[#EAE3D5] aspect-[3/4]">
            <StudioImage
              src={studioConfig.portfolioItems[1].src}
              alt={studioConfig.portfolioItems[1].alt}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* 2. Studio Environment & Creative Approach */}
      <section className="py-16 md:py-24 border-b border-[#171717]/12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
                  The Creative Floor
                </p>
                <h2 className="font-serif text-3xl text-[#171717] mt-2">
                  {about.heritageTitle}
                </h2>
              </div>
              <p className="text-base leading-[1.75] text-[#4A4640]">
                {about.heritageBody}
              </p>
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#171717]/10">
                {about.sessionApproach.map((item) => (
                  <div key={item.label}>
                    <h3 className="font-serif text-lg text-[#171717]">{item.label}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A4640]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-12 gap-5 items-end">
              <div className="col-span-6 overflow-hidden bg-[#EAE3D5] aspect-[4/3]">
                <StudioImage
                  src={studioConfig.portfolioItems[0].src}
                  alt={studioConfig.portfolioItems[0].alt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="col-span-6 overflow-hidden bg-[#EAE3D5] aspect-[3/4]">
                <StudioImage
                  src={studioConfig.portfolioItems[4].src}
                  alt={studioConfig.portfolioItems[4].alt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Creative Craftsmanship Triptych */}
      <section className="py-16 md:py-24">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-6">
              <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
                In-House Craft
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-2">
                Attention to Light, Texture &amp; Expression
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base leading-relaxed text-[#4A4640]">
                {about.creativeTeamNote}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Newborn & Baby Comfort',
                detail: 'Warm wraps, gentle cane cradles, and soothing studio pacing.',
                image: studioConfig.portfolioItems[6],
              },
              {
                title: 'Maternity & Bridal Styling',
                detail: 'Flowing fabrics, floral accents, and luminous portrait lighting.',
                image: studioConfig.portfolioItems[8],
              },
              {
                title: 'Fine Detail & Commercial Precision',
                detail: 'Controlled specular highlights for jewellery and executive portraits.',
                image: studioConfig.portfolioItems[5],
              },
            ].map((card) => (
              <article key={card.title} className="group">
                <div className="overflow-hidden bg-[#EAE3D5] aspect-[4/3]">
                  <StudioImage
                    src={card.image.src}
                    alt={card.image.alt}
                    style={{ objectPosition: card.image.focalPosition || '50% 30%' }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="font-serif text-xl text-[#171717] mt-4">{card.title}</h3>
                <p className="text-sm text-[#4A4640] leading-relaxed mt-1.5">{card.detail}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Bottom Invitation */}
      <div className="p-8 sm:p-12 bg-[#171717] text-[#F4F0E8] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF]">
            Visit Us in Samarth Nagar
          </h2>
          <p className="text-sm text-[#D8C9B5] mt-2 max-w-xl">
            Schedule a conversation or studio visit to discuss your upcoming session and plan your
            portrait shoot.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/contact')}
          className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F4F0E8] text-[#171717] text-xs font-medium tracking-wider uppercase hover:bg-[#D8C9B5] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
        >
          <span>Contact &amp; Booking</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
