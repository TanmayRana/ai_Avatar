import { NextResponse } from "next/server"
import { setAuthCookies } from "@insforge/sdk/ssr"

import { getAppUrl } from "@/lib/insforge/config"
import { createInsForgeAuthClient } from "@/lib/insforge/server"
import { saveUserProfile } from "@/lib/insforge/users"

export async function POST(request: Request) {
  const body = await request.json()
  const name = String(body.name ?? "").trim()
  const email = String(body.email ?? "").trim().toLowerCase()
  const password = String(body.password ?? "")

  if (!name || !email || password.length < 6) {
    return Response.json(
      { message: "Enter your name, email, and a password with at least 6 characters." },
      { status: 400 }
    )
  }

  const client = createInsForgeAuthClient()
  const { data, error } = await client.auth.signUp({
    name,
    email,
    password,
    redirectTo: new URL("/sign-in", getAppUrl()).toString(),
  })

  if (error) {
    return Response.json(
      { message: error.message ?? "Could not create your account." },
      { status: error.statusCode ?? 400 }
    )
  }

  const response = NextResponse.json({
    user: data?.user ?? null,
    requireEmailVerification: Boolean(data?.requireEmailVerification),
  })

  if (data?.accessToken && data?.user) {
    const { error: profileError } = await saveUserProfile({
      user: data.user,
      accessToken: data.accessToken,
    })

    if (profileError) {
      console.error("Continuing sign-up after profile sync failure", profileError)
    }

    setAuthCookies(response.cookies, {
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    })
  }

  return response
}
