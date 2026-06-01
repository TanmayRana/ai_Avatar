import { NextResponse } from "next/server"
import { clearAuthCookies } from "@insforge/sdk/ssr"

import { createInsForgeAuthClient } from "@/lib/insforge/server"

export async function POST() {
  const client = createInsForgeAuthClient()
  await client.auth.signOut()

  const response = NextResponse.json({ ok: true })
  clearAuthCookies(response.cookies)

  return response
}
