import {ArrowRight} from 'lucide-react';
import type {TranslationSchema} from '../i18n/types';

interface HowItWorksSectionProps {
  t: TranslationSchema;
}

export function HowItWorksSection({t}: HowItWorksSectionProps) {
  const flowNodes = [
    {label: '7 Field Inputs', detail: 'N, P, K, Temp, Humidity, pH, Rainfall'},
    {label: 'Flask REST API', detail: 'POST /predict (JSON)'},
    {label: 'Random Forest', detail: '22 Crop Categories'},
    {label: 'Supabase DB', detail: 'crop_information + Storage'},
    {label: 'Ranked Results', detail: 'Model Score + Reference'},
  ];

  return (
    <section id="how-it-works" className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#174C35] sm:text-4xl text-balance">
            {t.howItWorks.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3B5548]">
            {t.howItWorks.sectionSubtitle}
          </p>
        </div>

        {/* Visual Architecture Flow Strip */}
        <div className="mt-10 rounded-2xl border border-[#174C35]/12 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#4C6559]">
            {t.howItWorks.diagramHeading}
          </p>
          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-2">
            {flowNodes.map((node, index) => (
              <div
                key={node.label}
                className="flex flex-1 flex-col lg:flex-row lg:items-center lg:gap-2"
              >
                <div className="flex-1 rounded-xl border border-[#174C35]/12 bg-[#FAFCF8] px-4 py-4">
                  <p className="font-display text-sm font-semibold text-[#174C35]">
                    {node.label}
                  </p>
                  <p className="mt-1 font-mono text-[11px] leading-snug text-[#4C6559]">
                    {node.detail}
                  </p>
                </div>
                {index < flowNodes.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="mx-auto h-4 w-4 rotate-90 text-[#174C35]/40 lg:mx-0 lg:rotate-0 shrink-0"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Six Numbered Steps */}
        <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.howItWorks.steps.map((step) => (
            <li
              key={step.number}
              className="border-t border-[#174C35]/15 pt-5"
            >
              <span className="font-mono text-sm font-medium text-[#9A6A18] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#174C35]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3B5548]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Design Rationale Note */}
        <div className="mt-12 rounded-2xl border border-[#174C35]/10 bg-[#E8F1E9]/60 p-6 sm:p-8">
          <h3 className="font-display text-lg font-semibold text-[#174C35]">
            {t.howItWorks.architectureNoteTitle}
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#2C473A]">
            {t.howItWorks.architectureNoteBody}
          </p>
        </div>
                {/* Prediction Score Explanation */}
        <div className="mt-10 rounded-2xl border border-[#174C35]/10 bg-white p-6 sm:p-8">
          <div className="max-w-3xl">
            <h3 className="font-display text-xl font-semibold text-[#174C35]">
              {t.howItWorks.scoreExplanation.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3B5548]">
              {t.howItWorks.scoreExplanation.subtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#174C35]/10 bg-[#FAFCF8] p-5">
              <h4 className="font-display text-base font-semibold text-[#174C35]">
                {t.howItWorks.scoreExplanation.highTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#3B5548]">
                {t.howItWorks.scoreExplanation.highDescription}
              </p>
            </div>

            <div className="rounded-xl border border-[#174C35]/10 bg-[#FAFCF8] p-5">
              <h4 className="font-display text-base font-semibold text-[#174C35]">
                {t.howItWorks.scoreExplanation.mediumTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#3B5548]">
                {t.howItWorks.scoreExplanation.mediumDescription}
              </p>
            </div>

            <div className="rounded-xl border border-[#174C35]/10 bg-[#FAFCF8] p-5">
              <h4 className="font-display text-base font-semibold text-[#174C35]">
                {t.howItWorks.scoreExplanation.lowTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#3B5548]">
                {t.howItWorks.scoreExplanation.lowDescription}
              </p>
            </div>
          </div>

          <p className="mt-6 border-t border-[#174C35]/10 pt-4 text-xs leading-relaxed text-[#4C6559]">
            {t.howItWorks.scoreExplanation.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
