"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Code2, Sparkles, Terminal } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { BentoCard } from "@/components/ui/BentoCard";
import { LinkedInIcon, TechIcon } from "@/components/ui/TechIcons";
import { useToast } from "@/components/ui/ToastProvider";

export function HeroSection() {
  const { showToast } = useToast();

  const handlePlaceholderSocial = (platform: "GitHub" | "LinkedIn", url: string | null) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    showToast(
      `${platform} Link Placeholder`,
      `Configure your ${platform} profile URL in src/data/portfolio.ts when ready.`,
      "info"
    );
  };

  return (
    <section
      id="home"
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Subtle hero radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 -z-10 h-[360px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#3B82F6]/20 via-[#8B5CF6]/15 to-transparent blur-[110px]"
      />

      {/* Asymmetric Bento Grid Hero */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Main Left Bento Hero Card */}
        <BentoCard
          glowColor="blue"
          hoverLift={false}
          className="p-6 sm:p-9 lg:col-span-7 lg:p-10"
        >
          {/* Decorative top grid accents */}
          <div
            aria-hidden="true"
            className="bg-tech-dots pointer-events-none absolute right-0 top-0 h-44 w-44 opacity-40 [mask-image:radial-gradient(circle_at_top_right,black,transparent_70%)]"
          />

          <div className="flex h-full flex-col justify-between gap-7">
            <div>
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 font-mono text-xs font-medium text-[#93C5FD]">
                  <Terminal className="h-3.5 w-3.5 text-[#3B82F6]" />
                  {PORTFOLIO_CONFIG.personal.heroBadge}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {PORTFOLIO_CONFIG.personal.availabilityBadge}
                </span>
              </div>

              {/* Main Heading & Tagline */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="mt-6 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
              >
                {PORTFOLIO_CONFIG.personal.heroHeading}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-3 font-heading text-xl font-semibold leading-snug text-gradient-accent sm:text-2xl lg:text-[1.65rem]"
              >
                {PORTFOLIO_CONFIG.personal.heroTagline}
              </motion.p>

              {/* Supporting Text */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="mt-5 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-[1.05rem]"
              >
                {PORTFOLIO_CONFIG.personal.heroSupportText}
              </motion.p>
            </div>

            {/* CTAs + Socials */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(59,130,246,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(139,92,246,0.38)]"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <a
                  href={`mailto:${PORTFOLIO_CONFIG.links.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <span>Let&apos;s Connect</span>
                </a>
              </div>

              {/* Social Placeholder Icons */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    handlePlaceholderSocial("GitHub", PORTFOLIO_CONFIG.links.github)
                  }
                  aria-label="GitHub profile (placeholder)"
                  title="GitHub (Placeholder)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0D111B]/80 text-[#9CA3AF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/40 hover:text-white"
                >
                  <TechIcon tech="github" className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handlePlaceholderSocial("LinkedIn", PORTFOLIO_CONFIG.links.linkedin)
                  }
                  aria-label="LinkedIn profile (placeholder)"
                  title="LinkedIn (Placeholder)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0D111B]/80 text-[#9CA3AF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/40 hover:text-white"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </div>
        </BentoCard>

        {/* Right Bento Visual Stack */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-5">
          {/* Abstract Technology Illustration & Floating Tech Cards */}
          <BentoCard
            glowColor="purple"
            delay={0.12}
            hoverLift={false}
            className="relative min-h-[300px] p-5 sm:col-span-2 lg:col-span-1 lg:min-h-[320px]"
          >
            {/* Animated background grid inside visual tile */}
            <div className="bg-tech-grid absolute inset-0 opacity-70" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 via-transparent to-[#8B5CF6]/15"
            />

            {/* Header inside futuristic visual module */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#080B12]/70 px-3 py-1 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
                <span className="font-mono text-[11px] text-[#9CA3AF]">
                  interface.neural_core
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#3B82F6]">v3.0 // B.Tech</span>
            </div>

            {/* Abstract SVG Technology Illustration */}
            <div className="relative z-10 my-2 flex h-[215px] items-center justify-center">
              <svg
                viewBox="0 0 360 220"
                className="h-full w-full max-w-[360px]"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="heroRingGrad" x1="0" y1="0" x2="360" y2="220">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.8" />
                  </linearGradient>
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
                    <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#080B12" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Central glow */}
                <circle cx="180" cy="110" r="95" fill="url(#coreGlow)" />

                {/* Orbital geometric rings */}
                <circle
                  cx="180"
                  cy="110"
                  r="82"
                  stroke="rgba(255,255,255,0.08)"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="180"
                  cy="110"
                  r="56"
                  stroke="url(#heroRingGrad)"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="180"
                  cy="110"
                  rx="116"
                  ry="40"
                  transform="rotate(-16 180 110)"
                  stroke="rgba(59,130,246,0.28)"
                  strokeWidth="1"
                />
                <ellipse
                  cx="180"
                  cy="110"
                  rx="116"
                  ry="40"
                  transform="rotate(16 180 110)"
                  stroke="rgba(139,92,246,0.28)"
                  strokeWidth="1"
                />

                {/* Neural node connections */}
                <path
                  d="M68 58 L180 110 L292 58 M68 162 L180 110 L292 162"
                  stroke="url(#heroRingGrad)"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
                <circle cx="68" cy="58" r="3.5" fill="#3B82F6" />
                <circle cx="292" cy="58" r="3.5" fill="#8B5CF6" />
                <circle cx="68" cy="162" r="3.5" fill="#8B5CF6" />
                <circle cx="292" cy="162" r="3.5" fill="#3B82F6" />

                {/* Central Core Hex */}
                <polygon
                  points="180,76 210,93 210,127 180,144 150,127 150,93"
                  fill="#0D111B"
                  stroke="url(#heroRingGrad)"
                  strokeWidth="1.6"
                />
                <text
                  x="180"
                  y="115"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="16"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  &lt;SS/&gt;
                </text>
              </svg>

              {/* Floating Card: React */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="glass-surface absolute left-1 top-3 flex items-center gap-2 rounded-xl px-3 py-2 shadow-lg sm:left-3"
              >
                <TechIcon tech="react" className="h-4 w-4" />
                <span className="font-mono text-xs font-medium text-white">React</span>
              </motion.div>

              {/* Floating Card: Next.js */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="glass-surface absolute right-1 top-3 flex items-center gap-2 rounded-xl px-3 py-2 shadow-lg sm:right-3"
              >
                <TechIcon tech="nextjs" className="h-4 w-4" />
                <span className="font-mono text-xs font-medium text-white">Next.js</span>
              </motion.div>

              {/* Floating Card: JavaScript */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="glass-surface absolute bottom-2 left-1 flex items-center gap-2 rounded-xl px-3 py-2 shadow-lg sm:left-3"
              >
                <TechIcon tech="javascript" className="h-4 w-4" />
                <span className="font-mono text-xs font-medium text-white">JavaScript</span>
              </motion.div>

              {/* Floating Card: AI/ML */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                className="glass-surface absolute bottom-2 right-1 flex items-center gap-2 rounded-xl px-3 py-2 shadow-lg sm:right-3"
              >
                <BrainCircuit className="h-4 w-4 text-[#8B5CF6]" />
                <span className="font-mono text-xs font-medium text-white">AI / ML</span>
              </motion.div>
            </div>
          </BentoCard>

          {/* Two Compact Identity Bento Tiles below illustration */}
          <div className="grid grid-cols-1 gap-4 sm:col-span-2 sm:grid-cols-2 lg:col-span-1">
            <BentoCard glowColor="blue" delay={0.2} className="p-5">
              <div className="flex items-start justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#60A5FA]">
                  <BrainCircuit className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                  Academic Track
                </span>
              </div>
              <p className="mt-3 font-heading text-sm font-semibold text-white">
                B.Tech in AI &amp; ML
              </p>
              <p className="mt-0.5 text-xs text-[#9CA3AF]">
                3rd Year • Annamacharya Institute of Technology and Sciences
              </p>
            </BentoCard>

            <BentoCard glowColor="purple" delay={0.26} className="p-5">
              <div className="flex items-start justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 text-[#A78BFA]">
                  <Code2 className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                  Craft Focus
                </span>
              </div>
              <p className="mt-3 font-heading text-sm font-semibold text-white">
                Frontend Engineering
              </p>
              <p className="mt-0.5 text-xs text-[#9CA3AF]">
                React.js, Next.js &amp; Tailwind CSS
              </p>
            </BentoCard>
          </div>
        </div>
      </div>
    </section>
  );
}
