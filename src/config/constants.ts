import type {InputFieldKey, PredictionFormValues} from '../types/crop';

/**
 * Generated static editorial visuals stored under src/assets/images/.
 */
export const APP_ASSETS = {
  heroFarmland: '/src/assets/images/hero_farmland_1798344383236.jpg',
  soilAnalysis: '/src/assets/images/soil_analysis_1798344383923.jpg',
  cropFieldOverview: '/src/assets/images/crop_field_overview_1798344384461.jpg',
  botanicalFallback: '/src/assets/images/botanical_crop_fallback_1798344384660.jpg',
} as const;

export interface InputFieldMeta {
  key: InputFieldKey;
  symbol: string;
  unit: string;
  step: string;
  placeholder: string;
  min?: number;
  max?: number;
  group: 'soil' | 'climate';
}

/**
 * Metadata for the seven agricultural inputs expected by the Random Forest model.
 * Only universal physical/chemical limits are enforced (non-negative nutrients/rainfall,
 * 0–100% relative humidity, 0–14 pH scale) rather than inventing undocumented crop bounds.
 */
export const AGRICULTURAL_INPUTS: readonly InputFieldMeta[] = [
  {
    key: 'N',
    symbol: 'N',
    unit: 'kg/ha · index',
    step: 'any',
    placeholder: 'e.g. 90',
    min: 0,
    group: 'soil',
  },
  {
    key: 'P',
    symbol: 'P',
    unit: 'kg/ha · index',
    step: 'any',
    placeholder: 'e.g. 42',
    min: 0,
    group: 'soil',
  },
  {
    key: 'K',
    symbol: 'K',
    unit: 'kg/ha · index',
    step: 'any',
    placeholder: 'e.g. 43',
    min: 0,
    group: 'soil',
  },
  {
    key: 'ph',
    symbol: 'pH',
    unit: '0–14 scale',
    step: '0.1',
    placeholder: 'e.g. 6.5',
    min: 0,
    max: 14,
    group: 'soil',
  },
  {
    key: 'temperature',
    symbol: '°C',
    unit: '°C',
    step: '0.1',
    placeholder: 'e.g. 20.88',
    group: 'climate',
  },
  {
    key: 'humidity',
    symbol: '%',
    unit: '% relative',
    step: '0.1',
    placeholder: 'e.g. 82.0',
    min: 0,
    max: 100,
    group: 'climate',
  },
  {
    key: 'rainfall',
    symbol: 'mm',
    unit: 'mm',
    step: '0.1',
    placeholder: 'e.g. 202.9',
    min: 0,
    group: 'climate',
  },
] as const;

export const INITIAL_FORM_VALUES: PredictionFormValues = {
  N: '',
  P: '',
  K: '',
  temperature: '',
  humidity: '',
  ph: '',
  rainfall: '',
};
