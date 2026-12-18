"use client";

import React from "react";
import { BrainCircuit, Code2, LayoutGrid, Palette, Smartphone } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { BentoCard } from "@/components/ui/BentoCard";
import { SectionHeader } from "@/components/ui/MotionPrimitives";

const focusIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "modern-frontend": Code2,
  "ai-ml": BrainCircuit,
  "responsive-apps": Smartphone,
  "js-frameworks": LayoutGrid,
  "ui-ux": Palette,
};

function AbstractCardGraphic({
  id,
  accent,
}: {
  id: string;
  accent: "blue" | "purple";
}) {
  const stroke = accent === "blue" ? "#3B82F6" : "#8B5CF6";

  if (id === "modern-frontend") {
    return (
      <svg
        viewBox="0 0 180 76"
        className="mt-4 h-16 w-full opacity-80"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="6"
          width="176"
          height="64"
          rx="10"
          fill="#080B12"
          stroke="rgba(255,255,255,0.08)"
        />
        <rect x="14" y="18" width="44" height="8" rx="4" fill={stroke} fillOpacity="0.65" />
        <rect x="14" y="34" width="96" height="6" rx="3" fill="rgba(255,255,255,0.14)" />
        <rect x="14" y="46" width="72" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
        <circle cx="148" cy="38" r="16" stroke={stroke} strokeOpacity="0.5" strokeDasharray="3 3" />
        <circle cx="148" cy="38" r="5" fill={stroke} />
      </svg>
    );
  }

  if (id === "ui-ux") {
    return (
      <svg
        viewBox="0 0 180 76"
        className="mt-4 h-16 w-full opacity-80"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="6"
          width="176"
          height="64"
          rx="10"
          fill="#080B12"
          stroke="rgba(255,255,255,0.08)"
        />
        <path
          d="M18 54 C46 18, 86 60, 114 24 C132 2, 152 46, 166 26"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="46" cy="36" r="3.5" fill="#FFFFFF" />
        <circle cx="114" cy="24" r="3.5" fill="#8B5CF6" />
        <circle cx="166" cy="26" r="3.5" fill="#3B82F6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 140 56"
      className="mt-4 h-12 w-full opacity-75"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 42 L36 22 L68 34 L100 14 L132 26"
        stroke={stroke}
        strokeOpacity="0.65"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="36" cy="22" r="3" fill={stroke} />
      <circle cx="68" cy="34" r="3" fill="#FFFFFF" fillOpacity="0.6" />
      <circle cx="100" cy="14" r="3" fill={stroke} />
    </svg>
  );
}

export function FocusSection() {
  return (
    <section id="focus" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeader
        eyebrow="Current Focus"
        title="What I'm Exploring"
        description="Areas where I actively invest time learning, practicing, and sharpening my engineering and design intuition."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
        {PORTFOLIO_CONFIG.focusAreas.map((item, idx) => {
          const Icon = focusIcons[item.id] ?? Code2;
          const isWide = item.span === "wide";
          const colSpanClass = isWide
            ? idx === 0
              ? "lg:col-span-3"
              : "md:col-span-2 lg:col-span-4"
            : idx === 1
            ? "lg:col-span-3"
            : "lg:col-span-2";

          return (
            <BentoCard
              key={item.id}
              glowColor={item.accent}
              delay={idx * 0.06}
              className={`p-6 ${colSpanClass}`}
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                        item.accent === "blue"
                          ? "border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#60A5FA]"
                          : "border-[#8B5CF6]/25 bg-[#8B5CF6]/10 text-[#A78BFA]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-white/[0.08] bg-[#0D111B] px-2.5 py-1 font-mono text-[11px] text-[#9CA3AF]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-semibold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    {item.description}
                  </p>
                </div>

                <AbstractCardGraphic id={item.id} accent={item.accent} />
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
}
