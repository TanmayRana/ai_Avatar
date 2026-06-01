"use client"

import { createBrowserClient } from "@insforge/sdk/ssr"

import { getInsForgeConfig } from "@/lib/insforge/config"

export const insforge = createBrowserClient(getInsForgeConfig())
