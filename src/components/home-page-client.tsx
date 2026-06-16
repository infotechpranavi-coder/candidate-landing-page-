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

const logos = ["Technology", "Sales & Marketing", "Finance & Accounting", "Healthcare & Education", "Operations & Manufacturing"];

const features = [
  {
    icon: Layers3,
    title: "AI Talent Discovery",
    text: "Find qualified candidates across all industries and experience levels."
  },
  {
    icon: Bot,
    title: "Intelligent Matching",
    text: "Match candidates to roles based on skills, experience, and hiring requirements."
  },
  {
    icon: Workflow,
    title: "Hiring Automation",
    text: "Automate screening, shortlisting, and interview workflows."
  },
  {
    icon: BarChart3,
    title: "Workforce Insights",
    text: "Track hiring performance, pipeline health, and recruitment outcomes in real time."
  }
];

const featureCardStyles = [
  {
    bg: "from-cyan-50 via-white to-blue-50",
    border: "border-cyan-300/70 hover:border-cyan-400",
    active: "border-cyan-500 shadow-[0_22px_60px_rgba(6,182,212,0.25)]",
    icon: "from-cyan-500 to-blue-600",
    glow: "bg-cyan-300/35",
    text: "text-cyan-700"
  },
  {
    bg: "from-violet-50 via-white to-fuchsia-50",
    border: "border-violet-300/70 hover:border-violet-400",
    active: "border-violet-500 shadow-[0_22px_60px_rgba(139,92,246,0.24)]",
    icon: "from-violet-500 to-fuchsia-500",
    glow: "bg-violet-300/35",
    text: "text-violet-700"
  },
  {
    bg: "from-emerald-50 via-white to-teal-50",
    border: "border-emerald-300/70 hover:border-emerald-400",
    active: "border-emerald-500 shadow-[0_22px_60px_rgba(16,185,129,0.24)]",
    icon: "from-emerald-500 to-teal-500",
    glow: "bg-emerald-300/35",
    text: "text-emerald-700"
  },
  {
    bg: "from-amber-50 via-white to-orange-50",
    border: "border-amber-300/70 hover:border-orange-400",
    active: "border-orange-500 shadow-[0_22px_60px_rgba(249,115,22,0.25)]",
    icon: "from-amber-400 to-orange-500",
    glow: "bg-amber-300/35",
    text: "text-orange-700"
  }
];

const integrations = [
  "Greenhouse",
  "Lever",
  "Workday",
  "Snowflake",
  "Slack",
  "LinkedIn",
  "HackerRank",
  "Codility",
  "Gem",
  "HireEZ",
  "Google Workspace",
  "Microsoft Teams",
  "Looker"
];

const integrationAccents = [
  "from-blue-400 via-cyan-300 to-sky-400",
  "from-violet-400 via-indigo-300 to-blue-400",
  "from-cyan-400 via-teal-300 to-sky-400",
  "from-fuchsia-400 via-sky-300 to-blue-400",
  "from-emerald-400 via-cyan-300 to-blue-400",
  "from-amber-300 via-sky-300 to-cyan-400"
];

const integrationCardStyles = [
  {
    border: "border-cyan-300/24 hover:border-cyan-200/70",
    bg: "bg-cyan-300/8 hover:bg-cyan-300/12",
    glow: "rgba(34,211,238,0.42)",
    dot: "bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.9)]"
  },
  {
    border: "border-blue-300/24 hover:border-blue-200/70",
    bg: "bg-blue-300/8 hover:bg-blue-300/12",
    glow: "rgba(96,165,250,0.42)",
    dot: "bg-blue-300 shadow-[0_0_18px_rgba(147,197,253,0.9)]"
  },
  {
    border: "border-violet-300/24 hover:border-violet-200/70",
    bg: "bg-violet-300/8 hover:bg-violet-300/12",
    glow: "rgba(167,139,250,0.38)",
    dot: "bg-violet-300 shadow-[0_0_18px_rgba(196,181,253,0.86)]"
  },
  {
    border: "border-teal-300/24 hover:border-teal-200/70",
    bg: "bg-teal-300/8 hover:bg-teal-300/12",
    glow: "rgba(45,212,191,0.38)",
    dot: "bg-teal-300 shadow-[0_0_18px_rgba(94,234,212,0.86)]"
  },
  {
    border: "border-sky-300/24 hover:border-sky-200/70",
    bg: "bg-sky-300/8 hover:bg-sky-300/12",
    glow: "rgba(56,189,248,0.42)",
    dot: "bg-sky-300 shadow-[0_0_18px_rgba(125,211,252,0.9)]"
  }
];

