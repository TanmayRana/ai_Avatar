import { NextResponse } from "next/server"
import { setAuthCookies } from "@insforge/sdk/ssr"

import { createInsForgeAuthClient } from "@/lib/insforge/server"
import { saveUserProfile } from "@/lib/insforge/users"

export async function POST(request: Request) {
  const body = await request.json()
  const email = String(body.email ?? "").trim().toLowerCase()
  const otp = String(body.otp ?? "").trim()

  if (!email || otp.length !== 6) {
    return Response.json(
      { message: "Enter the 6-digit verification code." },
      { status: 400 }
    )
  }

  const client = createInsForgeAuthClient()
  const { data, error } = await client.auth.verifyEmail({ email, otp })

  if (error || !data?.accessToken || !data?.user) {
    return Response.json(
      { message: error?.message ?? "Verification failed." },
      { status: error?.statusCode ?? 400 }
    )
  }

  const { error: profileError } = await saveUserProfile({
    user: data.user,
    accessToken: data.accessToken,
  })

  if (profileError) {
    console.error("Continuing verification after profile sync failure", profileError)
  }

  const response = NextResponse.json({ user: data.user })
  setAuthCookies(response.cookies, {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  })

  return response
}
