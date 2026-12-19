"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Code2, Terminal } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { BentoCard } from "@/components/ui/BentoCard";
import { LinkedInIcon, TechIcon } from "@/components/ui/TechIcons";
import { useToast } from "@/components/ui/ToastProvider";

const HERO_BANNER_SRC =
  "/assets/aistudio/WhatsApp_Image_2026-12-18_at_10.12.59_PM_8c661776.jpeg";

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
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-7 sm:px-6 sm:pt-9 lg:pb-24 lg:pt-10"
    >
      {/* Subtle hero radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-6 -z-10 h-[380px] w-[min(92vw,860px)] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#3B82F6]/22 via-[#8B5CF6]/16 to-transparent blur-[120px]"
      />

      {/* Bento Grid Hero */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Featured Personal Portfolio Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="group relative lg:col-span-12"
        >
          {/* Ambient blue/purple glow behind banner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-[1.35rem] bg-gradient-to-r from-[#3B82F6]/25 via-[#6366F1]/18 to-[#8B5CF6]/25 opacity-60 blur-xl transition-opacity duration-500 group-hover:opacity-90 sm:rounded-[1.85rem]"
          />

          {/* Subtle gradient border & glass frame */}
          <div className="relative rounded-2xl bg-gradient-to-r from-[#3B82F6]/50 via-white/15 to-[#8B5CF6]/50 p-[1px] shadow-[0_18px_56px_-18px_rgba(59,130,246,0.32)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_24px_68px_-14px_rgba(59,130,246,0.45)] sm:rounded-3xl">
            <div className="relative overflow-hidden rounded-[calc(1rem-1px)] bg-[#080B12]/90 backdrop-blur-xl sm:rounded-[calc(1.5rem-1px)]">
              {/* Top specular hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#60A5FA]/50 to-transparent"
              />

              {/* Exact 16:9 banner preserved without cropping, distortion, or filters */}
              <div className="relative aspect-[16/9] w-full bg-[#080B12]">
                <Image
                  src={HERO_BANNER_SRC}
                  alt="Shaik Shakeer personal portfolio banner"
                  width={1344}
                  height={756}
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1152px) 95vw, 1104px"
                  className="block h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Intro Bento Card */}
        <BentoCard
          glowColor="blue"
          delay={0.08}
          hoverLift={false}
          className="p-6 sm:p-8 lg:col-span-8 lg:p-9"
        >
          {/* Decorative top grid accents */}
          <div
            aria-hidden="true"
            className="bg-tech-dots pointer-events-none absolute right-0 top-0 h-44 w-44 opacity-40 [mask-image:radial-gradient(circle_at_top_right,black,transparent_70%)]"
          />

          <div className="flex h-full flex-col justify-between gap-6">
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
                transition={{ duration: 0.55, delay: 0.14 }}
                className="mt-5 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
              >
                {PORTFOLIO_CONFIG.personal.heroHeading}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 }}
                className="mt-2.5 font-heading text-lg font-semibold leading-snug text-gradient-accent sm:text-xl lg:text-[1.45rem]"
              >
                {PORTFOLIO_CONFIG.personal.heroTagline}
              </motion.p>

              {/* Supporting Text */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.26 }}
                className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9CA3AF] sm:text-base"
              >
                {PORTFOLIO_CONFIG.personal.heroSupportText}
              </motion.p>
            </div>

            {/* CTAs + Socials */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between"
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

        {/* Identity Bento Tiles */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:gap-5">
          <BentoCard glowColor="blue" delay={0.16} className="flex flex-col justify-center p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#60A5FA]">
                <BrainCircuit className="h-5 w-5" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                Academic Track
              </span>
            </div>
            <p className="mt-4 font-heading text-base font-semibold text-white">
              B.Tech in AI &amp; ML
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
              3rd Year • Annamacharya Institute of Technology and Sciences
            </p>
          </BentoCard>

          <BentoCard glowColor="purple" delay={0.22} className="flex flex-col justify-center p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 text-[#A78BFA]">
                <Code2 className="h-5 w-5" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                Craft Focus
              </span>
            </div>
            <p className="mt-4 font-heading text-base font-semibold text-white">
              Frontend Engineering
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
              React.js, Next.js &amp; Tailwind CSS
            </p>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
