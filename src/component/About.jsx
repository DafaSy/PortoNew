import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle, Network, Search, Sparkles, X } from "lucide-react";
import aboutPortrait from "../assets/Dafa.png";

const CONTACTS = {
  github: "https://github.com/DaffSy",
  linkedin: "https://www.linkedin.com/in/dafa-syachrullah-907598181/",
  whatsapp: "https://wa.me/6289635626892",
};

const PROCESS = [
  { number: "01", title: "Research", label: "Define the real question", description: "I clarify the objective, gather credible information, and understand the people and context behind the work.", Icon: Search },
  { number: "02", title: "Analyze", label: "Find meaning in the evidence", description: "I organize information, identify patterns, compare perspectives, and translate findings into clear direction.", Icon: Network },
  { number: "03", title: "Deliver", label: "Move insight into action", description: "I turn the direction into plans, reports, coordinated workflows, or practical digital solutions.", Icon: Sparkles },
];

const METRICS = [
  { value: "10+", label: "Learning credentials", detail: "and still growing" },
  { value: "05", label: "Connected focus areas", detail: "research · planning · operations" },
  { value: "Open", label: "To cross-functional roles", detail: "analysis, coordination, and execution" },
];

const GithubIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.15c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.07.78 2.15v3.18c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>;
const LinkedinIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden="true"><path d="M5.37 7.43a2.07 2.07 0 1 0 0-4.14 2.07 2.07 0 0 0 0 4.14ZM3.58 20.45h3.58V9H3.58v11.45ZM9.36 9v11.45h3.55v-5.67c0-1.49.28-2.94 2.13-2.94 1.82 0 1.85 1.71 1.85 3.04v5.57h3.55v-6.28c0-3.08-.66-5.46-4.27-5.46-1.73 0-2.89.95-3.37 1.85h-.05V9H9.36Z" /></svg>;

