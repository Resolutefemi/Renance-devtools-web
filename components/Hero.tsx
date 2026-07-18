"use client";

import { Copy, Terminal, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import HeroBackground from "./HeroBackground";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [typedText, setTypedText] = useState("");
  const fullText = "dt speed";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 120);
    return () => clearInterval(interval);
  }, []);

  const copyInstall = () => {
    navigator.clipboard.writeText("pip install renance-dt");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="pt-24 sm:pt-32 md:pt-40 pb-12 sm:pb-16 md:pb-24 overflow-hidden relative">
      <HeroBackground />
      <div className="container-main flex flex-col items-center text-center relative z-10">
        {/* Version badge */}
        <div className="animate-in [animation-delay:100ms] mb-4 sm:mb-8">
          <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 bg-primary-crimson/10 border border-primary-crimson/20 rounded-full text-[10px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.2em] text-primary-crimson uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-crimson animate-pulse" />
            VERSION 3.1 OUT NOW
          </span>
        </div>

        <div className="animate-in [animation-delay:200ms]">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-4 sm:mb-6 md:mb-8 leading-[0.95]">
            One command to
            <br />
            <span className="text-text-gray">rule them all.</span>
          </h1>
          <p className="max-w-2xl text-base sm:text-lg md:text-xl lg:text-2xl text-text-gray mb-8 sm:mb-10 md:mb-12 leading-relaxed px-0 sm:px-4">
            The ultimate CLI ecosystem for power users.
            <span className="text-white font-medium"> 235+ commands</span> across 14 categories.
            <br className="hidden sm:block" /> Live animations. Real-time monitoring. Zero bloat.
          </p>
        </div>

        {/* Install command */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 animate-in [animation-delay:400ms] mb-8 sm:mb-10 md:mb-12 w-full sm:w-auto px-2 sm:px-0">
          <div
            onClick={copyInstall}
            className="group relative flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 bg-white/[0.03] border border-white/10 rounded-xl sm:rounded-2xl cursor-pointer hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 w-full sm:w-auto justify-center sm:justify-start"
          >
            <Terminal size={18} className="text-primary-crimson shrink-0" />
            <code className="text-sm sm:text-base md:text-lg font-mono tracking-wide truncate">pip install renance-dt</code>
            <div className="pl-2 sm:pl-4 border-l border-white/10 shrink-0">
              <Copy size={16} className={`transition-all duration-300 ${copied ? "text-accent-green scale-110" : "text-text-gray group-hover:text-white"}`} />
            </div>
            {copied && (
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent-green text-black text-xs font-bold rounded-lg animate-in whitespace-nowrap">
                COPIED!
              </span>
            )}
          </div>

          <Link href="/commands" className="group flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-text-white text-black font-bold rounded-xl sm:rounded-2xl hover:scale-[1.03] transition-all duration-300 w-full sm:w-auto text-sm sm:text-base">
            EXPLORE COMMANDS
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Animated terminal preview */}
        <div className="animate-in [animation-delay:600ms] w-full max-w-md sm:max-w-xl px-1">
          <div className="bg-white/[0.03] border border-white/10 rounded-xl sm:rounded-2xl overflow-hidden">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 border-b border-white/5">
              <div className="flex gap-1 sm:gap-1.5">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-[10px] sm:text-xs text-text-gray ml-2 font-mono truncate">renance@devtools ~ dt</span>
            </div>
            {/* Terminal body */}
            <div className="px-3 sm:px-5 py-3 sm:py-4 font-mono text-xs sm:text-sm text-left min-h-[100px] sm:min-h-[120px]">
              <div className="flex items-center gap-2 text-text-gray mb-2">
                <span className="text-accent-green">$</span>
                <span className="text-white">{typedText}</span>
                <span className="inline-block w-1.5 h-4 sm:w-2 sm:h-5 bg-primary-crimson animate-pulse" />
              </div>
              {typedText === fullText && (
                <div className="space-y-1.5 sm:space-y-2 animate-in">
                  <div className="flex items-center gap-2 sm:gap-3 text-text-gray">
                    <span className="text-text-gray/50 text-[10px] sm:text-xs">[2.1s]</span>
                    <div className="h-1.5 sm:h-2 bg-gradient-to-r from-primary-crimson/40 to-primary-crimson/10 rounded-full w-32 sm:w-48" />
                    <span className="text-success text-[10px] sm:text-xs">142.5 Mbps</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 text-text-gray">
                    <span className="text-text-gray/50 text-[10px] sm:text-xs">[4.8s]</span>
                    <div className="h-1.5 sm:h-2 bg-gradient-to-r from-secondary-blue/40 to-secondary-blue/10 rounded-full w-24 sm:w-32" />
                    <span className="text-info text-[10px] sm:text-xs">67.2 Mbps</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 text-text-gray pt-1 flex-wrap">
                    <span className="text-[10px] sm:text-xs">Ping:</span>
                    <span className="text-yellow-400 text-[10px] sm:text-xs">12 ms</span>
                    <span className="text-[10px] sm:text-xs ml-0 sm:ml-4">Server:</span>
                    <span className="text-[10px] sm:text-xs">Cloudflare (Lagos)</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Platform pills */}
        <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-3 animate-in [animation-delay:800ms]">
          {["Windows", "macOS", "Linux", "Termux"].map((p) => (
            <span key={p} className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-white/[0.03] border border-white/[0.06] rounded-md sm:rounded-lg text-[10px] sm:text-xs text-text-gray font-medium tracking-wide">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}