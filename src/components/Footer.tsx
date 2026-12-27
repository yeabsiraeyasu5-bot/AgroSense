import type {TranslationSchema} from '../i18n/types';
import type {SectionId} from './Navbar';

interface FooterProps {
  t: TranslationSchema;
  onNavigate: (section: SectionId) => void;
}

export function Footer({t, onNavigate}: FooterProps) {
  const navLinks: {id: SectionId; label: string}[] = [
    {id: 'home', label: t.nav.home},
    {id: 'recommend', label: t.nav.recommend},
    {id: 'results', label: t.nav.results},
    {id: 'how-it-works', label: t.nav.howItWorks},
    {id: 'about', label: t.nav.about},
  ];

  return (
    <footer className="border-t border-[#174C35]/12 bg-[#E8F1E9]/55 text-[#1F382D]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold tracking-tight text-[#174C35]">
              {t.brand}
            </p>
            <p className="mt-1 text-xs font-medium text-[#2C5E47]">
              {t.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#3B5548]">
              {t.footer.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-sm font-semibold text-[#174C35]">
              {t.footer.navigationHeading}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#3B5548]">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="transition-colors hover:text-[#174C35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C35] rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-display text-sm font-semibold text-[#174C35]">
              {t.footer.projectHeading}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#3B5548]">
              {t.footer.educationNote}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#4C6559]">
              {t.footer.disclaimerShort}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-[#174C35]/10 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#4C6559]">
          <p>{t.footer.copyright}</p>
          <p>Flask REST API · Random Forest · Supabase</p>
        </div>
      </div>
    </footer>
  );
}
