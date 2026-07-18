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
    <section className="pt-40 pb-24 overflow-hidden relative">
      <HeroBackground />
      <div className="container-main flex flex-col items-center text-center relative z-10">
        {/* Version badge */}
        <div className="animate-in [animation-delay:100ms] mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-crimson/10 border border-primary-crimson/20 rounded-full text-xs font-bold tracking-[0.2em] text-primary-crimson uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-crimson animate-pulse" />
            VERSION 3.1 OUT NOW
          </span>
        </div>

        <div className="animate-in [animation-delay:200ms]">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[0.95]">
            One command to
            <br />
            <span className="text-text-gray">rule them all.</span>
          </h1>
          <p className="max-w-2xl text-xl md:text-2xl text-text-gray mb-12 leading-relaxed">
            The ultimate CLI ecosystem for power users.
            <span className="text-white font-medium"> 235+ commands</span> across 14 categories.
            Live animations. Real-time monitoring. Zero bloat.
          </p>
        </div>

        {/* Install command */}
        <div className="flex flex-col sm:flex-row items-center gap-4 animate-in [animation-delay:400ms] mb-12">
          <div
            onClick={copyInstall}
            className="group relative flex items-center gap-3 px-6 py-4 bg-white/[0.03] border border-white/10 rounded-2xl cursor-pointer hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300"
          >
            <Terminal size={20} className="text-primary-crimson" />
            <code className="text-lg font-mono tracking-wide">pip install renance-dt</code>
            <div className="pl-4 border-l border-white/10">
              <Copy size={18} className={`transition-all duration-300 ${copied ? "text-accent-green scale-110" : "text-text-gray group-hover:text-white"}`} />
            </div>
            {copied && (
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent-green text-black text-xs font-bold rounded-lg animate-in">
                COPIED!
              </span>
            )}
          </div>

          <Link href="/commands" className="group flex items-center gap-2 px-8 py-4 bg-text-white text-black font-bold rounded-2xl hover:scale-[1.03] transition-all duration-300">
            EXPLORE COMMANDS
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Animated terminal preview */}
        <div className="animate-in [animation-delay:600ms] w-full max-w-xl">
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs text-text-gray ml-2 font-mono">renance@devtools ~ dt</span>
            </div>
            {/* Terminal body */}
            <div className="px-5 py-4 font-mono text-sm text-left min-h-[120px]">
              <div className="flex items-center gap-2 text-text-gray mb-2">
                <span className="text-accent-green">$</span>
                <span className="text-white">{typedText}</span>
                <span className="inline-block w-2 h-5 bg-primary-crimson animate-pulse" />
              </div>
              {typedText === fullText && (
                <div className="space-y-2 animate-in">
                  <div className="flex items-center gap-3 text-text-gray">
                    <span className="text-text-gray/50 text-xs">[2.1s]</span>
                    <div className="h-2 bg-gradient-to-r from-primary-crimson/40 to-primary-crimson/10 rounded-full w-48" />
                    <span className="text-success text-xs">142.5 Mbps</span>
                  </div>
                  <div className="flex items-center gap-3 text-text-gray">
                    <span className="text-text-gray/50 text-xs">[4.8s]</span>
                    <div className="h-2 bg-gradient-to-r from-secondary-blue/40 to-secondary-blue/10 rounded-full w-32" />
                    <span className="text-info text-xs">67.2 Mbps</span>
                  </div>
                  <div className="flex items-center gap-3 text-text-gray pt-1">
                    <span className="text-xs">Ping:</span>
                    <span className="text-yellow-400 text-xs">12 ms</span>
                    <span className="text-xs ml-4">Server:</span>
                    <span className="text-xs">Cloudflare (Lagos)</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Platform pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 animate-in [animation-delay:800ms]">
          {["Windows", "macOS", "Linux", "Termux"].map((p) => (
            <span key={p} className="px-3 py-1.5 bg-white/[0.03] border border-white/[0.06] rounded-lg text-xs text-text-gray font-medium tracking-wide">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}