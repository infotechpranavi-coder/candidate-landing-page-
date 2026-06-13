"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  Clock3,
  DatabaseZap,
  FileBarChart,
  Gauge,
  LineChart,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Workflow
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type Accent = "blue" | "indigo" | "rose" | "amber" | "emerald";

type Dashboard = {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accent: Accent;
  summary: string;
  decision: string;
  primaryMetric: string;
  primaryLabel: string;
  confidence: number;
  risk: string;
  impact: string;
  owner: string;
  evidence: string[];
  actions: string[];
  timeline: string[];
  bars: number[];
};

const dashboards: Dashboard[] = [
  {
    title: "Revenue Signal",
    subtitle: "Forecast and pipeline clarity",
    icon: LineChart,
    accent: "blue",
    summary:
      "Enterprise pipeline is healthy, but two late-stage deals need legal and security movement before Friday.",
    decision: "Pull $820K forward by unblocking security review",
    primaryMetric: "$4.82M",
    primaryLabel: "weighted pipeline",
    confidence: 86,
    risk: "Medium risk: 3 commit deals have no legal owner",
    impact: "+18.4% forecast coverage",
    owner: "RevOps and Legal",
    evidence: ["CRM stage changed", "Usage rose 22%", "Security ticket idle"],
    actions: [
      "Assign legal owner to Northstar",
      "Send security packet to Orbital",
      "Refresh Friday forecast narrative"
    ],
    timeline: ["Usage spike", "Buying group active", "Legal delay", "Commit path"],
    bars: [42, 58, 66, 74, 63, 82, 76, 91]
  },
  {
    title: "AI Briefing",
    subtitle: "Executive copilot",
    icon: Bot,
    accent: "indigo",
    summary:
      "The assistant turned open CRM notes, support signals, and usage events into a board-ready account brief.",
    decision: "Send CFO-ready expansion brief with source links",
    primaryMetric: "91%",
    primaryLabel: "answer confidence",
    confidence: 91,
    risk: "Low risk: all claims have linked evidence",
    impact: "12 hours saved this week",
    owner: "Chief of Staff",
    evidence: ["Source links", "Role permissions", "Account history"],
    actions: [
      "Approve board-pack paragraph",
      "Attach account evidence",
      "Push summary to Slack channel"
    ],
    timeline: ["Gather context", "Rank evidence", "Draft narrative", "Ready"],
    bars: [38, 46, 59, 68, 78, 83, 89, 94]
  },
  {
    title: "Workflow Control",
    subtitle: "Autonomous operations",
    icon: Workflow,
    accent: "rose",
    summary:
      "Approvals, renewal risk checks, and sales handoffs are being routed without another spreadsheet ritual.",
    decision: "Close 19 waiting approvals before next standup",
    primaryMetric: "427",
    primaryLabel: "tasks completed",
    confidence: 78,
    risk: "High attention: finance approval queue is growing",
    impact: "31% faster handoffs",
    owner: "Revenue Operations",
    evidence: ["Approval SLA", "Slack handoff", "Finance queue"],
    actions: [
      "Escalate finance exceptions",
      "Auto-close stale enrichment tasks",
      "Route renewal packet to success"
    ],
    timeline: ["Trigger", "Validate", "Route", "Close loop"],
    bars: [52, 70, 61, 86, 73, 58, 88, 79]
  },
  {
    title: "Board Reporting",
    subtitle: "Narratives and metric lineage",
    icon: FileBarChart,
    accent: "amber",
    summary:
      "The report explains what changed, why it changed, and which operating moves leadership should inspect.",
    decision: "Publish Monday pack after metric lineage review",
    primaryMetric: "7 min",
    primaryLabel: "to refresh pack",
    confidence: 83,
    risk: "Medium risk: churn definition changed in warehouse",
    impact: "37% less reporting work",
    owner: "Finance Analytics",
    evidence: ["Metric lineage", "Warehouse diff", "Board template"],
    actions: [
      "Verify churn calculation",
      "Lock Monday executive narrative",
      "Notify owners of changed assumptions"
    ],
    timeline: ["Sync data", "Detect change", "Explain variance", "Publish"],
    bars: [61, 57, 75, 69, 84, 72, 88, 93]
  },
  {
    title: "Team Rhythm",
    subtitle: "Live operating cadence",
    icon: UsersRound,
    accent: "emerald",
    summary:
      "Sales, success, finance, and product are working from the same account truth instead of separate versions.",
    decision: "Focus the next meeting on 4 accounts, not 40 updates",
    primaryMetric: "64",
    primaryLabel: "wins coordinated",
    confidence: 88,
    risk: "Low risk: team ownership is clear",
    impact: "22 hours saved weekly",
    owner: "Revenue Leadership",
    evidence: ["Meeting notes", "Owner activity", "Customer health"],
    actions: [
      "Pin top 4 account moves",
      "Move routine updates async",
      "Share customer-health exceptions"
    ],
    timeline: ["Align", "Prioritize", "Assign", "Follow through"],
    bars: [46, 62, 55, 77, 81, 69, 90, 86]
  }
];

