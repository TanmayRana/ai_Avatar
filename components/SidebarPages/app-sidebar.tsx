"use client"

import * as React from "react"
import {
  LayoutDashboard,
  Bot,
  Video,
  User,
  Mic,
  Library,
  CreditCard,
  Sparkles,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Progress } from "@/components/ui/progress"
import { NavMain } from "./nav-main"
import { NavUser } from "./nav-user"
import { insforge } from "@/lib/insforge/client"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [user, setUser] = React.useState({
    name: "Creator",
    email: "creator@aiavatar.com",
    avatar: "",
  })

  React.useEffect(() => {
    insforge.auth.getCurrentUser().then(({ data }) => {
      if (data?.user) {
        const profile = data.user.profile as { name?: string; avatar_url?: string } | undefined
        setUser({
          name: profile?.name || data.user.email?.split("@")[0] || "Creator",
          email: data.user.email || "",
          avatar: profile?.avatar_url || "",
        })
      }
    })
  }, [])

  const navItems = [
    {
      title: "Home",
      url: "/",
      icon: LayoutDashboard,
      isActive: true,
    },
    {
      title: "AI Video Agent",
      url: "/video-agent",
      icon: Bot,
    },
    {
      title: "AI Video Avatar",
      url: "/video-avatar",
      icon: Video,
    },
    {
      title: "Avatar",
      url: "/avatar",
      icon: User,
    },
    {
      title: "AI Voice Cloning",
      url: "/voice-cloning",
      icon: Mic,
    },
    {
      title: "My Library",
      url: "/library",
      icon: Library,
    },
  ]

  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md shadow-primary/20">
                  <Sparkles className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">AI Studio</span>
                  <span className="truncate text-xs text-muted-foreground">Creative Suite</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>

      <SidebarFooter className="gap-0 border-t border-border/40 p-4">
        {/* Credits Indicator */}
        <div className="mb-4 rounded-2xl border border-border/40 bg-muted/40 p-3.5 shadow-xs">
          <div className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            <span>Available Credits</span>
            <span className="text-primary font-bold normal-case">Pro</span>
          </div>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-xl font-bold tracking-tight text-foreground">1,200</span>
            <span className="text-xs text-muted-foreground">/ 2,000 left</span>
          </div>
          <Progress value={60} className="h-1.5" />
          <p className="mt-2 text-[10px] text-muted-foreground leading-normal">
            Resets in 12 days
          </p>
        </div>

        {/* Billing Shortcut */}
        <SidebarMenu className="mb-3">
          <SidebarMenuItem>
            <SidebarMenuButton asChild size="default" tooltip="Billing Settings">
              <a href="/billing" className="text-muted-foreground hover:text-foreground font-medium flex items-center gap-3">
                <CreditCard className="size-4 shrink-0" />
                <span>Billing Settings</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        {/* User Account */}
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}
