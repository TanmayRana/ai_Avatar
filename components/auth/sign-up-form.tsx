"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRightIcon, EnvelopeSimpleIcon, WarningCircleIcon } from "@phosphor-icons/react"

import { OAuthButtons } from "@/components/auth/oauth-buttons"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Spinner } from "@/components/ui/spinner"

export function SignUpForm() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [otp, setOtp] = useState("")
  const [mode, setMode] = useState<"details" | "verify">("details")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function createAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    if (name.trim().length < 2 || !email.includes("@") || password.length < 6) {
      setError("Add your name, a valid email, and a password with at least 6 characters.")
      return
    }

    setLoading(true)
    const response = await fetch("/api/auth/sign-up", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    })
    const payload = await response.json().catch(() => ({}))
    setLoading(false)

    if (!response.ok) {
      setError(payload.message ?? "Could not create your account.")
      return
    }

    if (payload.requireEmailVerification) {
      setMode("verify")
      return
    }

    router.replace("/")
    router.refresh()
  }

  async function verifyEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    if (otp.length !== 6) {
      setError("Enter the 6-digit code from your email.")
      return
    }

    setLoading(true)
    const response = await fetch("/api/auth/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp }),
    })
    const payload = await response.json().catch(() => ({}))
    setLoading(false)

    if (!response.ok) {
      setError(payload.message ?? "Verification failed.")
      return
    }

    router.replace("/")
    router.refresh()
  }

  if (mode === "verify") {
    return (
      <form onSubmit={verifyEmail} className="space-y-6">
        <div className="rounded-3xl border border-border bg-muted/50 p-4">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <EnvelopeSimpleIcon className="size-5" weight="duotone" />
            </span>
            <div>
              <p className="font-medium">Check your inbox</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                We sent a 6-digit code to {email}. Enter it below to activate your studio.
              </p>
            </div>
          </div>
        </div>
        <Field data-invalid={Boolean(error)}>
          <FieldLabel>Verification code</FieldLabel>
          <InputOTP maxLength={6} value={otp} onChange={setOtp} disabled={loading}>
            <InputOTPGroup className="w-full justify-center">
              {Array.from({ length: 6 }).map((_, index) => (
                <InputOTPSlot key={index} index={index} className="size-12 text-base" />
              ))}
            </InputOTPGroup>
          </InputOTP>
          <FieldError>
            {error ? (
              <span className="flex items-center gap-2">
                <WarningCircleIcon className="size-4" />
                {error}
              </span>
            ) : null}
          </FieldError>
        </Field>
        <Button type="submit" size="lg" disabled={loading} className="h-11 w-full rounded-2xl">
          {loading ? <Spinner /> : <ArrowRightIcon weight="bold" />}
          Verify and enter studio
        </Button>
        <Button
          type="button"
          variant="ghost"
          disabled={loading}
          onClick={() => setMode("details")}
          className="w-full rounded-2xl"
        >
          Use a different email
        </Button>
      </form>
    )
  }

  return (
    <form onSubmit={createAccount} className="space-y-6">
      <OAuthButtons />
      <FieldSeparator>or create with email</FieldSeparator>
      <FieldGroup className="gap-4">
        <Field data-invalid={Boolean(error)}>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            autoComplete="name"
            placeholder="Tanmay Rana"
            value={name}
            onChange={(event) => setName(event.target.value)}
            disabled={loading}
            className="h-11 rounded-2xl bg-background"
          />
        </Field>
        <Field data-invalid={Boolean(error)}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={loading}
            className="h-11 rounded-2xl bg-background"
          />
        </Field>
        <Field data-invalid={Boolean(error)}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 6 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={loading}
            className="h-11 rounded-2xl bg-background"
          />
          <FieldDescription>InsForge requires a minimum of 6 characters.</FieldDescription>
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
        Create account
      </Button>
    </form>
  )
}
