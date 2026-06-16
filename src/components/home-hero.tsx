"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Cpu,
  LockKeyhole,
  Play,
  ShieldCheck,
  Sparkles
} from "lucide-react";

import { HeroLiveSignal } from "@/components/hero-live-signal";
import { Button } from "@/components/ui/button";

const navItems = ["Product", "AI", "Outcomes", "Pricing"];

export function HomeHero() {
  return (
    <section className="relative min-h-[88svh] border-b border-blue-100 bg-[#edf7ff]">
      <div className="absolute inset-0 bg-soft-grid bg-[size:42px_42px]" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white to-transparent" />
      <Navigation />
      <div className="relative mx-auto grid min-h-[calc(88svh-88px)] max-w-7xl items-center gap-8 px-5 pb-12 pt-6 sm:px-8 lg:grid-cols-[0.72fr_1fr]">
        <div className="flex max-w-2xl flex-col items-start text-left">
          <motion.div
            className="mb-5 flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-zinc-700 shadow-premium-sm backdrop-blur"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="size-4 text-blue-500" />
            Introducing Source Atlas, the AI hiring layer for enterprise employers
          </motion.div>
          <motion.h1
            className="animated-heading-gradient bg-clip-text font-display text-[clamp(1.9rem,3.6vw,3.65rem)] font-semibold leading-[1.04] tracking-normal text-transparent"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              opacity: { duration: 0.8, delay: 0.08 },
              y: { duration: 0.8, delay: 0.08 }
            }}
          >
            Hire stronger teams from one living talent signal.
          </motion.h1>
          <motion.p
            className="mt-4 max-w-xl text-sm leading-6 text-zinc-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18 }}
          >
            Source connects candidate profiles, skills evidence, interview
            feedback, and labor-market signals into one AI workspace that shows
            who is ready, compatible, and likely to accept.
          </motion.p>
          <motion.div
            className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28 }}
          >
            <Button size="lg">
              Start hiring faster
              <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="secondary">
              <Play className="size-4" />
              Book talent demo
            </Button>
          </motion.div>
          <div className="mt-6 flex flex-wrap items-center justify-start gap-x-4 gap-y-2 text-xs font-medium text-zinc-500">
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-blue-500" />
              Verified candidate data
            </span>
            <span className="flex items-center gap-2">
              <BadgeCheck className="size-4 text-blue-500" />
              37% faster shortlists
            </span>
            <span className="flex items-center gap-2">
              <LockKeyhole className="size-4 text-blue-500" />
              Role-fit intelligence
            </span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-3xl origin-center lg:mx-0 lg:ml-auto">
          <HeroLiveSignal />
        </div>
      </div>
    </section>
  );
}

function Navigation() {
  return (
    <header className="relative z-50 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
      <a className="flex items-center gap-3" href="#">
        <span className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-premium-sm">
          <Cpu className="size-5" />
        </span>
        <span className="font-display text-base font-semibold text-orange-950">Source</span>
      </a>
      <nav className="hidden items-center gap-1 rounded-full border border-zinc-200 bg-white/75 p-1 shadow-premium-sm backdrop-blur lg:flex">
        {navItems.map((item) => (
          <a
            className="rounded-full px-3.5 py-2 text-xs font-semibold text-zinc-600 transition hover:bg-orange-50 hover:text-orange-700"
            href={`#${item.toLowerCase()}`}
            key={item}
          >
            {item}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <Button className="hidden sm:inline-flex" variant="ghost">
          Sign in
        </Button>
        <Button variant="default">
          Try free
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </header>
  );
}
