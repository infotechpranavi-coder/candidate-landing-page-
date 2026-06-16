"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  CalendarClock,
  ClipboardCheck,
  FileText,
  ShieldAlert,
  Radio,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const signals = [
  "Finalist ready",
  "Comp gap +6%",
  "Panel slot open",
  "Offer risk low"
];

const actions: Array<{
  label: string;
  detail: string;
  icon: LucideIcon;
  border: string;
  activeBorder: string;
  bg: string;
  iconBg: string;
  iconText: string;
  check: string;
}> = [
  {
    label: "Fit",
    detail: "92%",
    icon: ClipboardCheck,
    border: "border-emerald-200",
    activeBorder: "#10b981",
    bg: "bg-emerald-50/70",
    iconBg: "bg-white",
    iconText: "text-emerald-700",
    check: "text-emerald-500"
  },
  {
    label: "Comp",
    detail: "Close",
    icon: TrendingUp,
    border: "border-amber-200",
    activeBorder: "#f59e0b",
    bg: "bg-amber-50/70",
    iconBg: "bg-white",
    iconText: "text-amber-700",
    check: "text-amber-500"
  },
  {
    label: "Panel",
    detail: "Thu",
    icon: CalendarClock,
    border: "border-blue-200",
    activeBorder: "#2563eb",
    bg: "bg-blue-50/65",
    iconBg: "bg-white",
    iconText: "text-blue-700",
    check: "text-blue-500"
  },
  {
    label: "Brief",
    detail: "Sent",
    icon: FileText,
    border: "border-slate-200",
    activeBorder: "#475569",
    bg: "bg-slate-50/80",
    iconBg: "bg-white",
    iconText: "text-slate-700",
    check: "text-slate-500"
  }
];

const sources = [
  { label: "ATS stage", state: "Final", tone: "emerald" },
  { label: "Assessment", state: "92%", tone: "blue" },
  { label: "Interview", state: "4.7/5", tone: "slate" },
  { label: "Market comp", state: "+6%", tone: "amber" }
];

export function HeroLiveSignal() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTick((value) => value + 1);
    }, 1800);

    return () => window.clearInterval(timer);
  }, []);

  const activeSignal = signals[tick % signals.length];
  const typedSignal = activeSignal.slice(
    0,
    Math.max(10, 10 + ((tick * 8) % activeSignal.length))
  );

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="relative overflow-hidden rounded-lg border border-slate-200/90 bg-white/90 p-3 shadow-[0_34px_100px_rgba(15,23,42,0.12)] ring-1 ring-blue-100/80 backdrop-blur-2xl sm:p-4">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(240,253,250,0.78),rgba(239,246,255,0.72)_46%,rgba(255,251,235,0.52))]" />
        <div className="relative grid gap-3 lg:grid-cols-[0.86fr_1.2fr_0.78fr]">
          <section className="rounded-lg border border-teal-200 bg-teal-50/55 p-4 shadow-[0_16px_34px_rgba(15,118,110,0.08)]">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-teal-600 to-blue-600 text-white shadow-[0_10px_24px_rgba(20,184,166,0.24)]">
                  <Radio className="size-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                    Employer signal
                  </p>
                  <p className="mt-0.5 text-xs font-semibold leading-4 text-slate-950">
                    Senior PM finalist
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                Live
              </span>
            </div>

            <div className="rounded-lg bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
              <div className="mb-3 flex items-center justify-between gap-3 text-[11px] font-semibold">
                <span className="flex items-center gap-2 text-teal-100">
                  <ShieldAlert className="size-4" />
                  Offer watch
                </span>
                <span className="text-emerald-300">Low risk</span>
              </div>
              <motion.p
                className="min-h-10 text-xs font-semibold leading-5"
                key={typedSignal}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                {typedSignal}
                <span className="text-teal-300">_</span>
              </motion.p>
              <p className="mt-3 border-t border-white/10 pt-3 text-[10px] font-medium leading-4 text-slate-300">
                Strong skills match; close compensation before panel review.
              </p>
            </div>
          </section>

          <section className="rounded-lg border border-blue-200 bg-blue-50/35 p-4 shadow-[0_16px_34px_rgba(37,99,235,0.08)]">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Hiring desk
                </p>
                <h3 className="mt-1 text-lg font-semibold leading-6 text-slate-950">
                  Decision readiness
                </h3>
                <p className="mt-1 text-[11px] font-medium text-slate-500">
                  Candidate data aligned for employer review.
                </p>
              </div>
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-teal-500 text-white shadow-[0_10px_24px_rgba(37,99,235,0.22)]">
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
                      "min-h-24 rounded-lg border p-3 shadow-[0_12px_28px_rgba(24,32,56,0.05)]",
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
                    <p className="text-[11px] font-semibold leading-3 text-slate-500">
                      {action.label}
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-4 text-slate-950">
                      {action.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-white/88 p-3">
              <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-slate-700">
                <span>Employer readiness</span>
                <span>{82 + (tick % 9)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-blue-500"
                  animate={{ width: `${82 + (tick % 9)}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-slate-50/65 p-4 shadow-[0_16px_34px_rgba(15,23,42,0.06)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
              Data sources
            </p>
            <div className="mt-4 grid gap-2">
              {sources.map((source, index) => {
                const sourceStyles = {
                  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
                  blue: "border-blue-200 bg-blue-50 text-blue-700",
                  slate: "border-slate-200 bg-white text-slate-700",
                  amber: "border-amber-200 bg-amber-50 text-amber-700"
                }[source.tone];

                return (
                <div
                  className={cn(
                    "flex min-h-11 items-center justify-between gap-3 rounded-lg border px-3 py-2",
                    sourceStyles
                  )}
                  key={source.label}
                >
                  <span className="text-[11px] font-semibold text-slate-700">
                    {source.label}
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 text-[11px] font-semibold">
                    <span className="size-1.5 rounded-full bg-current" />
                    {index === tick % sources.length ? "Sync" : source.state}
                  </span>
                </div>
                );
              })}
            </div>
            <div className="mt-4 rounded-lg border border-blue-200 bg-gradient-to-br from-white to-blue-50 p-3 text-blue-800">
              <div className="mb-1 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-700">
                <ArrowUpRight className="size-4" />
                Best action
              </div>
              <p className="text-[11px] font-semibold leading-5 text-slate-900">
                Approve +6% band and book final panel.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
