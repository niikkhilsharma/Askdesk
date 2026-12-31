import type { UIMessage } from "ai"

/** Returns a part's text when it should be shown in the thread. */
export function visiblePartText(part: UIMessage["parts"][number]) {
  if (part.type !== "text" || typeof part.text !== "string") {
    return null
  }

  return part.text.trim().length > 0 ? part.text : null
}

/** Whether an assistant message already has visible reply text. */
export function assistantReplyVisible(message: UIMessage) {
  return message.parts.some((part) => visiblePartText(part) !== null)
}

/** True while a chat request is in flight and no assistant text is visible yet. */
export function isAwaitingAssistantReply(
  messages: UIMessage[],
  busy: boolean
) {
  if (!busy) {
    return false
  }

  const lastMessage = messages.at(-1)

  if (!lastMessage) {
    return true
  }

  if (lastMessage.role !== "assistant") {
    return true
  }

  return !assistantReplyVisible(lastMessage)
}