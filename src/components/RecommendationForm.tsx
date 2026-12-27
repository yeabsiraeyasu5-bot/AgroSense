import {AlertCircle, Loader2, RotateCcw} from 'lucide-react';
import type {FormEvent} from 'react';
import {AGRICULTURAL_INPUTS, type InputFieldMeta} from '../config/constants';
import type {TranslationSchema} from '../i18n/types';
import type {
  FormValidationErrors,
  InputFieldKey,
  PredictionFormValues,
} from '../types/crop';

interface RecommendationFormProps {
  t: TranslationSchema;
  values: PredictionFormValues;
  errors: FormValidationErrors;
  isSubmitting: boolean;
  hasValidationSummary: boolean;
  onChange: (key: InputFieldKey, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
}

export function RecommendationForm({
  t,
  values,
  errors,
  isSubmitting,
  hasValidationSummary,
  onChange,
  onSubmit,
  onReset,
}: RecommendationFormProps) {
  const soilFields = AGRICULTURAL_INPUTS.filter((item) => item.group === 'soil');
  const climateFields = AGRICULTURAL_INPUTS.filter((item) => item.group === 'climate');

  const renderField = (field: InputFieldMeta) => {
    const fieldId = `crop-input-${field.key}`;
    const descId = `${fieldId}-desc`;
    const errId = `${fieldId}-err`;
    const errorMessage = errors[field.key];
    const translation = t.fields[field.key];

    return (
      <div key={field.key} className="flex flex-col">
        <div className="flex items-baseline justify-between gap-2">
          <label
            htmlFor={fieldId}
            className="text-sm font-semibold text-[#174C35]"
          >
            {translation.label}
          </label>
          <span className="font-mono text-xs text-[#4C6559] tabular-nums shrink-0">
            {field.unit}
          </span>
        </div>

        <input
          id={fieldId}
          name={field.key}
          type="number"
          inputMode="decimal"
          step={field.step}
          min={field.min}
          max={field.max}
          value={values[field.key]}
          placeholder={translation.placeholder}
          disabled={isSubmitting}
          aria-invalid={Boolean(errorMessage)}
          aria-describedby={errorMessage ? `${descId} ${errId}` : descId}
          onChange={(e) => onChange(field.key, e.target.value)}
          className={`mt-2 h-11 w-full rounded-xl border bg-white px-3.5 text-base font-medium text-[#174C35] placeholder:font-normal placeholder:text-[#6B7F75]/70 tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-0 disabled:cursor-not-allowed disabled:bg-[#F2F7F2] disabled:opacity-75 ${
            errorMessage
              ? 'border-[#B42318] focus-visible:outline-[#B42318]'
              : 'border-[#174C35]/20 hover:border-[#174C35]/40 focus-visible:border-[#174C35] focus-visible:outline-[#174C35]'
          }`}
        />

        <p id={descId} className="mt-1.5 text-xs leading-relaxed text-[#4C6559]">
          {translation.description}
        </p>

        {errorMessage && (
          <p
            id={errId}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </p>
        )}
      </div>
    );
  };

  return (
    <section id="recommend" className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#174C35] sm:text-4xl text-balance">
            {t.form.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3B5548]">
            {t.form.sectionSubtitle}
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="mt-8 rounded-2xl border border-[#174C35]/12 bg-white p-6 shadow-xs sm:p-8 lg:p-10"
        >
          <p className="border-b border-[#174C35]/10 pb-5 text-xs leading-relaxed text-[#4C6559]">
            {t.form.unitNote}
          </p>

          {hasValidationSummary && (
            <div
              role="alert"
              className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#B42318]/30 bg-[#FEF3F2] px-4 py-3 text-sm font-medium text-[#912018]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.form.validation.summary}</span>
            </div>
          )}

          {/* Soil Measurements Group */}
          <div className="mt-8">
            <h3 className="font-display text-base font-semibold text-[#174C35]">
              {t.form.soilHeading}
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {soilFields.map(renderField)}
            </div>
          </div>

          {/* Climate Measurements Group */}
          <div className="mt-10 border-t border-[#174C35]/10 pt-8">
            <h3 className="font-display text-base font-semibold text-[#174C35]">
              {t.form.climateHeading}
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-3">
              {climateFields.map(renderField)}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-10 flex flex-col-reverse gap-3 border-t border-[#174C35]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onReset}
              disabled={isSubmitting}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#174C35]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#174C35] transition-colors hover:bg-[#F2F7F2] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C35] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.form.resetButton}</span>
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#174C35] px-8 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#103827] disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C35] cursor-pointer whitespace-nowrap"
            >
              {isSubmitting && (
                <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
              )}
              <span>
                {isSubmitting ? t.form.submittingButton : t.form.submitButton}
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
