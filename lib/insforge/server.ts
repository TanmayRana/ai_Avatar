import { cookies } from "next/headers"
import { createServerClient } from "@insforge/sdk/ssr"

import { getInsForgeConfig } from "@/lib/insforge/config"

export async function createInsForgeServerClient() {
  return createServerClient({
    ...getInsForgeConfig(),
    cookies: await cookies(),
  })
}

export function createInsForgeAuthClient() {
  return createServerClient(getInsForgeConfig())
}
