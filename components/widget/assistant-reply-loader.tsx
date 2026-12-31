import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { DotsLoader } from "@/components/ui/dots-loader"

/** Holds the assistant's place with a loader while a reply is on its way. */
export default function AssistantReplyLoader() {
  return (
    <div
      className="flex items-start gap-2 rounded-lg p-2"
      role="status"
      aria-live="polite"
    >
      <Avatar className="mt-1">
        <AvatarFallback>A</AvatarFallback>
      </Avatar>
      <span className="sr-only">Assistant is replying</span>
      <div className="flex max-w-[80%] flex-col rounded-lg bg-muted px-2.5 py-1.5">
        <DotsLoader className="text-foreground" />
      </div>
    </div>
  )
}