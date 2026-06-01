"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  Sparkles,
  Bot,
  Video,
  User,
  Mic,
  Library,
  ArrowRight,
  TrendingUp,
  Clock,
  Play,
  Volume2,
  FolderClosed,
  Plus,
  Compass,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function DashboardShell({
  userName,
  userEmail,
}: {
  userName: string
  userEmail: string
}) {
  const router = useRouter()

  const handleCardClick = (url: string) => {
    router.push(url)
  }

  return (
    <div className="flex-1 p-6 md:p-8 max-w-7xl mx-auto space-y-8 bg-background text-foreground">
      {/* Dynamic Keyframe Animations CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes soundwave {
          0% { transform: scaleY(0.25); }
          100% { transform: scaleY(1); }
        }
        .soundwave-bar {
          transform-origin: bottom;
          animation: soundwave 0.5s ease-in-out infinite alternate;
        }
        .anim-delay-1 { animation-delay: 0.1s; }
        .anim-delay-2 { animation-delay: 0.2s; }
        .anim-delay-3 { animation-delay: 0.3s; }
        .anim-delay-4 { animation-delay: 0.4s; }
        .anim-delay-5 { animation-delay: 0.5s; }
        .anim-delay-6 { animation-delay: 0.6s; }
      `}} />

      {/* Greeting Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="secondary" className="rounded-full bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
              Live Workspace
            </Badge>
            <span className="text-xs text-muted-foreground">• System updated 2m ago</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, {userName.split(" ")[0]}
          </h1>
          <p className="text-muted-foreground mt-0.5 text-sm">
            Configure custom agents, generate avatars, and ship campaigns.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="rounded-xl shadow-md shadow-primary/15 gap-2" size="sm" onClick={() => router.push("/video-agent")}>
            <Plus className="size-4" />
            New Agent
          </Button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Card 1: Studio Launchpad (Spans 2 columns on large screens) */}
        <div 
          className="group relative md:col-span-2 overflow-hidden rounded-3xl border border-border/40 bg-card p-6 md:p-8 shadow-xs transition-all duration-300 hover:border-primary/30 cursor-pointer hover:shadow-lg hover:shadow-primary/5"
          onClick={() => handleCardClick("/video-avatar")}
        >
          {/* Animated Background Mesh */}
          <div className="absolute inset-0 -z-10 bg-radial-gradient(circle_at_10%_20%,color-mix(in_oklch,var(--primary),transparent_80%),transparent_24rem)" />
          <div className="absolute top-0 right-0 -z-10 size-96 bg-radial-gradient(circle_at_90%_10%,color-mix(in_oklch,var(--accent),transparent_82%),transparent_22rem) blur-3xl animate-pulse" />
          
          <div className="flex flex-col justify-between h-full gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-primary">
                <Sparkles className="size-3" />
                Featured Studio
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground max-w-lg leading-tight">
                Generate production-ready video campaigns with absolute controls.
              </h2>
              <p className="text-muted-foreground text-sm max-w-md leading-relaxed">
                Compose interactive prompts, select customized virtual model presets, review visual outputs, and publish instantly.
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <Button size="default" className="rounded-xl shadow-xs gap-1.5">
                Generate Video Avatar
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="default" className="rounded-xl bg-background/50 backdrop-blur-xs gap-1.5">
                <Compass className="size-4" />
                Explore Presets
              </Button>
            </div>
          </div>
        </div>

        {/* Card 2: AI Video Agent */}
        <div 
          className="group relative overflow-hidden rounded-3xl border border-border/40 bg-card p-6 shadow-xs transition-all duration-300 hover:border-indigo-500/30 cursor-pointer hover:shadow-lg hover:shadow-indigo-500/5"
          onClick={() => handleCardClick("/video-agent")}
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 to-transparent" />
          <div className="flex flex-col justify-between h-full gap-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500 shadow-inner">
                  <Bot className="size-5" />
                </div>
                <Badge variant="outline" className="text-[10px] uppercase font-bold text-indigo-500 border-indigo-500/20 bg-indigo-500/5">
                  Interactive
                </Badge>
              </div>
              <h3 className="text-lg font-bold tracking-tight mb-2">AI Video Agent</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Deploy conversational digital agents that interact with users and render real-time video answers.
              </p>
            </div>
            
            {/* Visual simulation of conversation */}
            <div className="rounded-2xl border border-border/30 bg-background/40 p-3.5 space-y-2 mt-2">
              <div className="flex gap-2 items-start">
                <span className="size-5 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">U</span>
                <div className="bg-muted/50 rounded-xl p-2 text-[10px] leading-normal text-muted-foreground">What features are supported?</div>
              </div>
              <div className="flex gap-2 items-start justify-end">
                <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-2 text-[10px] leading-normal text-indigo-500 font-medium">Rendering video answer...</div>
                <span className="size-5 rounded-full bg-indigo-500/20 flex items-center justify-center"><Bot className="size-3 text-indigo-500" /></span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: AI Video Avatar */}
        <div 
          className="group relative overflow-hidden rounded-3xl border border-border/40 bg-card p-6 shadow-xs transition-all duration-300 hover:border-pink-500/30 cursor-pointer hover:shadow-lg hover:shadow-pink-500/5"
          onClick={() => handleCardClick("/video-avatar")}
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-pink-500/5 to-transparent" />
          <div className="flex flex-col justify-between h-full gap-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-pink-500/10 text-pink-500 shadow-inner">
                  <Video className="size-5" />
                </div>
                <Badge variant="outline" className="text-[10px] uppercase font-bold text-pink-500 border-pink-500/20 bg-pink-500/5">
                  Presenter
                </Badge>
              </div>
              <h3 className="text-lg font-bold tracking-tight mb-2">AI Video Avatar</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Transform scripts and articles into professional-grade presenter videos with custom templates.
              </p>
            </div>
            
            {/* Visual simulation of video timeline */}
            <div className="rounded-2xl border border-border/30 bg-background/40 p-4 flex flex-col justify-between aspect-video relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <span className="size-9 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="size-4 fill-white" />
                </span>
              </div>
              <div className="flex items-center justify-between z-10 w-full text-[10px] font-medium text-pink-500 mt-auto bg-card/80 backdrop-blur-xs p-1.5 rounded-lg border border-border/20">
                <span className="flex items-center gap-1"><Clock className="size-3" /> 00:24</span>
                <span>HD 1080p</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: Avatar Models (Spans 2 columns on large screens) */}
        <div 
          className="group md:col-span-2 relative overflow-hidden rounded-3xl border border-border/40 bg-card p-6 shadow-xs transition-all duration-300 hover:border-emerald-500/30 cursor-pointer hover:shadow-lg hover:shadow-emerald-500/5"
          onClick={() => handleCardClick("/avatar")}
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-500/5 to-transparent" />
          <div className="flex flex-col justify-between h-full gap-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 shadow-inner">
                  <User className="size-5" />
                </div>
                <Badge variant="outline" className="text-[10px] uppercase font-bold text-emerald-500 border-emerald-500/20 bg-emerald-500/5">
                  Studio Models
                </Badge>
              </div>
              <h3 className="text-lg font-bold tracking-tight mb-2">Avatar Customizer</h3>
              <p className="text-muted-foreground text-xs leading-relaxed max-w-xl">
                Upload and train custom digital personas or choose from 50+ built-in high-fidelity avatars tailored for global campaigns.
              </p>
            </div>
            
            {/* Visual simulation of avatar gallery */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
              {[
                { name: "Sarah K.", role: "Corporate", status: "Active", color: "from-blue-500 to-indigo-600" },
                { name: "Marcus L.", role: "Marketing", status: "Active", color: "from-emerald-400 to-teal-600" },
                { name: "Kenji A.", role: "Tech Support", status: "Training", color: "from-amber-400 to-orange-600" },
                { name: "Elena R.", role: "Sales Rep", status: "Active", color: "from-purple-500 to-pink-600" }
              ].map((av, index) => (
                <div key={index} className="rounded-2xl border border-border/20 bg-background/50 p-3 flex flex-col items-center text-center">
                  <div className={`size-10 rounded-full bg-gradient-to-tr ${av.color} flex items-center justify-center text-white font-bold text-xs shadow-sm mb-2`}>
                    {av.name.split(" ")[0][0]}
                  </div>
                  <span className="text-[11px] font-semibold truncate w-full text-foreground">{av.name}</span>
                  <span className="text-[9px] text-muted-foreground truncate w-full mb-1.5">{av.role}</span>
                  <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full ${av.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                    {av.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 5: AI Voice Cloning */}
        <div 
          className="group relative overflow-hidden rounded-3xl border border-border/40 bg-card p-6 shadow-xs transition-all duration-300 hover:border-amber-500/30 cursor-pointer hover:shadow-lg hover:shadow-amber-500/5"
          onClick={() => handleCardClick("/voice-cloning")}
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-amber-500/5 to-transparent" />
          <div className="flex flex-col justify-between h-full gap-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 shadow-inner">
                  <Mic className="size-5" />
                </div>
                <Badge variant="outline" className="text-[10px] uppercase font-bold text-amber-500 border-amber-500/20 bg-amber-500/5">
                  Audio
                </Badge>
              </div>
              <h3 className="text-lg font-bold tracking-tight mb-2">AI Voice Cloning</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Clone any voice in seconds. Generate natural text-to-speech presets in 28+ different languages.
              </p>
            </div>
            
            {/* Visual simulation of soundwaves */}
            <div className="rounded-2xl border border-border/30 bg-background/40 p-4 h-24 flex items-end justify-center gap-1.5 overflow-hidden">
              <span className="w-1.5 bg-amber-500/40 rounded-full h-8 soundwave-bar" />
              <span className="w-1.5 bg-amber-500 rounded-full h-12 soundwave-bar anim-delay-1" />
              <span className="w-1.5 bg-amber-500/60 rounded-full h-16 soundwave-bar anim-delay-2" />
              <span className="w-1.5 bg-amber-500 rounded-full h-14 soundwave-bar anim-delay-3" />
              <span className="w-1.5 bg-amber-500/80 rounded-full h-18 soundwave-bar anim-delay-4" />
              <span className="w-1.5 bg-amber-500 rounded-full h-10 soundwave-bar anim-delay-5" />
              <span className="w-1.5 bg-amber-500/50 rounded-full h-6 soundwave-bar anim-delay-6" />
            </div>
          </div>
        </div>

        {/* Card 6: My Library */}
        <div 
          className="group relative overflow-hidden rounded-3xl border border-border/40 bg-card p-6 shadow-xs transition-all duration-300 hover:border-sky-500/30 cursor-pointer hover:shadow-lg hover:shadow-sky-500/5"
          onClick={() => handleCardClick("/library")}
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-500/5 to-transparent" />
          <div className="flex flex-col justify-between h-full gap-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500 shadow-inner">
                  <Library className="size-5" />
                </div>
                <Badge variant="outline" className="text-[10px] uppercase font-bold text-sky-500 border-sky-500/20 bg-sky-500/5">
                  Assets
                </Badge>
              </div>
              <h3 className="text-lg font-bold tracking-tight mb-2">My Library</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Browse generated campaigns, saved media assets, voice clones, and active script briefs.
              </p>
            </div>
            
            {/* Visual simulation of media assets stack */}
            <div className="rounded-2xl border border-border/30 bg-background/40 p-3.5 space-y-2 mt-2">
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground border-b border-border/20 pb-2">
                <FolderClosed className="size-3.5 text-sky-500" />
                <span className="font-semibold text-foreground truncate">Video_Campaign_2026.mp4</span>
              </div>
              <div className="flex items-center justify-between text-[9px] text-muted-foreground">
                <span>Created 1h ago</span>
                <span className="text-sky-500 font-medium">324.5 MB</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
