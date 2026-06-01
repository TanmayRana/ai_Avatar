import Link from "next/link"
import { redirect } from "next/navigation"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignInForm } from "@/components/auth/sign-in-form"
import { createInsForgeServerClient } from "@/lib/insforge/server"

export default async function SignInPage() {
  const client = await createInsForgeServerClient()
  const { data } = await client.auth.getCurrentUser()

  if (data?.user) {
    redirect("/")
  }

  return (
    <AuthShell
      title="Sign in to AI Studio"
      description="Access your avatar campaigns, model presets, and production review queue."
      footer={
        <>
          New to AI Studio?{" "}
          <Link href="/sign-up" className="font-medium text-primary underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <SignInForm />
    </AuthShell>
  )
}