const stories = [
  {
    company: "Northstar Cloud",
    quote:
      "Source replaced our weekly recruiting status scramble with a live talent view hiring leaders actually trust.",
    name: "Maya Chen",
    role: "Chief People Officer",
    result: "31% faster time-to-shortlist"
  },
  {
    company: "Orbital Health",
    quote:
      "The platform feels less like an ATS report and more like a calm talent strategist for every hiring meeting.",
    name: "Julian Price",
    role: "VP Talent Acquisition",
    result: "42% fewer manual updates"
  },
  {
    company: "Brightline AI",
    quote:
      "Our recruiters now see candidate readiness, skills proof, interview risk, and next actions in one place. No more theater.",
    name: "Priya Raman",
    role: "Head of Recruiting Operations",
    result: "22 recruiter hours saved weekly"
  }
];

const pricing = [
  {
    name: "Launch",
    price: "$49",
    description: "For hiring teams turning scattered candidate data into a reliable weekly recruiting cadence.",
    features: ["5 hiring workspaces", "AI candidate summaries", "Core ATS integrations", "Weekly hiring reports"],
    cta: "Start free"
  },
  {
    name: "Scale",
    price: "$149",
    description: "For growing talent teams that need automation, governance, and deeper recruitment analytics.",
    features: ["Unlimited hiring workflows", "Advanced permissions", "Live workforce packs", "Priority support"],
    cta: "Try Scale",
    highlighted: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For global employers with strict security, custom talent models, and complex hiring approvals.",
    features: ["SSO and SCIM", "Dedicated implementation", "Custom hiring controls", "Private deployment options"],
    cta: "Contact team"
  }
];

const faqs = [
  {
    q: "How quickly can Source be live for hiring teams?",
    a: "Most teams connect their ATS and assessment data in one afternoon and ship an executive-ready hiring workspace in the first week."
  },
  {
    q: "Does the AI train on our data?",
    a: "No. Source uses your hiring data to answer your team, respects permissions, and keeps every candidate insight traceable."
  },
  {
    q: "Can we keep our existing ATS and HRIS?",
    a: "Yes. Source sits above your hiring systems, orchestrates work across them, and makes recruiting data easier to trust."
  },
  {
    q: "Who is this built for?",
    a: "Talent acquisition leaders, recruiters, hiring managers, people analytics, and executives who need one hiring intelligence layer for decisions."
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
      <Footer />
    </>
  );
}

function SocialProof() {
  const repeatedLogos = [...logos, ...logos, ...logos];

  return (
    <AnimatedSection className="relative overflow-hidden border-b border-blue-300/10 bg-blue-950 py-14">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-500/18 via-blue-950 to-blue-950"></div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-sm font-semibold text-blue-100">
          Powering recruitment across every industry
          <span className="mt-2 block text-zinc-300">
            AI-powered hiring for technical, operational, and business roles at scale.
          </span>
        </p>
        <div className="relative mt-10 flex overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-blue-950 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-blue-950 to-transparent" />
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
                <span className="relative z-10">{logo}</span>
              </div>
            ))}
          </motion.div>
        </div>
        <p className="mt-8 text-center text-sm font-semibold text-blue-100">
          2.4M+ Candidates • 50K+ Employers • 85+ Industries • AI-Powered Matching
        </p>
      </div>
    </AnimatedSection>
  );
}

