"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cloud, Database, GitBranch, Layers } from "lucide-react";
import { PORTFOLIO_CONFIG, type SkillCategory } from "@/data/portfolio";
import { BentoCard } from "@/components/ui/BentoCard";
import { SectionHeader } from "@/components/ui/MotionPrimitives";
import { TechIcon } from "@/components/ui/TechIcons";

const categoryMeta: Record<
  SkillCategory["id"],
  {
    icon: React.ComponentType<{ className?: string }>;
    colSpan: string;
    glow: "blue" | "purple" | "mixed";
    iconColor: string;
    badgeBorder: string;
  }
> = {
  frontend: {
    icon: Layers,
    colSpan: "md:col-span-2 lg:col-span-7",
    glow: "blue",
    iconColor: "border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#60A5FA]",
    badgeBorder: "hover:border-[#3B82F6]/45",
  },
  backend: {
    icon: Database,
    colSpan: "lg:col-span-5",
    glow: "purple",
    iconColor: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
    badgeBorder: "hover:border-emerald-400/45",
  },
  deployment: {
    icon: Cloud,
    colSpan: "lg:col-span-5",
    glow: "blue",
    iconColor: "border-white/20 bg-white/10 text-white",
    badgeBorder: "hover:border-white/35",
  },
  tools: {
    icon: GitBranch,
    colSpan: "md:col-span-2 lg:col-span-7",
    glow: "purple",
    iconColor: "border-[#8B5CF6]/25 bg-[#8B5CF6]/10 text-[#A78BFA]",
    badgeBorder: "hover:border-[#8B5CF6]/45",
  },
};

export function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeader
        eyebrow="Skills"
        title="My Technical Arsenal"
        description="Core technologies and developer tools I work with to build modern, responsive web experiences."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {PORTFOLIO_CONFIG.skills.map((category, idx) => {
          const meta = categoryMeta[category.id] ?? categoryMeta.frontend;
          const HeaderIcon = meta.icon;

          return (
            <BentoCard
              key={category.id}
              glowColor={meta.glow}
              delay={idx * 0.08}
              className={`p-6 sm:p-7 ${meta.colSpan}`}
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${meta.iconColor}`}
                    >
                      <HeaderIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#9CA3AF] sm:text-sm">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="hidden rounded-full border border-white/[0.08] bg-[#0D111B] px-2.5 py-1 font-mono text-[11px] text-[#9CA3AF] sm:inline-block">
                    {String(category.items.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Technology Badges */}
                <div className="flex flex-wrap gap-3">
                  {category.items.map((skill) => (
                    <motion.div
                      key={skill.key}
                      whileHover={{ y: -2, scale: 1.02 }}
                      transition={{ duration: 0.18 }}
                      className={`inline-flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0D111B]/85 px-4 py-2.5 transition-colors duration-200 ${meta.badgeBorder}`}
                    >
                      <TechIcon tech={skill.key} className="h-5 w-5 shrink-0" />
                      <span className="text-sm font-medium text-white">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
}
