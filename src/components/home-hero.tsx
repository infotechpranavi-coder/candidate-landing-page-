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

const navItems = ["Product", "AI", "Customers", "Pricing"];

export function HomeHero() {
  return (
    <section className="relative min-h-[92svh] border-b border-zinc-200/80 bg-[#fbfbf7]">
      <div className="absolute inset-0 bg-soft-grid bg-[size:42px_42px]" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white to-transparent" />
      <Navigation />
      <div className="relative mx-auto flex min-h-[calc(92svh-88px)] max-w-7xl flex-col justify-center px-5 pb-16 pt-8 sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <motion.div
            className="mb-7 flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-zinc-700 shadow-premium-sm backdrop-blur"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="size-4 text-blue-500" />
            Introducing Source Atlas, the AI operating layer for revenue teams
          </motion.div>
          <motion.h1
            className="font-display text-[clamp(3.2rem,8vw,7.6rem)] font-semibold leading-[0.91] tracking-normal bg-gradient-to-r from-blue-500 via-orange-400 to-blue-500 bg-[length:200%_auto] bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, backgroundPosition: ["0% 50%", "200% 50%"] }}
            transition={{ 
              opacity: { duration: 0.8, delay: 0.08 },
              y: { duration: 0.8, delay: 0.08 },
              backgroundPosition: { duration: 2, ease: "linear", repeat: Infinity }
            }}
          >
            Run the business from one living signal.
          </motion.h1>
          <motion.p
            className="mt-7 max-w-3xl text-lg leading-8 text-zinc-600 sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18 }}
          >
            Source connects your customer data, revenue workflows, and executive
            reporting into a calm AI workspace that knows what changed and what
            to do next.
          </motion.p>
          <motion.div
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28 }}
          >
            <Button size="lg">
              Start free trial
              <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="secondary">
              <Play className="size-4" />
              Book a live demo
            </Button>
          </motion.div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-zinc-500">
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-blue-500" />
              SOC 2 ready
            </span>
            <span className="flex items-center gap-2">
              <BadgeCheck className="size-4 text-blue-500" />
              4.9 customer rating
            </span>
            <span className="flex items-center gap-2">
              <LockKeyhole className="size-4 text-blue-500" />
              Role-aware AI
            </span>
          </div>
        </div>
        <div className="relative mt-8 sm:mt-6">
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
        <span className="flex size-10 items-center justify-center rounded-lg bg-zinc-950 text-white shadow-premium-sm">
          <Cpu className="size-5" />
        </span>
        <span className="font-display text-lg font-semibold">Source</span>
      </a>
      <nav className="hidden items-center gap-1 rounded-full border border-zinc-200 bg-white/75 p-1 shadow-premium-sm backdrop-blur lg:flex">
        {navItems.map((item) => (
          <a
            className="rounded-full px-4 py-2 text-sm font-semibold text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950"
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
