"use client";

import dynamic from "next/dynamic";

const Dithering = dynamic(
  () => import("@paper-design/shaders-react").then((m) => m.Dithering),
  { ssr: false }
);
import { useState } from "react";
import Link from "next/link";
import { Mail, GitBranch, Briefcase, Copy, Check } from "lucide-react";
import { useTheme } from "@/context/theme-context";
import { useLanguage } from "@/context/language-context";
import { usePersona } from "@/context/persona-context";

// Custom SVG Icon for Instagram
function InstagramIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactPage() {
  const { isDarkMode } = useTheme();
  const { t } = useLanguage();
  const { persona } = usePersona();
  const [copied, setCopied] = useState(false);

  // Dexter specific channels
  const dexterLinks = [
    {
      id: "email",
      label: "Email",
      value: "liebertdexter@gmail.com",
      display: "liebertdexter@gmail.com",
      Icon: Mail,
      copyable: true,
      href: "mailto:liebertdexter@gmail.com",
    },
    {
      id: "instagram",
      label: "Instagram",
      value: "@dexterjane__",
      display: "@dexterjane__",
      Icon: InstagramIcon,
      copyable: false,
      href: "https://instagram.com/dexterjane__",
    },
  ];

  // Bagas specific verified channels
  const bagasLinks = [
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/bagas-pratama-junianika",
      display: "in/bagas-pratama-junianika",
      Icon: Briefcase,
      copyable: false,
      href: "https://www.linkedin.com/in/bagas-pratama-junianika/",
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/bagaspra16",
      display: "github/bagaspra16",
      Icon: GitBranch,
      copyable: false,
      href: "https://github.com/bagaspra16",
    },
    {
      id: "email",
      label: "Email",
      value: "bagaspratamajunianika72@gmail.com",
      display: "bagaspratamajunianika72@gmail.com",
      Icon: Mail,
      copyable: true,
      href: "mailto:bagaspratamajunianika72@gmail.com",
    },
    {
      id: "instagram",
      label: "Instagram",
      value: "@bagaspra16_",
      display: "@bagaspra16_",
      Icon: InstagramIcon,
      copyable: false,
      href: "https://instagram.com/bagaspra16_",
    },
  ];

  const currentLinks = persona === "bagas" ? bagasLinks : dexterLinks;

  const handleCopy = (val: string) => {
    navigator.clipboard.writeText(val).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className={`relative h-[100dvh] max-h-[100dvh] overflow-hidden flex flex-col md:flex-row transition-colors duration-500 pt-14 ${
        isDarkMode ? "md:bg-black text-white" : "md:bg-neutral-100 text-black"
      }`}
      style={{ fontFamily: "var(--font-mono), monospace" }}
      suppressHydrationWarning
    >
      {/* Left Panel - Spacious Vertically Centered Layout */}
      <div
        className={`w-full md:w-1/2 flex flex-col relative z-10 flex-1 md:flex-none md:w-1/2 md:h-[calc(100dvh-3.5rem)] md:max-h-[calc(100dvh-3.5rem)] md:border-r transition-colors duration-500 ${
          isDarkMode ? "bg-black/70 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none border-neutral-800 md:border-neutral-800"
          : "bg-white/70 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none border-neutral-200 md:border-neutral-200"
        }`}
      >
        <div className="flex items-center flex-shrink-0 px-5 pt-5 sm:px-6 sm:pt-6 md:px-12 md:pt-12 lg:px-14 lg:pt-14">
          <h1 className="text-xs uppercase tracking-widest text-black dark:text-neutral-400 font-bold">
            {t.contact.tag}
          </h1>
        </div>

        {/* Center Main Body - Scrollable */}
        <div className="flex-1 overflow-y-auto min-h-0 px-5 pb-2 sm:px-6 md:px-12 lg:px-14 flex flex-col">
          <div className="py-2 flex-1 flex flex-col justify-center space-y-5 w-full">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-white mb-2">
              {t.contact.title_dexter}
            </h2>
            <p className="text-sm sm:text-base font-medium text-neutral-800 dark:text-neutral-300 leading-relaxed max-w-lg">
              {t.contact.desc_dexter}
            </p>
          </div>

          {/* Persona Contact Links List */}
          <div className="space-y-3">
            {currentLinks.map((link) => (
              <div
                key={link.id}
                onClick={() => {
                  if (link.copyable) {
                    handleCopy(link.value);
                  } else {
                    window.open(link.href, "_blank");
                  }
                }}
                className={`flex items-center justify-between p-3.5 sm:p-4 border rounded-lg transition-all duration-200 cursor-pointer ${
                  isDarkMode
                    ? "border-neutral-800 bg-neutral-950/60 hover:bg-neutral-900 hover:border-neutral-700"
                    : "border-neutral-300 bg-white hover:bg-neutral-50 hover:border-neutral-400 shadow-xs"
                }`}
              >
                <div className="flex items-center space-x-2.5 sm:space-x-4 min-w-0">
                  <link.Icon size={16} className="text-black dark:text-neutral-400 flex-shrink-0" />
                  <span className="text-[10px] sm:text-xs text-neutral-800 dark:text-neutral-400 font-bold w-14 sm:w-20 uppercase tracking-wider flex-shrink-0">
                    {link.label}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-black dark:text-white truncate">
                    {link.display}
                  </span>
                </div>
                {link.copyable ? (
                  <span className="text-neutral-700 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors">
                    {copied ? <Check size={16} /> : <Copy size={15} />}
                  </span>
                ) : (
                  <span className="text-neutral-700 dark:text-neutral-400 text-sm font-bold">↗</span>
                )}
              </div>
            ))}
          </div>
        </div>

        </div>

        {/* Footer Navigation - Fixed at bottom */}
        <div className={`flex-shrink-0 px-5 py-3 sm:px-6 sm:py-3 md:px-12 md:py-3 lg:px-14 lg:py-3 border-t flex items-center space-x-4 text-xs font-medium transition-colors ${
          isDarkMode ? "border-neutral-700 bg-black/80 text-neutral-300" : "border-neutral-200 bg-white/80 text-neutral-600"
        }`}>
          <Link href="/" className="hover:text-black dark:hover:text-white transition-colors">{t.nav.home}</Link>
          <span className="text-neutral-400 dark:text-neutral-600">•</span>
          <Link href="/about" className="hover:text-black dark:hover:text-white transition-colors">{t.nav.about}</Link>
          <span className="text-neutral-400 dark:text-neutral-600">•</span>
          <Link href="/projects" className="hover:text-black dark:hover:text-white transition-colors">{t.nav.projects}</Link>
        </div>
      </div>

      {/* Right Panel - Shader */}
      <div className="fixed inset-0 z-0 md:relative md:inset-auto w-full md:w-1/2 h-full md:h-[calc(100dvh-3.5rem)] bg-black" suppressHydrationWarning>
        <Dithering
          style={{ height: "100%", width: "100%" }}
          colorBack={isDarkMode ? "hsl(0, 0%, 0%)" : "hsl(0, 0%, 95%)"}
          colorFront={persona === "bagas" ? (isDarkMode ? "hsl(270, 60%, 48%)" : "hsl(175, 50%, 50%)") : (isDarkMode ? "hsl(55, 60%, 42%)" : "hsl(90, 40%, 55%)")}
          shape="dots"
          type="4x4"
          pxSize={3}
          offsetX={0}
          offsetY={0}
          scale={0.7}
          rotation={60}
          speed={0.08}
        />
      </div>
    </div>
  );
}
