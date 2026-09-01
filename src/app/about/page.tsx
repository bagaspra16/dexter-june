"use client";

import dynamic from "next/dynamic";

const Dithering = dynamic(
  () => import("@paper-design/shaders-react").then((m) => m.Dithering),
  { ssr: false }
);
import Link from "next/link";
import { useTheme } from "@/context/theme-context";
import { useLanguage } from "@/context/language-context";

export default function AboutPage() {
  const { isDarkMode } = useTheme();
  const { t } = useLanguage();

  const techCategories = [
    {
      label: "Frontend",
      skills: ["ReactJS", "NextJS", "Vue", "Tailwind CSS", "Flutter", "Swift", "HTML5", "CSS3", "Bootstrap"],
    },
    {
      label: "Backend",
      skills: ["Golang", "Python", "C++", "Java", "PHP", "Laravel", "Javascript", "SQL", "Shell/Bash"],
    },
    {
      label: "Database",
      skills: ["PostgreSQL", "MySQL", "Supabase", "SQLite"],
    },
    {
      label: "Tools & IDE",
      skills: ["Docker", "Git", "Claude Code", "Antigravity IDE", "VS Code", "OpenCode", "UIPath", "DBeaver"],
    },
  ];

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
        {/* Top Header Row - Fixed */}
        <div className="flex items-center justify-between flex-shrink-0 p-5 sm:p-6 md:px-12 md:py-6 lg:px-14 lg:py-6">
          <h1 className="text-xs uppercase tracking-widest text-black dark:text-neutral-400 font-bold">
            {t.about.tag}
          </h1>
        </div>

        {/* Center Main Body - Scrollable */}
        <div className="flex-1 overflow-y-auto min-h-0 p-5 sm:p-6 md:px-12 md:py-2 lg:px-14 lg:py-2 flex flex-col">
          <div className="space-y-4 flex-1 flex flex-col justify-center">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-black dark:text-white mb-1.5">
                {t.about.title}
              </h2>
              <p className="text-xs sm:text-sm md:text-base font-medium text-neutral-800 dark:text-neutral-300 leading-relaxed">
                {t.about.subtitle}
              </p>
            </div>

            {/* Multilingual Timeline */}
            <div className="space-y-3 font-mono text-xs sm:text-sm">
              {t.about.experiences.map((exp, idx) => (
                <div key={idx} className="border-b border-dashed border-neutral-300 dark:border-neutral-700/60 pb-2.5">
                  <div className="flex flex-wrap items-baseline justify-between mb-0.5">
                    <span className="font-bold text-black dark:text-neutral-100 text-xs sm:text-sm">{exp.company}</span>
                    <span className="text-[11px] text-neutral-700 dark:text-neutral-400 font-medium">{exp.period}</span>
                  </div>
                  <div className="text-xs font-semibold text-neutral-800 dark:text-neutral-300 mb-0.5">{exp.role}</div>
                  <p className="text-xxs sm:text-xs text-neutral-700 dark:text-neutral-400 leading-relaxed">{exp.summary}</p>
                </div>
              ))}
            </div>

            {/* Sleek Categorized Technical Stack */}
            <div className="space-y-2 pt-1 border-t border-neutral-300 dark:border-neutral-800/80">
              <h3 className="text-xxs uppercase tracking-wider text-neutral-800 dark:text-neutral-400 font-bold">
                {t.about.stack_title}
              </h3>
              <div className="space-y-1.5">
                {techCategories.map((cat) => (
                  <div key={cat.label} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                    <span className="text-xxs font-bold uppercase tracking-wider text-black dark:text-neutral-400 min-w-[75px] flex-shrink-0">
                      {cat.label} :
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`text-[10px] px-2 py-0.5 rounded font-mono border transition-colors ${
                            isDarkMode
                              ? "bg-neutral-900/90 border-neutral-800 text-neutral-200"
                              : "bg-white border-neutral-300 text-black font-semibold shadow-2xs"
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation - Fixed at bottom */}
        <div className={`flex-shrink-0 px-5 py-3 sm:px-6 sm:py-3 md:px-12 md:py-3 lg:px-14 lg:py-3 border-t flex items-center space-x-4 text-xs font-medium transition-colors ${
          isDarkMode ? "border-neutral-700 bg-black/80 text-neutral-300" : "border-neutral-200 bg-white/80 text-neutral-600"
        }`}>
          <Link href="/" className="hover:text-black dark:hover:text-white transition-colors">{t.nav.home}</Link>
          <span className="text-neutral-400 dark:text-neutral-600">•</span>
          <Link href="/projects" className="hover:text-black dark:hover:text-white transition-colors">{t.nav.projects}</Link>
          <span className="text-neutral-400 dark:text-neutral-600">•</span>
          <Link href="/contact" className="hover:text-black dark:hover:text-white transition-colors">{t.nav.contact}</Link>
        </div>
      </div>

      {/* Right Panel - Shader */}
      <div className="fixed inset-0 z-0 md:relative md:inset-auto w-full md:w-1/2 h-full md:h-[calc(100dvh-3.5rem)] bg-black" suppressHydrationWarning>
        <Dithering
          style={{ height: "100%", width: "100%" }}
          colorBack={isDarkMode ? "hsl(0, 0%, 0%)" : "hsl(0, 0%, 95%)"}
          colorFront={isDarkMode ? "hsl(20, 65%, 45%)" : "hsl(145, 40%, 55%)"}
          shape="warp"
          type="4x4"
          pxSize={3}
          offsetX={0}
          offsetY={0}
          scale={0.75}
          rotation={30}
          speed={0.12}
        />
      </div>
    </div>
  );
}
