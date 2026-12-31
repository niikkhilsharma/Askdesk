import { afterEach, describe, expect, it, vi } from "vitest"

const { createMock } = vi.hoisted(() => ({
  createMock: vi.fn(),
}))

vi.mock("openai", () => ({
  default: class MockOpenAI {
    embeddings = { create: createMock }

    constructor() {}
  },
}))

vi.mock("@/lib/llm", () => ({
  getLlmClientOptions: () => ({
    apiKey: "sk-test",
    configuration: { baseURL: "https://api.openai.com/v1" },
  }),
}))

vi.mock("@langchain/core/utils/chunk_array", () => ({
  chunkArray: (array: string[]) => [
    array.slice(0, 2),
    array.slice(2),
  ],
}))

describe("embedTextsForIngest", () => {
  afterEach(async () => {
    createMock.mockReset()
    const { resetOpenAiClientForTests } = await import(
      "@/lib/knowledge-base/ingest-embed"
    )
    resetOpenAiClientForTests()
    vi.resetModules()
  })

  it("returns empty result for no texts", async () => {
    const { embedTextsForIngest } = await import(
      "@/lib/knowledge-base/ingest-embed"
    )

    expect(await embedTextsForIngest([])).toEqual({
      vectors: [],
      totalTokens: 0,
    })
  })

  it("strips newlines, batches, and sums usage across responses", async () => {
    createMock
      .mockResolvedValueOnce({
        data: [
          { index: 0, embedding: [1, 2] },
          { index: 1, embedding: [3, 4] },
        ],
        usage: { total_tokens: 10 },
      })
      .mockResolvedValueOnce({
        data: [{ index: 0, embedding: [5, 6] }],
        usage: { total_tokens: 5 },
      })

    const { embedTextsForIngest } = await import(
      "@/lib/knowledge-base/ingest-embed"
    )

    const result = await embedTextsForIngest([
      "line one\nline two",
      "second",
      "third",
    ])

    expect(result.totalTokens).toBe(15)
    expect(result.vectors).toEqual([
      [1, 2],
      [3, 4],
      [5, 6],
    ])
    expect(createMock).toHaveBeenCalledTimes(2)
    expect(createMock.mock.calls[0][0].input[0]).toBe("line one line two")
  })
})