const accentStyles: Record<
  Accent,
  {
    chip: string;
    icon: string;
    bar: string;
    soft: string;
    ring: string;
  }
> = {
  blue: {
    chip: "border-blue-200 bg-blue-50 text-blue-700",
    icon: "bg-blue-500 text-white",
    bar: "from-blue-500 to-cyan-400",
    soft: "bg-blue-50 text-blue-700",
    ring: "ring-blue-400/40"
  },
  indigo: {
    chip: "border-indigo-200 bg-indigo-50 text-indigo-700",
    icon: "bg-indigo-500 text-white",
    bar: "from-indigo-500 to-sky-400",
    soft: "bg-indigo-50 text-indigo-700",
    ring: "ring-indigo-400/40"
  },
  rose: {
    chip: "border-rose-200 bg-rose-50 text-rose-700",
    icon: "bg-rose-500 text-white",
    bar: "from-rose-500 to-orange-400",
    soft: "bg-rose-50 text-rose-700",
    ring: "ring-rose-400/40"
  },
  amber: {
    chip: "border-amber-200 bg-amber-50 text-amber-800",
    icon: "bg-amber-400 text-zinc-950",
    bar: "from-amber-400 to-lime-400",
    soft: "bg-amber-50 text-amber-800",
    ring: "ring-amber-400/40"
  },
  emerald: {
    chip: "border-emerald-200 bg-emerald-50 text-emerald-700",
    icon: "bg-emerald-500 text-white",
    bar: "from-emerald-500 to-blue-400",
    soft: "bg-emerald-50 text-emerald-700",
    ring: "ring-emerald-400/40"
  }
};

const positions = [
  { x: 0, y: 0, scale: 1, opacity: 1, z: 50, rotate: 0 },
  { x: 56, y: 28, scale: 0.94, opacity: 0.34, z: 30, rotate: 2 },
  { x: -58, y: 50, scale: 0.9, opacity: 0.24, z: 20, rotate: -2 }
];

