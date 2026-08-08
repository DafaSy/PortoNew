import portrait from "../assets/Dafa.png";
import { ArrowDownRight, Search } from "lucide-react";

export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pt-24"
    >
      <div className="mesh-grid absolute inset-0 pointer-events-none" />
      <div className="container relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="text-left">
          <p className="section-kicker opacity-0 animate-fade-in-delay-2">Open to research, planning & operations roles</p>
          <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[0.96] tracking-tight opacity-0 animate-fade-in-delay-3 sm:text-6xl lg:text-8xl">Researching complexity. Turning <span className="text-primary">insight into action.</span></h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground opacity-0 animate-fade-in-delay-4">Hi, I’m Dafa Syachrullah — a research-driven professional with an International Relations background, interested in corporate planning, operations, data analysis, and administration. My digital and software skills help make work more structured, efficient, and actionable.</p>
          <div className="mt-9 flex flex-wrap gap-3 opacity-0 animate-fade-in-delay-4">
            <a href="#projects" className="cosmic-button inline-flex items-center gap-2">Explore selected work <ArrowDownRight size={18} /></a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium transition-colors hover:border-primary hover:text-primary">Discuss an opportunity</a>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm text-muted-foreground opacity-0 animate-fade-in-delay-4">
            <span className="font-medium text-foreground">Based in Jakarta, Indonesia</span>
            <a href="https://github.com/DaffSy" target="_blank" rel="noreferrer" className="hover:text-primary">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/dafa-syachrullah-907598181/" target="_blank" rel="noreferrer" className="hover:text-primary">LinkedIn ↗</a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md opacity-0 animate-fade-in-delay-3">
          <div className="absolute -inset-5 rounded-[2.5rem] bg-primary/20 blur-3xl" />
          <div className="absolute -right-5 top-12 z-20 hidden animate-float rounded-2xl border border-border bg-card/85 px-4 py-3 shadow-xl backdrop-blur-xl sm:block"><p className="flex items-center gap-2 text-xs font-semibold"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Open to opportunities</p></div>
          <div className="absolute -left-8 bottom-24 z-20 hidden animate-float rounded-2xl border border-border bg-card/85 px-4 py-3 shadow-xl backdrop-blur-xl sm:block" style={{ animationDelay: "-2s" }}><p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Research × Analysis</p><p className="mt-1 font-semibold">Insight into action</p></div>
          <div className="surface-card relative overflow-hidden rounded-[2rem] p-3">
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/25 to-transparent" />
            <img src={portrait} alt="Dafa Syachrullah" className="relative h-[28rem] w-full rounded-[1.45rem] object-cover object-top" />
            <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between rounded-2xl border border-white/15 bg-black/45 p-4 text-white backdrop-blur-md">
              <div><p className="text-xs uppercase tracking-[0.18em] text-white/65">Research · Planning · Digital</p><p className="mt-1 text-xl font-semibold">Dafa Syachrullah</p></div><Search size={20} className="text-primary" />
            </div>
          </div>
        </div>
      </div>

      <div 
      className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center animate-bounce md:flex">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Scroll to explore</span>
        <svg className="w-6 h-6 text-muted-foreground mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};
