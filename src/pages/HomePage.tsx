import { ArrowDown, ArrowRight, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, studioConfig, type GalleryCategory } from '../config/studioConfig';
import type { AppRoute } from '../components/Navbar';
import { Reveal } from '../components/Reveal';
import { StudioImage } from '../components/StudioImage';

interface HomePageProps {
  onNavigate: (route: AppRoute, options?: { category?: GalleryCategory; service?: string }) => void;
  onOpenLightbox: (index: number) => void;
}

export function HomePage({ onNavigate, onOpenLightbox }: HomePageProps) {
  const featuredPortfolio = studioConfig.portfolioItems.filter((item) => item.featured).slice(0, 6);
  const weddingShowcase = studioConfig.portfolioItems.filter(
    (item) => item.category === 'Wedding & Events'
  ).slice(0, 3);

  const scrollToIntro = () => {
    const el = document.getElementById('studio-introduction');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* 1. Full-Viewport Cinematic Hero Section */}
      <section
        aria-label="Hero"
        className="relative w-full min-h-[100svh] h-[100svh] min-h-[620px] max-h-[980px] bg-[#171717] overflow-hidden flex items-end"
      >
        {/* Full-screen background photograph */}
        <motion.div
          initial={{ scale: 1.04, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <StudioImage
            src={studioConfig.hero.imageSrc}
            alt={studioConfig.hero.imageAlt}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-[50%_38%] sm:object-[52%_38%] lg:object-[55%_42%]"
          />
          {/* Subtle top scrim for transparent navbar legibility + deep bottom scrim for typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#11100F]/90 via-[#11100F]/35 to-[#11100F]/45"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-[#11100F]/65 via-[#11100F]/25 to-transparent"
          />
        </motion.div>

        {/* Hero Content Overlay */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14 lg:pb-16 pt-28 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs tracking-[0.22em] uppercase text-[#D8C9B5] mb-3.5">
              {studioConfig.hero.kicker}
            </p>
            <h1 className="font-serif text-[2.25rem] sm:text-5xl lg:text-[3.75rem] leading-[1.08] tracking-tight text-[#FFFFFF]">
              {studioConfig.hero.headline}
            </h1>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#F4F0E8]/90 max-w-lg">
              {studioConfig.hero.supportingText}
            </p>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 bg-[#F4F0E8] text-[#171717] text-xs font-medium tracking-wider uppercase hover:bg-[#D8C9B5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{studioConfig.hero.primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 border border-[#F4F0E8]/55 text-[#FFFFFF] bg-[#171717]/25 backdrop-blur-xs text-xs font-medium tracking-wider uppercase hover:bg-[#F4F0E8] hover:text-[#171717] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{studioConfig.hero.secondaryCtaLabel}</span>
              </button>
            </div>
          </motion.div>

          {/* Refined Scroll Indicator */}
          <motion.button
            type="button"
            onClick={scrollToIntro}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            aria-label="Scroll to studio introduction"
            className="hidden sm:inline-flex items-center gap-3 self-end text-xs tracking-[0.2em] uppercase text-[#D8C9B5] hover:text-[#FFFFFF] transition-colors pb-1 cursor-pointer"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center w-8 h-8 border border-[#D8C9B5]/40 rounded-full"
            >
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.span>
          </motion.button>
        </div>
      </section>

      {/* 2. Short Studio Introduction */}
      <section
        id="studio-introduction"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28"
      >
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
                {studioConfig.introduction.eyebrow}
              </p>
              <p className="text-sm text-[#4A4640]">
                {studioConfig.businessName} · {studioConfig.location.neighborhood}
              </p>
            </div>
            <div className="lg:col-span-8 max-w-3xl">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.18] text-[#171717]">
                {studioConfig.introduction.heading}
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-[1.78] text-[#4A4640]">
                {studioConfig.introduction.body}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="editorial-link inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#171717]"
                >
                  <span>Read Our Studio Story</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={studioConfig.contact.phoneHref}
                  className="text-xs tracking-wider uppercase text-[#4A4640] hover:text-[#171717] transition-colors"
                >
                  Studio Line · {studioConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Featured Photography Categories */}
      <section className="border-t border-[#171717]/10 bg-[#EFEAE0]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-24">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-14">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
                  Specialties
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-2">
                  Photography Services &amp; Genres
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="editorial-link self-start sm:self-auto inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#171717] cursor-pointer"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {studioConfig.featuredCategories.map((cat, idx) => (
              <Reveal key={cat.title} delay={idx * 0.04}>
                <button
                  type="button"
                  onClick={() => onNavigate('/gallery', { category: cat.category })}
                  className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <div className="overflow-hidden bg-[#E5DDD0] aspect-[4/3]">
                    <StudioImage
                      src={cat.imageSrc}
                      alt={cat.imageAlt}
                      style={{ objectPosition: cat.focalPosition }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#171717]/12 pb-3">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#171717]">
                        {cat.title}
                      </h3>
                      <p className="text-sm text-[#4A4640] mt-1">{cat.caption}</p>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#4A4640] group-hover:text-[#171717] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Selected Portfolio Gallery (Asymmetric Editorial Arrangement) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-16">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
                Selected Works
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-2">
                From the Studio Archive
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#171717]/30 text-xs font-medium tracking-wider uppercase text-[#171717] hover:bg-[#171717] hover:text-[#F4F0E8] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {featuredPortfolio.map((item, idx) => {
            const globalIndex = studioConfig.portfolioItems.findIndex((p) => p.id === item.id);
            const layoutMap = [
              { col: 'md:col-span-8', aspect: 'aspect-[4/3] md:aspect-[16/10]' },
              { col: 'md:col-span-4', aspect: 'aspect-[3/4]' },
              { col: 'md:col-span-4', aspect: 'aspect-[4/5]' },
              { col: 'md:col-span-8', aspect: 'aspect-[4/3] md:aspect-[16/10]' },
              { col: 'md:col-span-5', aspect: 'aspect-[3/4]' },
              { col: 'md:col-span-7', aspect: 'aspect-[16/10]' },
            ];
            const frame = layoutMap[idx] || { col: 'md:col-span-6', aspect: 'aspect-[4/3]' };

            return (
              <Reveal key={item.id} delay={idx * 0.04} className={frame.col}>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(globalIndex >= 0 ? globalIndex : 0)}
                  className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <div className={`relative overflow-hidden bg-[#EAE3D5] ${frame.aspect}`}>
                    <StudioImage
                      src={item.src}
                      alt={item.alt}
                      style={{ objectPosition: item.focalPosition || '50% 24%' }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#171717]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                  <div className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-[#171717]/10 pb-2.5">
                    <span className="font-serif text-lg text-[#171717]">{item.title}</span>
                    <span className="text-[11px] uppercase tracking-wider text-[#4A4640] shrink-0">
                      {item.category}
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 5. Wedding, Cultural & Event Portraiture Spotlight */}
      <section className="border-t border-[#171717]/10 bg-[#171717] text-[#F4F0E8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14">
              <div className="lg:col-span-7">
                <p className="text-xs tracking-[0.2em] uppercase text-[#D8C9B5]">
                  Weddings &amp; Celebrations
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.12] text-[#FFFFFF] mt-3">
                  Heritage, Couple Portraiture &amp; Cultural Grace
                </h2>
              </div>
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm sm:text-base leading-relaxed text-[#D8C9B5]">
                  From pre-wedding couple stories and bridal lehenga portraits to classical stage
                  milestones, we compose celebratory frames with timeless restraint.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/gallery', { category: 'Wedding & Events' })}
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#FFFFFF] hover:text-[#D8C9B5] transition-colors cursor-pointer"
                >
                  <span>Explore Wedding &amp; Events</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            {weddingShowcase.map((item, idx) => {
              const globalIndex = studioConfig.portfolioItems.findIndex((p) => p.id === item.id);
              return (
                <Reveal key={item.id} delay={idx * 0.05} className="md:col-span-4">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(globalIndex >= 0 ? globalIndex : 0)}
                    className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    <div className="overflow-hidden bg-[#262320] aspect-[3/4]">
                      <StudioImage
                        src={item.src}
                        alt={item.alt}
                        style={{ objectPosition: item.focalPosition || '50% 20%' }}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </div>
                    <p className="mt-3.5 font-serif text-lg text-[#FFFFFF]">{item.title}</p>
                    <p className="text-xs text-[#D8C9B5] mt-0.5">{item.category}</p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Photo Park Studio */}
      <section className="border-b border-[#171717]/10 bg-[#ECE6DA]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-24">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
                Our Craft
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-2">
                Why Families &amp; Brands Choose Photo Park Studio
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {studioConfig.pillars.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.05}>
                <div className="pt-6 border-t border-[#171717]/20">
                  <span className="text-xs tracking-[0.18em] text-[#4A4640] tabular-nums">
                    {pillar.index}.
                  </span>
                  <h3 className="font-serif text-xl text-[#171717] mt-3">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4640]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Genuine Customer Reviews (Only renders quotes when verified reviews exist) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20">
        <Reveal>
          {studioConfig.testimonials.length > 0 ? (
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
                Client Reflections
              </p>
              <h2 className="font-serif text-3xl text-[#171717] mt-2 mb-10">
                Words from Families We&apos;ve Photographed
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {studioConfig.testimonials.map((review) => (
                  <blockquote
                    key={review.id}
                    className="p-8 bg-[#FFFFFF] border border-[#171717]/10 flex flex-col justify-between"
                  >
                    <p className="font-serif text-lg leading-relaxed text-[#171717]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                    <footer className="mt-6 pt-4 border-t border-[#171717]/10 text-xs text-[#4A4640]">
                      <span className="font-medium text-[#171717]">{review.clientName}</span>
                      {review.service && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span>{review.service}</span>
                        </>
                      )}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          ) : (
            <div className="border border-[#171717]/12 bg-[#FFFFFF]/70 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
                  Client Impressions
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#171717] mt-2">
                  Read Verified Client Reviews on Google Maps
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4640]">
                  Visit Photo Park Studio&apos;s Google Maps listing for genuine client reviews and
                  ratings from families across Chhatrapati Sambhajinagar.
                </p>
              </div>
              <a
                href={studioConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#171717] text-xs font-medium tracking-wider uppercase text-[#171717] hover:bg-[#171717] hover:text-[#F4F0E8] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>View on Google Maps</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </Reveal>
      </section>

      {/* 8. Booking Call-to-Action */}
      <section className="bg-[#171717] text-[#F4F0E8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-24">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs tracking-[0.2em] uppercase text-[#D8C9B5]">
                  Session Inquiries
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#FFFFFF] mt-3">
                  Let&apos;s Plan Your Portrait Session Together.
                </h2>
                <p className="mt-4 text-base text-[#D8C9B5] max-w-xl leading-relaxed">
                  Share your preferred dates and photography category, or reach our Samarth Nagar
                  studio directly by phone or WhatsApp.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#F4F0E8] text-[#171717] text-xs font-medium tracking-wider uppercase hover:bg-[#D8C9B5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book a Photoshoot</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-[#F4F0E8]/30 text-[#F4F0E8] text-xs font-medium tracking-wider uppercase hover:bg-[#F4F0E8]/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={studioConfig.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[#F4F0E8]/30 text-[#F4F0E8] text-xs font-medium tracking-wider uppercase hover:bg-[#F4F0E8]/10 transition-colors whitespace-nowrap shrink-0 sm:hidden"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Studio</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
