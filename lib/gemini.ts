import { createGoogleGenerativeAI } from "@ai-sdk/google";

const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";

export interface GeminiConfig {
  apiKey: string | undefined;
  modelName: string;
}

export function getGeminiConfig(): GeminiConfig {
  const apiKey =
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    undefined;

  const modelName = process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;

  return { apiKey, modelName };
}

export function createGeminiModel() {
  const { apiKey, modelName } = getGeminiConfig();

  if (!apiKey) {
    throw new MissingApiKeyError(
      "Gemini API key is not configured. Add GEMINI_API_KEY to your .env.local file (or Vercel environment variables) and restart the server."
    );
  }

  const google = createGoogleGenerativeAI({ apiKey });
  return {
    model: google(modelName),
    modelName,
  };
}

export class MissingApiKeyError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MissingApiKeyError";
  }
}

export interface MappedApiError {
  status: number;
  code: string;
  message: string;
}

export function mapGeminiError(error: unknown): MappedApiError {
  if (error instanceof MissingApiKeyError) {
    return {
      status: 503,
      code: "MISSING_API_KEY",
      message: error.message,
    };
  }

  const rawMessage =
    error instanceof Error ? error.message : String(error ?? "");
  const lower = rawMessage.toLowerCase();

  // Extract HTTP status if present on AI SDK APICallError
  const statusCode =
    typeof error === "object" &&
    error !== null &&
    "statusCode" in error &&
    typeof (error as { statusCode?: unknown }).statusCode === "number"
      ? (error as { statusCode: number }).statusCode
      : undefined;

  if (
    statusCode === 401 ||
    statusCode === 403 ||
    lower.includes("api_key_invalid") ||
    lower.includes("api key not valid") ||
    lower.includes("invalid api key") ||
    lower.includes("unauthorized") ||
    lower.includes("permission_denied")
  ) {
    return {
      status: 401,
      code: "AUTH_ERROR",
      message:
        "Gemini API authentication failed. Please check that your GEMINI_API_KEY is valid and has not expired.",
    };
  }

  if (
    statusCode === 429 ||
    lower.includes("rate limit") ||
    lower.includes("quota") ||
    lower.includes("resource_exhausted") ||
    lower.includes("too many requests")
  ) {
    return {
      status: 429,
      code: "RATE_LIMIT",
      message:
        "Gemini API rate limit or quota reached. Please wait a moment and try again.",
    };
  }

  if (
    statusCode === 404 ||
    lower.includes("not found") ||
    lower.includes("is not supported")
  ) {
    return {
      status: 502,
      code: "MODEL_ERROR",
      message:
        "The configured Gemini model could not be found or is unavailable. Check GEMINI_MODEL in your environment configuration.",
    };
  }

  if (
    lower.includes("fetch failed") ||
    lower.includes("enotfound") ||
    lower.includes("econnrefused") ||
    lower.includes("network") ||
    lower.includes("timeout") ||
    lower.includes("aborted")
  ) {
    return {
      status: 503,
      code: "NETWORK_ERROR",
      message:
        "Unable to reach the Gemini service due to a network or timeout issue. Please check your connection and try again.",
    };
  }

  return {
    status: 502,
    code: "SERVICE_ERROR",
    message:
      "The AI service encountered an unexpected error while generating your notes. Please try again.",
  };
}
