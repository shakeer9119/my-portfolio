"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send, Sparkles } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { BentoCard } from "@/components/ui/BentoCard";
import { SectionHeader } from "@/components/ui/MotionPrimitives";
import { LinkedInIcon, TechIcon } from "@/components/ui/TechIcons";
import { useToast } from "@/components/ui/ToastProvider";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const { showToast } = useToast();

  const configuredEmail = PORTFOLIO_CONFIG.links.email;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(configuredEmail);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = configuredEmail;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopied(true);
      showToast("Email copied!", `${configuredEmail} copied to clipboard.`, "success");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast("Copy Failed", "Please copy the email address manually.", "info");
    }
  };

  const handleSocialClick = (platform: "GitHub" | "LinkedIn", url: string | null) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    showToast(
      `${platform} Placeholder`,
      `Configure your ${platform} URL in src/data/portfolio.ts to activate this link.`,
      "info"
    );
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      showToast("Missing Details", "Please fill in your name, email, and message.", "info");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${configuredEmail}?subject=${subject}&body=${body}`;
    showToast("Opening Email Client", "Your message draft is ready to send.", "success");
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeader
        eyebrow="Contact"
        title="Have an Idea? Let's Connect."
        description="I'm always interested in learning, collaborating, and exploring exciting technology opportunities."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Left Bento: Direct Channels & Placeholders */}
        <BentoCard glowColor="blue" className="p-6 sm:p-8 lg:col-span-5">
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/25 bg-[#3B82F6]/10 px-3 py-1 font-mono text-xs text-[#93C5FD]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Direct Channels</span>
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold text-white">
                Reach Out Anytime
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                Whether it&apos;s about frontend development, AI &amp; ML learning projects, or
                collaborating on new ideas, feel free to connect.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email Card with Mailto Link and Copy Interaction */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0D111B]/85 p-3.5 sm:flex-nowrap">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <a
                    href={`mailto:${configuredEmail}`}
                    aria-label={`Send email to ${configuredEmail}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#60A5FA] transition-colors hover:border-[#3B82F6]/50 hover:bg-[#3B82F6]/20"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                      Email
                    </p>
                    <a
                      href={`mailto:${configuredEmail}`}
                      className="block truncate text-xs font-medium text-white underline-offset-4 transition-colors hover:text-[#93C5FD] hover:underline sm:text-sm"
                    >
                      {configuredEmail}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy email address ${configuredEmail}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#3B82F6]/40 hover:bg-[#3B82F6]/15"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub Placeholder */}
              <button
                type="button"
                onClick={() => handleSocialClick("GitHub", PORTFOLIO_CONFIG.links.github)}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0D111B]/85 p-3.5 text-left transition-colors hover:border-white/20 hover:bg-white/[0.04]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white">
                    <TechIcon tech="github" className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                      GitHub
                    </p>
                    <p className="truncate text-xs font-medium text-white sm:text-sm">
                      {PORTFOLIO_CONFIG.links.github ?? PORTFOLIO_CONFIG.links.githubPlaceholder}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
              </button>

              {/* LinkedIn Placeholder */}
              <button
                type="button"
                onClick={() =>
                  handleSocialClick("LinkedIn", PORTFOLIO_CONFIG.links.linkedin)
                }
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0D111B]/85 p-3.5 text-left transition-colors hover:border-white/20 hover:bg-white/[0.04]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 text-[#A78BFA]">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                      LinkedIn
                    </p>
                    <p className="truncate text-xs font-medium text-white sm:text-sm">
                      {PORTFOLIO_CONFIG.links.linkedin ??
                        PORTFOLIO_CONFIG.links.linkedinPlaceholder}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
              </button>
            </div>
          </div>
        </BentoCard>

        {/* Right Bento: Interactive Contact Form */}
        <BentoCard glowColor="purple" delay={0.08} className="p-6 sm:p-8 lg:col-span-7">
          <form onSubmit={handleContactSubmit} className="flex h-full flex-col justify-between gap-5">
            <div>
              <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-[#9CA3AF] sm:text-sm">
                Start a conversation about collaboration, frontend projects, or opportunities.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-[#9CA3AF]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#080B12] px-4 py-3 text-sm text-white placeholder-[#6B7280] transition-colors focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-[#9CA3AF]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#080B12] px-4 py-3 text-sm text-white placeholder-[#6B7280] transition-colors focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-[#9CA3AF]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share an idea, question, or opportunity..."
                  className="w-full resize-none rounded-xl border border-white/[0.08] bg-[#080B12] px-4 py-3 text-sm text-white placeholder-[#6B7280] transition-colors focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="font-mono text-[11px] text-[#9CA3AF]">
                Opens your email client to {configuredEmail}
              </span>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(59,130,246,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(139,92,246,0.4)]"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </BentoCard>
      </div>
    </section>
  );
}
