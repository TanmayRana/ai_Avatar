"use client"

import { FormEvent, useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowRightIcon, WarningCircleIcon } from "@phosphor-icons/react"

import { OAuthButtons } from "@/components/auth/oauth-buttons"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

function getInitialNotice(searchParams: ReturnType<typeof useSearchParams>) {
  if (searchParams.get("insforge_status") === "success") {
    return "Email verified. You can sign in now."
  }

  const error = searchParams.get("error")
  if (!error) return ""

  const messages: Record<string, string> = {
    oauth: "OAuth sign-in could not be started. Try again.",
    provider: "That OAuth provider is not enabled for this app.",
    verifier: "OAuth session expired. Start sign-in again.",
    exchange: "OAuth sign-in could not be completed.",
  }

  return messages[error] ?? "Something went wrong. Try again."
}

export function SignInForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const notice = useMemo(() => getInitialNotice(searchParams), [searchParams])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    if (!email.includes("@") || password.length < 6) {
      setError("Use a valid email and a password with at least 6 characters.")
      return
    }

    setLoading(true)
    const response = await fetch("/api/auth/sign-in", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
    const payload = await response.json().catch(() => ({}))
    setLoading(false)

    if (!response.ok) {
      setError(payload.message ?? "Sign in failed.")
      return
    }

    router.replace("/")
    router.refresh()
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <OAuthButtons />
      <FieldSeparator>or continue with email</FieldSeparator>
      {notice ? (
        <div className="rounded-2xl border border-border bg-muted/60 px-4 py-3 text-sm text-muted-foreground">
          {notice}
        </div>
      ) : null}
      <FieldGroup className="gap-4">
        <Field data-invalid={Boolean(error)}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(error)}
            disabled={loading}
            className="h-11 rounded-2xl bg-background"
          />
        </Field>
        <Field data-invalid={Boolean(error)}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={Boolean(error)}
            disabled={loading}
            className="h-11 rounded-2xl bg-background"
          />
          <FieldError>
            {error ? (
              <span className="flex items-center gap-2">
                <WarningCircleIcon className="size-4" />
                {error}
              </span>
            ) : null}
          </FieldError>
        </Field>
      </FieldGroup>
      <Button type="submit" size="lg" disabled={loading} className="h-11 w-full rounded-2xl">
        {loading ? <Spinner /> : <ArrowRightIcon weight="bold" />}
        Sign in
      </Button>
    </form>
  )
}
