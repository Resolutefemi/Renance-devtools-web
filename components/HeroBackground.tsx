"use client";

import { useEffect, useState } from "react";

export default function HeroBackground() {
  const [gridPoints, setGridPoints] = useState<{ id: number; x: number; y: number; opacity: number; size: number; pulseDelay: number }[]>([]);

  useEffect(() => {
    const points = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: 0.1 + Math.random() * 0.3,
      size: 1 + Math.random() * 2,
      pulseDelay: Math.random() * 4,
    }));
    setGridPoints(points);
  }, []);

  return (
    <div className="hero-bg-container">
      {/* Animated SVG Grid / Energy Field - Crimson themed */}
      <svg
        viewBox="0 0 1000 1000"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] animate-rotate opacity-60"
      >
        <defs>
          {/* Crimson radial gradient */}
          <radialGradient id="crimsonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#dc143c" stopOpacity="0.15" />
            <stop offset="40%" stopColor="#dc143c" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#dc143c" stopOpacity="0" />
          </radialGradient>

          {/* Secondary blue accent */}
          <radialGradient id="blueGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0070f3" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0070f3" stopOpacity="0" />
          </radialGradient>

          {/* Grid line gradient */}
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#dc143c" stopOpacity="0" />
            <stop offset="50%" stopColor="#dc143c" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#dc143c" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Radial lines emanating from center */}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i / 16) * 360;
          const rad = (angle * Math.PI) / 180;
          const x2 = 500 + Math.cos(rad) * 600;
          const y2 = 500 + Math.sin(rad) * 600;
          return (
            <line
              key={i}
              x1="500" y1="500"
              x2={x2} y2={y2}
              stroke="url(#lineGrad)"
              strokeWidth="0.5"
              opacity={0.4 + (i % 3) * 0.2}
            />
          );
        })}

        {/* Concentric rings - crimson themed */}
        <circle cx="500" cy="500" r="120" fill="none" stroke="#dc143c" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.15" />
        <circle cx="500" cy="500" r="200" fill="none" stroke="#dc143c" strokeWidth="0.5" strokeDasharray="8 16" opacity="0.12" />
        <circle cx="500" cy="500" r="300" fill="none" stroke="#dc143c" strokeWidth="0.8" strokeDasharray="16 24" opacity="0.1" />
        <circle cx="500" cy="500" r="420" fill="none" stroke="#0070f3" strokeWidth="0.5" strokeDasharray="32 16" opacity="0.06" />

        {/* Accent ring with pulse */}
        <circle cx="500" cy="500" r="250" fill="none" stroke="#dc143c" strokeWidth="1.5" opacity="0.2" className="animate-pulse-glow" />

        {/* Core glow */}
        <circle cx="500" cy="500" r="80" fill="url(#crimsonGlow)" />
        <circle cx="500" cy="500" r="350" fill="url(#blueGlow)" />
      </svg>

      {/* Grid intersection points */}
      {gridPoints.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-primary-crimson"
          style={{
            top: `${p.y}%`,
            left: `${p.x}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animation: `pulse-glow ${3 + p.pulseDelay}s ease-in-out ${p.pulseDelay}s infinite`,
            boxShadow: `0 0 ${p.size * 3}px rgba(220, 20, 60, ${p.opacity * 0.5})`,
          }}
        />
      ))}

      {/* Top vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-transparent opacity-60" />

      {/* Subtle Bottom Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
    </div>
  );
}