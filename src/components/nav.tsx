"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Menu, X, Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "@/context/theme-context";
import { useLanguage, languages, Language } from "@/context/language-context";
import { usePersona } from "@/context/persona-context";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { persona } = usePersona();
  const langRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/projects", label: t.nav.projects },
    { href: "/contact", label: t.nav.contact },
  ];

  // Close language dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav        className={`fixed top-0 left-0 right-0 z-50 h-14 backdrop-blur-md border-b transition-colors duration-500 ${
        isDarkMode
          ? "bg-black/90 border-neutral-800 text-white"
          : "bg-white/90 border-neutral-300 text-black shadow-xs"
      }`}
      style={{ fontFamily: "var(--font-mono), monospace" }}
      suppressHydrationWarning
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-3 sm:px-6 md:px-10 h-full">
        {/* Logo with Persona Indication */}
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href="/"
            className={`text-[10px] sm:text-xs font-bold tracking-wider transition-colors duration-500 hover:opacity-70 truncate ${
              isDarkMode ? "text-white" : "text-black"
            }`}
          >
            {persona === "bagas" ? t.nav.brand_bagas : t.nav.brand_dexter}
          </Link>

        </div>

        {/* Desktop Links, Language Switcher & Theme Toggle */}
        <div className="hidden md:flex items-center h-full space-x-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs px-4 h-full flex items-center transition-all duration-300 font-medium ${
                  active
                    ? isDarkMode
                      ? "text-white font-bold border-b-2 border-white"
                      : "text-black font-bold border-b-2 border-black"
                    : isDarkMode
                    ? "text-neutral-400 hover:text-white"
                    : "text-neutral-700 hover:text-black"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Action Tools: Language Switcher + Theme Toggle */}
          <div className="pl-4 ml-2 border-l border-neutral-300 dark:border-neutral-800 h-6 flex items-center gap-2">
            {/* Language Switcher Dropdown */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className={`px-2 py-1 rounded text-xxs font-bold flex items-center gap-1.5 border transition-all ${
                  isDarkMode
                    ? "bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700"
                    : "bg-neutral-100 border-neutral-300 text-neutral-900 hover:border-neutral-400 shadow-2xs"
                }`}
                aria-label="Select Language"
                title="Change language"
              >
                <Globe size={12} />
                <span>{language.toUpperCase()}</span>
              </button>

              {langMenuOpen && (
                <div
                  className={`absolute right-0 mt-2 w-36 rounded-md border shadow-lg py-1 z-50 animate-in fade-in duration-150 ${
                    isDarkMode
                      ? "bg-neutral-950 border-neutral-800 text-white"
                      : "bg-white border-neutral-300 text-black"
                  }`}
                >
                  <div className="px-3 py-1 text-[10px] uppercase font-bold text-neutral-500 border-b border-neutral-200 dark:border-neutral-800 mb-1">
                    Language
                  </div>
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-medium flex items-center justify-between transition-colors ${
                        language === l.code
                          ? isDarkMode
                            ? "bg-neutral-900 text-white font-bold"
                            : "bg-neutral-100 text-black font-bold"
                          : isDarkMode
                          ? "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                          : "text-neutral-700 hover:bg-neutral-100 hover:text-black"
                      }`}
                    >
                      <span>{l.label}</span>
                      <span className="text-[10px] text-neutral-500 font-mono">{l.flag}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Inline Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-1.5 rounded-full transition-all duration-300 ${
                isDarkMode
                  ? "text-neutral-400 hover:text-white hover:bg-neutral-900"
                  : "text-neutral-700 hover:text-black hover:bg-neutral-200"
              }`}
              aria-label="Toggle theme in navbar"
              title={isDarkMode ? "Switch to Light mode" : "Switch to Dark mode"}
            >
              {isDarkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>

        {/* Mobile Actions (Language Switcher + Theme Toggle + Menu Button) */}
        <div className="md:hidden flex items-center space-x-2">

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className={`text-xxs font-bold px-1.5 py-1 rounded border outline-none ${
              isDarkMode
                ? "bg-neutral-900 border-neutral-800 text-white"
                : "bg-neutral-100 border-neutral-300 text-black"
            }`}
            aria-label="Language selection"
            suppressHydrationWarning
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.flag}
              </option>
            ))}
          </select>

          <button
            onClick={toggleTheme}
            className={`p-1.5 rounded-full transition-colors ${
              isDarkMode ? "text-neutral-400 hover:text-white" : "text-neutral-700 hover:text-black"
            }`}
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className={`p-1 focus:outline-none transition-colors ${
              isDarkMode ? "text-white" : "text-black"
            }`}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div
          className={`md:hidden border-b px-6 py-4 flex flex-col space-y-3 transition-colors duration-500 ${
            isDarkMode
              ? "bg-black border-neutral-800"
              : "bg-white border-neutral-300 shadow-md"
          }`}
        >
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-xs py-1 transition-colors duration-300 font-medium ${
                  active
                    ? isDarkMode
                      ? "text-white font-bold"
                      : "text-black font-bold"
                    : isDarkMode
                    ? "text-neutral-400 hover:text-white"
                    : "text-neutral-700 hover:text-black"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
