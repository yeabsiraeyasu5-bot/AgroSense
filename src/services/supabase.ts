import {createClient, type SupabaseClient} from '@supabase/supabase-js';
import {APP_CONFIG, isSupabaseConfigured} from '../config/env';
import type {CropInformation, CropLookupStatus} from '../types/crop';

let cachedClient: SupabaseClient | null = null;

/**
 * Lazily initializes the browser Supabase client using the public anon key.
 * Returns null if Supabase credentials have not been configured.
 */
function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) {
    return null;
  }
  if (!cachedClient) {
    cachedClient = createClient(APP_CONFIG.supabaseUrl, APP_CONFIG.supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return cachedClient;
}

const CROP_TABLE_NAME = 'crop_information';

const CROP_SELECT_COLUMNS = [
  'id',
  'crop_name',

  'display_name',
  'display_name_am',
  'display_name_om',

  'description',
  'description_am',
  'description_om',

  'ph_range',
  'ph_range_am',
  'ph_range_om',

  'temperature_range',
  'temperature_range_am',
  'temperature_range_om',

  'water_requirements',
  'water_requirements_am',
  'water_requirements_om',

  'soil_information',
  'soil_information_am',
  'soil_information_om',

  'growing_tips',
  'growing_tips_am',
  'growing_tips_om',

  'image_path',
].join(', ');

/**
 * Resolves a Supabase Storage object path or validated HTTP(S) URL.
 * Rejects non-HTTP(S) schemes (e.g. javascript:) for safety.
 */
export function resolveCropImageUrl(imagePath: string | null | undefined): string | null {
  if (!imagePath) {
    return null;
  }
  const trimmed = imagePath.trim();
  if (!trimmed) {
    return null;
  }

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.toString();
      }
      return null;
    } catch {
      return null;
    }
  }

  const client = getSupabaseClient();
  if (!client) {
    return null;
  }

  const cleanedPath = trimmed.replace(/^\/+/, '');
  const {data} = client.storage
    .from(APP_CONFIG.supabaseStorageBucket)
    .getPublicUrl(cleanedPath);

  return data?.publicUrl ?? null;
}

export interface CropBatchLookupResult {
  status: 'ok' | 'not_configured' | 'error';
  recordsByCrop: Map<string, CropInformation>;
  errorMessage?: string;
}

/**
 * Retrieves crop information for all recommended crops in a single Supabase query
 * matching the exact `crop_name` labels returned by the Flask API.
 */
export async function fetchCropInformationBatch(
  cropNames: string[]
): Promise<CropBatchLookupResult> {
  const uniqueNames = Array.from(
    new Set(cropNames.map((name) => name.trim()).filter(Boolean))
  );

  if (uniqueNames.length === 0) {
    return {status: 'ok', recordsByCrop: new Map()};
  }

  const client = getSupabaseClient();
  if (!client) {
    return {
      status: 'not_configured',
      recordsByCrop: new Map(),
    };
  }

  try {
    const {data, error} = await client
      .from(CROP_TABLE_NAME)
      .select(CROP_SELECT_COLUMNS)
      .in('crop_name', uniqueNames);

    if (error) {
      return {
        status: 'error',
        recordsByCrop: new Map(),
        errorMessage: error.message,
      };
    }

    const recordsByCrop = new Map<string, CropInformation>();
    const rows = (data ?? []) as unknown as CropInformation[];

    for (const row of rows) {
      if (row && typeof row.crop_name === 'string') {
        recordsByCrop.set(row.crop_name.trim(), row);
        recordsByCrop.set(row.crop_name.trim().toLowerCase(), row);
      }
    }

    return {status: 'ok', recordsByCrop};
  } catch (err) {
    return {
      status: 'error',
      recordsByCrop: new Map(),
      errorMessage: err instanceof Error ? err.message : 'Unexpected Supabase error',
    };
  }
}

export function getLookupStatusForCrop(
  batch: CropBatchLookupResult,
  cropName: string
): {status: CropLookupStatus; record: CropInformation | null} {
  if (batch.status === 'not_configured') {
    return {status: 'supabase_not_configured', record: null};
  }
  if (batch.status === 'error') {
    return {status: 'error', record: null};
  }

  const trimmed = cropName.trim();
  const match =
    batch.recordsByCrop.get(trimmed) ??
    batch.recordsByCrop.get(trimmed.toLowerCase()) ??
    null;

  if (!match) {
    return {status: 'not_found', record: null};
  }

  return {status: 'loaded', record: match};
}
