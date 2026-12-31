"use client"

import AssistantMessageBubble from "@/components/widget/assistant-message-bubble"
import AssistantReplyLoader from "@/components/widget/assistant-reply-loader"
import UserMessageBubble from "@/components/widget/user-message-bubble"
import WidgetInput from "@/components/widget/widget-input"
import { Button } from "@/components/ui/button"
import { isAwaitingAssistantReply } from "@/lib/chat/visible-message"
import { useChat } from "@ai-sdk/react"

const STARTER_PROMPTS = [
  "What can AskDesk help me with?",
  "How do I add the chatbot to my website?",
  "What files can I train it on?",
  "How do I hand a chat over to a person?",
] as const

/** Renders the dashboard chat UI wired to the shared /api/chat endpoint. */
export function ChatPanel() {
  const { messages, sendMessage, status } = useChat()
  const busy = status === "submitted" || status === "streaming"
  const awaitingReply = isAwaitingAssistantReply(messages, busy)

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border bg-muted/30">
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-4">
            <p className="text-center text-sm text-muted-foreground">
              Send a message to start chatting.
            </p>
            <div className="grid w-full max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
              {STARTER_PROMPTS.map((prompt) => (
                <Button
                  key={prompt}
                  type="button"
                  variant="outline"
                  disabled={busy}
                  className="h-auto justify-start whitespace-normal px-4 py-3 text-left"
                  onClick={() => sendMessage({ text: prompt })}
                >
                  {prompt}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id}>
              {message.role === "user"
                ? message.parts.map((part, i) => {
                    switch (part.type) {
                      case "text":
                        return (
                          <UserMessageBubble
                            key={`${message.id}-${i}`}
                            message={part.text}
                          />
                        )
                    }
                  })
                : message.parts.map((part, i) => {
                    switch (part.type) {
                      case "text":
                        return (
                          <AssistantMessageBubble
                            key={`${message.id}-${i}`}
                            message={part.text}
                          />
                        )
                    }
                  })}
            </div>
          ))
        )}
        {awaitingReply ? <AssistantReplyLoader /> : null}
      </div>

      <WidgetInput
        sendMessage={sendMessage}
        disabled={busy}
        className="shrink-0 rounded-b-xl border-t-0"
      />
    </div>
  )
}