function ProductShowcase() {
  return (
    <AnimatedSection className="bg-[#edf7ff] py-16 sm:py-20" id="product">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="Product showcase"
          title="The hiring intelligence stack your leadership team always wanted."
          text="Recruitment analytics, AI assistance, workflow automation, workforce reporting, and recruiter activity rotate through one live workspace."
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
    <AnimatedSection className="relative overflow-hidden bg-zinc-50/50 py-16 sm:py-20">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[800px] rounded-full bg-gradient-to-tr from-blue-300/34 via-sky-300/28 to-cyan-300/30 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="AI Hiring Intelligence"
          title="AI that helps employers hire better talent faster."
          text="Discover, evaluate, and hire qualified candidates across every industry with AI-powered talent intelligence."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isActive = activeFeature === feature.title;
            const style = featureCardStyles[index % featureCardStyles.length];
            return (
              <motion.article
                className={cn(
                  "group relative min-h-64 cursor-pointer overflow-hidden rounded-xl border bg-gradient-to-br p-6 transition-all duration-300 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),0_12px_34px_rgba(15,23,42,0.08)]",
                  style.bg,
                  isActive
                    ? style.active
                    : `${style.border} hover:shadow-[0_22px_55px_rgba(15,23,42,0.14)]`
                )}
                key={feature.title}
                onClick={() => setActiveFeature(isActive ? null : feature.title)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <div className={cn("absolute -right-12 -top-14 size-40 rounded-full blur-3xl transition-opacity duration-300", style.glow, isActive ? "opacity-100" : "opacity-55 group-hover:opacity-85")} />
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-70" />
                <div className={cn("absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r opacity-80", style.icon)} />
                <div className={cn(
                  "relative mb-6 flex size-14 items-center justify-center rounded-lg bg-gradient-to-br text-white transition-all duration-300 shadow-[0_14px_28px_rgba(15,23,42,0.16)]",
                  style.icon,
                  isActive ? "scale-105" : "group-hover:scale-105"
                )}>
                  <Icon className="size-5" />
                </div>
                <h3 className="relative text-xl font-semibold text-zinc-950">{feature.title}</h3>
                <p className="relative mt-3 text-sm leading-6 text-zinc-700">
                  {feature.text}
                </p>
                <span className={cn("relative mt-6 inline-flex items-center rounded-full bg-white/70 px-3 py-1 text-xs font-semibold shadow-sm ring-1 ring-black/5", style.text)}>
                  Live AI signal
                </span>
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
    const timer = window.setInterval(() => setStep((value) => (value + 1) % 5), 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <AnimatedSection className="bg-blue-950 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:42px_42px] py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">
            Live Talent Intelligence
          </p>
          <motion.h2
            className="animated-heading-gradient mt-4 bg-clip-text font-display text-3xl font-semibold leading-tight text-transparent sm:text-4xl"
          >
            See hiring opportunities before your competitors do.
          </motion.h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-300 sm:text-base sm:leading-7">
            Track candidate availability, application velocity, interview readiness, salary expectations, and hiring signals across every industry in real time. AI continuously analyzes talent movement and surfaces the highest-value hiring opportunities instantly.
          </p>
          <Button className="mt-8" variant="tint">
            Explore Live Talent Network
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 shadow-premium-lg backdrop-blur-md">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {[
              "Active Candidates - 12.4K Live",
              "New Applications - 1.8K Today",
              "Interview Ready - 4.2K Candidates",
              "Hiring Demand - +32% This Week",
              "Skill Verified - 87% Profiles",
              "Open Positions - 8.5K Roles"
            ].map(
              (label, index) => {
                const isAnomaly = step === 0 && label === "New Applications - 1.8K Today";
                const isResolving = step > 0 && step < 6 && label === "New Applications - 1.8K Today";
                
                return (
                <motion.div
                  className={cn(
                    "relative overflow-hidden rounded-lg border p-4 transition-all duration-500",
                    isAnomaly 
                      ? "border-cyan-400/60 bg-blue-500/12 shadow-[0_0_24px_rgba(56,189,248,0.36)]" 
                      : "border-white/5 bg-white/5 shadow-sm"
                  )}
                  key={label}
                  animate={{ y: isAnomaly ? -4 : 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className={cn("flex items-center justify-between", isAnomaly ? "text-cyan-300" : "text-white")}>
                    <span className="text-sm font-semibold">{label}</span>
                    <Zap className={cn("size-4 transition-colors duration-500", isAnomaly ? "text-cyan-300" : "text-blue-400")} />
                  </div>
                  
                  {isAnomaly && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-cyan-300/14 to-blue-500/0 skew-x-12" />
                  )}

                  <div className="mt-6 h-2 rounded-full bg-white/10 border-none">
                    <motion.div
                      className={cn("h-full rounded-full transition-colors duration-500", isAnomaly ? "bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.86)]" : "bg-blue-400")}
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
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75"></span>
                      <span className="relative inline-flex size-2.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,1)]"></span>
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
    "Reading live candidate signals across priority roles...",
    "Comparing skills, experience, salary fit, and availability...",
    "Finding high-fit talent before competitors reach them...",
    "Sending clear next steps to recruiters and hiring managers."
  ];

  const activeMessage = liveMessages[tick % liveMessages.length];
  const typedMessage = activeMessage.slice(0, 34 + ((tick * 9) % activeMessage.length));

  useEffect(() => {
    const timer = window.setInterval(() => setTick((value) => value + 1), 1800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <AnimatedSection className="relative overflow-hidden bg-[#eaf4ff] py-20 text-zinc-900 sm:py-24" id="ai">
      {/* Live motion background */}
      <div
        className="absolute left-[-10%] top-0 h-96 w-[50rem] rounded-full bg-gradient-to-br from-blue-300/30 via-indigo-300/20 to-transparent blur-[120px]"
      />
      <div
        className="absolute right-[-10%] bottom-0 h-96 w-[50rem] rounded-full bg-gradient-to-tl from-cyan-300/30 via-blue-300/20 to-transparent blur-[120px]"
      />

      {/* Grid overlay for premium technical feel */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.08)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        {/* Left Side: Capabilities */}
        <div className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">
            AI Hiring Intelligence
          </p>
          <motion.h2
            className="mt-5 font-display text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="animated-heading-gradient bg-clip-text text-transparent">
              Clear hiring decisions, powered by real candidate evidence.
            </span>
          </motion.h2>
          <p className="mt-5 max-w-xl text-sm leading-6 text-zinc-600 sm:text-base sm:leading-7">
            Source turns resumes, assessments, interviews, salary expectations,
            and market signals into simple hiring guidance your whole team can
            trust.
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
              "Find qualified candidates by role, skill, location, and availability",
              "Explain why each candidate is a strong or weak match",
              "Move the right people from shortlist to interview faster",
              "Give leaders real-time visibility into hiring quality and speed"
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
                  <p className="text-sm font-medium text-zinc-500">Live hiring decision engine</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1.5 shadow-[0_0_15px_rgba(14,165,233,0.16)]">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex size-2.5 rounded-full bg-cyan-500"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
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
                  "High-fit candidate found with verified skills, relevant experience, and active availability.",
                  "Interview delay may reduce acceptance probability for three priority roles this week.",
                  "Recommended action: review top matches, confirm salary range, and schedule interviews today."
                ].map((message, index) => (
                  <motion.div
                    className={cn(
                      "relative rounded-xl border p-4 text-sm font-medium leading-relaxed shadow-sm transition-all duration-500",
                      tick % 3 === index
                        ? "border-blue-500/30 bg-blue-50 text-zinc-900 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                        : index === 1 
                          ? "border-sky-200 bg-sky-50 text-blue-950" 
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
                "Verified skills",
                "Role match",
                "Salary fit",
                "Ready now"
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
    <AnimatedSection className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 lg:grid-cols-2">
        <Panel
          icon={GitBranch}
          title="Know every candidate and what they need next."
          text="Source shows where each candidate is, why they fit the role, who must act next, and what could slow the hiring decision."
          stats={["12.6K candidate updates", "4.2K interview ready", "10 approval paths"]}
        />
        <Panel
          icon={Gauge}
          title="See what is moving hiring forward."
          text="Source explains candidate quality, screening progress, interview readiness, salary fit, and offer risk in clear language for every team."
          stats={["4.7x faster shortlists", "35% fewer delays", "Live hiring clarity"]}
        />
      </div>
    </AnimatedSection>
  );
}

function Integrations() {
  const firstRow = integrations.slice(0, 6);
  const secondRow = integrations.slice(6);

  return (
    <AnimatedSection className="relative overflow-hidden bg-blue-950 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:42px_42px] py-16 sm:py-20">
      <div
        className="absolute left-[-18%] top-20 h-52 w-[56rem] rounded-full bg-gradient-to-r from-blue-300/42 via-cyan-300/30 to-indigo-300/36 blur-3xl"
      />
      <div
        className="absolute right-[-22%] bottom-8 h-52 w-[52rem] rounded-full bg-gradient-to-r from-sky-300/34 via-blue-200/34 to-cyan-300/34 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="Integrations"
          title="Connect the systems you already trust."
          text="Source becomes the hiring intelligence layer above your ATS, HRIS, assessments, sourcing tools, docs, and team chat."
          theme="dark"
        />
        <div className="relative mt-12 overflow-hidden py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-blue-950 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-blue-950 to-transparent" />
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
  const style = integrationCardStyles[index % integrationCardStyles.length];

  return (
    <div
      className={cn(
        "group relative flex min-h-20 w-72 shrink-0 items-center gap-4 overflow-hidden rounded-lg border p-4 shadow-[0_8px_32px_0_rgba(14,165,233,0.16)] backdrop-blur-xl sm:w-80 transition-colors",
        style.border,
        style.bg
      )}
    >
      <span
        className={cn(
          "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-premium-sm",
          integrationAccents[index % integrationAccents.length]
        )}
      >
        <Globe2 className="size-4" />
      </span>
      <span className="relative z-10 text-base font-semibold text-white">
        {integration}
      </span>
      <span
        className={cn("relative z-10 ml-auto size-2 rounded-full", style.dot)}
      />
    </div>
  );
}

function CustomerStories() {
  return (
    <AnimatedSection className="bg-white py-16 sm:py-20" id="outcomes">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="Hiring outcomes"
          title="Built for hiring teams that operate with urgency."
          text="Enterprise employers use Source to replace fragile recruiting rituals with trusted talent intelligence."
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {stories.map((story) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-6 shadow-premium-sm"
              key={story.company}
            >
              <div className="mb-5 flex gap-1 text-blue-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star className="size-4 fill-current" key={index} />
                ))}
              </div>
              <p className="text-base leading-7 text-zinc-800">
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
    <AnimatedSection className="bg-[#edf7ff] py-16 sm:py-20" id="pricing">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="Pricing"
          title="Start clean. Scale without redesigning recruiting."
          text="Choose the hiring intelligence layer that fits the talent team you are today and the workforce you are building."
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {pricing.map((plan) => (
            <article
              className={cn(
                "rounded-lg border p-6 shadow-premium-sm",
                plan.highlighted
                  ? "border-orange-500 bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-premium"
                  : "border-zinc-200 bg-white"
              )}
              key={plan.name}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                {plan.highlighted ? (
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-orange-700">
                    Most chosen
                  </span>
                ) : null}
              </div>
              <div className="mt-6 flex items-end gap-2">
                <span className="font-display text-4xl font-semibold">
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
    <AnimatedSection className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionIntro
          eyebrow="FAQ"
          title="For the questions that come right before the demo."
          text="A few practical details for teams evaluating Source as a core hiring intelligence layer."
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

function Footer() {
  return (
    <footer className="bg-[#edf7ff] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 text-white">
            <Cpu className="size-4" />
          </span>
          <div>
            <p className="font-display font-semibold">Source</p>
            <p className="text-sm text-zinc-500">AI hiring intelligence platform for employers</p>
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
  const isAutomation = title.includes("candidate");
  const feed = isAutomation
    ? [
        "Candidate profile updated with verified skills",
        "Recruiter action needed on shortlisted talent",
        "Interview panel received candidate brief",
        "Offer approval routed to the right owner"
      ]
    : [
        "Screening delay explained in plain language",
        "Interview readiness refreshed for priority roles",
        "Strong-fit candidate group identified",
        "Offer risk surfaced before decision meeting"
      ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTick((value) => value + 1);
    }, 2200);

    return () => window.clearInterval(timer);
  }, []);

  const liveStats = stats.map((stat, index) => {
    if (stat.includes("12.6K")) {
      return `${(12.4 + ((tick + index) % 5) / 10).toFixed(1)}K candidate updates`;
    }

    if (stat.includes("4.2K")) {
      return `${(4.0 + ((tick + index) % 5) / 10).toFixed(1)}K interview ready`;
    }

    if (stat.includes("8 approval")) {
      return `${8 + ((tick + index) % 3)} approval paths`;
    }

    if (stat.includes("10 approval")) {
      return `${10 + ((tick + index) % 3)} approval paths`;
    }

    if (stat.includes("4.7x")) {
      return `${(4.6 + ((tick + index) % 5) / 10).toFixed(1)}x faster shortlists`;
    }

    if (stat.includes("35%")) {
      return `${33 + ((tick + index) % 6)}% fewer delays`;
    }

    return tick % 2 === 0 ? "Live hiring clarity" : "Clarity refreshed now";
  });

  return (
    <article
      className="relative overflow-hidden rounded-lg border border-blue-100 bg-[#f3f9ff] p-7 shadow-premium-sm"
    >
      <div
        className={cn(
          "absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl",
          isAutomation ? "bg-blue-300/28" : "bg-sky-300/28"
        )}
      />
      <div
        className={cn(
          "absolute -bottom-28 left-12 h-56 w-72 rounded-full blur-3xl",
          isAutomation ? "bg-cyan-200/30" : "bg-blue-200/30"
        )}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div
          className="flex size-16 items-center justify-center rounded-lg bg-white text-zinc-950 shadow-premium"
        >
          <Icon className="size-6" />
        </div>
        <div className="flex items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-3 py-1 text-xs font-semibold text-blue-700 backdrop-blur">
          <span
            className="size-2 rounded-full bg-cyan-400"
          />
          Live running
        </div>
      </div>
      <h3 className="relative mt-7 font-display text-2xl font-semibold leading-tight">
        {title}
      </h3>
      <p className="relative mt-4 text-sm leading-6 text-zinc-600">{text}</p>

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
                  : "from-sky-500 to-blue-300"
              )}
              key={index}
              animate={{
                height: `${28 + ((tick * 11 + index * 13) % 68)}%`,
                opacity: [0.62, 1, 0.62]
              }}
              transition={{ duration: 1.8, ease: "easeOut" }}
            />
          ))}
        </div>
      </div>

      <div className="relative mt-4 grid gap-3 sm:grid-cols-3">
        {liveStats.map((stat, index) => (
          <div
            className="overflow-hidden rounded-lg border border-zinc-200 bg-white/[0.78] p-4 text-sm font-semibold text-zinc-700 backdrop-blur-xl"
            key={`${stat}-${index}`}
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
                    : "from-sky-400 to-blue-500"
                )}
                animate={{ width: `${52 + ((tick + index * 7) % 42)}%` }}
                transition={{ duration: 0.55 }}
              />
            </div>
          </div>
        ))}
      </div>
    </article>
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
        "mx-auto max-w-2xl",
        align === "center" ? "text-center" : "mx-0 text-left"
      )}
    >
      <p className={cn("text-sm font-semibold uppercase tracking-[0.22em]", theme === "dark" ? "text-blue-300" : "text-blue-600")}>
        {eyebrow}
      </p>
      <motion.h2
        className="animated-heading-gradient mt-3 bg-clip-text font-display text-3xl font-semibold leading-tight text-transparent sm:text-4xl"
      >
        {title}
      </motion.h2>
      <p className={cn("mt-4 text-sm leading-6 sm:text-base sm:leading-7", theme === "dark" ? "text-zinc-300" : "text-zinc-600")}>{text}</p>
    </div>
  );
}
