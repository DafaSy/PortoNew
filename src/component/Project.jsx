import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { api } from "../lib/api.js";
import { getContentIcon, getContentIconLabel } from "../lib/contentIcons.jsx";
import { toDisplayImageUrl } from "../lib/urlHelpers.js";

const Projects = [
  {
    id: 1,
    name: "DocuAI - AI Agent for Students",
    description:
      "AI Agent that can perform tasks based on user input, especially for Students.",
    image: "/Projects/AiAgent.png",
    tags: ["JavaScript", "Python", "Flask", "Tailwind CSS", "Supabase", "n8n"],
    Url: "Available Soon ",
    Date: "Available Soon",
    icon: "ai",
    iconLabel: "AI Agent",
  },

  {
    id: 2,
    name: "Personal Portfolio",
    description:
      " A Personal Portfolio Website that was intended to showcase my skills, projects, and experiences in Many Field.",
    image: "/Projects/image.png",
    tags: ["JavaScript", "React", "Tailwind CSS", "Vite"],
    Url: "Not Available ",
    Date: "2026",
    icon: "portfolio",
    iconLabel: "Portfolio Website",
  },
  {
    id: 3,
    name: "Cafe Coding",
    description:
      "A Service Website that was intended to be a platform for courses and to build a Coding community to empower each student ",
    image: "/Projects/CafeCoding.jpg",
    tags: ["JavaScript", "Python", "Flask", "MongoDB"],
    Url: "Not Available ",
    Date: "2024",
    icon: "cafe",
    iconLabel: "Course Platform",
  },
  {
    id: 4,
    name: " Journal Publication, UNIDA, Volume 17 Issue 1  ",
    description:
      "International Collaboration and Coordination Vietnam’s Energy Transition: The Role of International Partners Through the Just Energy Transition Partnership ",
    image: "/Projects/Jurnal.jpg",
    tags: [
      "Research",
      " Policy Analysis ",
      "Qualitative Research",
      "Microsoft Office",
    ],
    Url: "Not Available ",
    Date: "2026",
    icon: "research",
    iconLabel: "Research Work",
  },

  {
    id: 5,
    name: "Amnesty Greeting Days - Chapter UPNVJ",
    description:
      " A Project that was intended to Greet the New Upcomers for Amnesty Chapter UPNVJ. ",
    image: "/Projects/PPTAmnesty.png",
    tags: [
      "Management",
      "Collaboration",
      "Leadership",
      "Canva",
      "Gdocs",
      "Google Workspace",
    ],
    Url: "Not Available ",
    Date: "2024",
    icon: "campaign",
    iconLabel: "Event Campaign",
  },
  {
    id: 6,
    name: "Research Project - IR Theory",
    description:
      "A research project that focused on Information in International Relations (IR) Theory, exploring the role of information in shaping global politics and decision-making.",
    image: "/Projects/cover.jpg",
    tags: ["Research", "Canva", "Gdocs", "Google Workspace"],
    Url: "Not Available ",
    Date: "2024",
    icon: "research",
    iconLabel: "Research Work",
  },

  {
    id: 7,
    name: "Webinar Kewarganegaraan & Bela Negara",
    description:
      "Sebuah acara Webinar  tentang kewarganegaraan dan bela negara dikhususkan untuk mahasiswa dan generasi-generasi yang akan datang.",
    image: "/Projects/Webinar.png",
    tags: ["Management", "Design", "Canva", "Gdocs", "Google Workspace"],
    Url: "Not Available ",
    Date: "2024",
    icon: "webinar",
    iconLabel: "Webinar Program",
  },

  
];

const PROJECT_FILTERS = ["All", "Research", "Operations", "Digital Solutions"];
const getProjectGroup = (project) => {
  if (["ai", "portfolio", "cafe", "code", "globe", "bot", "brain", "database", "server", "coffee", "sparkles"].includes(project.icon)) return "Digital Solutions";
  if (["research", "search"].includes(project.icon)) return "Research";
  return "Operations";
};

export const Project = () => {
  const [projects, setProjects] = useState(Projects);
  const [activeFilter, setActiveFilter] = useState("All");
  useEffect(() => { api.get("/projects").then(setProjects).catch(() => {}); }, []);
  const visibleProjects = activeFilter === "All" ? projects : projects.filter((project) => getProjectGroup(project) === activeFilter);
  const trackPointer = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  };
  return (
    <section id="projects" className="relative px-4 py-28">
      <div className="container max-w-6xl mx-auto">
        <div className="mb-14 grid gap-5 md:grid-cols-[1fr_0.9fr] md:items-end">
          <div><p className="section-kicker">Research & applied work</p><h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Evidence, coordination, and execution.</h2></div>
          <p className="max-w-xl text-lg leading-7 text-muted-foreground md:justify-self-end">Selected work across research, policy analysis, program coordination, community initiatives, and digital problem solving.</p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {PROJECT_FILTERS.map((filter) => <button key={filter} type="button" onClick={() => setActiveFilter(filter)} className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${activeFilter === filter ? "bg-primary text-primary-foreground shadow-[0_8px_24px_hsl(var(--primary)/0.25)]" : "border border-border bg-card/50 text-muted-foreground hover:border-primary/50 hover:text-primary"}`}>{filter}</button>)}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project, key) => {
            const Icon = getContentIcon(project.icon, "briefcase");
            const projectUrl = String(project.url || project.Url || "").trim();
            const hasProjectUrl = /^https?:\/\//i.test(projectUrl);
            const isFeatured = key === 0 && activeFilter === "All";

            return (
              <article
                key={project.id ?? key}
                onMouseMove={trackPointer}
                className={`project-showcase spotlight-card surface-card group relative overflow-hidden rounded-[1.75rem] transition-all duration-500 hover:-translate-y-2 hover:border-primary/45 ${isFeatured ? "md:col-span-2 lg:col-span-2" : ""}`}
              >
                <div className={`relative overflow-hidden bg-secondary/20 ${isFeatured ? "h-72 sm:h-80" : "h-64"}`}>
                  <img
                    src={toDisplayImageUrl(project.image)}
                    alt={project.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.07] group-hover:rotate-[0.4deg]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090a12]/90 via-[#090a12]/15 to-transparent" />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                    <span className="rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">{getProjectGroup(project)}</span>
                    <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/20 bg-black/25 text-white backdrop-blur-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"><Icon size={19} /></span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
                    <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Project {String(key + 1).padStart(2, "0")}</p><p className="mt-1 text-sm font-medium text-white/85">{project.iconLabel || getContentIconLabel(project.icon)}</p></div>
                    <span className="flex items-center gap-2 text-xs text-white/70"><CalendarDays size={14} />{project.date || project.Date}</span>
                  </div>
                </div>

                <div className="flex min-h-64 flex-col p-6 sm:p-7">
                  <h3 className={`${isFeatured ? "text-2xl sm:text-3xl" : "text-xl"} font-semibold leading-tight tracking-tight`}>{project.name}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{project.description}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {(project.tags || []).slice(0, isFeatured ? 6 : 4).map((tag, index) => (
                      <span
                        key={index}
                        className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors group-hover:border-primary/25 group-hover:text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                    {(project.tags || []).length > (isFeatured ? 6 : 4) && <span className="text-xs font-medium text-primary">+{project.tags.length - (isFeatured ? 6 : 4)}</span>}
                  </div>
                  <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Selected work</span>
                    {hasProjectUrl ? <a href={projectUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">View project <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight size={17} /></span></a> : <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">Case study soon <span className="grid h-9 w-9 place-items-center rounded-full border border-border"><ArrowUpRight size={17} /></span></span>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
