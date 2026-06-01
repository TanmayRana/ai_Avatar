import Link from "next/link"
import { SparkleIcon } from "@phosphor-icons/react/dist/ssr"

import { ThemeToggle } from "@/components/theme-toggle"

export function AuthShell({
  title,
  description,
  footer,
  children,
}: {
  title: string
  description: string
  footer: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,color-mix(in_oklch,var(--primary),transparent_72%),transparent_34rem),radial-gradient(circle_at_bottom_right,color-mix(in_oklch,var(--accent),transparent_70%),transparent_32rem),var(--background)] px-4 py-6 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl flex-col">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <SparkleIcon className="size-5" weight="fill" />
            </span>
            <span className="text-base font-semibold tracking-tight">AI Studio</span>
          </Link>
          <ThemeToggle />
        </header>

        <section className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1fr_440px] lg:py-16">
          <div className="hidden max-w-xl lg:block">
            <div className="mb-6 inline-flex rounded-full border border-border bg-card/70 px-3 py-1 text-sm text-muted-foreground shadow-sm backdrop-blur">
              Premium creative operations for AI teams
            </div>
            <h1 className="text-5xl font-semibold leading-[1.02] tracking-tight">
              Design, generate, and ship studio-grade AI avatars.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-muted-foreground">
              A focused workspace for prompts, model runs, brand presets, and campaign-ready creative assets.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {["Live renders", "Brand kits", "Team review"].map((item) => (
                <div
                  key={item}
                  className="rounded-3xl border border-border bg-card/70 p-4 text-sm font-medium shadow-sm backdrop-blur"
                >
                  {item}
                  <div className="mt-3 h-1.5 rounded-full bg-gradient-to-r from-primary via-accent to-secondary" />
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-md rounded-[calc(var(--radius)+1rem)] border border-border bg-card/90 p-5 shadow-2xl shadow-foreground/10 backdrop-blur sm:p-7">
            <div className="mb-7">
              <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
            {children}
            <div className="mt-7 text-center text-sm text-muted-foreground">{footer}</div>
          </div>
        </section>
      </div>
    </main>
  )
}
