import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"
import { setAuthCookies } from "@insforge/sdk/ssr"

import { createInsForgeAuthClient } from "@/lib/insforge/server"
import { saveUserProfile } from "@/lib/insforge/users"

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("insforge_code")
  const oauthError = request.nextUrl.searchParams.get("error")

  if (oauthError || !code) {
    return NextResponse.redirect(new URL("/sign-in?error=oauth", request.url))
  }

  const cookieStore = await cookies()
  const codeVerifier = cookieStore.get("insforge_code_verifier")?.value

  if (!codeVerifier) {
    return NextResponse.redirect(new URL("/sign-in?error=verifier", request.url))
  }

  const client = createInsForgeAuthClient()
  const { data, error } = await client.auth.exchangeOAuthCode(code, codeVerifier)

  if (error || !data?.accessToken || !data?.user) {
    return NextResponse.redirect(new URL("/sign-in?error=exchange", request.url))
  }

  const { error: profileError } = await saveUserProfile({
    user: data.user,
    accessToken: data.accessToken,
  })

  if (profileError) {
    console.error("Continuing OAuth callback after profile sync failure", profileError)
  }

  const response = NextResponse.redirect(new URL("/", request.url))
  setAuthCookies(response.cookies, {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  })
  response.cookies.delete("insforge_code_verifier")

  return response
}
