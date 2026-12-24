"use client"

import { Menu, Phone } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { NAV_LINKS } from "@/components/landing/content"
import { LandingLogo } from "@/components/landing/landing-logo"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

/** Purple pill CTA used in the marketing nav. */
function LandingNavCta({
  isAuthenticated,
  className,
}: {
  isAuthenticated: boolean
  className?: string
}) {
  return (
    <Button size="lg" className={cn("h-11 gap-2 ps-2 pe-5", className)} asChild>
      <Link href={isAuthenticated ? "/dashboard" : "/signup"}>
        <span className="flex size-6 items-center justify-center rounded-full bg-white text-black">
          <Phone className="size-3" />
        </span>
        {isAuthenticated ? "Dashboard" : "Contact Us"}
      </Link>
    </Button>
  )
}

/** Marketing header with wordmark, centered links, and a contact CTA. */
export function LandingHeader({
  isAuthenticated,
}: {
  isAuthenticated: boolean
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="landing-theme sticky top-0 z-50 bg-transparent text-foreground">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
        <LandingLogo />
        <nav aria-label="Page" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md text-sm text-foreground outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden justify-end lg:flex">
          <LandingNavCta isAuthenticated={isAuthenticated} />
        </div>
        <div className="flex justify-end lg:hidden">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="landing-theme">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription>
                  Jump to a section of this page.
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Page" className="flex flex-col gap-1 px-6">
                {NAV_LINKS.map((link) => (
                  <SheetClose key={link.href} asChild>
                    <Link
                      href={link.href}
                      className="rounded-lg px-3 py-2 text-base outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <SheetFooter>
                <LandingNavCta
                  isAuthenticated={isAuthenticated}
                  className="w-full"
                />
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