export const About = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    if (!isPopupOpen) return undefined;
    const handleKeyDown = (event) => event.key === "Escape" && setIsPopupOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPopupOpen]);

  const trackPointer = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  };

  return (
    <section id="about" className="relative overflow-hidden px-4 py-28 sm:py-32">
      <div className="pointer-events-none absolute -left-44 top-40 h-96 w-96 rounded-full bg-cyan-400/7 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-24 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container relative mx-auto max-w-6xl">
        <header className="grid gap-7 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div className="text-left">
            <p className="section-kicker">Research-led perspective</p>
            <h2 className="mt-5 text-[clamp(2.7rem,6vw,5.2rem)] font-bold leading-[0.96] tracking-[-0.045em]">
              <span className="block">Questions into evidence.</span>
              <span className="mt-2 block text-primary">Evidence into direction.</span>
            </h2>
          </div>
          <div className="border-l border-border pl-5 text-left lg:mb-1 lg:justify-self-end">
            <p className="max-w-md text-lg leading-8 text-muted-foreground">A research-oriented professional combining strategic thinking, operational discipline, data literacy, clear communication, and practical technology.</p>
          </div>
        </header>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <article onMouseMove={trackPointer} className="about-story spotlight-card surface-card group relative overflow-hidden rounded-[2rem] p-6 text-left sm:p-8 lg:col-span-7 lg:min-h-[34rem] lg:p-10">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/16 via-transparent to-cyan-400/8" />
            <div className="relative flex h-full flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary"><Sparkles size={14} /> Research-driven generalist</span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Jakarta · Indonesia</span>
              </div>

              <div className="mt-10 max-w-2xl">
                <p className="text-2xl font-semibold leading-snug sm:text-3xl">Good decisions start with the right questions—not assumptions.</p>
                <div className="mt-7 grid gap-5 text-base leading-7 text-muted-foreground sm:grid-cols-2">
                  <p>My International Relations background developed my ability to conduct qualitative research, assess sources, understand stakeholder perspectives, and communicate complex issues clearly.</p>
                  <p>I apply that foundation to planning, operational coordination, data analysis, administration, and reporting. Software and AI tools strengthen how I organize information, improve workflows, and deliver useful outcomes.</p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-2">
                {["Research & analysis", "Corporate planning", "Operations", "Data literacy", "Digital tools"].map((item) => <span key={item} className="rounded-full border border-border bg-background/60 px-3 py-2 text-xs font-semibold text-muted-foreground backdrop-blur transition-colors group-hover:border-primary/25 group-hover:text-foreground">{item}</span>)}
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-5 border-t border-border/70 pt-7">
                <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">How I create value</p><p className="mt-1 text-sm text-muted-foreground">Evidence × Structure × Execution</p></div>
                <div className="flex flex-wrap gap-3"><button type="button" onClick={() => setIsPopupOpen(true)} className="cosmic-button inline-flex items-center gap-2">Discuss an opportunity <ArrowRight size={16} /></button><a href="#projects" className="inline-flex items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary">View selected work</a></div>
              </div>
            </div>
          </article>

          <aside onMouseMove={trackPointer} className="about-process spotlight-card surface-card relative overflow-hidden rounded-[2rem] p-6 text-left sm:p-8 lg:col-span-5">
            <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">How I approach work</p><h3 className="mt-2 text-2xl font-semibold">From context to action.</h3></div><span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary"><Network size={20} /></span></div>
            <div className="relative mt-8">
              <div className="absolute bottom-8 left-5 top-7 w-px bg-gradient-to-b from-primary via-cyan-400/60 to-border" />
              <div className="grid gap-3">
                {PROCESS.map(({ number, title, label, description, Icon }) => <div key={number} className="group/step relative grid grid-cols-[2.6rem_1fr] gap-4 rounded-2xl border border-transparent p-3 transition-all hover:border-border hover:bg-background/55"><span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border-4 border-card bg-background text-primary ring-1 ring-border transition-all group-hover/step:scale-110 group-hover/step:bg-primary group-hover/step:text-primary-foreground"><Icon size={15} /></span><div><div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">{number} · {label}</p><h4 className="mt-1 text-lg font-semibold">{title}</h4></div><ArrowRight size={16} className="text-muted-foreground transition-transform group-hover/step:translate-x-1 group-hover/step:text-primary" /></div><p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p></div></div>)}
              </div>
            </div>
          </aside>
        </div>

        <div className="surface-card mt-5 grid overflow-hidden rounded-[2rem] sm:grid-cols-3">
          {METRICS.map((item, index) => <div key={item.label} className={`group relative p-6 text-left sm:p-7 ${index ? "border-t border-border sm:border-l sm:border-t-0" : ""}`}><div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-primary to-cyan-400 transition-transform duration-500 group-hover:scale-x-100" /><p className="text-3xl font-bold text-primary">{item.value}</p><p className="mt-2 font-semibold">{item.label}</p><p className="mt-1 text-xs text-muted-foreground">{item.detail}</p></div>)}
        </div>
      </div>

      <div className={`fixed inset-0 z-[90] grid place-items-center bg-foreground/40 px-4 py-6 backdrop-blur-md transition-all duration-300 ${isPopupOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setIsPopupOpen(false)} aria-hidden={!isPopupOpen}>
        <div role="dialog" aria-modal="true" aria-labelledby="contact-popup-title" onClick={(event) => event.stopPropagation()} className={`surface-card relative w-full max-w-3xl overflow-hidden rounded-[2rem] bg-card text-left transition-all duration-300 ${isPopupOpen ? "translate-y-0 scale-100" : "translate-y-4 scale-[0.98]"}`}>
          <button type="button" onClick={() => setIsPopupOpen(false)} className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-border bg-card/80 text-muted-foreground backdrop-blur hover:border-primary hover:text-primary" aria-label="Close contact panel"><X size={18} /></button>
          <div className="grid md:grid-cols-[0.8fr_1.2fr]">
            <div className="relative flex min-h-72 items-end justify-center overflow-hidden bg-gradient-to-br from-primary/25 via-secondary/30 to-cyan-400/10 px-5 pt-10 md:min-h-[31rem]"><div className="about-orbit absolute h-60 w-60 rounded-full border border-primary/15" /><div className="absolute h-44 w-44 rounded-full border border-dashed border-primary/25" /><img src={aboutPortrait} alt="Portrait of Dafa" className="relative z-10 max-h-[27rem] w-auto max-w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.28)]" /></div>
            <div className="flex flex-col justify-center p-7 sm:p-9 md:p-11"><p className="section-kicker">Let&apos;s connect</p><h3 id="contact-popup-title" className="mt-5 text-3xl font-bold sm:text-4xl">Have a challenge worth understanding?</h3><p className="mt-4 max-w-md leading-7 text-muted-foreground">I am open to opportunities in research, corporate planning, operations, data analysis, administration, and cross-functional work where digital capability adds value.</p><div className="mt-7 flex items-center gap-2"><span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" /></span><span className="text-sm font-semibold">Available for opportunities</span></div><div className="mt-8 flex flex-wrap gap-3"><a href="#contact" onClick={() => setIsPopupOpen(false)} className="cosmic-button inline-flex items-center gap-2">Open contact form <ArrowRight size={16} /></a><a href={CONTACTS.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold hover:border-primary hover:text-primary"><MessageCircle size={16} /> WhatsApp</a></div><div className="mt-8 flex gap-2 border-t border-border pt-6"><a href={CONTACTS.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-xl border border-border text-muted-foreground hover:border-primary hover:text-primary"><GithubIcon /></a><a href={CONTACTS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-xl border border-border text-muted-foreground hover:border-primary hover:text-primary"><LinkedinIcon /></a></div></div>
          </div>
        </div>
      </div>
    </section>
  );
};
