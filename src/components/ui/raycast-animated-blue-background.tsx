"use client";

import React, { useEffect, useRef } from "react";

export function Component() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", resize);

    let t = 0;

    // Ambient floating lights (warm colors)
    interface Light {
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      color: string;
      phase: number;
    }

    const lights: Light[] = [
      {
        x: width * 0.3,
        y: height * 0.4,
        radius: Math.min(width, height) * 0.4,
        vx: 0.15,
        vy: -0.1,
        color: "rgba(196, 169, 106, 0.05)", // warm gold
        phase: 0,
      },
      {
        x: width * 0.7,
        y: height * 0.6,
        radius: Math.min(width, height) * 0.5,
        vx: -0.1,
        vy: 0.12,
        color: "rgba(232, 224, 207, 0.03)", // soft cream
        phase: Math.PI / 2,
      },
      {
        x: width * 0.5,
        y: height * 0.8,
        radius: Math.min(width, height) * 0.3,
        vx: 0.08,
        vy: -0.08,
        color: "rgba(90, 77, 48, 0.06)", // gold dim
        phase: Math.PI,
      },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep dark warm paper/ink background
      ctx.fillStyle = "#070604";
      ctx.fillRect(0, 0, width, height);

      // Render lights
      lights.forEach((light) => {
        // Move lights subtly
        light.x += light.vx;
        light.y += light.vy;

        // Bounce
        if (light.x < 0 || light.x > width) light.vx *= -1;
        if (light.y < 0 || light.y > height) light.vy *= -1;

        const pulseRadius = light.radius + Math.sin(t + light.phase) * 30;

        const grad = ctx.createRadialGradient(
          light.x,
          light.y,
          0,
          light.x,
          light.y,
          pulseRadius
        );
        grad.addColorStop(0, light.color);
        grad.addColorStop(0.5, "rgba(7, 6, 4, 0.01)");
        grad.addColorStop(1, "rgba(7, 6, 4, 0)");

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });

      // Render classic faint grid system lines
      ctx.strokeStyle = "rgba(30, 26, 20, 0.5)"; // var(--rule) with opacity
      ctx.lineWidth = 0.5;
      const spacing = 120;
      
      // Draw grid lines
      for (let x = 0; x < width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      t += 0.002;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
      }}
    />
  );
}