export function LiveProduct({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const rotation = window.setInterval(
      () => setActive((value) => (value + 1) % dashboards.length),
      5200
    );
    const pulse = window.setInterval(() => setTick((value) => value + 1), 700);

    return () => {
      window.clearInterval(rotation);
      window.clearInterval(pulse);
    };
  }, []);

  const orderedDashboards = useMemo(
    () =>
      dashboards.map((dashboard, index) => ({
        dashboard,
        index,
        order: (index - active + dashboards.length) % dashboards.length
      })),
    [active]
  );

  return (
    <div
      className={cn(
        "relative mx-auto h-[490px] w-full max-w-5xl overflow-visible sm:h-[470px]",
        compact && "h-[420px] max-w-4xl sm:h-[430px]"
      )}
    >
      <div className="absolute inset-x-4 top-8 h-[22rem] rounded-lg bg-[radial-gradient(circle_at_18%_25%,rgba(59,130,246,0.22),transparent_32%),radial-gradient(circle_at_74%_18%,rgba(99,102,241,0.18),transparent_30%),radial-gradient(circle_at_58%_82%,rgba(244,114,182,0.16),transparent_28%)]" />
      <div className="absolute inset-x-8 bottom-8 h-24 rounded-[50%] bg-zinc-900/10 blur-3xl" />

      <div className="absolute left-1/2 top-0 w-[min(94vw,920px)] -translate-x-1/2 origin-top scale-[0.85]">
        <div className="mb-3 grid gap-2 sm:grid-cols-5">
          {dashboards.map((dashboard, index) => {
            const Icon = dashboard.icon;
            const isActive = active === index;

            return (
              <button
                className={cn(
                  "group flex min-h-14 items-center gap-2.5 rounded-lg border bg-white/82 p-2.5 text-left shadow-premium-sm backdrop-blur transition",
                  isActive
                    ? "border-zinc-950 ring-2"
                    : "border-zinc-200 hover:border-zinc-300",
                  isActive && accentStyles[dashboard.accent].ring
                )}
                key={dashboard.title}
                onClick={() => setActive(index)}
                type="button"
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-lg transition",
                    isActive
                      ? accentStyles[dashboard.accent].icon
                      : "bg-zinc-100 text-zinc-500 group-hover:bg-zinc-950 group-hover:text-white"
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-zinc-950">
                    {dashboard.title}
                  </span>
                  <span className="block truncate text-xs text-zinc-500">
                    {dashboard.subtitle}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="absolute left-1/2 top-20 w-[min(94vw,920px)] -translate-x-1/2 origin-top scale-[0.85]">
        {orderedDashboards.slice(0, 3).map(({ dashboard, index, order }) => {
          const position = positions[order] ?? positions[2];

          return (
            <DashboardCard
              compact={compact}
              dashboard={dashboard}
              index={index}
              key={dashboard.title}
              position={position}
              tick={tick}
            />
          );
        })}
      </div>
    </div>
  );
}

type DashboardCardProps = {
  dashboard: Dashboard;
  index: number;
  position: (typeof positions)[number];
  tick: number;
  compact: boolean;
};

function DashboardCard({
  dashboard,
  index,
  position,
  tick,
  compact
}: DashboardCardProps) {
  const Icon = dashboard.icon;
  const styles = accentStyles[dashboard.accent];
  const liveConfidence = Math.min(
    98,
    dashboard.confidence + ((tick + index) % 5) - 2
  );
  const liveBars = dashboard.bars.map((bar, barIndex) =>
    Math.max(18, Math.min(98, bar + ((tick + barIndex * 3 + index) % 12) - 5))
  );

  return (
    <motion.article
      className={cn(
        "absolute left-0 top-0 w-full overflow-hidden rounded-lg border border-zinc-950 bg-white/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_8px_32px_rgba(0,0,0,0.1)] backdrop-blur-3xl",
        compact ? "p-3" : "p-4 sm:p-5"
      )}
      animate={{
        x: position.x,
        y: position.y,
        scale: position.scale,
        opacity: position.opacity,
        rotate: position.rotate
      }}
      transition={{ duration: 0.85, ease: [0.21, 0.47, 0.32, 0.98] }}
      style={{ zIndex: position.z }}
    >
      <div className="flex flex-col gap-3 border-b border-zinc-200/80 pb-4 md:flex-row md:items-start md:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-lg shadow-premium-sm",
              styles.icon
            )}
          >
            <Icon className="size-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-zinc-950">
                {dashboard.title}
              </h3>
              <span className={cn("rounded-full border px-2.5 py-1 text-xs font-semibold", styles.chip)}>
                Live
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-500">{dashboard.subtitle}</p>
          </div>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm font-semibold text-zinc-700">
          Owner: {dashboard.owner}
        </div>
      </div>

      <div
        className={cn(
          "grid gap-3 pt-4",
          compact ? "lg:grid-cols-[1fr_0.85fr]" : "lg:grid-cols-[1.08fr_0.92fr]"
        )}
      >
        <div className="space-y-3">
          <div className="rounded-lg border border-zinc-950 bg-white/40 backdrop-blur-md p-3.5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Decision signal
                </p>
                <p className="mt-2 max-w-xl text-base font-semibold leading-6 text-zinc-950">
                  {dashboard.decision}
                </p>
              </div>
              <div className={cn("rounded-lg px-3 py-2 text-sm font-semibold", styles.soft)}>
                {dashboard.impact}
              </div>
            </div>
            {!compact ? (
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                {dashboard.summary}
              </p>
            ) : null}
          </div>

          <div className="grid gap-3 md:grid-cols-[0.62fr_1fr]">
            <div className="rounded-lg border border-zinc-950 bg-white/40 backdrop-blur-md p-3.5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Core metric
              </p>
              <div className="mt-3 flex items-end gap-2">
                <motion.span
                  className="font-display text-3xl font-semibold text-zinc-950"
                  key={`${dashboard.primaryMetric}-${tick}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  {dashboard.primaryMetric}
                </motion.span>
                <ArrowUpRight className="mb-2 size-5 text-emerald-500" />
              </div>
              <p className="mt-1 text-sm text-zinc-500">
                {dashboard.primaryLabel}
              </p>
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-zinc-600">
                  <span>Confidence</span>
                  <span>{liveConfidence}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-zinc-100">
                  <motion.div
                    className={cn("h-full rounded-full bg-gradient-to-r", styles.bar)}
                    animate={{ width: `${liveConfidence}%` }}
                    transition={{ duration: 0.45 }}
                  />
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-zinc-950 bg-white/40 backdrop-blur-md p-3.5 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Movement by week
                </p>
                <Sparkles className="size-4 text-blue-500" />
              </div>
              <div className="grid h-28 grid-cols-8 items-end gap-2">
                {liveBars.map((bar, barIndex) => (
                  <div className="flex h-full flex-col justify-end gap-2" key={barIndex}>
                    <motion.div
                      className={cn("rounded-t-lg bg-gradient-to-t", styles.bar)}
                      animate={{ height: `${bar}%` }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                    <span className="text-center text-[10px] font-semibold text-zinc-400">
                      W{barIndex + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <StatusTile
              icon={AlertTriangle}
              label="Watch item"
              text={dashboard.risk}
              tone="warning"
            />
            <StatusTile
              icon={ShieldCheck}
              label="Evidence"
              text={`${dashboard.evidence.length} verified signals`}
              tone="success"
            />
          </div>

          {!compact ? (
            <div className="rounded-lg border border-zinc-950 bg-white/40 backdrop-blur-md p-3.5 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <MessagesSquare className="size-4 text-zinc-500" />
                <p className="text-sm font-semibold text-zinc-950">
                  Source recommendation
                </p>
              </div>
              <div className="space-y-3">
                {dashboard.actions.map((action, actionIndex) => (
                  <motion.div
                    className="flex items-start gap-3 rounded-lg border border-zinc-950 bg-white/50 p-2.5 backdrop-blur-sm"
                    key={action}
                    animate={{
                      borderColor:
                        (tick + actionIndex) % 3 === 0 ? "#3b82f6" : "#09090b"
                    }}
                    transition={{ duration: 0.35 }}
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-blue-500" />
                    <span className="text-sm font-medium leading-5 text-zinc-700">
                      {action}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="rounded-lg border border-zinc-950 bg-white/40 p-3.5 text-zinc-950 backdrop-blur-md shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
                Operating path
              </span>
              <Gauge className="size-4 text-blue-300" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {dashboard.timeline.map((item, stepIndex) => {
                const isCurrent = (tick + index) % dashboard.timeline.length === stepIndex;

                return (
                  <div className="min-w-0" key={item}>
                    <motion.div
                      className={cn(
                        "mb-2 h-1.5 rounded-full",
                        isCurrent ? "bg-blue-500" : "bg-zinc-950/20"
                      )}
                      animate={{ opacity: isCurrent ? [0.55, 1, 0.55] : 0.55 }}
                      transition={{ duration: 1.1, repeat: isCurrent ? Infinity : 0 }}
                    />
                    <p className="truncate text-xs font-semibold text-zinc-950">
                      {item}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function StatusTile({
  icon: Icon,
  label,
  text,
  tone
}: {
  icon: LucideIcon;
  label: string;
  text: string;
  tone: "warning" | "success";
}) {
  return (
    <div className="rounded-lg border border-zinc-950 bg-white/40 p-4 backdrop-blur-md shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <span
          className={cn(
            "flex size-8 items-center justify-center rounded-lg",
            tone === "warning"
              ? "bg-amber-50 text-amber-700"
              : "bg-emerald-50 text-emerald-700"
          )}
        >
          <Icon className="size-4" />
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
          {label}
        </span>
      </div>
      <p className="text-sm font-semibold leading-5 text-zinc-800">{text}</p>
    </div>
  );
}

export function MiniWorkflow({ currentStep = -1 }: { currentStep?: number }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (currentStep !== -1) return;
    const timer = window.setInterval(() => setTick((value) => value + 1), 500);
    return () => window.clearInterval(timer);
  }, [currentStep]);

  const steps = [
    { icon: DatabaseZap, label: "Unify account data", detail: "Syncing 14 sources" },
    { icon: Bot, label: "Score urgency with AI", detail: "Analyzing risk factors" },
    { icon: Clock3, label: "Route next action", detail: "Finding best owner" },
    { icon: Check, label: "Close the loop", detail: "System updated" },
    { icon: CheckCircle2, label: "Verify execution", detail: "Checking logs" },
    { icon: MessagesSquare, label: "Notify team", detail: "Sending summary" }
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const active = currentStep !== -1 ? currentStep === index + 1 : (tick + index) % steps.length <= 1;

        return (
          <motion.div
            className={cn(
              "relative overflow-hidden flex items-center gap-4 rounded-xl p-3.5 transition-all duration-500",
              active 
                ? "border border-blue-500/50 bg-zinc-900/90 shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)]" 
                : "border border-white/5 bg-white/[0.02] shadow-sm"
            )}
            key={step.label}
            animate={{
              scale: active ? 1.02 : 1,
              y: active ? -2 : 0,
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {/* Live scanning line effect for active state */}
            {active && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent skew-x-12"
                animate={{ x: ["-200%", "200%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            )}
            
            {/* Ambient glow for active state */}
            {active && (
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 blur-xl"
                animate={{ opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            )}

            <div
              className={cn(
                "relative flex size-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-500",
                active 
                  ? "border-blue-500/30 bg-blue-500/10 text-blue-400" 
                  : "border-white/5 bg-white/5 text-zinc-500"
              )}
            >
              <Icon className="size-4 relative z-10" />
              {active && (
                <motion.span
                  className="absolute inset-0 rounded-lg border border-blue-400/50"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </div>
            
            <div className="flex-1 min-w-0 relative z-10">
              <span className={cn(
                "block text-sm font-semibold tracking-tight transition-colors duration-500",
                active ? "text-white" : "text-zinc-400"
              )}>
                {step.label}
              </span>
              {active && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="flex items-center gap-2 mt-1"
                >
                  <span className="flex size-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,1)] relative">
                    <span className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-75"></span>
                  </span>
                  <span className="text-xs font-medium text-blue-300">
                    {step.detail}
                    <motion.span
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >...</motion.span>
                  </span>
                </motion.div>
              )}
            </div>
            
            {active && (
              <motion.div
                className="relative z-10 flex size-6 items-center justify-center rounded-full bg-blue-500/20 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Sparkles className="size-3.5" />
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
