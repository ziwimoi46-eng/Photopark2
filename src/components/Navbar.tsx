import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';

export type AppRoute = '/' | '/gallery' | '/services' | '/about' | '/contact';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_LINKS: Array<{ label: string; route: AppRoute }> = [
  { label: 'Home', route: '/' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Services', route: '/services' },
  { label: 'About', route: '/about' },
  { label: 'Contact', route: '/contact' },
];

export function StudioApertureMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="3" y="6" width="26" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
      <path
        d="M11 6L13 3.5H19L21 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isOverlayHero = currentRoute === '/' && !isScrolled && !mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (route: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`${
        currentRoute === '/' ? 'fixed' : 'sticky'
      } top-0 left-0 right-0 z-40 w-full transition-colors duration-300 ${
        isOverlayHero
          ? 'bg-transparent text-[#F4F0E8] border-b border-[#F4F0E8]/15'
          : 'bg-[#F4F0E8]/95 backdrop-blur-md text-[#171717] border-b border-[#171717]/10'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${
            isOverlayHero ? 'text-[#FFFFFF]' : 'text-[#171717]'
          }`}
        >
          <StudioApertureMark className="w-5 h-5" />
          <span className="font-serif text-lg sm:text-xl font-medium tracking-tight">
            {studioConfig.businessName}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                data-active={isActive ? 'true' : 'false'}
                className={`editorial-link text-sm tracking-wide transition-colors whitespace-nowrap shrink-0 py-1 ${
                  isOverlayHero
                    ? isActive
                      ? 'text-[#FFFFFF] font-medium'
                      : 'text-[#F4F0E8]/85 hover:text-[#FFFFFF]'
                    : isActive
                    ? 'text-[#171717] font-medium'
                    : 'text-[#4A4640] hover:text-[#171717]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isOverlayHero
                ? 'bg-[#F4F0E8] text-[#171717] hover:bg-[#D8C9B5]'
                : 'bg-[#171717] text-[#F4F0E8] hover:bg-[#2E2B27]'
            }`}
          >
            Book a Shoot
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 transition-colors cursor-pointer ${
              isOverlayHero
                ? 'text-[#FFFFFF] hover:bg-[#FFFFFF]/10'
                : 'text-[#171717] hover:bg-[#D8C9B5]/40'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#171717]/10 bg-[#F4F0E8] text-[#171717] px-5 py-6"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={`py-3 px-2 text-base border-b border-[#171717]/8 transition-colors ${
                    isActive
                      ? 'font-serif font-medium text-[#171717]'
                      : 'text-[#4A4640] hover:text-[#171717]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className="w-full py-3.5 px-5 text-xs font-medium tracking-wider uppercase bg-[#171717] text-[#F4F0E8] text-center cursor-pointer"
            >
              Book a Photoshoot
            </button>
            <a
              href={studioConfig.contact.phoneHref}
              className="w-full py-3 px-5 text-xs font-medium tracking-wider uppercase border border-[#171717]/25 text-[#171717] text-center"
            >
              Call {studioConfig.contact.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
