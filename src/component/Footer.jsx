import { ArrowUpRight } from "lucide-react";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-card/50 px-4 py-16 backdrop-blur-sm">
      <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="container relative mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-border/60 pb-12 md:grid-cols-[1.3fr_0.7fr] md:items-end">
          <div className="text-left"><p className="section-kicker">Have an opportunity?</p><h2 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight md:text-6xl">Let’s turn evidence into clear direction and action.</h2></div>
          <a href="mailto:dafadafa2211@gmail.com" className="cosmic-button inline-flex items-center justify-center gap-2 md:justify-self-end">Discuss an opportunity <ArrowUpRight size={18} /></a>
        </div>
        <div className="flex flex-col gap-6 pt-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {year} Dafa Syachrullah. Research-led, digitally enabled.</p>
          <div className="flex flex-wrap items-center gap-6"><a href="https://github.com/DaffSy" target="_blank" rel="noreferrer" className="hover:text-primary">GitHub ↗</a><a href="https://www.linkedin.com/in/dafa-syachrullah-907598181/" target="_blank" rel="noreferrer" className="hover:text-primary">LinkedIn ↗</a><a href="#hero" className="hover:text-primary">Back to top ↑</a></div>
        </div>
      </div>
    </footer>
  );
};
