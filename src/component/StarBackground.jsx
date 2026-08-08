import { useEffect, useRef, useState } from "react";

const createStars = () => {
  const area = window.innerWidth * window.innerHeight;
  const count = Math.min(48, Math.max(24, Math.floor(area / 32000)));
  return Array.from({ length: count }, (_, id) => ({
    id,
    layer: id % 3 === 0 ? "near" : "far",
    size: id % 11 === 0 ? 2.8 : Math.random() * 1.4 + 0.7,
    x: Math.random() * 100,
    y: Math.random() * 100,
    opacity: Math.random() * 0.36 + 0.2,
    duration: Math.random() * 7 + 7,
    delay: Math.random() * -12,
    tone: id % 9 === 0 ? "cyan" : id % 7 === 0 ? "rose" : "violet",
  }));
};

const COMETS = [
  { id: 1, top: "8%", left: "80%", width: 175, duration: 14, delay: 1 },
  { id: 2, top: "27%", left: "96%", width: 130, duration: 19, delay: 7 },
];

export const StarBackground = () => {
  const rootRef = useRef(null);
  const frameRef = useRef(null);
  const [stars] = useState(createStars);
  const farStars = stars.filter((star) => star.layer === "far");
  const nearStars = stars.filter((star) => star.layer === "near");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const move = (event) => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        const root = rootRef.current;
        if (!root) return;
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        root.style.setProperty("--far-x", `${x * -7}px`);
        root.style.setProperty("--far-y", `${y * -7}px`);
        root.style.setProperty("--near-x", `${x * -16}px`);
        root.style.setProperty("--near-y", `${y * -16}px`);
      });
    };
    const reset = () => {
      const root = rootRef.current;
      if (!root) return;
      root.style.setProperty("--far-x", "0px");
      root.style.setProperty("--far-y", "0px");
      root.style.setProperty("--near-x", "0px");
      root.style.setProperty("--near-y", "0px");
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", reset);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", reset);
    };
  }, []);

  const renderStars = (items) => items.map((star) => <span key={star.id} className="ambient-star" data-tone={star.tone} style={{ width: `${star.size}px`, height: `${star.size}px`, left: `${star.x}%`, top: `${star.y}%`, opacity: star.opacity, animationDuration: `${star.duration}s`, animationDelay: `${star.delay}s` }} />);

  return (
    <div ref={rootRef} className="ambient-starfield pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <svg className="constellation-map absolute inset-0 h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <path className="constellation-line" d="M72 180 170 116 258 188 338 92" />
        <path className="constellation-line constellation-line-delay" d="M875 188 972 116 1088 164 1144 84" />
        <circle className="constellation-node" cx="72" cy="180" r="2.5" /><circle className="constellation-node" cx="170" cy="116" r="3" /><circle className="constellation-node" cx="258" cy="188" r="2" /><circle className="constellation-node" cx="338" cy="92" r="2.5" />
        <circle className="constellation-node" cx="875" cy="188" r="2" /><circle className="constellation-node" cx="972" cy="116" r="3" /><circle className="constellation-node" cx="1088" cy="164" r="2.5" /><circle className="constellation-node" cx="1144" cy="84" r="2" />
      </svg>
      <div className="ambient-star-layer ambient-star-layer-far absolute inset-0">{renderStars(farStars)}</div>
      <div className="ambient-star-layer ambient-star-layer-near absolute inset-0">{renderStars(nearStars)}</div>
      {COMETS.map((comet) => <span key={comet.id} className={`comet-streak comet-streak-${comet.id === 1 ? "primary" : "secondary"}`} style={{ top: comet.top, left: comet.left, width: `${comet.width}px`, "--comet-duration": `${comet.duration}s`, "--comet-delay": `${comet.delay}s` }} />)}
    </div>
  );
};
