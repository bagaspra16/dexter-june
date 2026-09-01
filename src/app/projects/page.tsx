"use client";

import dynamic from "next/dynamic";

const Dithering = dynamic(
  () => import("@paper-design/shaders-react").then((m) => m.Dithering),
  { ssr: false }
);
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Maximize2, X } from "lucide-react";
import { useTheme } from "@/context/theme-context";
import { useLanguage } from "@/context/language-context";

export default function ProjectsPage() {
  const { isDarkMode } = useTheme();
  const { t } = useLanguage();
  const [activeProject, setActiveProject] = useState<number>(0);
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string; title: string } | null>(null);

  const projectImages = [
    "/projects/compsphere.png",
    "/projects/dboost.png",
    "/projects/pharmasis.png",
  ];

  const projectTech = [
    ["Next.js", "TypeScript", "Web3", "Tailwind CSS", "DevOps", "CI/CD"],
    ["React Native", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "AI Engine"],
    ["Next.js", "FastAPI", "Python AI", "TypeScript", "PostgreSQL", "Tailwind CSS"],
  ];

  const current = t.projects.items[activeProject];
  const currentImage = projectImages[activeProject];
  const currentTech = projectTech[activeProject];

  return (
    <div
      className={`relative h-[100dvh] max-h-[100dvh] overflow-hidden flex flex-col md:flex-row transition-colors duration-500 pt-14 ${
        isDarkMode ? "md:bg-black text-white" : "md:bg-neutral-100 text-black"
      }`}
      style={{ fontFamily: "var(--font-mono), monospace" }}
      suppressHydrationWarning
    >
      {/* Left Panel - Expansive Showcase Viewport */}
      <div
        className={`w-full md:w-1/2 flex flex-col relative z-10 flex-1 md:flex-none md:w-1/2 md:h-[calc(100dvh-3.5rem)] md:max-h-[calc(100dvh-3.5rem)] md:border-r transition-colors duration-500 ${
          isDarkMode ? "bg-black/70 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none border-neutral-800 md:border-neutral-800"
          : "bg-white/70 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none border-neutral-200 md:border-neutral-200"
        }`}
      >
        {/* Top Header Row & Project Switcher Tabs - Fixed */}
        <div className="flex-shrink-0 space-y-2 mb-2 px-4 pt-4 pb-1 sm:px-5 sm:pt-5 sm:pb-1 md:px-9 md:pt-9 md:pb-2 lg:px-11 lg:pt-11 lg:pb-2">
          <div className="flex items-center justify-between">
            <h1 className="text-xs uppercase tracking-widest text-black dark:text-neutral-400 font-bold">
              {t.projects.tag}
            </h1>
            <span className="text-[10px] text-neutral-600 dark:text-neutral-400 font-mono font-medium">
              {activeProject + 1} / {t.projects.items.length}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-black dark:text-white">
              {t.projects.title}
            </h2>

            {/* Project Switcher Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {t.projects.items.map((proj, idx) => {
                const active = activeProject === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveProject(idx)}
                    className={`px-3.5 py-1 rounded text-xs font-bold transition-all flex items-center border whitespace-nowrap ${
                      active
                        ? isDarkMode
                          ? "bg-white text-black border-white"
                          : "bg-black text-white border-black shadow-xs"
                        : isDarkMode
                        ? "bg-neutral-950 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-white"
                        : "bg-white text-neutral-800 border-neutral-300 hover:border-neutral-500 hover:text-black"
                    }`}
                  >
                    <span>{proj.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Stage - Scrollable */}
        <div className="flex-1 overflow-y-auto no-scrollbar space-y-3.5 min-h-0 px-4 pb-2 sm:px-5 md:px-9 lg:px-11">
          {/* Large, Well-Proportioned Mockup Viewport */}
          <div className="relative group rounded-lg overflow-hidden border border-neutral-300 dark:border-neutral-800 w-full aspect-[16/9] min-h-[240px] sm:min-h-[280px] md:min-h-[300px] bg-neutral-950 flex-shrink-0 shadow-md">
            <Image
              src={currentImage}
              alt={current.title}
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 sm:gap-2.5 p-2 sm:p-3">
              <button
                onClick={() => setSelectedImage({ src: currentImage, alt: current.title, title: current.title })}
                className="px-3.5 py-2 bg-black/90 hover:bg-black text-white text-xs font-bold rounded border border-neutral-700 flex items-center gap-1.5 backdrop-blur-sm transition-all shadow-lg"
              >
                <Maximize2 size={13} /> {t.projects.inspect}
              </button>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 bg-white text-black hover:bg-neutral-200 text-xs font-bold rounded flex items-center gap-1.5 shadow-lg transition-all no-underline"
              >
                <ExternalLink size={13} /> {t.projects.live}
              </a>
            </div>
          </div>

          {/* Project Meta Info & Description */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 className="text-base sm:text-lg font-bold tracking-tight text-black dark:text-white">
                {current.title}
              </h3>
              <span className="text-xs text-neutral-900 dark:text-neutral-300 font-mono border border-neutral-300 dark:border-neutral-800 px-2 py-0.5 rounded font-semibold bg-white dark:bg-neutral-950">
                {current.year} · {current.role}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-800 dark:text-neutral-300 leading-relaxed font-medium">
              {current.tagline} — {current.description}
            </p>
          </div>

          {/* Key Highlights */}
          <div className="space-y-1">
            <div className="text-xs text-neutral-800 dark:text-neutral-400 font-bold uppercase tracking-wider">
              {t.projects.highlights_title}
            </div>
            <ul className="space-y-1 list-disc list-inside text-xs sm:text-sm text-neutral-800 dark:text-neutral-300 leading-relaxed">
              {current.highlights.map((point, pIdx) => (
                <li key={pIdx} className="text-neutral-900 dark:text-neutral-200">
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {currentTech.map((techItem) => (
              <span
                key={techItem}
                className="text-[10px] bg-white dark:bg-neutral-900 text-black dark:text-neutral-200 px-2 py-0.5 border border-neutral-300 dark:border-neutral-800 rounded font-mono font-semibold shadow-2xs"
              >
                {techItem}
              </span>
            ))}
          </div>

          {/* Action Button Bar */}
          <div className="pt-2 flex items-center gap-3">
            <a
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-black dark:bg-white text-white dark:text-black hover:opacity-90 transition-all rounded text-xs font-bold no-underline shadow flex-1 sm:flex-none"
            >
              <span>{t.projects.visit_btn}</span>
              <ExternalLink size={13} />
            </a>
            <button
              onClick={() => setSelectedImage({ src: currentImage, alt: current.title, title: current.title })}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-neutral-400 dark:border-neutral-700 hover:border-black dark:hover:border-neutral-500 text-black dark:text-neutral-300 hover:text-black dark:hover:text-white transition-all rounded text-xs font-semibold"
            >
              <Maximize2 size={13} />
              <span>{t.projects.inspect_btn}</span>
            </button>
          </div>
        </div>

        {/* Footer Navigation - Fixed at bottom */}
        <div className={`flex-shrink-0 px-4 py-3 sm:px-5 sm:py-3 md:px-9 md:py-3 lg:px-11 lg:py-3 border-t flex items-center space-x-4 text-xs font-medium transition-colors ${
          isDarkMode ? "border-neutral-700 bg-black/80 text-neutral-300" : "border-neutral-200 bg-white/80 text-neutral-600"
        }`}>
          <Link href="/" className="hover:text-black dark:hover:text-white transition-colors">{t.nav.home}</Link>
          <span className="text-neutral-400 dark:text-neutral-600">•</span>
          <Link href="/about" className="hover:text-black dark:hover:text-white transition-colors">{t.nav.about}</Link>
          <span className="text-neutral-400 dark:text-neutral-600">•</span>
          <Link href="/contact" className="hover:text-black dark:hover:text-white transition-colors">{t.nav.contact}</Link>
        </div>
      </div>

      {/* Right Panel - Shader Viewport */}
      <div className="fixed inset-0 z-0 md:relative md:inset-auto w-full md:w-1/2 h-full md:h-[calc(100dvh-3.5rem)] bg-black" suppressHydrationWarning>
        <Dithering
          style={{ height: "100%", width: "100%" }}
          colorBack={isDarkMode ? "hsl(0, 0%, 0%)" : "hsl(0, 0%, 95%)"}
          colorFront={isDarkMode ? "hsl(185, 85%, 45%)" : "hsl(350, 65%, 58%)"}
          shape="sphere"
          type="4x4"
          pxSize={3}
          offsetX={0}
          offsetY={0}
          scale={0.7}
          rotation={30}
          speed={0.12}
        />
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md p-4 sm:p-8 flex flex-col items-center justify-center transition-all animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-neutral-950 border border-neutral-800 rounded-lg overflow-hidden flex flex-col shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800 bg-black">
              <span className="text-xs font-bold tracking-wider text-white">
                {selectedImage.title} — {t.projects.modal_title}
              </span>
              <button
                onClick={() => setSelectedImage(null)}
                className="p-1 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Image Viewport */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-neutral-950 max-h-[75vh] overflow-auto">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority
              />
            </div>

            {/* Modal Footer */}
            <div className="p-3 sm:p-3.5 border-t border-neutral-800 bg-neutral-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <p className="text-xxs text-neutral-400 font-mono">
                {t.projects.modal_sub}
              </p>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-white text-black text-xs font-bold rounded flex items-center gap-1.5 hover:bg-neutral-200 transition-all no-underline"
              >
                <span>{t.projects.visit_btn}</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
