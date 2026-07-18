export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-32">
      <div className="container-main grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-20 items-start md:items-center">
        <div>
          <p className="text-xs sm:text-sm font-bold tracking-[0.15em] sm:tracking-[0.2em] text-primary-crimson uppercase mb-3 sm:mb-4">ABOUT</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 sm:mb-6 md:mb-8 leading-tight">
            Built by <br />
            <span className="text-primary-crimson">Resolutefemi.</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-text-gray leading-relaxed mb-4 sm:mb-6">
            Renance DevTools was born from a simple need: making high-level system operations as simple as a single word.
          </p>
          <p className="text-sm sm:text-base md:text-lg text-text-gray leading-relaxed opacity-70 mb-6 sm:mb-8">
            What started as a set of personal automation scripts has evolved into a unified ecosystem of 235+ commands, used by developers to deploy, diagnose, and automate their daily workflows — with live animated output that makes the terminal feel alive.
          </p>

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {["Python", "Rich", "Click", "FFmpeg", "yt-dlp", "Pillow"].map((tech) => (
              <span key={tech} className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-white/[0.03] border border-white/[0.06] rounded-md sm:rounded-lg text-[10px] sm:text-xs text-text-gray font-medium">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-6 md:p-8 lg:p-10 glass rounded-2xl sm:rounded-3xl border-white/5">
          <div className="space-y-0.5 sm:space-y-1">
            <div className="flex items-center justify-between py-3 sm:py-4 border-b border-white/5">
              <span className="text-text-gray text-xs sm:text-sm font-medium">VERSION</span>
              <span className="font-bold text-base sm:text-lg">3.1.0</span>
            </div>
            <div className="flex items-center justify-between py-3 sm:py-4 border-b border-white/5">
              <span className="text-text-gray text-xs sm:text-sm font-medium">COMMANDS</span>
              <span className="font-bold text-base sm:text-lg text-accent-green">235+</span>
            </div>
            <div className="flex items-center justify-between py-3 sm:py-4 border-b border-white/5">
              <span className="text-text-gray text-xs sm:text-sm font-medium">CATEGORIES</span>
              <span className="font-bold text-base sm:text-lg">14</span>
            </div>
            <div className="flex items-center justify-between py-3 sm:py-4 border-b border-white/5">
              <span className="text-text-gray text-xs sm:text-sm font-medium">PLATFORMS</span>
              <span className="font-bold text-[11px] sm:text-sm text-right ml-2">WIN · MAC · LINUX · ANDROID</span>
            </div>
            <div className="flex items-center justify-between py-3 sm:py-4 border-b border-white/5">
              <span className="text-text-gray text-xs sm:text-sm font-medium">LANGUAGE</span>
              <span className="font-bold text-[11px] sm:text-sm text-right ml-2">Python (future: npm/cargo)</span>
            </div>
            <div className="flex items-center justify-between py-3 sm:py-4">
              <span className="text-text-gray text-xs sm:text-sm font-medium">LICENSE</span>
              <span className="font-bold text-xs sm:text-sm">MIT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}