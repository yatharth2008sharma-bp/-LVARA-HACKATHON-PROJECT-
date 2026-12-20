import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { BrandCrest } from './BrandMark';

interface NavbarProps {
  bagCount: number;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#hero', label: 'HOME' },
  { href: '#collections', label: 'COLLECTIONS' },
  { href: '#high-jewellery', label: 'HIGH JEWELLERY' },
  { href: '#our-story', label: 'OUR STORY' },
  { href: '#craftsmanship', label: 'CRAFTSMANSHIP' },
];

export function Navbar({
  bagCount,
  wishlistCount,
  onOpenSearch,
  onOpenAccount,
  onOpenBag,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] border-b ${
          scrolled
            ? 'bg-pearl-white/95 backdrop-blur-md text-deep-plum border-lavender shadow-sm'
            : 'bg-transparent text-pearl-white border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-14 sm:h-20 lg:h-24 flex items-center justify-between gap-4 lg:gap-8">
          {/* LEFT: ÉLVARA Logo */}
          <a
            href="#hero"
            aria-label="ÉLVARA Home"
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 group focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-4 whitespace-nowrap"
          >
            <BrandCrest className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 transition-transform duration-300 group-hover:scale-105" />
            <span className="font-display text-headline-sm tracking-[0.14em] uppercase">
              ÉLVARA
            </span>
          </a>

          {/* CENTRE: Primary Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-10"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link-elvara font-label text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-champagne-gold focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* RIGHT: Utility Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search creations"
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-champagne-gold cursor-pointer ${
                scrolled ? 'hover:bg-soft-lavender' : 'hover:bg-pearl-white/15'
              }`}
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label={`Client salon account${wishlistCount > 0 ? ` (${wishlistCount} saved)` : ''}`}
              className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-champagne-gold cursor-pointer ${
                scrolled ? 'hover:bg-soft-lavender' : 'hover:bg-pearl-white/15'
              }`}
            >
              <User className="w-[19px] h-[19px]" strokeWidth={1.6} aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-champagne-gold text-deep-plum font-label text-[10px] font-semibold leading-4 text-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Shopping bag${bagCount > 0 ? ` (${bagCount} items)` : ''}`}
              className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-champagne-gold cursor-pointer ${
                scrolled ? 'hover:bg-soft-lavender' : 'hover:bg-pearl-white/15'
              }`}
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} aria-hidden="true" />
              {bagCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-royal-plum text-pearl-white border border-champagne-gold font-label text-[10px] font-semibold leading-[14px] text-center tabular-nums">
                  {bagCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-champagne-gold cursor-pointer ${
                scrolled ? 'hover:bg-soft-lavender' : 'hover:bg-pearl-white/15'
              }`}
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="absolute inset-0 bg-deep-plum/70 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs h-full bg-deep-plum text-pearl-white flex flex-col justify-between p-8 border-l border-royal-plum animate-slide-right">
            <div className="flex flex-col gap-10">
              <div className="flex items-center justify-between border-b border-royal-plum pb-6">
                <span className="flex items-center gap-3">
                  <BrandCrest className="w-9 h-9" />
                  <span className="font-display text-title-lg tracking-[0.14em] uppercase">
                    ÉLVARA
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-pearl-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="flex flex-col gap-6">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-display text-headline-sm tracking-wide text-pearl-white hover:text-champagne-gold transition-colors"
                  >
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display text-headline-sm tracking-wide text-lavender hover:text-champagne-gold transition-colors"
                >
                  Private Salon
                </a>
              </nav>
            </div>

            <div className="border-t border-royal-plum pt-6">
              <p className="font-label text-label-sm uppercase text-lavender">
                Where Elegance Becomes Eternal.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
