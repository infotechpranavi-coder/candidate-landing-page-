"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  DatabaseZap,
  Gauge,
  Radio,
  Sparkles,
  Workflow
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const signals = [
  "CRM commit changed on Northstar",
  "Product usage crossed expansion threshold",
  "Security review is blocking $820K",
  "CFO brief drafted with source links"
];

const actions: Array<{
  label: string;
  icon: LucideIcon;
  border: string;
  activeBorder: string;
  bg: string;
  iconBg: string;
  iconText: string;
  check: string;
}> = [
  {
    label: "Syncing customer data",
    icon: DatabaseZap,
    border: "border-cyan-200",
    activeBorder: "#06b6d4",
    bg: "bg-cyan-50/55",
    iconBg: "bg-white",
    iconText: "text-cyan-700",
    check: "text-cyan-500"
  },
  {
    label: "Scoring account urgency",
    icon: Gauge,
    border: "border-indigo-200",
    activeBorder: "#6366f1",
    bg: "bg-indigo-50/55",
    iconBg: "bg-white",
    iconText: "text-indigo-700",
    check: "text-indigo-500"
  },
  {
    label: "Writing executive summary",
    icon: Sparkles,
    border: "border-violet-200",
    activeBorder: "#8b5cf6",
    bg: "bg-violet-50/55",
    iconBg: "bg-white",
    iconText: "text-violet-700",
    check: "text-violet-500"
  },
  {
    label: "Routing next owner",
    icon: Workflow,
    border: "border-blue-200",
    activeBorder: "#3b82f6",
    bg: "bg-blue-50/55",
    iconBg: "bg-white",
    iconText: "text-blue-700",
    check: "text-blue-500"
  }
];

const sources = ["CRM", "Usage", "Support", "Finance"];

export function HeroLiveSignal() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTick((value) => value + 1);
    }, 900);

    return () => window.clearInterval(timer);
  }, []);

  const activeSignal = signals[tick % signals.length];
  const typedSignal = activeSignal.slice(
    0,
    Math.max(10, 10 + ((tick * 8) % activeSignal.length))
  );

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="relative overflow-hidden rounded-lg border border-blue-200/80 bg-white/84 p-3 shadow-[0_34px_100px_rgba(59,130,246,0.16)] ring-1 ring-indigo-200/50 backdrop-blur-2xl sm:p-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(59,130,246,0.22),transparent_30%),radial-gradient(circle_at_52%_12%,rgba(99,102,241,0.16),transparent_26%),radial-gradient(circle_at_84%_78%,rgba(244,114,182,0.14),transparent_30%)]" />
        <div className="relative grid gap-3 lg:grid-cols-[0.82fr_1.18fr_0.72fr]">
          <section className="rounded-lg border border-cyan-200 bg-cyan-50/45 p-4 shadow-[0_16px_34px_rgba(8,145,178,0.08)]">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 text-white shadow-[0_10px_24px_rgba(59,130,246,0.24)]">
                  <Radio className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-950">
                    Live signal
                  </p>
                  <p className="text-xs text-zinc-500">Revenue graph</p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                Online
              </span>
            </div>

            <div className="rounded-lg bg-gradient-to-br from-zinc-950 via-slate-900 to-cyan-950 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-blue-200">
                <Sparkles className="size-4" />
                Source is reading changes
              </div>
              <motion.p
                className="min-h-12 text-lg font-semibold leading-6"
                key={typedSignal}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                {typedSignal}
                <span className="text-blue-300">_</span>
              </motion.p>
            </div>
          </section>

          <section className="rounded-lg border border-indigo-200 bg-indigo-50/35 p-4 shadow-[0_16px_34px_rgba(79,70,229,0.08)]">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  Working now
                </p>
                <h3 className="mt-1 text-xl font-semibold text-zinc-950">
                  From signal to next move
                </h3>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-[0_10px_24px_rgba(99,102,241,0.24)]">
                <Bot className="size-5" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-4">
              {actions.map((action, index) => {
                const active = (tick + index) % actions.length <= 1;
                const Icon = action.icon;

                return (
                  <motion.div
                    className={cn(
                      "rounded-lg border p-3 shadow-[0_12px_28px_rgba(24,32,56,0.05)]",
                      action.border,
                      action.bg
                    )}
                    key={action.label}
                    animate={{
                      y: active ? -3 : 0,
                      borderColor: active ? action.activeBorder : undefined
                    }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className={cn(
                          "flex size-7 items-center justify-center rounded-lg",
                          action.iconBg,
                          action.iconText
                        )}
                      >
                        <Icon className="size-3.5" />
                      </span>
                      <CheckCircle2
                        className={cn("size-4", active ? action.check : "text-zinc-300")}
                      />
                    </div>
                    <p className="text-xs font-semibold leading-4 text-zinc-700">
                      {action.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-4 rounded-lg border border-blue-200 bg-white/86 p-3">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-blue-700">
                <span>Decision readiness</span>
                <span>{82 + (tick % 9)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-zinc-100">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-400"
                  animate={{ width: `${82 + (tick % 9)}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-rose-200 bg-rose-50/35 p-4 shadow-[0_16px_34px_rgba(244,63,94,0.07)]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-700">
              Connected sources
            </p>
            <div className="mt-4 grid gap-2">
              {sources.map((source, index) => {
                const sourceStyles = [
                  "border-cyan-200 bg-cyan-50 text-cyan-800",
                  "border-indigo-200 bg-indigo-50 text-indigo-800",
                  "border-amber-200 bg-amber-50 text-amber-800",
                  "border-emerald-200 bg-emerald-50 text-emerald-800"
                ];

                return (
                <div
                  className={cn(
                    "flex items-center justify-between rounded-lg border px-3 py-2",
                    sourceStyles[index]
                  )}
                  key={source}
                >
                  <span className="text-sm font-semibold text-zinc-700">
                    {source}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    {index === tick % sources.length ? "Syncing" : "Live"}
                  </span>
                </div>
                );
              })}
            </div>
            <div className="mt-4 rounded-lg border border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 p-3 text-blue-800">
              <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
                <ArrowUpRight className="size-4" />
                Next best action
              </div>
              <p className="text-sm font-semibold leading-5">
                Route security packet to legal owner before forecast review.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
