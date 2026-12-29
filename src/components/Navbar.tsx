import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Language, SiteContent } from '../content/siteContent';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  content: SiteContent;
}

export function Navbar({ lang, onChangeLang, content }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#inicio', label: content.nav.valueProposition },
    { href: '#capacidades', label: content.nav.capabilities },
    { href: '#soluciones', label: content.nav.solutions },
    { href: '#ciclo', label: content.nav.cycle },
  ];

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-[#DCE7ED] bg-white/95 backdrop-blur-md'
          : 'border-b border-transparent bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8 lg:gap-8">
        {/* Zone 1: Two-tone brand wordmark */}
        <a
          href="#inicio"
          onClick={handleLinkClick}
          aria-label={content.brand}
          className="font-display inline-flex items-baseline gap-[0.26em] text-[22px] font-extrabold leading-none tracking-[0.025em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008B94]"
        >
          {(() => {
            const [first, ...rest] = content.brand.split(' ');
            return (
              <>
                <span className="text-[#067380]">{first}</span>
                {rest.length > 0 && (
                  <span className="text-[#0A2136]">{rest.join(' ')}</span>
                )}
              </>
            );
          })()}
        </a>

        {/* Zone 2: Primary navigation links (desktop) */}
        <nav
          aria-label={lang === 'nb' ? 'Hovedmeny' : lang === 'en' ? 'Primary' : 'Principal'}
          className="hidden items-center lg:flex lg:gap-5 xl:gap-7"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-[13px] font-medium text-[#23496D] transition-colors duration-150 hover:text-[#006E76] whitespace-nowrap shrink-0 xl:text-sm after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-[#008B94] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008B94]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Minimalist crawlable language links + contact action */}
        <div className="flex items-center gap-4 shrink-0">
          <div
            role="navigation"
            aria-label={
              lang === 'nb'
                ? 'Språkvelger'
                : lang === 'en'
                  ? 'Language selector'
                  : 'Selector de idioma'
            }
            className="flex items-center gap-1.5"
          >
            {(
              [
                { code: 'es', label: 'ES', href: '/' },
                { code: 'en', label: 'EN', href: '/en/' },
                { code: 'nb', label: 'NO', href: '/no/' },
              ] as const
            ).map((item, index) => {
              const active = lang === item.code;
              return (
                <div key={item.code} className="flex items-center gap-1.5">
                  {index > 0 && (
                    <span className="select-none text-xs text-[#C4D5E0]" aria-hidden="true">
                      /
                    </span>
                  )}
                  <a
                    href={item.href}
                    hrefLang={item.code}
                    lang={item.code}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => onChangeLang(item.code)}
                    className={`cursor-pointer py-1 text-xs tracking-[0.08em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B94] ${
                      active
                        ? 'font-bold text-[#0B2540]'
                        : 'font-medium text-[#7E94A8] hover:text-[#0B2540]'
                    }`}
                  >
                    {item.label}
                  </a>
                </div>
              );
            })}
          </div>

          <span className="hidden h-4 w-px bg-[#DCE7ED] lg:block" aria-hidden="true" />

          <a
            href="#contacto"
            className="hidden items-center justify-center rounded border border-[#0B2540]/20 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0B2540] transition-colors duration-150 hover:border-[#008B94] hover:text-[#006E76] whitespace-nowrap shrink-0 lg:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B94]"
          >
            {content.nav.contact}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? content.nav.menuClose : content.nav.menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#0B2540] transition-colors hover:bg-[#E8F6F8] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B94]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navegación móvil"
          className="border-t border-[#DCE7ED] bg-white px-5 pb-6 pt-3 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[#EAF2F6]">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center text-[15px] font-medium text-[#0B2540] transition-colors hover:text-[#006E76]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#contacto"
            onClick={handleLinkClick}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0B2540] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#006E76]"
          >
            {content.nav.contact}
          </a>
        </nav>
      )}
    </header>
  );
}
