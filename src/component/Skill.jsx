import { createElement, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, BrainCircuit, Code2, FlaskConical, Sparkles, Target, Users, X } from "lucide-react";
import { api } from "../lib/api.js";
import { getContentIcon } from "../lib/contentIcons.jsx";

const SKILLS = [
  { name: "HTML", level: "Intermediate", category: "Web Development" },
  { name: "CSS", level: "Intermediate", category: "Web Development" },
  { name: "JavaScript", level: "Intermediate", category: "Web Development" },
  { name: "TypeScript", level: "Beginner", category: "Web Development" },
  { name: "Tailwind CSS", level: "Beginner", category: "Web Development" },
  { name: "Bootstrap", level: "Intermediate", category: "Web Development" },
  { name: "jQuery", level: "Beginner", category: "Web Development" },
  { name: "React", level: "Beginner", category: "Web Development" },
  { name: "Node.js", level: "Intermediate", category: "Web Development" },
  { name: "Python", level: "Intermediate", category: "Web Development" },
  { name: "Git", level: "Intermediate", category: "Version Control" },
  { name: "PHP", level: "Beginner", category: "Web Development" },
  { name: "MongoDB", level: "Beginner", category: "Database" },
  { name: "SQL", level: "Beginner", category: "Database" },
  { name: "Research", level: "Intermediate to Advanced", category: "Research" },
  { name: "Microsoft Office", level: "Intermediate", category: "Productivity" },
  { name: "Google Workspace", level: "Intermediate", category: "Productivity" },
  { name: "AI Tools", level: "Intermediate", category: "Productivity" },
  { name: "Critical Thinking", level: "Beginner", category: "Problem Solving" },
  { name: "Communication", level: "Intermediate", category: "Soft Skills" },
  { name: "Time Management", level: "Intermediate", category: "Soft Skills" },
  { name: "Teamwork", level: "Intermediate", category: "Soft Skills" },
];

const GROUPS = [
  { id: "Research", label: "Research & Analysis", eyebrow: "Investigate", Icon: FlaskConical, description: "Defining questions, evaluating sources, finding patterns, and translating evidence into decision-ready insight.", layout: "lg:col-span-7 lg:row-span-2 lg:min-h-[30rem]", glow: "from-cyan-500/22 via-emerald-500/8 to-transparent", number: "01" },
  { id: "Operations", label: "Planning & Operations", eyebrow: "Organize", Icon: BrainCircuit, description: "Structuring information, coordinating work, and improving everyday processes with practical tools.", layout: "lg:col-span-5 lg:min-h-[14rem]", glow: "from-amber-400/18 via-fuchsia-500/7 to-transparent", number: "02" },
  { id: "Digital", label: "Digital & Technical", eyebrow: "Enable", Icon: Code2, description: "Using software, data, and automation skills to support analysis, efficiency, and better delivery.", layout: "lg:col-span-5 lg:min-h-[14rem]", glow: "from-violet-500/20 via-blue-500/7 to-transparent", number: "03" },
  { id: "Professional", label: "Professional Skills", eyebrow: "Collaborate", Icon: Users, description: "Communicating with clarity and contributing thoughtfully to a team.", layout: "lg:col-span-12", glow: "from-rose-500/16 via-violet-500/6 to-transparent", number: "04" },
];

const getGroup = (category) => {
  const key = String(category).toLowerCase();
  if (key.includes("research") || key.includes("problem") || key.includes("strategy") || key.includes("analysis")) return "Research";
  if (key.includes("productivity") || key.includes("ai") || key.includes("operation") || key.includes("admin")) return "Operations";
  if (key.includes("web") || key.includes("database") || key.includes("version") || key.includes("software")) return "Digital";
  return "Professional";
};

const getLevelLabel = (level) => {
  const key = String(level).toLowerCase();
  if (key.includes("advanced") && key.includes("intermediate")) return "Strong working knowledge";
  if (key.includes("advanced")) return "Proficient";
  if (key.includes("intermediate")) return "Working knowledge";
  if (key.includes("beginner")) return "Currently learning";
  return level || "Exploring";
};

