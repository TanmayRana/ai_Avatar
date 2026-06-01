import { cookies } from "next/headers"
import { NextResponse, type NextRequest } from "next/server"

import { getAppUrl, isOAuthProvider } from "@/lib/insforge/config"
import { createInsForgeAuthClient } from "@/lib/insforge/server"

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ provider: string }> }
) {
  const { provider } = await context.params

  if (!isOAuthProvider(provider)) {
    return NextResponse.redirect(new URL("/sign-in?error=provider", request.url))
  }

  const client = createInsForgeAuthClient()
  const { data, error } = await client.auth.signInWithOAuth({
    provider,
    redirectTo: new URL("/api/auth/callback", getAppUrl()).toString(),
    skipBrowserRedirect: true,
  })

  if (error || !data?.url || !data?.codeVerifier) {
    return NextResponse.redirect(new URL("/sign-in?error=oauth", request.url))
  }

  const cookieStore = await cookies()
  cookieStore.set("insforge_code_verifier", data.codeVerifier, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  })

  return NextResponse.redirect(data.url)
}
