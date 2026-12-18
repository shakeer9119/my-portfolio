"use client";

import React from "react";
import {
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Cpu,
  GraduationCap,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { BentoCard } from "@/components/ui/BentoCard";
import { SectionHeader } from "@/components/ui/MotionPrimitives";

export function EducationSection() {
  const { education } = PORTFOLIO_CONFIG;
  const [schooling, intermediate, btech] = education.stages;

  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeader
        eyebrow="Education"
        title={education.heading}
        description="A three-stage progression building strong foundations toward Artificial Intelligence and Machine Learning."
      />

      {/* Asymmetric Three-Stage Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {/* Stage 1: Schooling */}
        <BentoCard
          glowColor="blue"
          delay={0.06}
          className="relative p-6 sm:p-7 lg:col-span-6"
        >
          {/* Subtle top gradient border accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#3B82F6]/60 via-[#3B82F6]/20 to-transparent"
          />

          <div className="flex h-full flex-col justify-between gap-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/25 bg-[#3B82F6]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#93C5FD]">
                  <BookOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                  <span>{schooling.stageLabel}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>{schooling.status}</span>
                </span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-bold text-white sm:text-2xl">
                {schooling.qualification}
              </h3>

              <div className="mt-3 flex items-start gap-2.5 text-sm text-[#D1D5DB]">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                <span>{schooling.institution}</span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0D111B]/85 px-4 py-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                Academic Percentage
              </span>
              <span className="font-heading text-xl font-bold text-gradient-accent">
                {schooling.percentage}
              </span>
            </div>
          </div>
        </BentoCard>

        {/* Stage 2: Intermediate */}
        <BentoCard
          glowColor="purple"
          delay={0.12}
          className="relative p-6 sm:p-7 lg:col-span-6"
        >
          {/* Subtle top gradient border accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#8B5CF6]/60 via-[#8B5CF6]/20 to-transparent"
          />

          <div className="flex h-full flex-col justify-between gap-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#C4B5FD]">
                  <Award className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  <span>{intermediate.stageLabel}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>{intermediate.status}</span>
                </span>
              </div>

              <h3 className="mt-5 font-heading text-xl font-bold text-white sm:text-2xl">
                {intermediate.qualification}
              </h3>

              <div className="mt-3 flex items-start gap-2.5 text-sm text-[#D1D5DB]">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                <span>{intermediate.institution}</span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0D111B]/85 px-4 py-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                Academic Percentage
              </span>
              <span className="font-heading text-xl font-bold text-gradient-accent">
                {intermediate.percentage}
              </span>
            </div>
          </div>
        </BentoCard>

        {/* Stage 3: Bachelor of Technology (Flagship Bento Card) */}
        <BentoCard
          glowColor="mixed"
          delay={0.18}
          className="relative p-6 sm:p-8 md:col-span-2 lg:col-span-12 lg:p-9"
        >
          {/* Subtle gradient top border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-transparent opacity-70"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Details Column */}
            <div className="lg:col-span-7">
              <div className="relative pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-gradient-to-b before:from-[#3B82F6] before:via-[#8B5CF6] before:to-transparent">
                {/* Active Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#3B82F6] bg-[#080B12]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                </span>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 font-mono text-xs font-medium text-[#93C5FD]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>{btech.stageLabel}</span>
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1 font-mono text-xs font-medium text-[#C4B5FD]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8B5CF6] opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8B5CF6]" />
                    </span>
                    <span>{btech.status}</span>
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-2xl font-bold text-white sm:text-3xl">
                  {btech.qualification}
                </h3>

                <p className="mt-2 inline-flex items-center gap-2 font-heading text-base font-medium text-gradient-accent sm:text-lg">
                  <Cpu className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
                  <span>{btech.branch}</span>
                </p>

                <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#0D111B]/80 p-4">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3B82F6]" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                      Institution
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
                      {btech.institution}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Academic-Themed Illustration */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080B12] p-6">
                <div className="bg-tech-dots absolute inset-0 opacity-60" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#3B82F6]/10 via-transparent to-[#8B5CF6]/15"
                />

                <svg
                  viewBox="0 0 320 220"
                  className="relative z-10 mx-auto h-44 w-full max-w-[290px]"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="eduGrad" x1="40" y1="30" x2="280" y2="190">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>

                  {/* Subtle circuit lines */}
                  <path
                    d="M32 168 H96 L116 148 M288 52 H224 L204 72"
                    stroke="url(#eduGrad)"
                    strokeOpacity="0.4"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <circle cx="32" cy="168" r="3" fill="#3B82F6" />
                  <circle cx="288" cy="52" r="3" fill="#8B5CF6" />

                  {/* Outer halo */}
                  <circle
                    cx="160"
                    cy="110"
                    r="74"
                    stroke="rgba(255,255,255,0.08)"
                    strokeDasharray="4 6"
                  />

                  {/* Academic Cap Geometric Illustration */}
                  <polygon
                    points="160,54 242,92 160,130 78,92"
                    fill="#111827"
                    stroke="url(#eduGrad)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M110 108 V142 C110 156 210 156 210 142 V108"
                    fill="#0D111B"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.6"
                  />
                  {/* Tassel */}
                  <path
                    d="M232 97 V144"
                    stroke="#8B5CF6"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="232" cy="147" r="4" fill="#3B82F6" />

                  {/* AI node inside cap */}
                  <circle
                    cx="160"
                    cy="92"
                    r="7"
                    fill="#3B82F6"
                    fillOpacity="0.25"
                    stroke="#60A5FA"
                  />
                  <circle cx="160" cy="92" r="2.5" fill="#FFFFFF" />
                </svg>

                <div className="relative z-10 mt-2 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#9CA3AF]">
                  <span>AI &amp; ML Track</span>
                  <span className="text-[#93C5FD]">3rd Year</span>
                </div>
              </div>
            </div>
          </div>
        </BentoCard>
      </div>
    </section>
  );
}
