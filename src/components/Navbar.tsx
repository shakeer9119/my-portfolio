"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { useToast } from "@/components/ui/ToastProvider";

export function Navbar() {
  const [activeSection, setActiveSection] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = PORTFOLIO_CONFIG.navigation.map((item) =>
        item.href.replace("#", "")
      );
      let current = "#home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleResumeClick = () => {
    if (PORTFOLIO_CONFIG.links.resumeUrl) {
      window.open(PORTFOLIO_CONFIG.links.resumeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    showToast(
      "Resume Placeholder",
      "Add your resume PDF path or URL in src/data/portfolio.ts (links.resumeUrl) to enable direct download.",
      "info"
    );
  };

  const handleNavClick = (href: string) => {
    setActiveSection(href);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-4 z-40 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <motion.nav
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
        className={`flex items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          isScrolled
            ? "border-white/[0.12] bg-[#080B12]/80 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
            : "border-white/[0.08] bg-[#0D111B]/65 backdrop-blur-lg"
        }`}
      >
        {/* Left: SS Logo */}
        <a
          href="#home"
          onClick={() => handleNavClick("#home")}
          className="group flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[#3B82F6]/25 via-[#111827] to-[#8B5CF6]/25 font-heading text-sm font-bold tracking-wider text-white transition-transform duration-300 group-hover:scale-105">
            {PORTFOLIO_CONFIG.personal.initials}
            <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
          </span>
          <span className="hidden font-heading text-sm font-medium text-white/90 transition-colors group-hover:text-white lg:inline-block">
            {PORTFOLIO_CONFIG.personal.name}
          </span>
        </a>

        {/* Right: Desktop Links + Download Resume */}
        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-0.5">
            {PORTFOLIO_CONFIG.navigation.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-white"
                        : "text-[#9CA3AF] hover:text-white"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.08]"
                      />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="ml-2 pl-2 border-l border-white/[0.08]">
            <button
              type="button"
              onClick={handleResumeClick}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-4 py-1.5 text-sm font-medium text-white shadow-[0_0_20px_rgba(59,130,246,0.28)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_26px_rgba(139,92,246,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <Download className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={handleResumeClick}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-3 py-1.5 text-xs font-medium text-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white transition-colors hover:bg-white/[0.1]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mt-2 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D111B]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {PORTFOLIO_CONFIG.navigation.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-white/[0.08] text-white"
                          : "text-[#9CA3AF] hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                handleResumeClick();
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-4 py-2.5 text-sm font-medium text-white"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
