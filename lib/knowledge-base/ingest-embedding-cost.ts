import { EMBEDDING_MODEL } from "@/lib/knowledge-base/constants"

/** OpenAI list price: $0.02 per 1M input tokens for text-embedding-3-small (micro-USD per 1M). */
export const EMBEDDING_INGEST_PRICE_MICRO_USD_PER_1M: Record<string, number> = {
  "text-embedding-3-small": 20_000,
}

const USD_DENOMINATOR = BigInt(1_000_000_000_000)
const USD_DECIMAL_SCALE = BigInt(100_000_000)

/**
 * Ingest embedding cost in USD as a fixed-scale decimal string (8 fractional digits).
 * Uses integer math only: (tokens × priceMicroUsdPer1M) / 10^12, truncated not rounded.
 */
export function calculateIngestEmbeddingCostUsd(
  totalTokens: number,
  model: string = EMBEDDING_MODEL
) {
  if (!Number.isSafeInteger(totalTokens) || totalTokens < 0) {
    throw new Error("totalTokens must be a non-negative safe integer")
  }

  if (totalTokens === 0) {
    return "0.00000000"
  }

  const pricePer1M = EMBEDDING_INGEST_PRICE_MICRO_USD_PER_1M[model]

  if (pricePer1M === undefined) {
    throw new Error(`No ingest price configured for embedding model: ${model}`)
  }

  const numerator = BigInt(totalTokens) * BigInt(pricePer1M)
  const wholeUsd = numerator / USD_DENOMINATOR
  const remainder = numerator % USD_DENOMINATOR
  const fraction8 = (remainder * USD_DECIMAL_SCALE) / USD_DENOMINATOR

  return `${wholeUsd}.${fraction8.toString().padStart(8, "0")}`
}

/** Formats a USD decimal string for display with eight fractional digits. */
export function formatIngestCostUsd(usd: string) {
  const [whole, fraction = ""] = usd.split(".")
  const fraction8 = fraction.padEnd(8, "0").slice(0, 8)

  return `$${whole}.${fraction8}`
}