import { ArrowRight, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { HERO, HERO_AVATARS } from "@/components/landing/content"
import { LandingBackdrop } from "@/components/landing/landing-backdrop"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

/** Marketing hero with the product promise, about card, and portrait. */
export function LandingHero({ isAuthenticated }: { isAuthenticated: boolean }) {
  const ctaHref = isAuthenticated ? "/dashboard" : "/signup"

  return (
    <section
      aria-labelledby="hero-title"
      className="landing-theme relative overflow-visible bg-transparent text-foreground"
    >
      <LandingBackdrop />
      <div className="relative mx-auto grid max-w-7xl items-end gap-8 px-4 pt-10 pb-6 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-4 lg:pt-12 lg:pb-0">
        <div className="relative z-10 flex flex-col gap-8 pb-4 lg:gap-8 lg:pb-14">
          <div className="flex max-w-xl flex-col gap-6 lg:max-w-2xl">
            <h1
              id="hero-title"
              className="font-heading text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-[3.35rem]"
            >
              {HERO.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="max-w-md text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {HERO.subtitle}
            </p>
            <div>
              <Button size="lg" className="h-11 gap-3 pe-1.5 ps-5" asChild>
                <Link href={ctaHref}>
                  {isAuthenticated ? "Go to dashboard" : HERO.primary}
                  <span className="flex size-8 items-center justify-center rounded-full bg-white text-black">
                    <ArrowRight />
                  </span>
                </Link>
              </Button>
            </div>
          </div>

          <a
            href="#features"
            className="flex max-w-[21.0625rem] flex-col gap-1 rounded-3xl bg-linear-to-b from-secondary to-background p-5 shadow-sm ring-1 ring-foreground/5 outline-none focus-visible:ring-3 focus-visible:ring-ring"
          >
            <div className="flex items-end justify-between gap-3">
              <p className="text-[1.375rem] font-medium">{HERO.aboutLabel}</p>
              <span className="flex size-8 items-center justify-center rounded-full bg-card text-primary shadow-sm">
                <ArrowUpRight className="size-3.5" />
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-[1.375rem] leading-snug text-pretty text-muted-foreground">
                {HERO.aboutTitle}
              </p>
              <div className="flex items-center gap-2.5">
                <p className="text-base font-medium">{HERO.aboutStat}</p>
                <AvatarGroup>
                  {HERO_AVATARS.map((avatar) => (
                    <Avatar key={avatar.src}>
                      <AvatarImage src={avatar.src} alt={avatar.alt} />
                      <AvatarFallback>AD</AvatarFallback>
                    </Avatar>
                  ))}
                </AvatarGroup>
                <span className="text-lg leading-none text-primary" aria-hidden>
                  +
                </span>
              </div>
            </div>
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute top-[38%] left-0 z-10 flex -translate-x-3 items-center gap-2 rounded-full bg-card/95 px-3 py-1.5 text-xs font-medium shadow-sm ring-1 ring-foreground/5 lg:-left-10">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
            <span>{HERO.availability}</span>
            <span className="flex items-center gap-1" aria-hidden>
              <span>🇺🇸</span>
              <span>🇪🇸</span>
              <span>🇮🇳</span>
            </span>
            <span className="sr-only">{HERO.languages.join(", ")}</span>
          </div>
          <Image
            src="/landing/hero-portrait.png"
            alt="A customer smiling while chatting on her phone"
            width={716}
            height={1063}
            priority
            className="relative mx-auto h-auto w-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_82%,transparent)] lg:max-h-[36rem]"
          />
        </div>
      </div>
    </section>
  )
}
