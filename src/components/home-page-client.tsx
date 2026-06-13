"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  ChevronRight,
  CircleHelp,
  Cpu,
  Gauge,
  GitBranch,
  Globe2,
  Layers3,
  Sparkles,
  Star,
  Workflow,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { LiveProduct, MiniWorkflow } from "@/components/live-product";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const logos = ["NOVA", "Helio", "Mercury", "Aster", "Vertex", "Field", "Lumina", "Aura", "Strata", "Nexus", "Pulse", "Zenith"];

const features = [
  {
    icon: Layers3,
    title: "One operating graph",
    text: "Source turns CRM records, product events, support history, and finance data into a single system of context."
  },
  {
    icon: Bot,
    title: "AI that knows the business",
    text: "Every answer is grounded in live company data, permissioned by role, and backed by source links."
  },
  {
    icon: Workflow,
    title: "Workflows that finish",
    text: "Trigger approvals, route exceptions, write briefs, and update systems without asking teams to babysit another tool."
  },
  {
    icon: BarChart3,
    title: "Narrative analytics",
    text: "Dashboards explain what changed, why it matters, and which move should happen before Monday."
  }
];

const aiCapabilities = [
  "Pipeline risk summaries with account-level reasoning",
  "Board pack drafts that refresh from trusted metrics",
  "Autonomous handoffs across sales, success, and finance",
  "Role-aware answers with audit trails and approvals"
];

const integrations = [
  "Salesforce",
  "HubSpot",
  "Stripe",
  "Snowflake",
  "Slack",
  "Linear",
  "Notion",
  "Segment",
  "Zendesk",
  "Google Workspace",
  "Microsoft Teams",
  "Looker"
];

const integrationAccents = [
  "from-blue-400 via-cyan-300 to-sky-400",
  "from-indigo-400 via-violet-300 to-fuchsia-400",
  "from-rose-400 via-orange-300 to-amber-300",
  "from-emerald-400 via-blue-300 to-cyan-400"
];

const stories = [
  {
    company: "Northstar Cloud",
    quote:
      "Source replaced a weekly ritual of spreadsheet archaeology with a live operating rhythm our executives actually trust.",
    name: "Maya Chen",
    role: "Chief Revenue Officer",
    result: "31% faster forecast close"
  },
  {
    company: "Orbital Finance",
    quote:
      "The product feels less like a dashboard and more like a very calm chief of staff for every revenue meeting.",
    name: "Julian Price",
    role: "VP Revenue Operations",
    result: "$18M expansion surfaced"
  },
  {
    company: "Brightline AI",
    quote:
      "Our customer teams now see renewal risk, adoption, open work, and next steps in one place. No more theater.",
    name: "Priya Raman",
    role: "Head of Customer Success",
    result: "22 hours saved weekly"
  }
];

const pricing = [
  {
    name: "Launch",
    price: "$49",
    description: "For teams turning scattered data into a reliable weekly operating cadence.",
    features: ["5 workspaces", "AI summaries", "Core integrations", "Weekly executive reports"],
    cta: "Start free"
  },
  {
    name: "Scale",
    price: "$149",
    description: "For growing revenue teams that need automation, governance, and deeper analytics.",
    features: ["Unlimited workflows", "Advanced permissions", "Live board packs", "Priority support"],
    cta: "Try Scale",
    highlighted: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For global operators with strict security, custom data models, and complex approvals.",
    features: ["SSO and SCIM", "Dedicated success", "Custom controls", "Private deployment options"],
    cta: "Contact sales"
  }
];

const faqs = [
  {
    q: "How quickly can Source be live?",
    a: "Most teams connect their first systems in one afternoon and ship an executive-ready workspace in the first week."
  },
  {
    q: "Does the AI train on our data?",
    a: "No. Source uses your data to answer your team, respects permissions, and keeps every generated insight traceable."
  },
  {
    q: "Can we keep our existing CRM and BI tools?",
    a: "Yes. Source sits above your systems, orchestrates work across them, and makes them easier to trust."
  },
  {
    q: "Who is this built for?",
    a: "Revenue leaders, RevOps, finance, customer success, and founders who want one operating layer for decisions."
  }
];

