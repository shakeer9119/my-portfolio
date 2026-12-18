"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 md:mb-12 ${
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/25 bg-[#3B82F6]/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-[#93C5FD] ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
        {eyebrow}
      </div>
      <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="bg-tech-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />

      {/* Animated ambient blue glow */}
      <motion.div
        animate={{
          x: [0, 30, -15, 0],
          y: [0, -20, 25, 0],
          scale: [1, 1.06, 0.96, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-[#3B82F6]/[0.11] blur-[130px]"
      />

      {/* Animated ambient purple glow */}
      <motion.div
        animate={{
          x: [0, -25, 20, 0],
          y: [0, 28, -18, 0],
          scale: [1, 0.95, 1.07, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-32 top-[18%] h-[500px] w-[500px] rounded-full bg-[#8B5CF6]/[0.10] blur-[140px]"
      />

      {/* Lower subtle depth glow */}
      <div className="absolute bottom-[-160px] left-1/3 h-[420px] w-[560px] rounded-full bg-[#3B82F6]/[0.06] blur-[150px]" />
    </div>
  );
}
