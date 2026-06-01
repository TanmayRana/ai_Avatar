const fallbackAppUrl = "http://localhost:3000"

export const oauthProviders = ["google", "github"] as const

export type OAuthProvider = (typeof oauthProviders)[number]

export function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL || fallbackAppUrl
}

export function getInsForgeConfig() {
  const baseUrl = process.env.NEXT_PUBLIC_INSFORGE_URL
  const anonKey = process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY

  if (!baseUrl || !anonKey) {
    throw new Error("Missing InsForge environment variables")
  }

  return { baseUrl, anonKey }
}

export function isOAuthProvider(provider: string): provider is OAuthProvider {
  return oauthProviders.includes(provider as OAuthProvider)
}
