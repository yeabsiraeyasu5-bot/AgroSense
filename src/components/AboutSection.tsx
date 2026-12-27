import {APP_ASSETS} from '../config/constants';
import type {TranslationSchema} from '../i18n/types';

interface AboutSectionProps {
  t: TranslationSchema;
}

export function AboutSection({t}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-[#174C35]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#174C35] sm:text-4xl text-balance">
            {t.about.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3B5548]">
            {t.about.sectionSubtitle}
          </p>
        </div>

        {/* Purpose & Objectives */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-xl font-semibold text-[#174C35]">
              {t.about.purposeHeading}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#3B5548]">
              {t.about.purposeBody}
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#174C35]">
              {t.about.objectivesHeading}
            </h3>
            <ul className="mt-4 divide-y divide-[#174C35]/10">
              {t.about.objectives.map((objective, idx) => (
                <li
                  key={objective}
                  className="flex items-baseline gap-4 py-3 text-sm leading-relaxed text-[#2C473A]"
                >
                  <span className="font-mono text-xs text-[#4C6559] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Random Forest Visual Split */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-[#174C35]/12 bg-[#FAFCF8]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#174C35]">
                {t.about.randomForestHeading}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#3B5548] sm:text-base">
                {t.about.randomForestBody}
              </p>
            </div>
            <div className="bg-[#DCE8DD] lg:col-span-6">
              <img
                src={APP_ASSETS.cropFieldOverview}
                alt={t.about.imageAlt}
                referrerPolicy="no-referrer"
                className="h-64 w-full object-cover sm:h-80 lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Limitations & Disclaimer */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#174C35]">
              {t.about.limitationsHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#3B5548]">
              {t.about.limitations.map((limitation) => (
                <li key={limitation} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#174C35]/45 shrink-0"
                  />
                  <span>{limitation}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#D9A441]/40 bg-[#FDF7EB] p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-[#4A320A]">
              {t.about.disclaimerHeading}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5F4110]">
              {t.about.disclaimerBody}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
