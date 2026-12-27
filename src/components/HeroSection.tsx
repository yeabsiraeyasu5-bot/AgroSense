import {ArrowRight} from 'lucide-react';
import {AGRICULTURAL_INPUTS, APP_ASSETS} from '../config/constants';
import type {TranslationSchema} from '../i18n/types';
import type {SectionId} from './Navbar';

interface HeroSectionProps {
  t: TranslationSchema;
  onNavigate: (section: SectionId) => void;
}

export function HeroSection({t, onNavigate}: HeroSectionProps) {
  const soilInputs = AGRICULTURAL_INPUTS.filter((item) => item.group === 'soil');
  const climateInputs = AGRICULTURAL_INPUTS.filter((item) => item.group === 'climate');

  return (
    <section id="home" className="scroll-mt-16">
      {/* Full-width Editorial Hero */}
      <div className="relative overflow-hidden bg-[#174C35]">
        <img
          src={APP_ASSETS.heroFarmland}
          alt={t.hero.imageAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F3524]/92 via-[#174C35]/78 to-[#174C35]/38"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#A7C957] tracking-wide">
              {t.hero.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white text-balance">
              {t.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E8F1E9] sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('recommend')}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#A7C957] px-7 py-3 text-sm font-semibold text-[#103827] transition-all duration-200 hover:bg-[#b5d668] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer whitespace-nowrap"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('how-it-works')}
                className="inline-flex min-h-[48px] items-center rounded-xl border border-white/35 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer whitespace-nowrap"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Introduction + Seven Parameter Highlights */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#174C35] sm:text-3xl text-balance">
              {t.hero.introHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3B5548]">
              {t.hero.introBody}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border-b border-[#174C35]/12 pb-6">
              <h3 className="font-display text-xl font-semibold text-[#174C35]">
                {t.hero.paramsHeading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3B5548]">
                {t.hero.paramsSubtitle}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#174C35]/75">
                  {t.hero.soilGroupLabel}
                </p>
                <dl className="mt-3 divide-y divide-[#174C35]/10">
                  {soilInputs.map((item) => (
                    <div key={item.key} className="py-3">
                      <dt className="flex items-baseline justify-between gap-4">
                        <span className="font-medium text-[#174C35]">
                          {t.fields[item.key].label}
                        </span>
                        <span className="font-mono text-xs text-[#4C6559] tabular-nums shrink-0">
                          {item.unit}
                        </span>
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#4C6559]">
                        {t.fields[item.key].description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#174C35]/75">
                  {t.hero.climateGroupLabel}
                </p>
                <dl className="mt-3 divide-y divide-[#174C35]/10">
                  {climateInputs.map((item) => (
                    <div key={item.key} className="py-3">
                      <dt className="flex items-baseline justify-between gap-4">
                        <span className="font-medium text-[#174C35]">
                          {t.fields[item.key].label}
                        </span>
                        <span className="font-mono text-xs text-[#4C6559] tabular-nums shrink-0">
                          {item.unit}
                        </span>
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#4C6559]">
                        {t.fields[item.key].description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Machine-Learning Approach Overview */}
      <div className="border-y border-[#174C35]/10 bg-[#E8F1E9]/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="overflow-hidden rounded-2xl bg-[#DCE8DD] lg:col-span-5">
              <img
                src={APP_ASSETS.soilAnalysis}
                alt={t.hero.mlImageAlt}
                referrerPolicy="no-referrer"
                className="h-64 w-full object-cover sm:h-80 lg:h-full"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#174C35] sm:text-3xl text-balance">
                {t.hero.mlHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#2C473A]">
                {t.hero.mlBody}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#174C35]/12 pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#174C35]">
                    {t.hero.mlDetailOneTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3B5548]">
                    {t.hero.mlDetailOneBody}
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-[#174C35]">
                    {t.hero.mlDetailTwoTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3B5548]">
                    {t.hero.mlDetailTwoBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
