"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "blue" | "purple" | "mixed";
  delay?: number;
  hoverLift?: boolean;
}

export function BentoCard({
  children,
  className = "",
  glowColor = "mixed",
  delay = 0,
  hoverLift = true,
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const spotlightGradient =
    glowColor === "purple"
      ? "rgba(139, 92, 246, 0.14)"
      : glowColor === "blue"
      ? "rgba(59, 130, 246, 0.14)"
      : "rgba(99, 102, 241, 0.13)";

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={hoverLift ? { y: -4 } : undefined}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111827]/75 backdrop-blur-xl transition-colors duration-300 hover:border-white/[0.16] ${className}`}
    >
      {/* Subtle radial spotlight following pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightGradient}, transparent 70%)`,
        }}
      />
      {/* Top specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
