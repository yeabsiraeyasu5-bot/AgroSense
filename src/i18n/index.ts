import type {LanguageCode} from '../types/crop';
import {am} from './am';
import {en} from './en';
import {om} from './om';
import type {TranslationSchema} from './types';

export const TRANSLATIONS: Record<LanguageCode, TranslationSchema> = {
  en,
  am,
  om,
};

export const AVAILABLE_LANGUAGES: readonly {
  code: LanguageCode;
  nativeName: string;
  shortLabel: string;
}[] = [
  {code: 'en', nativeName: en.nativeName, shortLabel: en.shortLabel},
  {code: 'am', nativeName: am.nativeName, shortLabel: am.shortLabel},
  {code: 'om', nativeName: om.nativeName, shortLabel: om.shortLabel},
];

export function getTranslations(language: LanguageCode): TranslationSchema {
  return TRANSLATIONS[language] ?? TRANSLATIONS.en;
}
