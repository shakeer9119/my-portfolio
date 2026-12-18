"use client";

import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { LinkedInIcon, TechIcon } from "@/components/ui/TechIcons";
import { useToast } from "@/components/ui/ToastProvider";

export function Footer() {
  const { showToast } = useToast();
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (platform: "GitHub" | "LinkedIn", url: string | null) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    showToast(
      `${platform} Link Placeholder`,
      `Add your ${platform} profile URL in src/data/portfolio.ts when ready.`,
      "info"
    );
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#080B12]/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-heading text-sm font-medium text-white">
            Designed &amp; Built by {PORTFOLIO_CONFIG.personal.name}
          </p>
          <p className="mt-0.5 font-mono text-xs text-[#9CA3AF]">
            &copy; {currentYear} {PORTFOLIO_CONFIG.personal.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${PORTFOLIO_CONFIG.links.email}`}
            aria-label={`Email ${PORTFOLIO_CONFIG.links.email}`}
            title={PORTFOLIO_CONFIG.links.email}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0D111B] text-[#9CA3AF] transition-colors hover:border-[#3B82F6]/40 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => handleSocialClick("GitHub", PORTFOLIO_CONFIG.links.github)}
            aria-label="GitHub (placeholder)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0D111B] text-[#9CA3AF] transition-colors hover:border-[#3B82F6]/40 hover:text-white"
          >
            <TechIcon tech="github" className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => handleSocialClick("LinkedIn", PORTFOLIO_CONFIG.links.linkedin)}
            aria-label="LinkedIn (placeholder)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0D111B] text-[#9CA3AF] transition-colors hover:border-[#8B5CF6]/40 hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0D111B] px-3.5 py-2 text-xs font-medium text-[#D1D5DB] transition-colors hover:border-white/20 hover:text-white"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
