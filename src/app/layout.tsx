import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shaik Shakeer | AI & ML Student & Frontend Developer",
  description:
    "Personal developer portfolio of Shaik Shakeer — Third-year B.Tech student in Artificial Intelligence and Machine Learning at Annamacharya Institute of Technology and Sciences, passionate about frontend development and modern web technologies.",
  keywords: [
    "Shaik Shakeer",
    "Portfolio",
    "Frontend Developer",
    "AI & ML Student",
    "React.js",
    "Next.js",
    "Tailwind CSS",
    "Annamacharya Institute of Technology and Sciences",
  ],
  authors: [{ name: "Shaik Shakeer" }],
  openGraph: {
    title: "Shaik Shakeer | Aspiring AI & ML Engineer & Frontend Developer",
    description:
      "Building Digital Experiences with Code & Creativity. Explore the personal developer portfolio of Shaik Shakeer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
    >
      <body className="min-h-screen bg-[#080B12] font-sans text-white antialiased selection:bg-[#3B82F6]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