const getDescription = (skill) => skill.description || ({
  Research: "Used to find patterns, validate information, and translate complex context into practical insight.",
  Operations: "Supports structured planning, organized administration, efficient coordination, and dependable execution.",
  Digital: "Applied as a practical tool for data handling, automation, and technology-enabled problem solving.",
  Professional: "Supports clear communication, thoughtful collaboration, and reliable contribution across a team.",
}[getGroup(skill.category)]);

const getSkillIcon = (skill) => {
  const group = getGroup(skill.category);
  const fallback = group === "Research" ? "research" : group === "Operations" ? "briefcase" : group === "Digital" ? "code" : "users";
  return getContentIcon(skill.icon, fallback);
};

const SkillGlyph = ({ skill, size = 18 }) => createElement(getSkillIcon(skill), { size, "aria-hidden": true });

export const Skills = () => {
  const [skills, setSkills] = useState(SKILLS);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.get("/skills").then(setSkills).catch(() => {});
  }, []);

  useEffect(() => {
    if (!selected) return undefined;
    const close = (event) => event.key === "Escape" && setSelected(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [selected]);

  const grouped = useMemo(() => Object.fromEntries(GROUPS.map((group) => [group.id, skills.filter((skill) => getGroup(skill.category) === group.id)])), [skills]);
  const learning = useMemo(() => skills.filter((skill) => String(skill.level).toLowerCase().includes("beginner")).slice(0, 4), [skills]);

  const trackPointer = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  };

  return (
    <section id="skills" className="relative overflow-hidden px-4 py-28">
      <div className="pointer-events-none absolute -left-40 top-52 h-96 w-96 rounded-full bg-cyan-400/8 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-8 h-96 w-96 rounded-full bg-primary/12 blur-[120px]" />

      <div className="container relative mx-auto max-w-6xl">
        <header className="grid gap-8 lg:grid-cols-[1fr_0.78fr] lg:items-end">
          <div className="text-left">
            <p className="section-kicker">Research-led capabilities</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">A multidisciplinary toolkit for <span className="text-primary">better decisions.</span></h2>
          </div>
          <div className="text-left lg:justify-self-end">
            <p className="max-w-xl leading-7 text-muted-foreground">Capabilities across research, analysis, planning, operations, communication, and technology—combined to turn complex information into organized, useful outcomes.</p>
            <div className="mt-5 flex items-center gap-6 border-t border-border/70 pt-4">
              <div><p className="text-2xl font-bold">{skills.length}</p><p className="text-xs text-muted-foreground">Capabilities</p></div>
              <div className="h-8 w-px bg-border" />
              <div><p className="text-2xl font-bold">{GROUPS.length}</p><p className="text-xs text-muted-foreground">Disciplines</p></div>
              <div className="h-8 w-px bg-border" />
              <div><p className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>Learning</p><p className="mt-1 text-xs text-muted-foreground">Always active</p></div>
            </div>
          </div>
        </header>

        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:auto-rows-fr">
          {GROUPS.map((group) => {
            const groupSkills = grouped[group.id] || [];
            return (
              <article key={group.id} onMouseMove={trackPointer} className={`skill-bento spotlight-card surface-card group relative overflow-hidden rounded-[2rem] p-6 text-left sm:p-7 ${group.layout}`}>
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${group.glow} opacity-80 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/20 bg-background/70 text-primary shadow-lg backdrop-blur"><group.Icon size={21} /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">{group.eyebrow}</p><h3 className="mt-1 text-xl font-semibold sm:text-2xl">{group.label}</h3></div></div>
                    <span className="text-xs font-bold tracking-[0.18em] text-muted-foreground/70">{group.number}</span>
                  </div>

                  <p className="relative mt-5 max-w-xl text-sm leading-6 text-muted-foreground">{group.description}</p>

                  <div className={`relative mt-6 flex flex-wrap gap-2 ${group.id === "Professional" ? "lg:max-w-4xl" : ""}`}>
                    {groupSkills.map((skill) => <button key={skill.name} type="button" onClick={() => setSelected(skill)} className="skill-chip group/chip inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/65 px-3 py-2 text-sm font-medium text-foreground shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/45 hover:bg-primary/8 hover:text-primary"><span className="text-primary/80"><SkillGlyph skill={skill} size={14} /></span>{skill.name}<span className={`h-1.5 w-1.5 rounded-full ${String(skill.level).toLowerCase().includes("beginner") ? "bg-amber-400" : String(skill.level).toLowerCase().includes("advanced") ? "bg-emerald-500" : "bg-primary"}`} /></button>)}
                  </div>

                  <button type="button" onClick={() => groupSkills[0] && setSelected(groupSkills[0])} className="relative mt-auto flex items-center justify-between border-t border-border/70 pt-6 text-sm">
                    <span className="text-muted-foreground">{groupSkills.length} capabilities in this discipline</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background/50 text-primary transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight size={16} /></span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <section className="learning-path surface-card relative mt-5 overflow-hidden rounded-[2rem] p-6 text-left sm:p-8">
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-primary/10 to-transparent" />
          <div className="relative grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
            <div><span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400"><Sparkles size={14} /> Continuous development</span><h3 className="mt-4 text-2xl font-semibold sm:text-3xl">Expanding the toolkit.</h3><p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">Continuous learning strengthens how I investigate, organize, analyze, and execute. Select a capability to see its current context.</p></div>
            <div className="relative overflow-x-auto pb-2">
              <div className="absolute left-5 right-5 top-5 h-px bg-gradient-to-r from-primary via-cyan-400 to-border" />
              <div className="relative flex min-w-[34rem] items-start justify-between gap-5">
                {learning.map((skill, index) => <button key={skill.name} type="button" onClick={() => setSelected(skill)} className="group/path w-28 text-left"><span className={`grid h-10 w-10 place-items-center rounded-full border-4 border-card shadow-md transition-all group-hover/path:-translate-y-1 group-hover/path:scale-110 ${index === 0 ? "bg-primary text-primary-foreground" : "bg-background text-primary ring-1 ring-border"}`}><SkillGlyph skill={skill} size={15} /></span><span className="mt-3 block text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">{index === 0 ? "Now" : `Next ${index}`}</span><span className="mt-1 block text-sm font-semibold">{skill.name}</span></button>)}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className={`fixed inset-0 z-[90] flex justify-end bg-foreground/35 backdrop-blur-sm transition-opacity duration-300 ${selected ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setSelected(null)} aria-hidden={!selected}>
        <aside role="dialog" aria-modal="true" aria-labelledby="skill-title" onClick={(event) => event.stopPropagation()} className={`portfolio-shell h-full w-full max-w-lg overflow-y-auto border-l border-border p-7 text-left text-foreground shadow-2xl transition-transform duration-500 sm:p-9 ${selected ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between"><span className="section-kicker">Capability detail</span><button type="button" onClick={() => setSelected(null)} className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card/60 hover:border-primary hover:text-primary" aria-label="Close skill details"><X size={19} /></button></div>
          {selected && <>
            <div className="mt-14"><span className="grid h-16 w-16 place-items-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-lg"><SkillGlyph skill={selected} size={28} /></span><p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-primary">{getGroup(selected.category)}</p><h3 id="skill-title" className="mt-2 text-4xl font-bold">{selected.name}</h3><p className="mt-5 text-lg leading-8 text-muted-foreground">{getDescription(selected)}</p></div>
            <div className="mt-10 grid grid-cols-2 gap-3"><div className="surface-card rounded-2xl p-5"><p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Current stage</p><p className="mt-2 font-semibold">{getLevelLabel(selected.level)}</p></div><div className="surface-card rounded-2xl p-5"><p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Discipline</p><p className="mt-2 font-semibold">{getGroup(selected.category)}</p></div></div>
            <div className="mt-8 rounded-3xl border border-primary/15 bg-primary/8 p-6"><Target className="text-primary" size={21} /><h4 className="mt-4 font-semibold">Evidence over labels</h4><p className="mt-2 text-sm leading-6 text-muted-foreground">This level describes current practical familiarity. It develops through research, applied projects, structured work, and continuous practice.</p></div>
            {selected.url && <a href={selected.url} target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-between rounded-2xl border border-primary/25 bg-card/70 p-4 font-semibold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"><span>Open supporting evidence</span><ArrowUpRight size={18} /></a>}
          </>}
        </aside>
      </div>
    </section>
  );
};
