import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {AVAILABLE_LANGUAGES} from '../i18n';
import type {TranslationSchema} from '../i18n/types';
import type {LanguageCode} from '../types/crop';

export type SectionId = 'home' | 'recommend' | 'results' | 'how-it-works' | 'about';

interface NavbarProps {
  t: TranslationSchema;
  language: LanguageCode;
  activeSection: SectionId;
  onLanguageChange: (code: LanguageCode) => void;
  onNavigate: (section: SectionId) => void;
}

export function Navbar({
  t,
  language,
  activeSection,
  onLanguageChange,
  onNavigate,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {id: SectionId; label: string}[] = [
    {id: 'home', label: t.nav.home},
    {id: 'recommend', label: t.nav.recommend},
    {id: 'results', label: t.nav.results},
    {id: 'how-it-works', label: t.nav.howItWorks},
    {id: 'about', label: t.nav.about},
  ];

  const handleLinkClick = (id: SectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#174C35]/10 bg-[#FAFCF8]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        
   {/* Zone 1: Brand logo and wordmark */}
    <a
     href="#home"
      onClick={(e) => {
      e.preventDefault();
      handleLinkClick('home');
     }}
     className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-[#174C35] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174C35] rounded"
    >
     <img
     src="/agrosense-icon.png"
     alt=""
     aria-hidden="true"
     className="h-9 w-9 object-contain shrink-0"
   />
   <span>{t.brand}</span>
  </a>


        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#2C473A]"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174C35] rounded ${
                  isActive
                    ? 'text-[#174C35] font-semibold'
                    : 'text-[#3B5548] hover:text-[#174C35]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#174C35] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language selector & mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center">
            <label htmlFor="language-selector" className="sr-only">
              {t.nav.languageLabel}
            </label>
            <select
              id="language-selector"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              aria-label={t.nav.languageLabel}
              className="h-9 rounded-lg border border-[#174C35]/20 bg-white px-3 pr-7 text-xs font-medium text-[#174C35] transition-colors hover:border-[#174C35]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C35] cursor-pointer"
            >
              {AVAILABLE_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#174C35]/15 bg-white text-[#174C35] transition-colors hover:bg-[#E8F1E9] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C35]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile"
          className="border-t border-[#174C35]/10 bg-white px-4 py-3 md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E8F1E9] text-[#174C35] font-semibold'
                      : 'text-[#3B5548] hover:bg-[#F2F7F2] hover:text-[#174C35]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
