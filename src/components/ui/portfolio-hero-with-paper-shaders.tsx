"use client";

import dynamic from "next/dynamic";

const Dithering = dynamic(
  () => import("@paper-design/shaders-react").then((m) => m.Dithering),
  { ssr: false }
);
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, Compass, ShieldCheck, Layers } from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/context/theme-context";
import { useLanguage } from "@/context/language-context";
import { usePersona } from "@/context/persona-context";

export default function ResumePage() {
  const { isDarkMode } = useTheme();
  const { t } = useLanguage();
  const { persona, setPersona } = usePersona();

  const [isEditingName, setIsEditingName] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [hoveredConcept, setHoveredConcept] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentContent = persona === "bagas" ? t.home_bagas : t.home_dexter;

  useEffect(() => {
    if (isEditingName && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditingName]);

  // Only the first name part is editable
  const firstNameDisplay = persona === "bagas" ? "BAGAS" : "DEXTER";
  const lastNameDisplay = "JUNIANIKA";

  const handleNameClick = () => {
    setInputValue(firstNameDisplay);
    setIsEditingName(true);
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputValue.trim().toLowerCase();
    if (clean.includes("bagas")) {
      setPersona("bagas");
    } else if (clean.includes("dexter")) {
      setPersona("dexter");
    }
    setIsEditingName(false);
  };

  return (
    <div
      className={`relative h-[100dvh] max-h-[100dvh] overflow-hidden flex flex-col md:flex-row transition-colors duration-500 pt-14 ${
        isDarkMode ? "md:bg-black text-white" : "md:bg-neutral-100 text-black"
      }`}
      style={{ fontFamily: "var(--font-mono), monospace" }}
      suppressHydrationWarning
    >
      {/* Left Panel - Editorial Narrative */}
      <div
        className={`w-full md:w-1/2 flex flex-col relative z-10 flex-1 md:flex-none md:w-1/2 md:h-[calc(100dvh-3.5rem)] md:max-h-[calc(100dvh-3.5rem)] md:border-r transition-colors duration-500 ${
          isDarkMode ? "bg-black/70 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none border-neutral-800 md:border-neutral-800"
          : "bg-white/70 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none border-neutral-200 md:border-neutral-200"
        }`}
      >
        {/* Top Minimal Brand Tag - Fixed */}
        <div className="flex items-center justify-between flex-shrink-0 px-5 pt-5 pb-2 sm:px-6 sm:pt-6 sm:pb-2 md:px-12 md:pt-12 md:pb-4 lg:px-14 lg:pt-14 lg:pb-4">
          <div className="flex items-center space-x-2">
            <span className="text-xs uppercase tracking-widest text-black dark:text-neutral-300 font-bold">
              {persona === "bagas" ? t.nav.brand_bagas : t.nav.brand_dexter}
            </span>
            <span className="text-neutral-400 dark:text-neutral-600 text-xs">/</span>
            <span className="text-xs text-neutral-800 dark:text-neutral-400 font-medium">
              {currentContent.tag}
            </span>
          </div>
        </div>

        {/* Center Main Stage - Scrollable */}
        <div className="flex-1 overflow-y-auto min-h-0 px-5 pb-2 sm:px-6 md:px-12 lg:px-14 flex flex-col">
          <div className="py-2 flex flex-col justify-center flex-1 space-y-4 w-full">
          {/* Main Large Title with Snug Inline Editable Field */}
          <div className="relative">
            {/* Name line: editable first-name inline + static last name */}
            <form onSubmit={handleInputSubmit} className="inline">
              <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-5xl font-bold tracking-tight leading-[1.05] text-black dark:text-white">
                {isEditingName ? (
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onBlur={() => setIsEditingName(false)}
                    style={{ width: `${Math.max(inputValue.length + 1, 6)}ch` }}
                    className={`inline text-2xl sm:text-3xl md:text-5xl lg:text-5xl font-bold tracking-tight leading-[1.05] px-1 py-0 rounded-sm border-b-2 border-t-0 border-l-0 border-r-0 outline-none font-mono bg-transparent transition-colors align-baseline ${
                      isDarkMode
                        ? "border-white text-white caret-white"
                        : "border-black text-black caret-black"
                    }`}
                  />
                ) : (
                  <span
                    onClick={handleNameClick}
                    className={`cursor-text select-none transition-colors ${
                      isDarkMode
                        ? "hover:text-neutral-300"
                        : "hover:text-neutral-600"
                    }`}
                  >
                    {firstNameDisplay}
                  </span>
                )}{" "}
                <span className="select-none">{lastNameDisplay}</span>
              </h1>
            </form>
            <p className="text-xs sm:text-sm md:text-lg font-semibold tracking-wide text-neutral-800 dark:text-neutral-300 mt-1">
              {currentContent.subtitle}
            </p>
          </div>

          {/* Expanded Narrative with Refined Inline Popovers */}
          <div className="space-y-3.5 text-black dark:text-neutral-100">
            {/* Paragraph 1 */}
            <p className="text-sm sm:text-base md:text-xl leading-relaxed font-normal">
              {currentContent.para1_lead}{" "}
              {/* Concept 1 */}
              <span
                className="relative inline-block"
                onMouseEnter={() => setHoveredConcept(1)}
                onMouseLeave={() => setHoveredConcept(null)}
                onTouchStart={(e) => { e.stopPropagation(); setHoveredConcept(hoveredConcept === 1 ? null : 1); }}
              >
                <span className="font-bold text-black dark:text-white underline underline-offset-4 decoration-amber-600 dark:decoration-amber-400 hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer transition-colors">
                  {currentContent.concept1_word}
                </span>

                {/* Inline Hover Popover */}
                {hoveredConcept === 1 && (
                  <span className="absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 z-40 w-60 sm:w-72 md:w-80 p-3 sm:p-3.5 rounded-lg border shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150 block text-left bg-white/95 dark:bg-neutral-900/95 border-neutral-300 dark:border-neutral-700 text-black dark:text-white">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-1">
                      <Compass size={13} />
                      <span>{currentContent.concept1_title}</span>
                    </span>
                    <span className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal block">
                      {currentContent.concept1_desc}
                    </span>
                    <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-neutral-300 dark:border-t-neutral-700 block" />
                  </span>
                )}
              </span>{" "}
              {currentContent.para1_mid}{" "}
              {/* Concept 2 */}
              <span
                className="relative inline-block"
                onMouseEnter={() => setHoveredConcept(2)}
                onMouseLeave={() => setHoveredConcept(null)}
                onTouchStart={(e) => { e.stopPropagation(); setHoveredConcept(hoveredConcept === 2 ? null : 2); }}
              >
                <span className="font-bold text-black dark:text-white underline underline-offset-4 decoration-teal-600 dark:decoration-teal-400 hover:text-teal-700 dark:hover:text-teal-300 cursor-pointer transition-colors">
                  {currentContent.concept2_word}
                </span>

                {/* Inline Hover Popover */}
                {hoveredConcept === 2 && (
                  <span className="absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 z-40 w-60 sm:w-72 md:w-80 p-3 sm:p-3.5 rounded-lg border shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150 block text-left bg-white/95 dark:bg-neutral-900/95 border-neutral-300 dark:border-neutral-700 text-black dark:text-white">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider mb-1">
                      <ShieldCheck size={13} />
                      <span>{currentContent.concept2_title}</span>
                    </span>
                    <span className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal block">
                      {currentContent.concept2_desc}
                    </span>
                    <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-neutral-300 dark:border-t-neutral-700 block" />
                  </span>
                )}
              </span>{" "}
              {currentContent.para1_end}
            </p>

            {/* Paragraph 2 */}
            <p className="text-xs sm:text-sm md:text-base text-neutral-800 dark:text-neutral-300 leading-relaxed font-normal">
              {currentContent.para2_lead}{" "}
              {/* Concept 3 */}
              <span
                className="relative inline-block"
                onMouseEnter={() => setHoveredConcept(3)}
                onMouseLeave={() => setHoveredConcept(null)}
                onTouchStart={(e) => { e.stopPropagation(); setHoveredConcept(hoveredConcept === 3 ? null : 3); }}
              >
                <span className="font-bold text-black dark:text-white underline underline-offset-4 decoration-indigo-600 dark:decoration-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 cursor-pointer transition-colors">
                  {currentContent.concept3_word}
                </span>

                {/* Inline Hover Popover */}
                {hoveredConcept === 3 && (
                  <span className="absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 z-40 w-60 sm:w-72 md:w-80 p-3 sm:p-3.5 rounded-lg border shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150 block text-left bg-white/95 dark:bg-neutral-900/95 border-neutral-300 dark:border-neutral-700 text-black dark:text-white">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider mb-1">
                      <Layers size={13} />
                      <span>{currentContent.concept3_title}</span>
                    </span>
                    <span className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal block">
                      {currentContent.concept3_desc}
                    </span>
                    <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-neutral-300 dark:border-t-neutral-700 block" />
                  </span>
                )}
              </span>
              , {currentContent.para2_mid}
            </p>

            {/* Paragraph 3 */}
            <p className="text-xs sm:text-sm md:text-base text-neutral-800 dark:text-neutral-300 leading-relaxed font-normal">
              {currentContent.para3}
            </p>
          </div>

          {/* Action Links */}
          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-black dark:bg-white text-white dark:text-black hover:opacity-90 transition-all rounded text-xs font-bold no-underline shadow"
            >
              <span>{currentContent.explore_btn}</span>
              <ArrowUpRight size={14} />
            </Link>
            <Link
              href="/about"
              className="text-xs font-bold text-black dark:text-neutral-200 hover:underline transition-colors flex items-center gap-1"
            >
              <span>{currentContent.career_btn}</span>
            </Link>
          </div>
        </div>

        </div>

        {/* Footer Info Row - Fixed at bottom */}
        <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[10px] sm:text-xs font-medium px-5 py-3 sm:px-6 md:px-12 md:py-3 lg:px-14 lg:py-3 border-t flex-shrink-0 transition-colors ${
          isDarkMode ? "border-neutral-700 bg-black/80 text-neutral-400" : "border-neutral-200 bg-white/80 text-neutral-600"
        }`}>
          <span>{currentContent.footer_edu}</span>
          <span className="text-black dark:text-neutral-200 font-semibold">{currentContent.footer_status}</span>
        </div>
      </div>

      {/* Right Panel - Dithering Shader Viewport */}
      <div className="fixed inset-0 z-0 md:relative md:inset-auto w-full md:w-1/2 h-full md:h-[calc(100dvh-3.5rem)] bg-black" suppressHydrationWarning>
        <Dithering
          style={{ height: "100%", width: "100%" }}
          colorBack={isDarkMode ? "hsl(0, 0%, 0%)" : "hsl(0, 0%, 95%)"}
          colorFront={persona === "bagas" ? (isDarkMode ? "hsl(155, 70%, 35%)" : "hsl(38, 70%, 58%)") : (isDarkMode ? "hsl(222, 80%, 40%)" : "hsl(200, 60%, 55%)")}
          shape={persona === "bagas" ? "swirl" : "ripple"}
          type="4x4"
          pxSize={3}
          offsetX={0}
          offsetY={0}
          scale={0.8}
          rotation={persona === "bagas" ? 25 : 0}
          speed={0.1}
        />
      </div>
    </div>
  );
}
