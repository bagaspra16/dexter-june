"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Persona = "dexter" | "bagas";

interface PersonaContextType {
  persona: Persona;
  setPersona: (p: Persona) => void;
  togglePersona: () => void;
  isTransforming: boolean;
  triggerTransformation: (target: Persona) => void;
}

const PersonaContext = createContext<PersonaContextType>({
  persona: "dexter",
  setPersona: () => {},
  togglePersona: () => {},
  isTransforming: false,
  triggerTransformation: () => {},
});

export function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [persona, setPersonaState] = useState<Persona>("dexter");
  const [isTransforming, setIsTransforming] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [textStep, setTextStep] = useState(0);
  const [textOpacity, setTextOpacity] = useState(1);
  const [currentTarget, setCurrentTarget] = useState<Persona>("bagas");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("app_persona") as Persona;
    if (saved === "bagas" || saved === "dexter") {
      setPersonaState(saved);
    }
  }, []);

  const changeTextWithFade = (nextStep: number) => {
    setTextOpacity(0);
    setTimeout(() => {
      setTextStep(nextStep);
      setTextOpacity(1);
    }, 400); // 400ms crossfade duration
  };

  const triggerTransformation = (target: Persona) => {
    setCurrentTarget(target);
    setIsTransforming(true);
    setIsFadingOut(false);
    setTextStep(0);
    setTextOpacity(1);

    // Step 1 at 2.3s: "Nice detail, buddy."
    setTimeout(() => {
      changeTextWithFade(1);
    }, 2300);

    // Step 2 at 4.6s: Unlocking identity & state mutation
    setTimeout(() => {
      setPersonaState(target);
      localStorage.setItem("app_persona", target);
      changeTextWithFade(2);
    }, 4600);

    // Start graceful fade out at 6.3s
    setTimeout(() => {
      setIsFadingOut(true);
    }, 6300);

    // Complete overlay removal at 7.0s
    setTimeout(() => {
      setIsTransforming(false);
      setIsFadingOut(false);
      setTextStep(0);
    }, 7000);
  };

  const setPersona = (p: Persona) => {
    triggerTransformation(p);
  };

  const togglePersona = () => {
    triggerTransformation(persona === "dexter" ? "bagas" : "dexter");
  };

  return (
    <PersonaContext.Provider
      value={{
        persona: mounted ? persona : "dexter",
        setPersona,
        togglePersona,
        isTransforming: mounted ? isTransforming : false,
        triggerTransformation,
      }}
    >
      {children}

      {/* Clean Minimalist Loading Overlay with Smooth Fade & Text Crossfade */}
      {isTransforming && (
        <div
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 backdrop-blur-2xl transition-opacity duration-700 ease-in-out select-none font-mono ${
            isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="flex flex-col items-center space-y-6 text-center max-w-sm px-6">
            {/* Minimalist Spinner */}
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-neutral-800" />
              <div className="absolute inset-0 rounded-full border-2 border-white border-t-transparent animate-spin" />
            </div>

            {/* Rotating Text with Smooth Opacity Crossfade */}
            <div className="h-12 flex items-center justify-center">
              <p
                className="text-sm sm:text-base font-medium text-white italic tracking-wide transition-opacity duration-400 ease-in-out"
                style={{ opacity: textOpacity }}
              >
                {textStep === 0 && `\u201CYou noticed something was off...\u201D`}
                {textStep === 1 && `\u201CNice detail, buddy.\u201D`}
                {textStep === 2 &&
                  (currentTarget === "bagas"
                    ? "Unlocking Bagas Pratama Junianika"
                    : "Restoring Dexter Junianika")}
              </p>
            </div>
          </div>
        </div>
      )}
    </PersonaContext.Provider>
  );
}

export const usePersona = () => useContext(PersonaContext);
