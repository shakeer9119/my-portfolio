"use client";

import React from "react";
import {
  BookOpen,
  Brain,
  Building2,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  Lightbulb,
  Sparkles,
  User,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { BentoCard } from "@/components/ui/BentoCard";
import { SectionHeader } from "@/components/ui/MotionPrimitives";

const interestIcons = [Globe, Brain, Cpu, Lightbulb, BookOpen];

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeader
        eyebrow="About"
        title={PORTFOLIO_CONFIG.about.heading}
        description="Combining structured AI & ML studies with a craft-driven approach to modern frontend engineering."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {/* Card 1: Introduction (spans 7 cols on desktop) */}
        <BentoCard glowColor="blue" delay={0.05} className="p-6 sm:p-8 md:col-span-2 lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#60A5FA]">
                <User className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">
                  Introduction
                </h3>
                <p className="font-mono text-xs text-[#9CA3AF]">
                  {PORTFOLIO_CONFIG.personal.roleLine}
                </p>
              </div>
            </div>
            <Sparkles className="hidden h-5 w-5 text-[#3B82F6]/60 sm:block" />
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
            {PORTFOLIO_CONFIG.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </BentoCard>

        {/* Right Stack: Card 2 (Current Education) + Card 3 (Interests) */}
        <div className="grid grid-cols-1 gap-4 md:col-span-2 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-5">
          {/* Card 2: Current Education */}
          <BentoCard glowColor="purple" delay={0.12} className="p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 text-[#A78BFA]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">
                  Current Education
                </h3>
                <p className="font-mono text-xs text-[#9CA3AF]">Academic Profile</p>
              </div>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#0D111B]/70 px-3.5 py-2.5">
                <dt className="text-[#9CA3AF]">Degree</dt>
                <dd className="font-medium text-white">
                  {PORTFOLIO_CONFIG.education.shortDegree}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#0D111B]/70 px-3.5 py-2.5">
                <dt className="text-[#9CA3AF]">Branch</dt>
                <dd className="text-right font-medium text-white">
                  {PORTFOLIO_CONFIG.education.shortBranch}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#0D111B]/70 px-3.5 py-2.5">
                <dt className="text-[#9CA3AF]">Status</dt>
                <dd className="inline-flex items-center gap-1.5 font-medium text-[#93C5FD]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                  {PORTFOLIO_CONFIG.education.currentYear}
                </dd>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-[#0D111B]/70 px-3.5 py-2.5">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                <dd className="text-xs leading-relaxed text-[#D1D5DB]">
                  {PORTFOLIO_CONFIG.education.institution}
                </dd>
              </div>
            </dl>
          </BentoCard>

          {/* Card 3: Interests */}
          <BentoCard glowColor="blue" delay={0.18} className="p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#60A5FA]">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">
                  Interests
                </h3>
                <p className="font-mono text-xs text-[#9CA3AF]">Areas of Curiosity</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {PORTFOLIO_CONFIG.about.interests.map((interest, index) => {
                const Icon = interestIcons[index % interestIcons.length];
                return (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0D111B]/80 px-3.5 py-2 text-xs font-medium text-[#E5E7EB] transition-colors duration-200 hover:border-[#3B82F6]/40 hover:text-white sm:text-sm"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#60A5FA]" />
                    <span>{interest}</span>
                  </span>
                );
              })}
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