export default function Home() {
  return (
    <>
      <SocialProof />
      <ProductShowcase />
      <FeatureSection />
      <InteractiveDemo />
      <AISection />
      <AutomationAnalytics />
      <Integrations />
      <CustomerStories />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}

function SocialProof() {
  const repeatedLogos = [...logos, ...logos, ...logos];

  return (
    <AnimatedSection className="relative overflow-hidden border-b border-white/10 bg-zinc-950 py-14">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-zinc-950 to-zinc-950"></div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-sm font-semibold text-zinc-400">
          Trusted by operators who would rather make decisions than maintain dashboards
        </p>
        <div className="relative mt-10 flex overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-zinc-950 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-zinc-950 to-transparent" />
          <motion.div
            className="flex w-max gap-4"
            animate={{ x: ["0%", "-33.333%"] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          >
            {repeatedLogos.map((logo, i) => (
              <div
                className="group relative w-56 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5 px-6 py-6 text-center font-display text-lg font-semibold text-zinc-300 backdrop-blur-lg shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] transition-colors hover:border-blue-500/50 hover:bg-white/10"
                key={`${logo}-${i}`}
              >
                <motion.div
                  className="absolute inset-0 w-full bg-gradient-to-r from-transparent via-blue-300/10 to-transparent"
                  animate={{ x: ["-150%", "150%"] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                    delay: (i % logos.length) * 0.4
                  }}
                />
                <span className="relative z-10">{logo}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}

function ProductShowcase() {
  return (
    <AnimatedSection className="bg-[#f7f8f4] py-24" id="product">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="Product showcase"
          title="The dashboard stack your leadership team always wanted."
          text="Analytics, AI assistance, workflows, reporting, and team activity rotate through one live workspace. Each layer is built from real components and live state."
        />
        <div className="mt-10">
          <LiveProduct />
        </div>
      </div>
    </AnimatedSection>
  );
}

function FeatureSection() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  return (
    <AnimatedSection className="relative overflow-hidden bg-zinc-50/50 py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[800px] rounded-full bg-gradient-to-tr from-blue-300/30 via-indigo-300/30 to-rose-300/30 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="Features"
          title="A calmer way to run high-stakes revenue work."
          text="Source feels polished because it removes operational drag from the people carrying the number."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isActive = activeFeature === feature.title;
            return (
              <motion.article
                className={cn(
                  "relative cursor-pointer rounded-xl border p-6 transition-all duration-300 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_8px_32px_rgba(0,0,0,0.06)]",
                  isActive
                    ? "border-zinc-950 bg-white/20 shadow-[0_0_0_1px_rgba(9,9,11,1)]"
                    : "border-zinc-950/20 bg-white/5 hover:border-zinc-950/40 hover:bg-white/10"
                )}
                key={feature.title}
                onClick={() => setActiveFeature(isActive ? null : feature.title)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <div className={cn(
                  "mb-6 flex size-11 items-center justify-center rounded-lg transition-colors duration-300",
                  isActive
                    ? "bg-blue-500 text-white shadow-[0_8px_16px_rgba(59,130,246,0.24)]"
                    : "bg-zinc-950 text-white"
                )}>
                  <Icon className="size-5" />
                </div>
                <h3 className="text-lg font-semibold text-black">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-black">
                  {feature.text}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}

function InteractiveDemo() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // 0 = Anomaly detected
    // 1 = Workflow step 1
    // 2 = Workflow step 2
    // 3 = Workflow step 3
    // 4 = Workflow step 4 (resolved)
    const timer = window.setInterval(() => setStep((value) => (value + 1) % 5), 2000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <AnimatedSection className="bg-zinc-950 py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">
            Interactive demo
          </p>
          <motion.h2
            className="mt-4 font-display text-4xl font-semibold leading-tight bg-gradient-to-r from-blue-500 via-orange-400 to-blue-500 bg-[length:200%_auto] bg-clip-text text-transparent sm:text-5xl"
            animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
            transition={{ duration: 2, ease: "linear", repeat: Infinity }}
          >
            Watch work move before anyone opens another tab.
          </motion.h2>
          <p className="mt-5 text-lg leading-8 text-zinc-300">
            Source keeps decisions flowing by combining context, automation, and AI narration in one responsive surface.
          </p>
          <Button className="mt-8" variant="tint">
            Explore the workspace
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 shadow-premium-lg backdrop-blur-md">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {["Forecast", "Renewals", "Expansion", "Escalations", "Churn Risk", "New Logos"].map(
              (label, index) => {
                const isAnomaly = step === 0 && label === "Renewals";
                const isResolving = step > 0 && step < 6 && label === "Renewals";
                
                return (
                <motion.div
                  className={cn(
                    "relative overflow-hidden rounded-lg border p-4 transition-all duration-500",
                    isAnomaly 
                      ? "border-rose-500/50 bg-rose-500/10 shadow-[0_0_20px_rgba(244,63,94,0.3)]" 
                      : "border-white/5 bg-white/5 shadow-sm"
                  )}
                  key={label}
                  animate={{ y: isAnomaly ? -4 : 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className={cn("flex items-center justify-between", isAnomaly ? "text-rose-400" : "text-white")}>
                    <span className="text-sm font-semibold">{label}</span>
                    <Zap className={cn("size-4 transition-colors duration-500", isAnomaly ? "text-rose-400" : "text-blue-400")} />
                  </div>
                  
                  {isAnomaly && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-rose-500/0 via-rose-500/10 to-rose-500/0 skew-x-12"
                      animate={{ x: ["-200%", "200%"] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    />
                  )}

                  <div className="mt-6 h-2 rounded-full bg-white/10 border-none">
                    <motion.div
                      className={cn("h-full rounded-full transition-colors duration-500", isAnomaly ? "bg-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.8)]" : "bg-blue-400")}
                      animate={{ 
                        width: isAnomaly 
                          ? "92%" 
                          : isResolving
                            ? "70%"
                            : [`${45 + (index % 4) * 8}%`, `${72 + (index % 3) * 6}%`] 
                      }}
                      transition={{
                        duration: isAnomaly ? 0.4 : 1.8,
                        repeat: isAnomaly || isResolving ? 0 : Infinity,
                        repeatType: "reverse"
                      }}
                    />
                  </div>
                  
                  {/* Live AI signal ping if anomalous */}
                  {isAnomaly && (
                    <span className="absolute top-4 right-10 flex size-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"></span>
                      <span className="relative inline-flex size-2.5 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,1)]"></span>
                    </span>
                  )}
                </motion.div>
                );
              }
            )}
          </div>
          <div className="mt-6">
            <MiniWorkflow currentStep={step} />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

function AISection() {
  const [tick, setTick] = useState(0);
  const liveMessages = [
    "Scanning product usage across 18 enterprise accounts...",
    "Found security review delay on three high-value opportunities.",
    "Drafting CFO-ready recommendation with source evidence.",
    "Syncing next actions to sales, success, and legal owners."
  ];

  const activeMessage = liveMessages[tick % liveMessages.length];
  const typedMessage = activeMessage.slice(0, 34 + ((tick * 9) % activeMessage.length));

  useEffect(() => {
    const timer = window.setInterval(() => setTick((value) => value + 1), 850);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <AnimatedSection className="relative overflow-hidden bg-[#fbfbf7] py-32 text-zinc-900" id="ai">
      {/* Live motion background */}
      <motion.div
        className="absolute left-[-10%] top-0 h-96 w-[50rem] rounded-full bg-gradient-to-br from-blue-300/30 via-indigo-300/20 to-transparent blur-[120px]"
        animate={{ x: [0, 100, 0], y: [0, 50, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-10%] bottom-0 h-96 w-[50rem] rounded-full bg-gradient-to-tl from-cyan-300/30 via-blue-300/20 to-transparent blur-[120px]"
        animate={{ x: [0, -100, 0], y: [0, -50, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid overlay for premium technical feel */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        {/* Left Side: Capabilities */}
        <div className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
            AI Capabilities
          </p>
          <motion.h2
            className="mt-6 font-display text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-600 bg-clip-text text-transparent">
              Answers with judgment, context, and receipts.
            </span>
          </motion.h2>
          <p className="mt-6 text-lg leading-8 text-zinc-600">
            Source does more than summarize. It connects the operational dots,
            recommends the next move, and shows the evidence behind every
            recommendation.
          </p>

          <div className="mt-12 space-y-4 relative">
            {/* Connecting line simulating data flow to the right card */}
            <div className="absolute -right-12 top-1/2 hidden h-[2px] w-24 bg-gradient-to-r from-blue-500/0 via-blue-400/50 to-blue-500 lg:block">
              <motion.div
                className="h-full w-full bg-gradient-to-r from-transparent via-blue-200 to-transparent opacity-80"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </div>

            {[
              "Retention risk summaries with employee-level reasoning",
              "Performance reviews drafted from trusted metrics",
              "Autonomous handoffs across management, HR, and finance",
              "Role-aware answers with privacy controls and approvals"
            ].map((capability, index) => {
              const active = tick % 4 === index;
              return (
                <motion.div
                  className={cn(
                    "relative flex items-center gap-4 rounded-xl border p-4 transition-all duration-500",
                    active
                      ? "border-blue-500/30 bg-blue-50/80 shadow-[0_4px_20px_rgba(59,130,246,0.15)]"
                      : "border-zinc-200 bg-white/60 shadow-sm"
                  )}
                  key={capability}
                  animate={{
                    x: active ? 10 : 0,
                    borderColor: active ? "rgba(59,130,246,0.4)" : "rgba(228,228,231,1)"
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-r from-blue-400/0 via-blue-400/10 to-indigo-400/0 blur-xl transition-opacity duration-500",
                      active ? "opacity-100" : "opacity-0"
                    )}
                  />
                  <motion.span
                    className={cn(
                      "relative flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-500",
                      active ? "bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]" : "bg-zinc-100 text-zinc-400"
                    )}
                  >
                    <Check className="size-5" />
                  </motion.span>
                  <span className={cn("relative z-10 text-sm font-medium transition-colors duration-500", active ? "text-zinc-900" : "text-zinc-600")}>
                    {capability}
                  </span>
                  <motion.span
                    className={cn(
                      "relative z-10 ml-auto hidden rounded-full border px-2.5 py-1 text-xs font-semibold sm:inline-flex transition-colors duration-500",
                      active ? "border-blue-200 bg-blue-100 text-blue-700" : "border-zinc-200 bg-zinc-50 text-zinc-500"
                    )}
                  >
                    {active ? "Analyzing" : "Synced"}
                  </motion.span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Interactive AI Card */}
        <div className="relative z-10">
          <motion.div
            className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500/30 via-indigo-500/20 to-cyan-500/30 blur-2xl"
            animate={{ opacity: [0.5, 0.8, 0.5], scale: [0.98, 1.02, 0.98] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="relative rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-2xl backdrop-blur-xl">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-zinc-200 pb-5">
              <div className="flex items-center gap-4">
                <motion.div
                  className="relative flex size-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-[0_0_25px_rgba(59,130,246,0.5)]"
                >
                  <Bot className="size-7" />
                  <motion.div
                    className="absolute inset-0 rounded-xl border border-white/20"
                    animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900">Source AI</h3>
                  <p className="text-sm font-medium text-zinc-500">Employee data reasoning</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Live thinking
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div className="mt-6 space-y-4">
              <div className="relative rounded-xl border border-zinc-200 bg-zinc-50/50 p-5 shadow-inner">
                <div className="mb-4 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-500">
                  <span className="flex items-center gap-2">
                    <Sparkles className="size-4 text-blue-500" />
                    Streaming analysis
                  </span>
                  <span className="text-blue-600">Confidence {91 + (tick % 7)}%</span>
                </div>
                <motion.p
                  className="min-h-[3.5rem] text-sm leading-relaxed text-zinc-700"
                  initial={false}
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {typedMessage}
                  <motion.span
                    className="ml-1.5 inline-block h-4 w-1 rounded-sm bg-blue-500 align-middle shadow-[0_0_8px_rgba(59,130,246,0.4)]"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                </motion.p>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-zinc-200">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                    animate={{ width: `${58 + ((tick * 9) % 38)}%` }}
                    transition={{ duration: 0.55 }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                {[
                  "Flight risk identified after engagement score dropped below the historical retention threshold.",
                  "The Q3 attrition risk is concentrated in three engineering teams with delayed promotion cycles.",
                  "Recommended action: flag for manager 1:1, review compensation bands, and notify HR business partner."
                ].map((message, index) => (
                  <motion.div
                    className={cn(
                      "relative rounded-xl border p-4 text-sm font-medium leading-relaxed shadow-sm transition-all duration-500",
                      tick % 3 === index
                        ? "border-blue-500/30 bg-blue-50 text-zinc-900 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                        : index === 1 
                          ? "border-rose-200 bg-rose-50 text-rose-900" 
                          : "border-zinc-200 bg-white/60 text-zinc-600"
                    )}
                    animate={{
                      x: tick % 3 === index ? 6 : 0,
                    }}
                    transition={{ duration: 0.4 }}
                    key={message}
                  >
                    {tick % 3 === index && (
                      <motion.div
                        className="absolute inset-y-0 left-0 w-1 rounded-l-xl bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                        layoutId="active-message-indicator"
                      />
                    )}
                    {message}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Evidence Chips */}
            <div className="mt-6 grid grid-cols-4 gap-3">
              {[
                "Survey sentiment",
                "Tenure threshold crossed",
                "Comp ratio lowered",
                "1:1 frequency updated"
              ].map((item, index) => (
                <motion.div
                  className={cn(
                    "relative overflow-hidden rounded-lg border p-3 shadow-inner transition-all duration-500",
                    tick % 4 === index
                      ? "border-blue-300 bg-blue-50 shadow-[0_0_10px_rgba(59,130,246,0.15)]"
                      : "border-zinc-200 bg-white"
                  )}
                  key={item}
                  animate={{
                    y: [0, index % 2 === 0 ? -3 : 3, 0],
                  }}
                  transition={{
                    y: { duration: 3 + index * 0.2, repeat: Infinity, ease: "easeInOut" }
                  }}
                >
                  <span className="mb-2.5 block h-1.5 overflow-hidden rounded-full bg-zinc-100">
                    <motion.span
                      className="block h-full rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 shadow-[0_0_8px_rgba(59,130,246,0.4)]"
                      animate={{ width: `${35 + ((tick + index * 13) % 62)}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </span>
                  <span className={cn("text-[10px] font-bold uppercase leading-tight tracking-wider transition-colors duration-500", tick % 4 === index ? "text-blue-700" : "text-zinc-500")}>
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

function AutomationAnalytics() {
  return (
    <AnimatedSection className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 lg:grid-cols-2">
        <Panel
          icon={GitBranch}
          title="Automation that respects the org chart."
          text="Build workflows that know the customer, route to the right owner, and pause when human judgment matters."
          stats={["99.98% uptime", "12K actions weekly", "8 approval paths"]}
        />
        <Panel
          icon={Gauge}
          title="Analytics that explain movement."
          text="Every chart comes with a narrative layer, so teams understand the change before the meeting starts."
          stats={["4.8x faster QBRs", "37% less reporting work", "Live metric lineage"]}
        />
      </div>
    </AnimatedSection>
  );
}

function Integrations() {
  const firstRow = integrations.slice(0, 6);
  const secondRow = integrations.slice(6);

  return (
    <AnimatedSection className="relative overflow-hidden bg-zinc-950 py-24">
      <motion.div
        className="absolute left-[-18%] top-20 h-52 w-[56rem] rounded-full bg-gradient-to-r from-blue-300/42 via-cyan-300/30 to-indigo-300/36 blur-3xl"
        animate={{
          x: ["-10%", "28%", "-10%"],
          y: [0, 32, 0],
          opacity: [0.44, 0.86, 0.44]
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-22%] bottom-8 h-52 w-[52rem] rounded-full bg-gradient-to-r from-rose-300/34 via-amber-200/34 to-emerald-300/34 blur-3xl"
        animate={{
          x: ["12%", "-24%", "12%"],
          y: [18, -24, 18],
          opacity: [0.36, 0.78, 0.36]
        }}
        transition={{ duration: 10.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="Integrations"
          title="Connect the systems you already trust."
          text="Source becomes the operating layer above your CRM, warehouse, support desk, docs, and team chat."
          theme="dark"
        />
        <div className="relative mt-12 overflow-hidden py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-zinc-950 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-zinc-950 to-transparent" />
          <IntegrationMarquee items={firstRow} direction="left" />
          <IntegrationMarquee items={secondRow} direction="right" offset />
        </div>
      </div>
    </AnimatedSection>
  );
}

function IntegrationMarquee({
  items,
  direction,
  offset = false
}: {
  items: string[];
  direction: "left" | "right";
  offset?: boolean;
}) {
  const repeated = [...items, ...items, ...items];

  return (
    <motion.div
      className={cn("flex w-max gap-3 py-2", offset && "ml-[-9rem]")}
      animate={{ x: direction === "left" ? ["0%", "-33.333%"] : ["-33.333%", "0%"] }}
      transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
    >
      {repeated.map((integration, index) => (
        <IntegrationCard
          integration={integration}
          index={index}
          key={`${integration}-${index}`}
        />
      ))}
    </motion.div>
  );
}

function IntegrationCard({
  integration,
  index
}: {
  integration: string;
  index: number;
}) {
  return (
    <motion.div
      className="group relative flex min-h-20 w-72 shrink-0 items-center gap-4 overflow-hidden rounded-lg border border-white/10 bg-white/5 p-4 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] backdrop-blur-xl sm:w-80 transition-colors hover:border-white/20 hover:bg-white/10"
      animate={{
        y: [0, index % 2 === 0 ? -7 : 7, 0],
        rotate: [0, index % 2 === 0 ? 0.35 : -0.35, 0]
      }}
      whileHover={{
        y: -12,
        scale: 1.04,
        transition: { duration: 0.24 }
      }}
      transition={{
        duration: 4 + (index % 5) * 0.28,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.04
      }}
    >
      <motion.span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-premium-sm",
          integrationAccents[index % integrationAccents.length]
        )}
        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
        transition={{
          duration: 2.7 + (index % 4) * 0.22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Globe2 className="size-4" />
      </motion.span>
      <span className="text-base font-semibold text-white">
        {integration}
      </span>
      <span className="ml-auto size-2 rounded-full bg-blue-400 shadow-[0_0_18px_rgba(96,165,250,0.85)]" />
    </motion.div>
  );
}

function CustomerStories() {
  return (
    <AnimatedSection className="bg-white py-24" id="customers">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="Customer stories"
          title="Built for teams that operate with taste and urgency."
          text="Revenue organizations use Source to replace fragile rituals with trusted systems."
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {stories.map((story) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-6 shadow-premium-sm"
              key={story.company}
            >
              <div className="mb-5 flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star className="size-4 fill-current" key={index} />
                ))}
              </div>
              <p className="text-lg leading-8 text-zinc-800">
                &ldquo;{story.quote}&rdquo;
              </p>
              <div className="mt-8 flex items-end justify-between gap-4">
                <div>
                  <p className="font-semibold">{story.name}</p>
                  <p className="text-sm text-zinc-500">{story.role}</p>
                  <p className="mt-1 text-sm font-semibold text-zinc-400">
                    {story.company}
                  </p>
                </div>
                <div className="rounded-lg bg-blue-50 px-3 py-2 text-right text-sm font-semibold text-blue-700">
                  {story.result}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function Pricing() {
  return (
    <AnimatedSection className="bg-[#fbfbf7] py-24" id="pricing">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="Pricing"
          title="Start clean. Scale without redesigning operations."
          text="Choose the operating layer that fits the team you are today and the company you are becoming."
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {pricing.map((plan) => (
            <article
              className={cn(
                "rounded-lg border p-6 shadow-premium-sm",
                plan.highlighted
                  ? "border-zinc-950 bg-zinc-950 text-white shadow-premium"
                  : "border-zinc-200 bg-white"
              )}
              key={plan.name}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                {plan.highlighted ? (
                  <span className="rounded-full bg-blue-400 px-3 py-1 text-xs font-semibold text-zinc-950">
                    Most chosen
                  </span>
                ) : null}
              </div>
              <div className="mt-6 flex items-end gap-2">
                <span className="font-display text-5xl font-semibold">
                  {plan.price}
                </span>
                {plan.price !== "Custom" ? (
                  <span
                    className={cn(
                      "pb-2 text-sm",
                      plan.highlighted ? "text-zinc-300" : "text-zinc-500"
                    )}
                  >
                    per seat
                  </span>
                ) : null}
              </div>
              <p
                className={cn(
                  "mt-5 min-h-20 text-sm leading-6",
                  plan.highlighted ? "text-zinc-300" : "text-zinc-600"
                )}
              >
                {plan.description}
              </p>
              <Button
                className="mt-7 w-full"
                variant={plan.highlighted ? "tint" : "secondary"}
              >
                {plan.cta}
              </Button>
              <div className="mt-7 space-y-3">
                {plan.features.map((feature) => (
                  <div className="flex items-center gap-3" key={feature}>
                    <Check className="size-4 text-blue-500" />
                    <span className="text-sm font-semibold">{feature}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function FAQ() {
  return (
    <AnimatedSection className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="FAQ"
          title="For the questions that come right before the demo."
          text="A few practical details for teams evaluating Source as a core operating layer."
        />
        <div className="mt-10 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white shadow-premium-sm">
          {faqs.map((faq) => (
            <details className="group p-5" key={faq.q}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold">
                <span className="flex items-center gap-3">
                  <CircleHelp className="size-5 text-blue-500" />
                  {faq.q}
                </span>
                <ChevronRight className="size-4 transition group-open:rotate-90" />
              </summary>
              <p className="mt-4 pl-8 text-sm leading-6 text-zinc-600">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function FinalCTA() {
  return (
    <section className="bg-zinc-950 px-5 py-24 text-white sm:px-8">
      <div className="mx-auto max-w-6xl rounded-lg border border-white/10 bg-white/[0.04] px-6 py-16 text-center shadow-premium-lg sm:px-12">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">
          Start operating clearly
        </p>
        <h2 className="mx-auto mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight sm:text-6xl">
          Give every revenue meeting a source of truth that is already awake.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
          Bring your systems, your workflows, and your executive cadence into one AI workspace built for trust.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" variant="tint">
            Start free trial
            <ArrowRight className="size-4" />
          </Button>
          <Button size="lg" variant="secondary">
            Contact sales
          </Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f7f8f4] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-zinc-950 text-white">
            <Cpu className="size-4" />
          </span>
          <div>
            <p className="font-display font-semibold">Source</p>
            <p className="text-sm text-zinc-500">AI operating system for revenue teams</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm font-semibold text-zinc-500">
          <a href="#">Security</a>
          <a href="#">Privacy</a>
          <a href="#">Docs</a>
          <a href="#">Status</a>
        </div>
      </div>
    </footer>
  );
}

function Panel({
  icon: Icon,
  title,
  text,
  stats
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  stats: string[];
}) {
  const [tick, setTick] = useState(0);
  const isAutomation = title.includes("Automation");
  const feed = isAutomation
    ? [
        "Routing enterprise approval to RevOps",
        "Renewal risk workflow completed",
        "Legal handoff synced to Slack",
        "Customer owner reassigned automatically"
      ]
    : [
        "Forecast variance explained",
        "Board narrative refreshed",
        "Metric lineage verified",
        "QBR insight generated"
      ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTick((value) => value + 1);
    }, 900);

    return () => window.clearInterval(timer);
  }, []);

  const liveStats = stats.map((stat, index) => {
    if (stat.includes("99.98")) {
      return `${(99.94 + ((tick + index) % 5) / 100).toFixed(2)}% uptime`;
    }

    if (stat.includes("12K")) {
      return `${(12 + ((tick + index) % 8) / 10).toFixed(1)}K actions weekly`;
    }

    if (stat.includes("8 approval")) {
      return `${8 + ((tick + index) % 3)} approval paths`;
    }

    if (stat.includes("4.8x")) {
      return `${(4.6 + ((tick + index) % 5) / 10).toFixed(1)}x faster QBRs`;
    }

    if (stat.includes("37%")) {
      return `${34 + ((tick + index) % 7)}% less reporting work`;
    }

    return tick % 2 === 0 ? "Live metric lineage" : "Lineage verified now";
  });

  return (
    <motion.article
      className="relative overflow-hidden rounded-lg border border-zinc-200 bg-[#fbfbf7] p-7 shadow-premium-sm"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className={cn(
          "absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl",
          isAutomation ? "bg-blue-300/28" : "bg-indigo-300/28"
        )}
        animate={{
          x: [0, -34, 0],
          y: [0, 28, 0],
          opacity: [0.34, 0.72, 0.34]
        }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={cn(
          "absolute -bottom-28 left-12 h-56 w-72 rounded-full blur-3xl",
          isAutomation ? "bg-amber-200/30" : "bg-rose-200/30"
        )}
        animate={{
          x: [0, 38, 0],
          opacity: [0.22, 0.58, 0.22]
        }}
        transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <motion.div
          className="flex size-16 items-center justify-center rounded-lg bg-white text-zinc-950 shadow-premium"
          animate={{ y: [0, -7, 0], rotate: [0, 2, -2, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon className="size-6" />
        </motion.div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-700 backdrop-blur">
          <motion.span
            className="size-2 rounded-full bg-emerald-500"
            animate={{ scale: [1, 1.65, 1], opacity: [1, 0.45, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          Live running
        </div>
      </div>
      <h3 className="relative mt-8 font-display text-3xl font-semibold leading-tight">
        {title}
      </h3>
      <p className="relative mt-4 text-base leading-7 text-zinc-600">{text}</p>

      <div className="relative mt-7 rounded-lg border border-zinc-200 bg-white/72 p-4 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Running now
          </span>
          <motion.span
            className="text-xs font-semibold text-blue-600"
            key={tick}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {feed[tick % feed.length]}
          </motion.span>
        </div>
        <div className="grid h-20 grid-cols-12 items-end gap-1.5">
          {Array.from({ length: 12 }).map((_, index) => (
            <motion.div
              className={cn(
                "rounded-t-lg bg-gradient-to-t",
                isAutomation
                  ? "from-blue-500 to-cyan-300"
                  : "from-indigo-500 to-rose-300"
              )}
              key={index}
              animate={{
                height: `${28 + ((tick * 11 + index * 13) % 68)}%`,
                opacity: [0.62, 1, 0.62]
              }}
              transition={{ duration: 0.72, ease: "easeOut" }}
            />
          ))}
        </div>
      </div>

      <div className="relative mt-4 grid gap-3 sm:grid-cols-3">
        {liveStats.map((stat, index) => (
          <motion.div
            className="overflow-hidden rounded-lg border border-zinc-200 bg-white/[0.78] p-4 text-sm font-semibold text-zinc-700 backdrop-blur-xl"
            key={`${stat}-${index}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: [0, index % 2 === 0 ? -3 : 3, 0],
              borderColor: tick % 3 === index ? "#3b82f6" : "#e4e4e7"
            }}
            transition={{
              y: {
                duration: 2.4 + index * 0.25,
                repeat: Infinity,
                ease: "easeInOut"
              },
              borderColor: { duration: 0.35 }
            }}
          >
            <motion.span
              className="block"
              key={stat}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {stat}
            </motion.span>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-zinc-100">
              <motion.div
                className={cn(
                  "h-full rounded-full bg-gradient-to-r",
                  isAutomation
                    ? "from-blue-400 to-cyan-400"
                    : "from-indigo-400 to-rose-400"
                )}
                animate={{ width: `${52 + ((tick + index * 7) % 42)}%` }}
                transition={{ duration: 0.55 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.article>
  );
}

function SectionIntro({
  eyebrow,
  title,
  text,
  align = "center",
  theme = "light"
}: {
  eyebrow: string;
  title: string;
  text: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-3xl",
        align === "center" ? "text-center" : "mx-0 text-left"
      )}
    >
      <p className={cn("text-sm font-semibold uppercase tracking-[0.22em]", theme === "dark" ? "text-blue-300" : "text-blue-600")}>
        {eyebrow}
      </p>
      <motion.h2
        className="mt-4 font-display text-4xl font-semibold leading-tight bg-gradient-to-r from-blue-500 via-orange-400 to-blue-500 bg-[length:200%_auto] bg-clip-text text-transparent sm:text-5xl"
        animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
        transition={{ duration: 2, ease: "linear", repeat: Infinity }}
      >
        {title}
      </motion.h2>
      <p className={cn("mt-5 text-lg leading-8", theme === "dark" ? "text-zinc-300" : "text-zinc-600")}>{text}</p>
    </div>
  );
}
