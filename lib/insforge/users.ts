import "server-only"

import { createServerClient } from "@insforge/sdk/ssr"

import { getInsForgeConfig } from "@/lib/insforge/config"

type AuthUser = {
  id: string
  email?: string | null
  profile?: {
    name?: string
    avatar_url?: string
  } | null
  providers?: string[]
}

export async function saveUserProfile({
  user,
  accessToken,
}: {
  user: AuthUser
  accessToken: string
}) {
  const profile = user.profile ?? {}
  const email = user.email?.trim().toLowerCase()

  if (!user.id || !email) {
    return { error: null }
  }

  const client = createServerClient({
    ...getInsForgeConfig(),
    accessToken,
  })

  const result = await client.database.rpc("sync_current_user_profile", {
    profile_name: profile.name ?? null,
    profile_avatar_url: profile.avatar_url ?? null,
    profile_providers: user.providers ?? [],
  })

  if (result.error) {
    console.error("Failed to save InsForge user profile", result.error)
  }

  return result
}
