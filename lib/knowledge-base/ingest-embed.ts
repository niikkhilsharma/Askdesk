import { chunkArray } from "@langchain/core/utils/chunk_array"
import OpenAI from "openai"

import { EMBEDDING_MODEL } from "@/lib/knowledge-base/constants"
import { getLlmClientOptions } from "@/lib/llm"

const INGEST_EMBED_BATCH_SIZE = 512

let openAiClient: OpenAI | null = null

function getOpenAiClient() {
  if (!openAiClient) {
    const { apiKey, configuration } = getLlmClientOptions()

    openAiClient = new OpenAI({
      apiKey,
      baseURL: configuration.baseURL,
    })
  }

  return openAiClient
}

/** Clears the cached OpenAI client (for tests). */
export function resetOpenAiClientForTests() {
  openAiClient = null
}

export type EmbedTextsForIngestResult = {
  vectors: number[][]
  totalTokens: number
}

/**
 * Embeds chunk text for Pinecone ingest and returns provider token usage.
 * Batching and newline handling match LangChain OpenAIEmbeddings.
 */
export async function embedTextsForIngest(
  texts: string[]
): Promise<EmbedTextsForIngestResult> {
  if (texts.length === 0) {
    return { vectors: [], totalTokens: 0 }
  }

  const client = getOpenAiClient()
  const normalizedTexts = texts.map((text) => text.replace(/\n/g, " "))
  const batches = chunkArray(normalizedTexts, INGEST_EMBED_BATCH_SIZE)
  const vectors: number[][] = []
  let totalTokens = 0

  for (const batch of batches) {
    const response = await client.embeddings.create({
      model: EMBEDDING_MODEL,
      input: batch,
    })

    totalTokens +=
      response.usage?.total_tokens ?? response.usage?.prompt_tokens ?? 0

    const ordered = [...response.data].sort(
      (left, right) => left.index - right.index
    )

    for (const row of ordered) {
      vectors.push(row.embedding)
    }
  }

  return { vectors, totalTokens }
}