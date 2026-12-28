"use client"

import { useEffect } from "react"

/** Keeps the marketing homepage on the light theme. */
export function LandingLightTheme() {
  useEffect(() => {
    const root = document.documentElement
    const hadDark = root.classList.contains("dark")
    const previousScheme = root.style.colorScheme

    /** Drops the dark class so the landing page stays light. */
    function keepLight() {
      if (!root.classList.contains("dark") && root.classList.contains("light")) {
        root.style.colorScheme = "light"
        return
      }

      root.classList.remove("dark")
      root.classList.add("light")
      root.style.colorScheme = "light"
    }

    keepLight()
    const observer = new MutationObserver(keepLight)
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "style"],
    })

    return () => {
      observer.disconnect()
      root.classList.remove("light")
      if (hadDark) {
        root.classList.add("dark")
        root.style.colorScheme = "dark"
        return
      }

      root.style.colorScheme = previousScheme
    }
  }, [])

  return null
}
