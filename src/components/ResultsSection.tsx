import {AlertCircle, ArrowUp, RefreshCw, Sprout} from 'lucide-react';
import type {TranslationSchema} from '../i18n/types';
import type {
  EnrichedRecommendation,
  PredictionError,
  PredictionInput,
  LanguageCode,
} from '../types/crop';
import {CropImage} from './CropImage';

interface ResultsSectionProps {
  t: TranslationSchema;
  language: LanguageCode;
  status: 'idle' | 'loading' | 'success' | 'error';
  recommendations: EnrichedRecommendation[];
  submittedInput: PredictionInput | null;
  error: PredictionError | null;
  onRetry: () => void;
  onGoToForm: () => void;
}

function formatScore(score: number): string {
  if (!Number.isFinite(score)) {
    return '0.0';
  }
  return score.toFixed(1);
}

function formatCropHeading(cropName: string, displayName?: string | null): string {
  if (displayName && displayName.trim().length > 0) {
    return displayName.trim();
  }
  return cropName
    .trim()
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function getErrorMessage(t: TranslationSchema, error: PredictionError | null): string {
  if (!error) {
    return t.results.errors.network;
  }
  switch (error.code) {
    case 'API_NOT_CONFIGURED':
      return t.results.errors.apiNotConfigured;
    case 'TIMEOUT':
      return t.results.errors.timeout;
    case 'HTTP_ERROR': {
      const statusText = error.statusCode ? ` (HTTP ${error.statusCode})` : '';
      return `${t.results.errors.http}${statusText}${error.details ? ` — ${error.details}` : ''}`;
    }
    case 'INVALID_RESPONSE':
      return t.results.errors.invalidResponse;
    case 'NETWORK_ERROR':
    default:
      return t.results.errors.network;
  }
}

export function ResultsSection({
  t,
  language,
  status,
  recommendations,
  submittedInput,
  error,
  onRetry,
  onGoToForm,
}: ResultsSectionProps) {
   const getLocalizedCropName = (item: EnrichedRecommendation) => {
  const info = item.cropInfo;

  const displayName =
    language === 'am'
      ? info?.display_name_am ?? info?.display_name
      : language === 'om'
        ? info?.display_name_om ?? info?.display_name
        : info?.display_name;

  return formatCropHeading(item.crop, displayName);
};
  const renderCropInfoNotice = (item: EnrichedRecommendation) => {
    if (item.lookupStatus === 'supabase_not_configured') {
      return (
        <p className="text-xs leading-relaxed text-[#4C6559]">
          {t.results.placeholders.supabaseNotConnected}
        </p>
      );
    }
    if (item.lookupStatus === 'error') {
      return (
        <p className="text-xs leading-relaxed text-[#6B4A14]">
          {t.results.placeholders.supabaseError}
        </p>
      );
    }
    if (item.lookupStatus === 'not_found') {
      return (
        <p className="text-xs leading-relaxed text-[#4C6559]">
          {t.results.placeholders.recordMissing}
        </p>
      );
    }
    return null;
  };

  const renderInfoRows = (item: EnrichedRecommendation) => {
    const info = item.cropInfo;
    const notice = renderCropInfoNotice(item);

        const rows: {label: string; value: string | null | undefined}[] = [
      {
        label: t.results.fields.description,
        value:
          language === 'am'
            ? info?.description_am ?? info?.description
            : language === 'om'
              ? info?.description_om ?? info?.description
              : info?.description,
      },
      {
        label: t.results.fields.phRange,
        value:
          language === 'am'
            ? info?.ph_range_am ?? info?.ph_range
            : language === 'om'
              ? info?.ph_range_om ?? info?.ph_range
              : info?.ph_range,
      },
      {
        label: t.results.fields.temperatureRange,
        value:
          language === 'am'
            ? info?.temperature_range_am ?? info?.temperature_range
            : language === 'om'
              ? info?.temperature_range_om ?? info?.temperature_range
              : info?.temperature_range,
      },
      {
        label: t.results.fields.waterRequirements,
        value:
          language === 'am'
            ? info?.water_requirements_am ?? info?.water_requirements
            : language === 'om'
              ? info?.water_requirements_om ?? info?.water_requirements
              : info?.water_requirements,
      },
      {
        label: t.results.fields.soilInformation,
        value:
          language === 'am'
            ? info?.soil_information_am ?? info?.soil_information
            : language === 'om'
              ? info?.soil_information_om ?? info?.soil_information
              : info?.soil_information,
      },
      {
        label: t.results.fields.growingTips,
        value:
          language === 'am'
            ? info?.growing_tips_am ?? info?.growing_tips
            : language === 'om'
              ? info?.growing_tips_om ?? info?.growing_tips
              : info?.growing_tips,
      },
    ];

    const populatedRows = rows.filter(
      (row): row is {label: string; value: string} =>
        typeof row.value === 'string' && row.value.trim().length > 0
    );

    if (notice && !info) {
      return (
        <div className="mt-4 border-t border-[#174C35]/10 pt-4">
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="text-xs font-semibold text-[#174C35]">
              {t.results.cropInfoHeading}
            </h4>
            <span className="text-[11px] text-[#5B7065]">
              {t.results.cropInfoDisclaimer}
            </span>
          </div>
          <div className="mt-3">{notice}</div>
        </div>
      );
    }

    if (populatedRows.length === 0) {
      return null;
    }

    return (
      <div className="mt-5 border-t border-[#174C35]/10 pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h4 className="text-xs font-semibold text-[#174C35]">
            {t.results.cropInfoHeading}
          </h4>
          <span className="text-[11px] text-[#5B7065]">
            {t.results.cropInfoDisclaimer}
          </span>
        </div>

        <dl className="mt-3 divide-y divide-[#174C35]/8 text-sm">
          {populatedRows.map((row) => (
            <div
              key={row.label}
              className="py-2.5 grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-3"
            >
              <dt className="text-xs font-medium text-[#4C6559] sm:col-span-4">
                {row.label}
              </dt>
              <dd className="text-xs leading-relaxed text-[#1F382D] sm:col-span-8">
                {row.value.trim()}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  };

  const renderSubmittedSummary = () => {
    if (!submittedInput) {
      return null;
    }

    const pairs: [string, string][] = [
      ['N', `${submittedInput.N}`],
      ['P', `${submittedInput.P}`],
      ['K', `${submittedInput.K}`],
      ['Temp', `${submittedInput.temperature}°C`],
      ['Humidity', `${submittedInput.humidity}%`],
      ['pH', `${submittedInput.ph}`],
      ['Rainfall', `${submittedInput.rainfall} mm`],
    ];

    return (
      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-[#174C35]/10 py-3 text-xs text-[#3B5548]">
        <span className="font-semibold text-[#174C35]">
          {t.results.submittedSummaryLabel}
        </span>
        {pairs.map(([label, val], idx) => (
          <span key={label} className="inline-flex items-center gap-3">
            {idx > 0 && (
              <span aria-hidden="true" className="text-[#174C35]/25">
                ·
              </span>
            )}
            <span className="font-mono tabular-nums">
              {label}: <strong className="font-medium text-[#174C35]">{val}</strong>
            </span>
          </span>
        ))}
      </div>
    );
  };

  const topRecommendation = recommendations[0] ?? null;
  const secondaryRecommendations = recommendations.slice(1);

  return (
    <section
      id="results"
      aria-live="polite"
      className="scroll-mt-16 border-t border-[#174C35]/10 bg-[#E8F1E9]/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#174C35] sm:text-4xl text-balance">
              {t.results.sectionTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3B5548]">
              {t.results.sectionSubtitle}
            </p>
          </div>

          {status === 'success' && (
            <button
              type="button"
              onClick={onGoToForm}
              className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-lg border border-[#174C35]/20 bg-white px-4 py-2 text-xs font-semibold text-[#174C35] transition-colors hover:bg-[#F2F7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C35] cursor-pointer whitespace-nowrap"
            >
              <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.results.editInputsButton}</span>
            </button>
          )}
        </div>

        {/* Empty State */}
        {status === 'idle' && (
          <div className="mt-10 rounded-2xl border border-[#174C35]/12 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F1E9] text-[#174C35]">
              <Sprout className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-[#174C35]">
              {t.results.emptyTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4C6559]">
              {t.results.emptyBody}
            </p>
            <button
              type="button"
              onClick={onGoToForm}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-[#174C35] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C35] cursor-pointer whitespace-nowrap"
            >
              {t.results.emptyAction}
            </button>
          </div>
        )}

        {/* Loading State */}
        {status === 'loading' && (
          <div className="mt-10 rounded-2xl border border-[#174C35]/12 bg-white p-8">
            <div className="max-w-md">
              <h3 className="font-display text-lg font-semibold text-[#174C35]">
                {t.results.loadingTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#4C6559]">{t.results.loadingBody}</p>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="h-64 rounded-xl bg-[#E8F1E9]/80" aria-hidden="true" />
              <div className="space-y-4" aria-hidden="true">
                <div className="h-7 w-1/2 rounded bg-[#E8F1E9]" />
                <div className="h-4 w-3/4 rounded bg-[#E8F1E9]/80" />
                <div className="h-3 w-full rounded bg-[#E8F1E9]/70" />
                <div className="h-3 w-5/6 rounded bg-[#E8F1E9]/70" />
                <div className="h-24 w-full rounded-xl bg-[#F2F7F2]" />
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {status === 'error' && (
          <div
            role="alert"
            className="mt-10 rounded-2xl border border-[#B42318]/25 bg-white p-8"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3.5 max-w-2xl">
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B42318]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#174C35]">
                    {t.results.errorTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4C6559]">
                    {getErrorMessage(t, error)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#174C35] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C35] cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.results.retryButton}</span>
                </button>
                <button
                  type="button"
                  onClick={onGoToForm}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-[#174C35]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#174C35] transition-colors hover:bg-[#F2F7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C35] cursor-pointer whitespace-nowrap"
                >
                  {t.results.editInputsButton}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Success Results */}
        {status === 'success' && topRecommendation && (
          <div className="mt-8">
            <p className="rounded-xl border border-[#D9A441]/40 bg-[#FDF7EB] px-4 py-3 text-xs leading-relaxed text-[#5A3F11]">
              {t.results.scoreNotice}
            </p>

            {renderSubmittedSummary()}

            {/* Top-Ranked Crop — Strongest Visual Emphasis */}
            <article className="mt-8 overflow-hidden rounded-2xl border border-[#174C35]/25 bg-white shadow-sm">
              <div className="h-1.5 w-full bg-[#174C35]" aria-hidden="true" />
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="bg-[#DCE8DD] lg:col-span-5">
                  <CropImage
                    src={topRecommendation.imageUrl}
                    alt={getLocalizedCropName(topRecommendation)}
                    
                    fallbackAlt={t.results.fallbackImageAlt}
                    cropLabel={topRecommendation.crop}
                    className="h-64 w-full sm:h-80 lg:h-full"
                  />
                </div>

                <div className="p-6 sm:p-8 lg:col-span-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#9A6A18]">
                        {t.results.rankLabel} 1 · {t.results.topRankLabel}
                      </p>
                      <h3 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#174C35]">
                           {getLocalizedCropName(topRecommendation)}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[#5B7065]">
                        {topRecommendation.crop}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-xs font-medium text-[#4C6559]">
                        {t.results.modelScoreLabel}
                      </p>
                      <p className="font-mono text-3xl font-medium tracking-tight text-[#174C35] tabular-nums">
                        {formatScore(topRecommendation.modelScore)}
                      </p>
                    </div>
                  </div>

                  {/* Relative Score Bar */}
                  <div className="mt-5">
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E8F1E9]">
                      <div
                        className="h-full rounded-full bg-[#174C35] transition-all duration-300"
                        style={{
                          width: `${Math.max(
                            0,
                            Math.min(100, topRecommendation.modelScore)
                          )}%`,
                        }}
                      />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#5B7065]">
                      {t.results.modelOutputsNote}
                    </p>
                  </div>

                  {renderInfoRows(topRecommendation)}
                </div>
              </div>
            </article>

            {/* Remaining Ranked Crops */}
            {secondaryRecommendations.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {secondaryRecommendations.map((item) => (
                  <article
                    key={`${item.rank}-${item.crop}`}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[#174C35]/12 bg-white"
                  >
                    <div className="h-48 w-full bg-[#DCE8DD]">
                      <CropImage
                        src={item.imageUrl}
                       alt={getLocalizedCropName(item)}
                        fallbackAlt={t.results.fallbackImageAlt}
                        cropLabel={item.crop}
                        className="h-full w-full"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-baseline justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium text-[#4C6559]">
                            {t.results.rankLabel} {item.rank} · {t.results.rankingHeading}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#174C35]">
                           {getLocalizedCropName(item)}
                          </h3>
                          <p className="mt-0.5 font-mono text-xs text-[#5B7065]">
                            {item.crop}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <p className="text-xs font-medium text-[#4C6559]">
                            {t.results.modelScoreLabel}
                          </p>
                          <p className="font-mono text-2xl font-medium text-[#174C35] tabular-nums">
                            {formatScore(item.modelScore)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#E8F1E9]">
                        <div
                          className="h-full rounded-full bg-[#A7C957] transition-all duration-300"
                          style={{
                            width: `${Math.max(0, Math.min(100, item.modelScore))}%`,
                          }}
                        />
                      </div>

                      <div className="mt-auto">{renderInfoRows(item)}</div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
