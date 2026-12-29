/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {type FormEvent, useCallback, useEffect, useRef, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {HowItWorksSection} from './components/HowItWorksSection';
import {Navbar, type SectionId} from './components/Navbar';
import {RecommendationForm} from './components/RecommendationForm';
import {ResultsSection} from './components/ResultsSection';
import {INITIAL_FORM_VALUES} from './config/constants';
import {getTranslations} from './i18n';
import {PredictionApiError, requestCropRecommendations} from './services/api';
import {
  fetchCropInformationBatch,
  getLookupStatusForCrop,
  resolveCropImageUrl,
} from './services/supabase';
import type {
  EnrichedRecommendation,
  FormValidationErrors,
  InputFieldKey,
  LanguageCode,
  PredictionError,
  PredictionFormValues,
  PredictionInput,
} from './types/crop';

const LANGUAGE_STORAGE_KEY = 'crop_rec_language';

function readInitialLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'am' || saved === 'om') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(readInitialLanguage);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [formValues, setFormValues] = useState<PredictionFormValues>(
    INITIAL_FORM_VALUES
  );
  const [formErrors, setFormErrors] = useState<FormValidationErrors>({});
  const [hasValidationSummary, setHasValidationSummary] = useState(false);

  const [resultStatus, setResultStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [recommendations, setRecommendations] = useState<EnrichedRecommendation[]>(
    []
  );
  const [submittedInput, setSubmittedInput] = useState<PredictionInput | null>(null);
  const [predictionError, setPredictionError] = useState<PredictionError | null>(
    null
  );

  const abortControllerRef = useRef<AbortController | null>(null);
  const t = getTranslations(language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.fullTitle;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors.
    }
  }, [language, t.fullTitle]);

  // Track visible section to keep header underline synced while scrolling.
  useEffect(() => {
    const sectionIds: SectionId[] = [
      'home',
      'recommend',
      'results',
      'how-it-works',
      'about',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Cancel any in-flight request if component unmounts.
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleNavigate = useCallback((sectionId: SectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleFieldChange = useCallback((key: InputFieldKey, value: string) => {
    setFormValues((prev) => ({...prev, [key]: value}));
    setFormErrors((prev) => {
      if (!prev[key]) {
        return prev;
      }
      const next = {...prev};
      delete next[key];
      if (Object.keys(next).length === 0) {
        setHasValidationSummary(false);
      }
      return next;
    });
  }, []);

  const validateInputs = useCallback((): {
    errors: FormValidationErrors;
    parsed: PredictionInput | null;
  } => {
    const errors: FormValidationErrors = {};
    const parsedNumbers = {} as Record<InputFieldKey, number>;
    const keys: InputFieldKey[] = [
      'N',
      'P',
      'K',
      'temperature',
      'humidity',
      'ph',
      'rainfall',
    ];

    for (const key of keys) {
      const raw = formValues[key].trim();
      if (raw === '') {
        errors[key] = t.form.validation.required;
        continue;
      }

      const num = Number(raw);
      if (!Number.isFinite(num)) {
        errors[key] = t.form.validation.invalidNumber;
        continue;
      }

      if ((key === 'N' || key === 'P' || key === 'K' || key === 'rainfall') && num < 0) {
        errors[key] = t.form.validation.nonNegative;
        continue;
      }

      if (key === 'humidity' && (num < 0 || num > 100)) {
        errors[key] = t.form.validation.rangeZeroToHundred;
        continue;
      }

      if (key === 'ph' && (num < 0 || num > 14)) {
        errors[key] = t.form.validation.rangePh;
        continue;
      }

      parsedNumbers[key] = num;
    }

    if (Object.keys(errors).length > 0) {
      return {errors, parsed: null};
    }

    return {
      errors: {},
      parsed: {
        N: parsedNumbers.N,
        P: parsedNumbers.P,
        K: parsedNumbers.K,
        temperature: parsedNumbers.temperature,
        humidity: parsedNumbers.humidity,
        ph: parsedNumbers.ph,
        rainfall: parsedNumbers.rainfall,
      },
    };
  }, [formValues, t.form.validation]);

  const executePrediction = useCallback(
    async (payload: PredictionInput) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setSubmittedInput(payload);
      setPredictionError(null);
      setResultStatus('loading');
      handleNavigate('results');

      try {
        // Step 1: Request ranked crop categories from the existing Flask API.
        const apiResponse = await requestCropRecommendations(
          payload,
          controller.signal
        );

        if (controller.signal.aborted) {
          return;
        }

        // Step 2: Fetch crop descriptions & image paths in one batched Supabase query.
        const cropNames = apiResponse.recommendations.map((item) => item.crop);
        const supabaseBatch = await fetchCropInformationBatch(cropNames);

        if (controller.signal.aborted) {
          return;
        }

        const enriched: EnrichedRecommendation[] = apiResponse.recommendations.map(
          (item, index) => {
            const lookup = getLookupStatusForCrop(supabaseBatch, item.crop);
            return {
              rank: index + 1,
              crop: item.crop,
              modelScore: item.probability,
              cropInfo: lookup.record,
              imageUrl: resolveCropImageUrl(lookup.record?.image_path),
              lookupStatus: lookup.status,
            };
          }
        );

        setRecommendations(enriched);
        setResultStatus('success');
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }

        if (err instanceof PredictionApiError) {
          setPredictionError(err.info);
        } else {
          setPredictionError({
            code: 'NETWORK_ERROR',
            details: err instanceof Error ? err.message : undefined,
          });
        }
        setRecommendations([]);
        setResultStatus('error');
      }
    },
    [handleNavigate]
  );

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const {errors, parsed} = validateInputs();

      if (!parsed) {
        setFormErrors(errors);
        setHasValidationSummary(true);
        return;
      }

      setFormErrors({});
      setHasValidationSummary(false);
      void executePrediction(parsed);
    },
    [validateInputs, executePrediction]
  );

  const handleReset = useCallback(() => {
    abortControllerRef.current?.abort();
    setFormValues(INITIAL_FORM_VALUES);
    setFormErrors({});
    setHasValidationSummary(false);
    setResultStatus('idle');
    setRecommendations([]);
    setSubmittedInput(null);
    setPredictionError(null);
  }, []);

  const handleRetry = useCallback(() => {
    if (submittedInput) {
      void executePrediction(submittedInput);
      return;
    }
    const {parsed} = validateInputs();
    if (parsed) {
      void executePrediction(parsed);
    } else {
      handleNavigate('recommend');
    }
  }, [submittedInput, executePrediction, validateInputs, handleNavigate]);

  return (
    <div className="min-h-screen bg-[#FAFCF8] text-[#1A2E25]">
      <Navbar
        t={t}
        language={language}
        activeSection={activeSection}
        onLanguageChange={setLanguage}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection t={t} onNavigate={handleNavigate} />

        <RecommendationForm
          t={t}
          values={formValues}
          errors={formErrors}
          isSubmitting={resultStatus === 'loading'}
          hasValidationSummary={hasValidationSummary}
          onChange={handleFieldChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />

        <ResultsSection
          t={t}
          language={language}
          status={resultStatus}
          recommendations={recommendations}
          submittedInput={submittedInput}
          error={predictionError}
          onRetry={handleRetry}
          onGoToForm={() => handleNavigate('recommend')}
        />

        <HowItWorksSection t={t} />
        <AboutSection t={t} />
      </main>

      <Footer t={t} onNavigate={handleNavigate} />
    </div>
  );
}
