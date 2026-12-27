import {APP_CONFIG, isApiConfigured} from '../config/env';
import type {
  PredictionError,
  PredictionInput,
  PredictionItem,
  PredictionResponse,
} from '../types/crop';

/**
 * Typed error class thrown when communication with the Flask REST API fails
 * or returns a malformed payload.
 */
export class PredictionApiError extends Error {
  public readonly info: PredictionError;

  constructor(info: PredictionError, message?: string) {
    super(message ?? info.code);
    this.name = 'PredictionApiError';
    this.info = info;
  }
}

function isValidRecommendationItem(value: unknown): value is PredictionItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.crop === 'string' &&
    candidate.crop.trim().length > 0 &&
    typeof candidate.probability === 'number' &&
    Number.isFinite(candidate.probability)
  );
}

function parsePredictionResponse(payload: unknown): PredictionResponse {
  if (typeof payload !== 'object' || payload === null) {
    throw new PredictionApiError({
      code: 'INVALID_RESPONSE',
      details: 'Response body is not a JSON object.',
    });
  }

  const record = payload as Record<string, unknown>;
  if (record.status !== 'success') {
    throw new PredictionApiError({
      code: 'INVALID_RESPONSE',
      details: 'Expected status to equal "success".',
    });
  }

  if (!Array.isArray(record.recommendations)) {
    throw new PredictionApiError({
      code: 'INVALID_RESPONSE',
      details: 'Expected recommendations to be an array.',
    });
  }

  const validItems = record.recommendations.filter(isValidRecommendationItem);
  if (validItems.length === 0) {
    throw new PredictionApiError({
      code: 'INVALID_RESPONSE',
      details: 'No valid recommendation items were returned.',
    });
  }

  // Keep the exact model scores returned by the API; sort defensively descending.
  const sorted = [...validItems]
    .map((item) => ({
      crop: item.crop.trim(),
      probability: item.probability,
    }))
    .sort((a, b) => b.probability - a.probability)
    .slice(0, 3);

  return {
    status: 'success',
    recommendations: sorted,
  };
}

/**
 * Sends the seven agricultural input values to the existing Flask POST /predict API.
 * Does not simulate, mock, or hardcode prediction results.
 */
export async function requestCropRecommendations(
  input: PredictionInput,
  externalSignal?: AbortSignal
): Promise<PredictionResponse> {
  if (!isApiConfigured) {
    throw new PredictionApiError({
      code: 'API_NOT_CONFIGURED',
      details: 'VITE_API_URL is not set.',
    });
  }

  const endpoint = `${APP_CONFIG.apiBaseUrl}/predict`;
  const controller = new AbortController();
  let didTimeout = false;

  const timeoutId = window.setTimeout(() => {
    didTimeout = true;
    controller.abort();
  }, APP_CONFIG.requestTimeoutMs);

  const handleExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      window.clearTimeout(timeoutId);
      throw new DOMException('Request aborted', 'AbortError');
    }
    externalSignal.addEventListener('abort', handleExternalAbort, {once: true});
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        N: input.N,
        P: input.P,
        K: input.K,
        temperature: input.temperature,
        humidity: input.humidity,
        ph: input.ph,
        rainfall: input.rainfall,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      let serverMessage = '';
      try {
        const errBody = (await response.json()) as {message?: string; error?: string};
        serverMessage = errBody.message || errBody.error || '';
      } catch {
        serverMessage = response.statusText;
      }

      throw new PredictionApiError({
        code: 'HTTP_ERROR',
        statusCode: response.status,
        details: serverMessage || undefined,
      });
    }

    let rawJson: unknown;
    try {
      rawJson = await response.json();
    } catch {
      throw new PredictionApiError({
        code: 'INVALID_RESPONSE',
        details: 'Unable to parse response JSON.',
      });
    }

    return parsePredictionResponse(rawJson);
  } catch (error) {
    if (error instanceof PredictionApiError) {
      throw error;
    }
    if (didTimeout) {
      throw new PredictionApiError({code: 'TIMEOUT'});
    }
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }
    throw new PredictionApiError({
      code: 'NETWORK_ERROR',
      details: error instanceof Error ? error.message : undefined,
    });
  } finally {
    window.clearTimeout(timeoutId);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', handleExternalAbort);
    }
  }
}
