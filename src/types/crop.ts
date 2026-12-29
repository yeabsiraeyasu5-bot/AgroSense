export type LanguageCode = 'en' | 'am' | 'om';

export type InputFieldKey =
  | 'N'
  | 'P'
  | 'K'
  | 'temperature'
  | 'humidity'
  | 'ph'
  | 'rainfall';

/**
 * Exact JSON payload expected by the existing Flask POST /predict endpoint.
 */
export interface PredictionInput {
  N: number;
  P: number;
  K: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
}

/**
 * String-backed form values so controlled numeric inputs handle empty fields
 * and partial decimals (e.g. "6.") cleanly before validation.
 */
export type PredictionFormValues = Record<InputFieldKey, string>;

export type FormValidationErrors = Partial<Record<InputFieldKey, string>>;

/**
 * Single ranked recommendation returned by the Flask API.
 * Note: `probability` is the Random Forest model score, not a guaranteed
 * real-world probability of farming success.
 */
export interface PredictionItem {
  crop: string;
  probability: number;
}

export interface PredictionResponse {
  status: 'success';
  recommendations: PredictionItem[];
}

/**
 * Row schema for the planned Supabase `crop_information` table.
 * All fields other than `id` and `crop_name` may be null if not yet populated.
 */
export interface CropInformation {
  id: string | number;
  crop_name: string;

  display_name: string | null;
  display_name_am: string | null;
  display_name_om: string | null;

  description: string | null;
  description_am: string | null;
  description_om: string | null;

  ph_range: string | null;
  ph_range_am: string | null;
  ph_range_om: string | null;

  temperature_range: string | null;
  temperature_range_am: string | null;
  temperature_range_om: string | null;

  water_requirements: string | null;
  water_requirements_am: string | null;
  water_requirements_om: string | null;

  soil_information: string | null;
  soil_information_am: string | null;
  soil_information_om: string | null;

  growing_tips: string | null;
  growing_tips_am: string | null;
  growing_tips_om: string | null;

  image_path: string | null;
}

export type CropLookupStatus =
  | 'loaded'
  | 'not_found'
  | 'supabase_not_configured'
  | 'error';

export interface EnrichedRecommendation {
  rank: number;
  crop: string;
  modelScore: number;
  cropInfo: CropInformation | null;
  imageUrl: string | null;
  lookupStatus: CropLookupStatus;
}

export type PredictionErrorCode =
  | 'API_NOT_CONFIGURED'
  | 'TIMEOUT'
  | 'NETWORK_ERROR'
  | 'HTTP_ERROR'
  | 'INVALID_RESPONSE';

export interface PredictionError {
  code: PredictionErrorCode;
  statusCode?: number;
  details?: string;
}
