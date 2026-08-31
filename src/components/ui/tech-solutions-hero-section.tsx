"use client";

import React, { ReactNode } from "react";

interface HaosShowcaseProps {
  bg?: ReactNode;
  category?: string;
  year?: string | number;
  solutionLabel?: string;
  solutionValue?: string;
  title?: string;
  subtitle?: string;
  statLabel?: string;
  statValue?: string;
  bottomValue?: string;
  progressPercent?: number;
  logoText?: string;
  onAction?: () => void;
  className?: string;
}

export default function HaosShowcase({
  bg,
  category = "CATEGORY",
  year = "YEAR",
  solutionLabel = "TECH SOLUTIONS",
  solutionValue = "AUTOMATION & ROBOTICS",
  title = "HAOS Tech Solutions",
  subtitle = "Brand Concept & Identity",
  statLabel = "HIGH-QUALITY",
  statValue = "DEVELOPMENT",
  bottomValue = "+2K",
  progressPercent = 60,
  logoText = "hAOS",
  onAction = () => {},
  className = "",
}: HaosShowcaseProps) {
  return (
    <section
      className={`haos-container ${className}`}
      role="region"
      aria-label="Haos Tech Solutions showcase"
      style={{ minHeight: "100vh" }}
    >
      {/* Background slot */}
      {bg && <div className="bg">{bg}</div>}

      <div className="grid-item top-left">
        <span className="label">{category}</span>
        <span className="value">{solutionValue}</span>
      </div>

      <div className="grid-item top-center">
        <span className="label">YEAR</span>
        <span className="value">{year}</span>
      </div>

      <div className="grid-item top-right">
        <span className="label">{solutionLabel}</span>
        <span className="value">{solutionValue}</span>
      </div>

      <div className="grid-item main-content">
        <h1>{title}</h1>
        <h2>{subtitle}</h2>
        <div className="stats-block">
          <span className="label">{statLabel}</span>
          <div className="value">{statValue}</div>
        </div>
      </div>

      <div className="grid-item center-logo">
        <div className="haos-logo">{logoText}</div>
      </div>

      <div className="grid-item bottom-left">
        <div className="stats-value">{bottomValue}</div>
        <div
          className="progress-bar"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          style={
            {
              "--progress": `${progressPercent}%`,
            } as React.CSSProperties
          }
        />
      </div>

      <div className="grid-item bottom-right">
        <div
          className="action-icon"
          role="button"
          tabIndex={0}
          aria-label="Perform action"
          onClick={onAction}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onAction();
            }
          }}
        />
      </div>
    </section>
  );
}
