import { redirect } from "next/navigation"

import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { createInsForgeServerClient } from "@/lib/insforge/server"

export default async function Home() {
  const client = await createInsForgeServerClient()
  const { data } = await client.auth.getCurrentUser()
  const user = data?.user

  if (!user) {
    redirect("/sign-in")
  }

  const profile = user.profile as { name?: string } | undefined
  const userName = profile?.name || user.email?.split("@")[0] || "Creator"

  return <DashboardShell userName={userName} userEmail={user.email ?? "Signed in"} />
}
