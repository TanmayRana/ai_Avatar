import Link from "next/link"
import { redirect } from "next/navigation"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignUpForm } from "@/components/auth/sign-up-form"
import { createInsForgeServerClient } from "@/lib/insforge/server"

export default async function SignUpPage() {
  const client = await createInsForgeServerClient()
  const { data } = await client.auth.getCurrentUser()

  if (data?.user) {
    redirect("/")
  }

  return (
    <AuthShell
      title="Create your studio"
      description="Start with secure InsForge auth, OAuth sign-in, and verified email access."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/sign-in" className="font-medium text-primary underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <SignUpForm />
    </AuthShell>
  )
}
