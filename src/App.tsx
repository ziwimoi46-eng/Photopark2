import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  studioConfig,
  type GalleryCategory,
  type PortfolioItem,
} from './config/studioConfig';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { Navbar, type AppRoute } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';

const ROUTE_META: Record<AppRoute, { title: string; description: string }> = {
  '/': {
    title: 'Photo Park Studio | Luxury Photography Studio in Chhatrapati Sambhajinagar',
    description:
      "Capturing life's most precious memories with care, creativity and timeless photography in Samarth Nagar, Chhatrapati Sambhajinagar.",
  },
  '/gallery': {
    title: 'Portfolio Gallery | Photo Park Studio',
    description:
      'Explore maternity, newborn, kids, family, wedding, and commercial photography portfolios by Photo Park Studio.',
  },
  '/services': {
    title: 'Photography Services | Photo Park Studio',
    description:
      'Maternity, newborn, kids, family, wedding & event, and commercial studio photography in Samarth Nagar, Chhatrapati Sambhajinagar.',
  },
  '/about': {
    title: 'About the Studio | Photo Park Studio',
    description:
      'Discover the story, philosophy, and creative approach behind Photo Park Studio in Chhatrapati Sambhajinagar.',
  },
  '/contact': {
    title: 'Contact & Booking | Photo Park Studio',
    description:
      'Request a photography session, view location directions in Samarth Nagar, or contact Photo Park Studio directly at +91 75071 93291.',
  },
};

function parseRouteFromLocation(): AppRoute {
  const path = window.location.pathname;
  if (path === '/gallery' || path === '/services' || path === '/about' || path === '/contact') {
    return path;
  }
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => parseRouteFromLocation());
  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>(() => {
    const param = new URLSearchParams(window.location.search).get('category') as GalleryCategory | null;
    if (param && studioConfig.galleryCategories.includes(param)) {
      return param;
    }
    return 'All';
  });
  const [preselectedService, setPreselectedService] = useState<string | undefined>(() => {
    return new URLSearchParams(window.location.search).get('service') || undefined;
  });

  const [lightboxState, setLightboxState] = useState<{
    items: PortfolioItem[];
    index: number | null;
  }>({
    items: studioConfig.portfolioItems,
    index: null,
  });

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(parseRouteFromLocation());
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('category') as GalleryCategory | null;
      if (cat && studioConfig.galleryCategories.includes(cat)) {
        setGalleryCategory(cat);
      } else if (parseRouteFromLocation() === '/gallery') {
        setGalleryCategory('All');
      }
      setPreselectedService(params.get('service') || undefined);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update SEO title and meta description per route
  useEffect(() => {
    const meta = ROUTE_META[currentRoute];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [currentRoute]);

  const navigate = (
    route: AppRoute,
    options?: { category?: GalleryCategory; service?: string }
  ) => {
    const params = new URLSearchParams();
    if (route === '/gallery' && options?.category && options.category !== 'All') {
      params.set('category', options.category);
      setGalleryCategory(options.category);
    } else if (route === '/gallery' && options?.category === 'All') {
      setGalleryCategory('All');
    }

    if (route === '/contact' && options?.service) {
      params.set('service', options.service);
      setPreselectedService(options.service);
    }

    const query = params.toString();
    const targetUrl = query ? `${route}?${query}` : route;
    window.history.pushState({}, '', targetUrl);
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: GalleryCategory) => {
    setGalleryCategory(category);
    const params = new URLSearchParams();
    if (category !== 'All') {
      params.set('category', category);
    }
    const query = params.toString();
    window.history.replaceState({}, '', query ? `/gallery?${query}` : '/gallery');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F4F0E8] text-[#171717]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#171717] focus:text-[#F4F0E8] focus:text-xs"
        >
          Skip to main content
        </a>

        <Navbar currentRoute={currentRoute} onNavigate={(route) => navigate(route)} />

        <main id="main-content" className="flex-1">
          {currentRoute === '/' && (
            <HomePage
              onNavigate={navigate}
              onOpenLightbox={(index) =>
                setLightboxState({ items: studioConfig.portfolioItems, index })
              }
            />
          )}

          {currentRoute === '/gallery' && (
            <GalleryPage
              activeCategory={galleryCategory}
              onSelectCategory={handleSelectCategory}
              onOpenLightbox={(items, index) => setLightboxState({ items, index })}
              onNavigate={(route) => navigate(route)}
            />
          )}

          {currentRoute === '/services' && <ServicesPage onNavigate={navigate} />}

          {currentRoute === '/about' && <AboutPage onNavigate={(route) => navigate(route)} />}

          {currentRoute === '/contact' && <ContactPage initialService={preselectedService} />}
        </main>

        <Footer onNavigate={(route) => navigate(route)} />

        <LightboxModal
          items={lightboxState.items}
          activeIndex={lightboxState.index}
          onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
          onSelectIndex={(index) => setLightboxState((prev) => ({ ...prev, index }))}
        />
      </div>
    </MotionConfig>
  );
}
