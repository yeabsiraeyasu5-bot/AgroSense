import type {InputFieldKey, LanguageCode} from '../types/crop';

export interface FieldTranslation {
  label: string;
  description: string;
  placeholder: string;
}

export interface WorkflowStepTranslation {
  number: string;
  title: string;
  description: string;
}

export interface TranslationSchema {
  code: LanguageCode;
  nativeName: string;
  shortLabel: string;
  brand: string;
  fullTitle: string;
  tagline: string;
  nav: {
    home: string;
    recommend: string;
    results: string;
    howItWorks: string;
    about: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imageAlt: string;
    introHeading: string;
    introBody: string;
    paramsHeading: string;
    paramsSubtitle: string;
    soilGroupLabel: string;
    climateGroupLabel: string;
    mlHeading: string;
    mlBody: string;
    mlDetailOneTitle: string;
    mlDetailOneBody: string;
    mlDetailTwoTitle: string;
    mlDetailTwoBody: string;
    mlImageAlt: string;
  };
  fields: Record<InputFieldKey, FieldTranslation>;
  form: {
    sectionTitle: string;
    sectionSubtitle: string;
    unitNote: string;
    soilHeading: string;
    climateHeading: string;
    submitButton: string;
    submittingButton: string;
    resetButton: string;
    validation: {
      required: string;
      invalidNumber: string;
      nonNegative: string;
      rangeZeroToHundred: string;
      rangePh: string;
      summary: string;
    };
  };
  results: {
    sectionTitle: string;
    sectionSubtitle: string;
    emptyTitle: string;
    emptyBody: string;
    emptyAction: string;
    loadingTitle: string;
    loadingBody: string;
    errorTitle: string;
    retryButton: string;
    editInputsButton: string;
    errors: {
      apiNotConfigured: string;
      timeout: string;
      network: string;
      http: string;
      invalidResponse: string;
    };
    scoreNotice: string;
    rankingHeading: string;
    modelScoreLabel: string;
    topRankLabel: string;
    rankLabel: string;
    modelOutputsNote: string;
    cropInfoHeading: string;
    cropInfoDisclaimer: string;
    submittedSummaryLabel: string;
    fallbackImageAlt: string;
    fields: {
      description: string;
      phRange: string;
      temperatureRange: string;
      waterRequirements: string;
      soilInformation: string;
      growingTips: string;
    };
    placeholders: {
      notSupplied: string;
      recordMissing: string;
      supabaseNotConnected: string;
      supabaseError: string;
    };
  };
   howItWorks: {
    sectionTitle: string;
    sectionSubtitle: string;
    diagramHeading: string;
    steps: readonly WorkflowStepTranslation[];
    architectureNoteTitle: string;
    architectureNoteBody: string;
    scoreExplanation: {
      title: string;
      subtitle: string;
      highTitle: string;
      highDescription: string;
      mediumTitle: string;
      mediumDescription: string;
      lowTitle: string;
      lowDescription: string;
      disclaimer: string;
    };
  };
  about: {
    sectionTitle: string;
    sectionSubtitle: string;
    purposeHeading: string;
    purposeBody: string;
    objectivesHeading: string;
    objectives: readonly string[];
    randomForestHeading: string;
    randomForestBody: string;
    imageAlt: string;
    limitationsHeading: string;
    limitations: readonly string[];
    disclaimerHeading: string;
    disclaimerBody: string;
  };
  footer: {
    description: string;
    navigationHeading: string;
    projectHeading: string;
    educationNote: string;
    disclaimerShort: string;
    copyright: string;
  };
}
