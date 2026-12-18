"use client";

import React from "react";
import { ArrowUpRight, FolderGit2, Layers, Sparkles } from "lucide-react";
import { PORTFOLIO_CONFIG, type ProjectSlot } from "@/data/portfolio";
import { BentoCard } from "@/components/ui/BentoCard";
import { SectionHeader } from "@/components/ui/MotionPrimitives";
import { TechIcon } from "@/components/ui/TechIcons";
import { useToast } from "@/components/ui/ToastProvider";

function ProjectPlaceholderPreview({
  variant,
  slotNumber,
}: {
  variant: ProjectSlot["variant"];
  slotNumber: string;
}) {
  const isFeatured = variant === "featured";
  const accentPrimary = variant === "secondary-b" ? "#8B5CF6" : "#3B82F6";
  const accentSecondary = variant === "secondary-b" ? "#3B82F6" : "#8B5CF6";

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#080B12] ${
        isFeatured ? "h-56 sm:h-64 lg:h-full lg:min-h-[270px]" : "h-48 sm:h-52"
      }`}
    >
      {/* Subtle architectural grid with zoom on card hover */}
      <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
        <div className="bg-tech-grid absolute inset-0 opacity-80" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${accentPrimary}26, transparent 58%), radial-gradient(circle at 80% 75%, ${accentSecondary}22, transparent 55%)`,
          }}
        />

        {/* Stylized Abstract Wireframe UI Preview */}
        <svg
          viewBox="0 0 480 280"
          className="relative z-10 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Window frame */}
          <rect
            x="36"
            y="32"
            width="408"
            height="216"
            rx="14"
            fill="#0D111B"
            fillOpacity="0.88"
            stroke="rgba(255,255,255,0.12)"
          />
          {/* Window top dots */}
          <circle cx="58" cy="52" r="4" fill="#374151" />
          <circle cx="72" cy="52" r="4" fill="#374151" />
          <circle cx="86" cy="52" r="4" fill="#374151" />
          <rect
            x="110"
            y="46"
            width="140"
            height="12"
            rx="6"
            fill="rgba(255,255,255,0.06)"
          />

          {/* Abstract layout blocks */}
          <rect
            x="56"
            y="78"
            width={isFeatured ? "210" : "180"}
            height="140"
            rx="10"
            fill="rgba(59,130,246,0.08)"
            stroke={accentPrimary}
            strokeOpacity="0.35"
          />
          <path
            d="M84 176 L132 132 L172 158 L224 108"
            stroke={accentPrimary}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="132" cy="132" r="4" fill={accentPrimary} />
          <circle cx="224" cy="108" r="4" fill={accentSecondary} />

          {/* Right side wireframe cards */}
          <rect
            x={isFeatured ? "282" : "252"}
            y="78"
            width={isFeatured ? "142" : "172"}
            height="62"
            rx="10"
            fill="rgba(139,92,246,0.08)"
            stroke={accentSecondary}
            strokeOpacity="0.3"
          />
          <rect
            x={isFeatured ? "282" : "252"}
            y="156"
            width={isFeatured ? "142" : "172"}
            height="62"
            rx="10"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.1)"
          />
          <rect
            x={isFeatured ? "298" : "268"}
            y="96"
            width="86"
            height="8"
            rx="4"
            fill="rgba(255,255,255,0.22)"
          />
          <rect
            x={isFeatured ? "298" : "268"}
            y="112"
            width="62"
            height="6"
            rx="3"
            fill="rgba(255,255,255,0.12)"
          />
          <rect
            x={isFeatured ? "298" : "268"}
            y="174"
            width="92"
            height="8"
            rx="4"
            fill="rgba(255,255,255,0.16)"
          />
          <rect
            x={isFeatured ? "298" : "268"}
            y="190"
            width="54"
            height="6"
            rx="3"
            fill="rgba(255,255,255,0.1)"
          />
        </svg>
      </div>

      {/* Overlay Slot Pill */}
      <div className="absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#080B12]/85 px-2.5 py-1 font-mono text-[11px] text-[#D1D5DB] backdrop-blur-md">
        <Layers className="h-3 w-3 text-[#3B82F6]" />
        <span>Slot {slotNumber}</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { showToast } = useToast();

  const handleProjectLink = (
    type: "GitHub Repository" | "Live Demo",
    url: string | null,
    title: string
  ) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    showToast(
      `${type} Pending`,
      `Placeholder slot "${title}" does not have a URL yet. Add it in src/data/portfolio.ts when ready.`,
      "info"
    );
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeader
        eyebrow="Projects"
        title="Things I've Built"
        description="A curated Bento showcase prepared for upcoming builds. Placeholder slots are ready to be connected to live repositories and deployments."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
        {PORTFOLIO_CONFIG.projects.map((project, idx) => {
          const isFeatured = project.variant === "featured";

          return (
            <BentoCard
              key={project.id}
              glowColor={isFeatured ? "blue" : idx === 1 ? "purple" : "mixed"}
              delay={idx * 0.08}
              className={`p-5 sm:p-6 ${isFeatured ? "md:col-span-2 lg:p-7" : ""}`}
            >
              <div
                className={`grid h-full gap-6 ${
                  isFeatured ? "grid-cols-1 lg:grid-cols-12 lg:items-center" : "grid-cols-1"
                }`}
              >
                {/* Thumbnail / Placeholder Artwork */}
                <div className={isFeatured ? "lg:col-span-6" : ""}>
                  <ProjectPlaceholderPreview
                    variant={project.variant}
                    slotNumber={project.slotNumber}
                  />
                </div>

                {/* Details */}
                <div
                  className={`flex h-full flex-col justify-between gap-5 ${
                    isFeatured ? "lg:col-span-6 lg:py-1" : ""
                  }`}
                >
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-2.5 py-1 font-mono text-[11px] text-[#C4B5FD]">
                      <Sparkles className="h-3 w-3" />
                      <span>{project.statusLabel}</span>
                    </div>

                    <h3
                      className={`mt-3 font-heading font-bold text-white ${
                        isFeatured ? "text-2xl sm:text-[1.65rem]" : "text-xl"
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech.key}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0D111B]/80 px-2.5 py-1 text-xs font-medium text-[#E5E7EB]"
                        >
                          <TechIcon tech={tech.key} className="h-3.5 w-3.5" />
                          <span>{tech.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        handleProjectLink("GitHub Repository", project.githubUrl, project.title)
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#0D111B] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:border-white/25 hover:bg-white/[0.06] sm:text-sm"
                    >
                      <FolderGit2 className="h-4 w-4 text-[#9CA3AF]" />
                      <span>GitHub Repo</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleProjectLink("Live Demo", project.liveUrl, project.title)
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6]/90 to-[#8B5CF6]/90 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:from-[#3B82F6] hover:to-[#8B5CF6] sm:text-sm"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </BentoCard>
          );
        })}
      </div>
    </section>
  );
}
