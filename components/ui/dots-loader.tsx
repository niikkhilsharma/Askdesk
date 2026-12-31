import { cn } from "@/lib/utils"

import styles from "@/styles/dots-loader.module.css"

type DotsLoaderProps = {
  className?: string
}

/** Three-dot loader for async UI (chat replies, uploads, etc.). */
export function DotsLoader({ className }: DotsLoaderProps) {
  return <div className={cn(styles.loader, className)} aria-hidden="true" />
}