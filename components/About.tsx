export default function About() {
  return (
    <section id="about" className="py-32">
      <div className="container-main grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div>
          <p className="text-sm font-bold tracking-[0.2em] text-primary-crimson uppercase mb-4">ABOUT</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 leading-tight">
            Built by <br />
            <span className="text-primary-crimson">Resolutefemi.</span>
          </h2>
          <p className="text-xl text-text-gray leading-relaxed mb-6">
            Renance DevTools was born from a simple need: making high-level system operations as simple as a single word.
          </p>
          <p className="text-lg text-text-gray leading-relaxed opacity-70 mb-8">
            What started as a set of personal automation scripts has evolved into a unified ecosystem of 235+ commands, used by developers to deploy, diagnose, and automate their daily workflows — with live animated output that makes the terminal feel alive.
          </p>

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-2">
            {["Python", "Rich", "Click", "FFmpeg", "yt-dlp", "Pillow"].map((tech) => (
              <span key={tech} className="px-3 py-1.5 bg-white/[0.03] border border-white/[0.06] rounded-lg text-xs text-text-gray font-medium">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="p-8 sm:p-10 glass rounded-3xl border-white/5">
          <div className="space-y-1">
            <div className="flex items-center justify-between py-4 border-b border-white/5">
              <span className="text-text-gray text-sm font-medium">VERSION</span>
              <span className="font-bold text-lg">5.0.0</span>
            </div>
            <div className="flex items-center justify-between py-4 border-b border-white/5">
              <span className="text-text-gray text-sm font-medium">COMMANDS</span>
              <span className="font-bold text-lg text-accent-green">235+</span>
            </div>
            <div className="flex items-center justify-between py-4 border-b border-white/5">
              <span className="text-text-gray text-sm font-medium">CATEGORIES</span>
              <span className="font-bold text-lg">14</span>
            </div>
            <div className="flex items-center justify-between py-4 border-b border-white/5">
              <span className="text-text-gray text-sm font-medium">PLATFORMS</span>
              <span className="font-bold text-sm">WIN · MAC · LINUX · ANDROID</span>
            </div>
            <div className="flex items-center justify-between py-4 border-b border-white/5">
              <span className="text-text-gray text-sm font-medium">LANGUAGE</span>
              <span className="font-bold text-sm">Python (future: npm/cargo)</span>
            </div>
            <div className="flex items-center justify-between py-4">
              <span className="text-text-gray text-sm font-medium">LICENSE</span>
              <span className="font-bold text-sm">MIT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}