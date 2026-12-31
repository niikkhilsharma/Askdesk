import { describe, expect, it } from "vitest"

import {
  calculateIngestEmbeddingCostUsd,
  formatIngestCostUsd,
} from "@/lib/knowledge-base/ingest-embedding-cost"

describe("calculateIngestEmbeddingCostUsd", () => {
  it("returns zero for no tokens", () => {
    expect(calculateIngestEmbeddingCostUsd(0)).toBe("0.00000000")
  })

  it("computes cost for text-embedding-3-small at $0.02 per 1M tokens", () => {
    expect(calculateIngestEmbeddingCostUsd(1_000_000)).toBe("0.02000000")
    expect(calculateIngestEmbeddingCostUsd(500_000)).toBe("0.01000000")
  })

  it("truncates fractional USD without rounding", () => {
    expect(calculateIngestEmbeddingCostUsd(1)).toBe("0.00000002")
    expect(calculateIngestEmbeddingCostUsd(3)).toBe("0.00000006")
  })

  it("throws for unknown models", () => {
    expect(() =>
      calculateIngestEmbeddingCostUsd(100, "unknown-model")
    ).toThrow(/No ingest price configured/)
  })

  it("rejects non-integer and negative token counts", () => {
    expect(() => calculateIngestEmbeddingCostUsd(1.5)).toThrow(
      /non-negative safe integer/
    )
    expect(() => calculateIngestEmbeddingCostUsd(-1)).toThrow(
      /non-negative safe integer/
    )
  })
})

describe("formatIngestCostUsd", () => {
  it("formats USD with eight fractional digits", () => {
    expect(formatIngestCostUsd("0.02000000")).toBe("$0.02000000")
    expect(formatIngestCostUsd("1.5")).toBe("$1.50000000")
  })
})