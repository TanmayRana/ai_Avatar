import { NextResponse, type NextRequest } from "next/server"
import { updateSession, type CookieStore } from "@insforge/sdk/ssr"

import { getInsForgeConfig } from "@/lib/insforge/config"

export async function proxy(request: NextRequest) {
  const response = NextResponse.next({ request })

  await updateSession({
    ...getInsForgeConfig(),
    requestCookies: request.cookies as unknown as CookieStore,
    responseCookies: response.cookies as unknown as CookieStore,
  })

  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
