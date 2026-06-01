import { GithubLogoIcon, GoogleLogoIcon } from "@phosphor-icons/react/dist/ssr"

import { Button } from "@/components/ui/button"

const providers = [
  {
    id: "google",
    label: "Google",
    icon: GoogleLogoIcon,
  },
  {
    id: "github",
    label: "GitHub",
    icon: GithubLogoIcon,
  },
]

export function OAuthButtons() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {providers.map((provider) => {
        const Icon = provider.icon

        return (
          <Button key={provider.id} variant="outline" size="lg" asChild className="h-11 rounded-2xl">
            <a href={`/api/auth/oauth/${provider.id}`}>
              <Icon className="size-5" weight="duotone" />
              {provider.label}
            </a>
          </Button>
        )
      })}
    </div>
  )
}
