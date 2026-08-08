import { useEffect, useRef, useState } from "react";

export function PageEffects() {
  const [progress, setProgress] = useState(0);
  const glowRef = useRef(null);

  useEffect(() => {
    const updateProgress = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };
    const moveGlow = (event) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${event.clientX - 240}px, ${event.clientY - 240}px, 0)`;
      }
    };
    const revealTargets = document.querySelectorAll("section > .container, footer > .container");
    revealTargets.forEach((target) => target.classList.add("reveal-target"));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.08 },
    );
    revealTargets.forEach((target) => observer.observe(target));
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("pointermove", moveGlow, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("pointermove", moveGlow);
    };
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[80] h-0.5 bg-transparent" aria-hidden="true">
        <div className="h-full origin-left bg-primary shadow-[0_0_14px_hsl(var(--primary))]" style={{ width: `${progress}%` }} />
      </div>
      <div ref={glowRef} className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[30rem] w-[30rem] rounded-full bg-primary/8 blur-[90px] will-change-transform lg:block" aria-hidden="true" />
    </>
  );
}

export function CreativeMarquee() {
  const items = ["Research", "Data Analysis", "Corporate Planning", "Operations", "Administration", "Policy Analysis", "Communication", "Digital Tools"];
  const trackRef = useRef(null);
  const groupRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return undefined;

    let frame;
    let offset = 0;
    let lastTime = performance.now();
    let paused = false;
    const speed = 52;

    const move = (time) => {
      const loopWidth = group.getBoundingClientRect().width;
      const elapsed = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;
      if (!paused && loopWidth > 0) {
        offset = (offset + speed * elapsed) % loopWidth;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }
      frame = requestAnimationFrame(move);
    };
    const pause = () => { paused = true; };
    const resume = () => { paused = false; lastTime = performance.now(); };
    const handleVisibility = () => { paused = document.hidden; lastTime = performance.now(); };

    track.addEventListener("pointerenter", pause);
    track.addEventListener("pointerleave", resume);
    document.addEventListener("visibilitychange", handleVisibility);
    frame = requestAnimationFrame(move);

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("pointerenter", pause);
      track.removeEventListener("pointerleave", resume);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div className="creative-marquee relative z-10 overflow-hidden border-y border-border/60 bg-card/45 py-4 backdrop-blur-sm" aria-label="Core capabilities">
      <div ref={trackRef} className="marquee-track flex w-max will-change-transform">
        {[0, 1].map((group) => (
          <div ref={group === 0 ? groupRef : undefined} key={group} className="marquee-group flex shrink-0 items-center gap-8 pr-8" aria-hidden={group === 1}>
            {items.map((item) => (
              <span key={`${group}-${item}`} className="flex shrink-0 items-center gap-8 text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {item}<span className="text-primary" aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
