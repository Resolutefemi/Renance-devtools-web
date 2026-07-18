import { Zap, Video, Shield, Globe, GitBranch, Smartphone, Key, Network, Activity, Monitor, Scissors, Volume2 } from "lucide-react";
import Link from "next/link";

export default function Features() {
  const features = [
    {
      id: "media",
      title: "Media Studio",
      description: "Join, trim, compress, reverse videos. Extract audio in 5 formats. Add watermarks, change speed, and convert between any media format.",
      icon: <Video className="text-accent-orange" />,
      color: "border-accent-orange/20",
      bg: "bg-accent-orange/5",
      hover: "hover:border-accent-orange/50",
      badge: "NEW IN v3.1",
    },
    {
      id: "network",
      title: "Live Speed Test",
      description: "Fast.com-style animated speed test with zero dependencies. Real-time fluctuating display with sparkline history.",
      icon: <Network className="text-primary-crimson" />,
      color: "border-primary-crimson/20",
      bg: "bg-primary-crimson/5",
      hover: "hover:border-primary-crimson/50",
      badge: "NEW IN v3.1",
    },
    {
      id: "system",
      title: "System Monitor",
      description: "Continuous real-time CPU, RAM, disk, and network monitoring with sparkline graphs and top process tracking.",
      icon: <Monitor className="text-secondary-blue" />,
      color: "border-secondary-blue/20",
      bg: "bg-secondary-blue/5",
      hover: "hover:border-secondary-blue/50",
      badge: "NEW IN v3.1",
    },
    {
      id: "files",
      title: "High-Speed Engine",
      description: "Multi-threaded copy engine (dt fcp) moves massive folders up to 5x faster than native tools.",
      icon: <Zap className="text-accent-orange" />,
      color: "border-accent-orange/20",
      bg: "bg-accent-orange/5",
      hover: "hover:border-accent-orange/50",
    },
    {
      id: "hacker",
      title: "Hacker Mode",
      description: "Matrix rain effect, file encryption, port scanning, and simulated packet sniffing.",
      icon: <Shield className="text-accent-green" />,
      color: "border-accent-green/20",
      bg: "bg-accent-green/5",
      hover: "hover:border-accent-green/50",
    },
    {
      id: "git",
      title: "Git Workflow",
      description: "One-command gac (Add-Commit-Push), automated GitHub repo creation, and PR management.",
      icon: <GitBranch className="text-secondary-blue" />,
      color: "border-secondary-blue/20",
      bg: "bg-secondary-blue/5",
      hover: "hover:border-secondary-blue/50",
    },
    {
      id: "phone",
      title: "Phone Remote",
      description: "Control flashlight, serve files via QR code, send SMS, scan WiFi, and backup photos — all from Termux.",
      icon: <Smartphone className="text-accent-green" />,
      color: "border-accent-green/20",
      bg: "bg-accent-green/5",
      hover: "hover:border-accent-green/50",
    },
    {
      id: "deploy",
      title: "One-Click Deploy",
      description: "Interactive deployment to Vercel, Netlify, and Render with automated authentication.",
      icon: <Globe className="text-primary-crimson" />,
      color: "border-primary-crimson/20",
      bg: "bg-primary-crimson/5",
      hover: "hover:border-primary-crimson/50",
    },
    {
      id: "convert",
      title: "Universal Convert",
      description: "Convert between any format: Audio, Video, Image, SVG, and Documents (PDF, DOCX, HTML).",
      icon: <Volume2 className="text-secondary-blue" />,
      color: "border-secondary-blue/20",
      bg: "bg-secondary-blue/5",
      hover: "hover:border-secondary-blue/50",
    },
    {
      id: "download",
      title: "Social Download",
      description: "Download videos, audio, and images from YouTube, Instagram, TikTok, Twitter, and 1000+ more platforms.",
      icon: <Activity className="text-accent-orange" />,
      color: "border-accent-orange/20",
      bg: "bg-accent-orange/5",
      hover: "hover:border-accent-orange/50",
    },
    {
      id: "crypto",
      title: "Crypto & Security",
      description: "Password generation, hashing (MD5/SHA256), Base64, ROT13, Morse code, and UUID generation.",
      icon: <Key className="text-accent-green" />,
      color: "border-accent-green/20",
      bg: "bg-accent-green/5",
      hover: "hover:border-accent-green/50",
    },
    {
      id: "fun",
      title: "APIs & Fun",
      description: "Bitcoin prices, Kanye quotes, riddles, Chuck Norris jokes, weather, QR codes, and Pomodoro timers.",
      icon: <Scissors className="text-primary-crimson" />,
      color: "border-primary-crimson/20",
      bg: "bg-primary-crimson/5",
      hover: "hover:border-primary-crimson/50",
    },
  ];

  return (
    <section id="features" className="py-16 sm:py-20 md:py-32">
      <div className="container-main">
        <div className="mb-10 sm:mb-14 md:mb-20">
          <p className="text-xs sm:text-sm font-bold tracking-[0.15em] sm:tracking-[0.2em] text-primary-crimson uppercase mb-3 sm:mb-4">CAPABILITIES</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 sm:mb-6">
            Powerful by design. <br />
            <span className="text-text-gray">Effortless by nature.</span>
          </h2>
          <p className="text-text-gray max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed">
            Every category contains specialized commands designed to optimize your workflow.
            All media operations prompt for a filename and save to your Downloads folder automatically.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
          {features.map((f) => (
            <Link
              href={`/commands?cat=${f.id}`}
              key={f.id}
              className={`group relative p-4 sm:p-5 md:p-7 rounded-xl sm:rounded-2xl border ${f.color} ${f.bg} ${f.hover} transition-all duration-500 hover:scale-[1.02] cursor-pointer block overflow-hidden`}
            >
              {/* New badge */}
              {f.badge && (
                <span className="absolute top-4 right-4 px-2 py-0.5 bg-primary-crimson/20 text-primary-crimson text-[10px] font-bold rounded-md tracking-wider">
                  {f.badge}
                </span>
              )}

              <div className="mb-3 sm:mb-4 md:mb-5">{f.icon}</div>
              <h3 className="text-base sm:text-lg font-bold mb-2 sm:mb-3">{f.title}</h3>
              <p className="text-text-gray text-xs sm:text-sm leading-relaxed">{f.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}