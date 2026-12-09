export type GalleryCategory =
  | 'All'
  | 'Maternity'
  | 'Newborn'
  | 'Kids'
  | 'Family'
  | 'Wedding & Events'
  | 'Commercial';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  src: string;
  alt: string;
  aspect: 'portrait' | 'landscape' | 'wide';
  focalPosition?: string;
  featured?: boolean;
}

export interface StudioService {
  id: string;
  slug: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  subtitle: string;
  description: string;
  sessionFocus: string[];
  imageSrc: string;
  imageAlt: string;
  secondaryImageSrc?: string;
  secondaryImageAlt?: string;
}

export interface VerifiedReview {
  id: string;
  clientName: string;
  service?: string;
  quote: string;
  date?: string;
}

export interface StudioHourEntry {
  days: string;
  hours: string;
}

/**
 * Central Studio Configuration
 * Business details, studio hours, services, portfolio photography,
 * and verified reviews are maintained in this single file.
 */
export const studioConfig = {
  businessName: 'Photo Park Studio',
  brandSubtitle: 'The Creative Studio',
  location: {
    neighborhood: 'Samarth Nagar',
    city: 'Chhatrapati Sambhajinagar',
    state: 'Maharashtra',
    country: 'India',
    fullAddress: 'Samarth Nagar, Chhatrapati Sambhajinagar, Maharashtra, India',
    googleMapsQuery: 'Photo Park Studio, Samarth Nagar, Chhatrapati Sambhajinagar, Maharashtra',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Samarth%20Nagar%2C%20Chhatrapati%20Sambhajinagar%2C%20Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Photo+Park+Studio+Samarth+Nagar+Chhatrapati+Sambhajinagar+Maharashtra',
  },
  contact: {
    phoneDisplay: '+91 75071 93291',
    phoneHref: 'tel:+917507193291',
    whatsappDigits: '917507193291',
    whatsappDefaultMessage:
      'Hello Photo Park Studio, I would like to inquire about booking a photography session.',
  },
  hours: {
    note: 'Studio sessions are scheduled by appointment. Call or message ahead to confirm availability for your preferred day.',
    entries: [
      { days: 'Monday – Saturday', hours: '10:00 AM – 8:00 PM' },
      { days: 'Sunday', hours: 'By Prior Appointment' },
    ] as StudioHourEntry[],
  },
  hero: {
    kicker: 'Samarth Nagar · Chhatrapati Sambhajinagar',
    headline: 'Every Little Moment, A Beautiful Story.',
    supportingText:
      "Capturing life's most precious memories with care, creativity and timeless photography.",
    primaryCtaLabel: 'Explore Portfolio',
    secondaryCtaLabel: 'Book a Photoshoot',
    imageSrc: '/assets/aistudio/Screenshot_20261209_134251_Maps_8ab9d9df.jpg',
    imageAlt:
      'Sleeping newborn baby in a soft lavender knit cap and outfit resting peacefully in a rustic bowl at Photo Park Studio',
  },
  introduction: {
    eyebrow: 'The Studio',
    heading: 'Quiet artistry for the chapters you never want to forget.',
    body: 'Based in Samarth Nagar, Chhatrapati Sambhajinagar, Photo Park Studio approaches every portrait session with unhurried care, refined studio lighting, and genuine warmth. From a newborn’s earliest days to family milestones, wedding celebrations, and commercial commissions, each frame is composed to remain meaningful for decades.',
  },
  pillars: [
    {
      index: '01',
      title: 'Unhurried Comfort',
      description:
        'Sessions are paced around the comfort of expectant mothers, newborns, and young children—never rushed.',
    },
    {
      index: '02',
      title: 'Intentional Lighting',
      description:
        'Controlled studio lighting and clean compositions keep attention on genuine emotion, expression, and detail.',
    },
    {
      index: '03',
      title: 'Curated Styling & Sets',
      description:
        'Thoughtfully prepared backdrops, wraps, and editorial props tailored to each portrait theme.',
    },
    {
      index: '04',
      title: 'Timeless Finishing',
      description:
        'Careful color grading and natural retouching designed to look classic today and years from now.',
    },
  ],
  galleryCategories: [
    'All',
    'Maternity',
    'Newborn',
    'Kids',
    'Family',
    'Wedding & Events',
    'Commercial',
  ] as GalleryCategory[],
  featuredCategories: [
    {
      title: 'Maternity',
      category: 'Maternity' as const,
      caption: 'Graceful portraits celebrating motherhood',
      imageSrc: '/assets/aistudio/Screenshot_20261209_134516_Maps_e3e91591.jpg',
      imageAlt: 'Maternity portrait in flowing crimson gown before an arched window backdrop',
      focalPosition: '50% 20%',
    },
    {
      title: 'Newborn',
      category: 'Newborn' as const,
      caption: 'Gentle styling for earliest milestones',
      imageSrc: '/assets/aistudio/Screenshot_20261209_134251_Maps_8ab9d9df.jpg',
      imageAlt: 'Sleeping newborn wrapped in lavender knit inside a textured studio bowl',
      focalPosition: '50% 42%',
    },
    {
      title: 'Kids',
      category: 'Kids' as const,
      caption: 'Expressive childhood portraits with character',
      imageSrc: '/assets/aistudio/Screenshot_20261209_135028_Maps_e1e4f686.jpg',
      imageAlt: 'Young girl smiling in a flowing white veil and dress inside the studio',
      focalPosition: '50% 22%',
    },
    {
      title: 'Family',
      category: 'Family' as const,
      caption: 'Warm heirlooms across generations',
      imageSrc: '/assets/aistudio/Screenshot_20261209_134752_Maps_616b819a.jpg',
      imageAlt: 'Family of three seated together against a floral studio arch backdrop',
      focalPosition: '50% 25%',
    },
    {
      title: 'Wedding & Events',
      category: 'Wedding & Events' as const,
      caption: 'Couples, cultural traditions, and celebrations',
      imageSrc: '/assets/aistudio/Screenshot_20261209_134715_Maps_1f8103f7.jpg',
      imageAlt: 'Couple walking together amidst falling rose petals',
      focalPosition: '50% 18%',
    },
    {
      title: 'Commercial',
      category: 'Commercial' as const,
      caption: 'Product precision and editorial portraiture',
      imageSrc: '/assets/aistudio/Screenshot_20261209_135007_Maps_03574299.jpg',
      imageAlt: 'Studio macro photograph of a pearl and gemstone necklace',
      focalPosition: '50% 50%',
    },
  ],
  services: [
    {
      id: 'maternity',
      slug: 'maternity-photography',
      title: 'Maternity Photography',
      category: 'Maternity',
      subtitle: 'Poised, intimate portraits before arrival',
      description:
        'A calm, celebratory portrait experience designed to highlight the quiet anticipation of motherhood—whether solo, with a partner, or including older siblings.',
      sessionFocus: [
        'Flowing studio gowns & curated floral sets',
        'Guided posing for comfort and grace',
        'Partner & family detail compositions',
      ],
      imageSrc: '/assets/aistudio/Screenshot_20261209_134516_Maps_e3e91591.jpg',
      imageAlt: 'Maternity portrait in flowing crimson gown at Photo Park Studio',
      secondaryImageSrc: '/assets/aistudio/Screenshot_20261209_134338_Maps_e3c465c8.jpg',
      secondaryImageAlt: 'Maternity portrait in lavender tulle gown with floral headpiece',
    },
    {
      id: 'newborn',
      slug: 'newborn-photography',
      title: 'Newborn Photography',
      category: 'Newborn',
      subtitle: 'Gentle, baby-led early portraits',
      description:
        'Patiently paced studio sessions crafted around feeding and soothing rhythms, using soft textures, warm wraps, and safe, attentive setups.',
      sessionFocus: [
        'Soft knit wraps, cradles & botanical accents',
        'Unhurried, baby-first session pacing',
        'Tiny hands, expressions & family keepsakes',
      ],
      imageSrc: '/assets/aistudio/Screenshot_20261209_134251_Maps_8ab9d9df.jpg',
      imageAlt: 'Sleeping newborn baby in lavender knit inside rustic bowl',
      secondaryImageSrc: '/assets/aistudio/Screenshot_20261209_134549_Maps_b29c860d.jpg',
      secondaryImageAlt: 'Baby smiling in a cane cradle draped in mustard fabric',
    },
    {
      id: 'kids',
      slug: 'kids-photography',
      title: 'Kids Photography',
      category: 'Kids',
      subtitle: 'Playful presence, natural expressions',
      description:
        'From milestone birthdays to expressive studio themes, our kids sessions invite curiosity and authentic smiles in a relaxed studio space.',
      sessionFocus: [
        'Milestone & birthday portrait themes',
        'Natural movement & candid expression',
        'Classic studio lighting with vibrant clarity',
      ],
      imageSrc: '/assets/aistudio/Screenshot_20261209_135028_Maps_e1e4f686.jpg',
      imageAlt: 'Child portrait in flowing white veil at Photo Park Studio',
      secondaryImageSrc: '/assets/aistudio/Screenshot_20261209_134400_Maps_ca06eb19.jpg',
      secondaryImageAlt: 'Toddler girl in white tulle dress with floral headband',
    },
    {
      id: 'family',
      slug: 'family-photography',
      title: 'Family Photography',
      category: 'Family',
      subtitle: 'Portraits built to stay on your walls',
      description:
        'Thoughtfully composed portraits for parents, children, siblings, and extended generations—celebrating connection without stiff, overly posed framing.',
      sessionFocus: [
        'Parents, siblings & multi-generational groupings',
        'Balanced studio backdrops and clean tonal palettes',
        'Print-ready framing for home display',
      ],
      imageSrc: '/assets/aistudio/Screenshot_20261209_134752_Maps_616b819a.jpg',
      imageAlt: 'Family of three seated portrait against floral arch backdrop',
      secondaryImageSrc: '/assets/aistudio/Screenshot_20261209_135120_Maps_9422f952.jpg',
      secondaryImageAlt: 'Brother and sister hugging in coordinated white sweaters',
    },
    {
      id: 'wedding-events',
      slug: 'wedding-event-photography',
      title: 'Wedding & Event Photography',
      category: 'Wedding & Events',
      subtitle: 'Couples, cultural grace & celebrations',
      description:
        'Refined visual storytelling for pre-wedding couple portraits, traditional attire sessions, classical dance milestones, and cherished family gatherings.',
      sessionFocus: [
        'Couple & pre-wedding editorial portraits',
        'Traditional attire & cultural stage portraiture',
        'Celebration & ceremony coverage on inquiry',
      ],
      imageSrc: '/assets/aistudio/Screenshot_20261209_134715_Maps_1f8103f7.jpg',
      imageAlt: 'Couple portrait amidst falling rose petals',
      secondaryImageSrc: '/assets/aistudio/Screenshot_20261209_134616_Maps_48e299a4.jpg',
      secondaryImageAlt: 'Traditional studio portrait in embroidered teal lehenga',
    },
    {
      id: 'commercial',
      slug: 'commercial-photography',
      title: 'Commercial Photography',
      category: 'Commercial',
      subtitle: 'Products, craft & executive portraiture',
      description:
        'Clean, high-detail photography for jewellery, artisanal products, brand lookbooks, and professional executive portraits tailored to your visual identity.',
      sessionFocus: [
        'Jewellery & fine product macro detail',
        'Executive & creative founder portraits',
        'Consistent lighting for brand catalogs',
      ],
      imageSrc: '/assets/aistudio/Screenshot_20261209_135007_Maps_03574299.jpg',
      imageAlt: 'Fine pearl and gemstone necklace photographed in studio',
      secondaryImageSrc: '/assets/aistudio/Screenshot_20261209_134732_Maps_3ca10dff.jpg',
      secondaryImageAlt: 'Executive portrait in tailored grey blazer',
    },
  ] as StudioService[],
  portfolioItems: [
    {
      id: 'nb-lavender-bowl',
      title: 'Peaceful Slumber in Lavender Knit',
      category: 'Newborn',
      src: '/assets/aistudio/Screenshot_20261209_134251_Maps_8ab9d9df.jpg',
      alt: 'Sleeping newborn baby in lavender knit cap and onesie nestled in rustic bowl',
      aspect: 'landscape',
      focalPosition: '50% 42%',
      featured: true,
    },
    {
      id: 'mat-crimson-arch',
      title: 'Crimson Gown by the Arch Window',
      category: 'Maternity',
      src: '/assets/aistudio/Screenshot_20261209_134516_Maps_e3e91591.jpg',
      alt: 'Expectant mother in flowing red maternity gown before arched studio window',
      aspect: 'portrait',
      focalPosition: '50% 20%',
      featured: true,
    },
    {
      id: 'kids-white-veil',
      title: 'Whispering Veil Portrait',
      category: 'Kids',
      src: '/assets/aistudio/Screenshot_20261209_135028_Maps_e1e4f686.jpg',
      alt: 'Young girl smiling under a flowing white tulle veil in studio light',
      aspect: 'landscape',
      focalPosition: '50% 22%',
      featured: true,
    },
    {
      id: 'fam-floral-arch',
      title: 'Family Together Beneath the Arch',
      category: 'Family',
      src: '/assets/aistudio/Screenshot_20261209_134752_Maps_616b819a.jpg',
      alt: 'Parents and young daughter seated together against floral studio arch',
      aspect: 'portrait',
      focalPosition: '50% 24%',
      featured: true,
    },
    {
      id: 'wed-rose-petals',
      title: 'Promenade Amid Rose Petals',
      category: 'Wedding & Events',
      src: '/assets/aistudio/Screenshot_20261209_134715_Maps_1f8103f7.jpg',
      alt: 'Couple walking hand in hand beneath falling red rose petals',
      aspect: 'portrait',
      focalPosition: '50% 18%',
      featured: true,
    },
    {
      id: 'com-pearl-necklace',
      title: 'Heirloom Pearl & Gemstone Study',
      category: 'Commercial',
      src: '/assets/aistudio/Screenshot_20261209_135007_Maps_03574299.jpg',
      alt: 'Close-up commercial studio photograph of layered pearl and pink stone necklace',
      aspect: 'wide',
      focalPosition: '50% 50%',
      featured: true,
    },
    {
      id: 'nb-mustard-cradle',
      title: 'Morning Smile in Cane Cradle',
      category: 'Newborn',
      src: '/assets/aistudio/Screenshot_20261209_134549_Maps_b29c860d.jpg',
      alt: 'Baby with white bow headband smiling from a cane cradle with floral accents',
      aspect: 'landscape',
      focalPosition: '50% 25%',
    },
    {
      id: 'nb-black-drape',
      title: 'Little Eyes in Studio Contrast',
      category: 'Newborn',
      src: '/assets/aistudio/Screenshot_20261209_134257_Maps_4008c9da.jpg',
      alt: 'Infant resting on textured black drape in front of floral arch backdrop',
      aspect: 'landscape',
      focalPosition: '50% 38%',
    },
    {
      id: 'mat-lavender-floral',
      title: 'Lavender Tulle & Botanical Crown',
      category: 'Maternity',
      src: '/assets/aistudio/Screenshot_20261209_134338_Maps_e3c465c8.jpg',
      alt: 'Expectant mother in lavender tulle gown wearing a floral crown',
      aspect: 'portrait',
      focalPosition: '50% 20%',
    },
    {
      id: 'mat-hands-embrace',
      title: 'Gentle Hands, Shared Anticipation',
      category: 'Maternity',
      src: '/assets/aistudio/Screenshot_20261209_135142_Maps_26ce08aa.jpg',
      alt: 'Close-up maternity frame of parents cradling baby bump in bright tulle',
      aspect: 'portrait',
      focalPosition: '50% 45%',
    },
    {
      id: 'kids-floral-crown',
      title: 'Little Grace in White Tulle',
      category: 'Kids',
      src: '/assets/aistudio/Screenshot_20261209_134400_Maps_ca06eb19.jpg',
      alt: 'Toddler girl in white tulle dress and rose crown beside studio florals',
      aspect: 'portrait',
      focalPosition: '50% 22%',
    },
    {
      id: 'kids-tricolor-pride',
      title: 'Young Spirit with the Tricolor',
      category: 'Kids',
      src: '/assets/aistudio/Screenshot_20261209_134543_Maps_6cd01798.jpg',
      alt: 'Young girl holding the Indian national flag in a clean high-key studio portrait',
      aspect: 'portrait',
      focalPosition: '50% 20%',
    },
    {
      id: 'fam-sibling-bond',
      title: 'Siblings in Pure White',
      category: 'Family',
      src: '/assets/aistudio/Screenshot_20261209_135120_Maps_9422f952.jpg',
      alt: 'Brother carrying little sister in coordinated white knitwear against white backdrop',
      aspect: 'landscape',
      focalPosition: '50% 22%',
    },
    {
      id: 'wed-teal-lehenga',
      title: 'Teal Embroidery Over-the-Shoulder',
      category: 'Wedding & Events',
      src: '/assets/aistudio/Screenshot_20261209_134616_Maps_48e299a4.jpg',
      alt: 'Bridal festive studio portrait in embroidered teal lehenga',
      aspect: 'portrait',
      focalPosition: '50% 18%',
    },
    {
      id: 'wed-classical-mudra',
      title: 'Classical Grace in Green & Gold',
      category: 'Wedding & Events',
      src: '/assets/aistudio/Screenshot_20261209_135205_Maps_bde7d958.jpg',
      alt: 'Classical Bharatanatyam dancer framing mudra against cobalt blue backdrop',
      aspect: 'landscape',
      focalPosition: '50% 25%',
    },
    {
      id: 'wed-monochrome-saree',
      title: 'Monochrome Heritage Portrait',
      category: 'Wedding & Events',
      src: '/assets/aistudio/Screenshot_20261209_135243_Maps_4e886b3b.jpg',
      alt: 'Black-and-white studio portrait of smiling woman in traditional saree and jewellery',
      aspect: 'portrait',
      focalPosition: '50% 18%',
    },
    {
      id: 'wed-golden-portrait',
      title: 'Festive Radiance in Green & Crimson',
      category: 'Wedding & Events',
      src: '/assets/aistudio/Screenshot_20261209_134408_Maps_ab097a85.jpg',
      alt: 'Traditional portrait of woman wearing maang tikka and embroidered lehenga',
      aspect: 'portrait',
      focalPosition: '50% 22%',
    },
    {
      id: 'wed-classical-profile',
      title: 'Bharatanatyam Expression Study',
      category: 'Wedding & Events',
      src: '/assets/aistudio/Screenshot_20261209_134622_Maps_d455797d.jpg',
      alt: 'High-key portrait of classical dancer in traditional silk costume and temple jewellery',
      aspect: 'landscape',
      focalPosition: '50% 22%',
    },
    {
      id: 'wed-dance-motion',
      title: 'Double-Exposure Classical Movement',
      category: 'Wedding & Events',
      src: '/assets/aistudio/Screenshot_20261209_135104_Maps_576e15c2.jpg',
      alt: 'Artistic double-exposure photograph of classical dancer arm positions',
      aspect: 'landscape',
      focalPosition: '50% 28%',
    },
    {
      id: 'com-executive-portrait',
      title: 'Tailored Studio Portrait',
      category: 'Commercial',
      src: '/assets/aistudio/Screenshot_20261209_134732_Maps_3ca10dff.jpg',
      alt: 'Clean executive studio portrait of a gentleman in a charcoal blazer',
      aspect: 'portrait',
      focalPosition: '50% 18%',
    },
    {
      id: 'com-botanical-dew',
      title: 'Macro Light & Dew Study',
      category: 'Commercial',
      src: '/assets/aistudio/Screenshot_20261209_134847_Maps_ce9bbd29.jpg',
      alt: 'Macro study of water droplets resting on a green botanical leaf',
      aspect: 'portrait',
      focalPosition: '50% 50%',
    },
  ] as PortfolioItem[],
  about: {
    storyEyebrow: 'Our Philosophy',
    storyHeadline: 'Photography is how fleeting seasons become family heirlooms.',
    storyParagraphs: [
      'A photograph holds a quiet power: decades after a newborn has grown, or a celebration has passed, a single frame can return you to the exact warmth of that day. At Photo Park Studio in Samarth Nagar, Chhatrapati Sambhajinagar, our craft begins with patience—creating a space where families feel completely at ease before the shutter ever clicks.',
      'Whether composing the gentle curve of a maternity silhouette, waiting for a sleeping newborn to settle peacefully, or lighting intricate bridal jewellery and commercial pieces, we believe timeless images are built from restraint, honest emotion, and attentive care.',
    ],
    heritageTitle: 'Crafted with Patience in Chhatrapati Sambhajinagar',
    heritageBody:
      'Located in the quiet residential heart of Samarth Nagar, our creative floor brings together curated backdrops, soft natural-feeling studio illumination, and a calm private environment tailored for expectant mothers, infants, and families.',
    sessionApproach: [
      {
        label: 'Private Session Pacing',
        detail: 'Dedicated studio time with unhurried breaks for feeding, soothing, and wardrobe transitions.',
      },
      {
        label: 'Personal Consultation',
        detail: 'Direct guidance on tonal wardrobe coordination, props, and family portrait framing.',
      },
    ],
    creativeTeamNote:
      'From pre-session styling and lighting setup to natural retouching and print-ready delivery, every stage of your portrait experience is handled in-house at our Samarth Nagar studio.',
  },
  // Populate only with genuine, verified client reviews.
  testimonials: [] as VerifiedReview[],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || studioConfig.contact.whatsappDefaultMessage);
  return `https://wa.me/${studioConfig.contact.whatsappDigits}?text=${text}`;
}
