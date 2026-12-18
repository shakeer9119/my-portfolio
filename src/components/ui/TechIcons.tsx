import React from "react";
import type { TechKey } from "@/data/portfolio";

interface TechIconProps {
  tech: TechKey;
  className?: string;
}

export function TechIcon({ tech, className = "h-5 w-5" }: TechIconProps) {
  switch (tech) {
    case "html5":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3l1.45 16.25L12 21l6.55-1.75L20 3H4z" fill="#E34F26" />
          <path d="M12 4.35v15.2l5.3-1.42L18.5 4.35H12z" fill="#EF652A" />
          <path
            d="M12 10.1H8.72l-.22-2.4H12V5.35H6.02l.06.64.58 6.46H12V10.1zm0 6.08l-.01.01-2.62-.71-.17-1.88H6.9l.33 3.7 4.76 1.32.01-.01v-2.43z"
            fill="#EBEBEB"
          />
          <path
            d="M12 10.1v2.35h2.9l-.27 3.03-2.63.71v2.43l4.77-1.32.04-.39.55-6.15.06-.66H12zm0-4.75V7.7h5.68l.05-.52.11-1.19.06-.64H12z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3l1.45 16.25L12 21l6.55-1.75L20 3H4z" fill="#1572B6" />
          <path d="M12 4.35v15.2l5.3-1.42L18.5 4.35H12z" fill="#33A9DC" />
          <path
            d="M12 10.1H8.52l.21 2.35H12V10.1zm-3.7-4.75l.21 2.35H12V5.35H8.3zm3.7 10.83l-.01.01-2.62-.71-.17-1.88H6.9l.33 3.7 4.76 1.32.01-.01v-2.43z"
            fill="#EBEBEB"
          />
          <path
            d="M15.16 12.45l-.27 3.03-2.89.78v2.43l4.77-1.32.04-.39.67-7.45H12v2.35h3.16v.57zm.58-7.1H12V7.7h5.53l.05-.52.11-1.19.05-.64h-2z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.48 12 7 12z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
          <path
            d="M11.6 17.1c0 1.48-.87 2.15-2.13 2.15-.96 0-1.52-.5-1.81-1.1l1.02-.62c.2.35.38.64.81.64.41 0 .67-.16.67-.79v-4.27h1.44v3.99zm3.94 2.15c-1.26 0-2.08-.6-2.48-1.39l1.02-.59c.27.44.62.77 1.24.77.52 0 .85-.26.85-.62 0-.43-.34-.58-.92-.83l-.32-.14c-.91-.39-1.52-.88-1.52-1.91 0-.95.73-1.68 1.86-1.68.81 0 1.39.28 1.81 1.02l-.99.64c-.22-.39-.45-.55-.82-.55-.37 0-.61.24-.61.55 0 .38.24.54.79.78l.32.14c1.07.46 1.68.93 1.68 1.98 0 1.14-.9 1.83-2.01 1.83z"
            fill="#111827"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.05" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#0F172A" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <path
            d="M8.5 16V8l7.9 10.2"
            stroke="#FFFFFF"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15.5 8v4.8" stroke="#FFFFFF" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.54 20.67c-.45.57-1.37.26-1.38-.47l-.16-10.42h7.24c1.31 0 2.04 1.52 1.22 2.55l-6.92 8.34z"
            fill="#3ECF8E"
          />
          <path
            d="M10.46 3.33c.45-.57 1.37-.26 1.38.47l.08 10.42H4.76c-1.31 0-2.04-1.52-1.22-2.55l6.92-8.34z"
            fill="#3ECF8E"
            fillOpacity="0.72"
          />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4L21.5 20H2.5L12 4Z" fill="#FFFFFF" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M20.62 11.12l-7.74-7.74a1.25 1.25 0 00-1.76 0L9.51 5l2.04 2.04a1.48 1.48 0 011.88 1.89l1.97 1.97a1.48 1.48 0 11-.89.84l-1.84-1.84v4.84a1.48 1.48 0 11-1.22-.04V9.77a1.48 1.48 0 01-.8-1.94L8.63 5.81 3.38 11.06a1.25 1.25 0 000 1.76l7.74 7.74a1.25 1.25 0 001.76 0l7.74-7.74a1.25 1.25 0 000-1.7z"
            fill="#F05032"
          />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 006.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.013-.663.788-.012 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.025a9.43 9.43 0 015 0c1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.588 1.025 2.688 0 3.837-2.338 4.687-4.562 4.937.362.313.675.913.675 1.85 0 1.338-.013 2.413-.013 2.75 0 .263.188.575.688.475A10.005 10.005 0 0022 12c0-5.525-4.475-10-10-10z"
          />
        </svg>
      );
  }
}

export function LinkedInIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
