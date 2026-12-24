import Link from "next/link"

import { cn } from "@/lib/utils"

/** Renders the AskDesk wordmark linking back to the homepage. */
export function LandingLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "w-fit font-heading text-xl font-semibold tracking-tight text-foreground",
        className
      )}
    >
      AskDesk
    </Link>
  )
}
