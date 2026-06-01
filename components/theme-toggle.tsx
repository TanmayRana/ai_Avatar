"use client"

import { MoonIcon, SunIcon } from "@phosphor-icons/react"
import { useTheme } from "@wrksz/themes/client"

import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label="Toggle theme"
      title="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-full bg-background/70 backdrop-blur"
      suppressHydrationWarning
    >
      {isDark ? <SunIcon weight="duotone" /> : <MoonIcon weight="duotone" />}
    </Button>
  )
}
