import { NextResponse } from "next/server"
import { setAuthCookies } from "@insforge/sdk/ssr"

import { createInsForgeAuthClient } from "@/lib/insforge/server"
import { saveUserProfile } from "@/lib/insforge/users"

export async function POST(request: Request) {
  const body = await request.json()
  const email = String(body.email ?? "").trim().toLowerCase()
  const password = String(body.password ?? "")

  if (!email || !password) {
    return Response.json(
      { message: "Enter your email and password." },
      { status: 400 }
    )
  }

  const client = createInsForgeAuthClient()
  const { data, error } = await client.auth.signInWithPassword({
    email,
    password,
  })

  if (error || !data?.accessToken || !data?.user) {
    return Response.json(
      { message: error?.message ?? "Sign in failed." },
      { status: error?.statusCode ?? 401 }
    )
  }

  const { error: profileError } = await saveUserProfile({
    user: data.user,
    accessToken: data.accessToken,
  })

  if (profileError) {
    console.error("Continuing sign-in after profile sync failure", profileError)
  }

  const response = NextResponse.json({ user: data.user })
  setAuthCookies(response.cookies, {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  })

  return response
}
