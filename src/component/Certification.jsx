import { useEffect, useState } from "react";
import { BadgeCheck, CalendarDays, ExternalLink } from "lucide-react";
import { api } from "../lib/api.js";
import { getContentIcon, getContentIconLabel } from "../lib/contentIcons.jsx";
import { toDisplayImageUrl } from "../lib/urlHelpers.js";

const Certifications = [
  {
    id: 1,
    name: "Intro to Software Engineering - RevoU",
    description:
      "Learned fundamental software engineering concepts including software development lifecycle, system design, teamwork, and modern development practices.",
    image:
      "/Certifications/secc-certificate.jpg",
    tags: [
      "Software Engineering",
      "SDLC",
      "System Design",
      "Problem Solving",
      "Collaboration",
    ],
    Url: "Available Soon",
    Date: "2025",
    icon: "software",
    iconLabel: "Software Engineering",
  },

  {
    id: 2,
    name: "Belajar Dasar Pemrograman JavaScript - Dicoding",
    description:
      "Completed foundational JavaScript training covering programming logic, variables, functions, objects, arrays, and modern JavaScript concepts.",
    image: "/Certifications/DasarDicoding.jpg",
    tags: [
      "JavaScript",
      "Fundamentals",
      "DOM Manipulation",
      "ES6",
      "Problem Solving",
    ],
    Url: "Available Soon",
    Date: "2026",
    icon: "javascript",
    iconLabel: "JavaScript",
  },

  {
    id: 3,
    name: "AI for Work & Career Readiness with Google AI Products - Hacktiv8",
    description:
      "Explored practical applications of AI tools for productivity, communication, research, and professional workflows.",
    image:
      "/Certifications/1778811676638-a72632db-78a4-46fe-8c7f-ce8b040ba6a4_page-0001.jpg",
    tags: [
      "Artificial Intelligence",
      "Prompt Engineering",
      "Research",
      "Productivity",
      "Google AI",
    ],
    Url: "Available Soon",
    Date: "2026",
    icon: "ai",
    iconLabel: "Artificial Intelligence",
  },

  {
    id: 4,
    name: "Build an AI Agent - IBM",
    description:
      "Developed AI agents using modern AI workflows, automation tools, prompting techniques, and agent orchestration concepts.",
    image:
      "/Certifications/BuildanAIAgent_Badge20260511-32-inia9b_page-0001.jpg",
    tags: [
      "AI Agents",
      "Automation",
      "Prompt Engineering",
      "Workflow Design",
      "n8n",
    ],
    Url: "Available Soon",
    Date: "2026",
    icon: "agent",
    iconLabel: "AI Agent Development",
  },

  {
    id: 5,
    name: "Belajar Backend Dasar Pemrograman Web dengan JavaScript - Dicoding",
    description:
      "Learned the fundamentals of web development including HTML, CSS, responsive design, and website structure.",
    image: "/Certifications/beDicoding.jpg",
    tags: [
      "Backend Development",
      "Node.js",
      "REST API",
      "Web Development",
      "Database",
    ],
    Url: "Available Soon",
    Date: "2026",
    icon: "web",
    iconLabel: "Web Development",
  },

  {
    id: 6,
    name: "Belajar Front-End Pemula dengan JavaScript - Dicoding",
    description:
      "Learned frontend development concepts including HTML, CSS, responsive design, and JavaScript.",
    image: "/Certifications/beDicoding.jpg",
    tags: [
      "HTML",
      "CSS",
      "REST API",
      "Frontend Development",
      "JavaScript",
      "Object-Oriented Programming",
    ],
    Url: "Available Soon",
    Date: "2026",
    icon: "web",
    iconLabel: "Frontend Development",
  },

  {
    id: 7,
    name: "TOEFL Prediction Certification - UPNVJ",
    description:
      "Demonstrated English proficiency in reading, listening, and grammar through TOEFL prediction assessment.",
    image: "/Certifications/ELPT.jpg",
    tags: ["English", "grammar", "Writing", "Reading", "Listening"],
    Url: "Available Soon",
    Date: "2024",
    icon: "english",
    iconLabel: "English Proficiency",
  },

  {
    id: 8,
    name: "Intro to Data Analysis - UPNVJ",
    description:
      "Learned the fundamentals of data analysis including data collection, cleaning, visualization, and interpretation.",
    image:
      "/Certifications/damc-sertif.jpg",
    tags: [
      "Data Analysis",
      "Data Visualization",
      "Data Cleaning",
      "Data Interpretation",
      "Microsoft Excel",
    ],
    Url: "Available Soon",
    Date: "2026",
    icon: "briefcase",
    iconLabel: "Data Analysis",
  },

  {
    id: 9,
    name: "Intermediate English Program - Language Center ",
    description:
      "Enhanced English language skills in grammar, writing, reading, and listening.",
    image:
      "/Certifications/EngCer.jpg",
    tags: [
      "English",
      "grammar",
      "Writing",
      "Reading",
      "Listening",
    ],
    Url: "Available Soon",
    Date: "2024",
    icon: "briefcase",
    iconLabel: "English Proficiency",
  },

  {
    id: 10,
    name: "Fullstack Web Development Beginner & Intermediate - LearningX",
    description:
      "Learned fullstack development concepts including HTML, CSS, responsive design, JavaScript, and backend technologies.",
    image: "/Certifications/SerLX.jpg",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Frontend Development",
      "Backend Development",
      "Flask",
      "MongoDB",
    ],
    Url: "Available Soon",
    Date: "2026",
    icon: "web",
    iconLabel: "Fullstack Development",
  },
];

export const Certification = () => {
  const [certifications, setCertifications] = useState(Certifications);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => { api.get("/certifications").then(setCertifications).catch(() => {}); }, []);
  const visibleCertifications = showAll ? certifications : certifications.slice(0, 6);
  return (
    <section id="certifications" className="relative px-4 py-28">
      <div className="container max-w-6xl mx-auto">
        <div className="mb-14 text-center"><p className="section-kicker">Continuous learning</p><h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Credentials that broaden perspective.</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground">Learning milestones across research, data analysis, productivity, communication, AI, and software fundamentals.</p></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleCertifications.map((certification, key) => {
            const Icon = getContentIcon(certification.icon, "award");
            const credentialUrl = String(certification.url || certification.Url || "").trim();
            const hasCredentialUrl = /^https?:\/\//i.test(credentialUrl);
            const issuer = certification.name.split(" - ").at(-1)?.trim();

            return (
              <article
                key={certification.id ?? key}
                className="credential-card surface-card group relative flex min-h-[34rem] flex-col overflow-hidden rounded-[1.75rem] p-5 text-left transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 sm:p-6"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-fuchsia-400 to-cyan-400" />
                <div className="flex items-start justify-between gap-4 pt-2">
                  <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15 transition-transform duration-500 group-hover:rotate-6"><Icon size={20} /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">Credential</p><p className="mt-0.5 max-w-40 truncate text-sm font-semibold">{issuer}</p></div></div>
                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-emerald-600 dark:text-emerald-400"><BadgeCheck size={13} /> Earned</span>
                </div>

                <div className="relative mt-5 overflow-hidden rounded-2xl border border-border bg-secondary/35 p-2.5">
                  <div className="aspect-[16/10] overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm transition-transform duration-500 ease-out group-hover:-rotate-1 group-hover:scale-[1.025]">
                    <img src={toDisplayImageUrl(certification.image)} alt={certification.name} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <span className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full border-4 border-card bg-primary text-primary-foreground shadow-lg transition-transform duration-500 group-hover:rotate-12"><BadgeCheck size={19} /></span>
                </div>

                <div className="flex flex-1 flex-col pt-6">
                  <div className="flex items-center justify-between gap-3 text-xs"><span className="font-semibold text-primary">{certification.iconLabel || getContentIconLabel(certification.icon)}</span><span className="flex items-center gap-1.5 text-muted-foreground"><CalendarDays size={13} />{certification.date || certification.Date}</span></div>
                  <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight">{certification.name}</h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">{certification.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">{(certification.tags || []).slice(0, 3).map((tag, index) => <span key={index} className="rounded-md bg-secondary/65 px-2 py-1 text-[10px] font-semibold text-secondary-foreground">{tag}</span>)}{(certification.tags || []).length > 3 && <span className="px-1 py-1 text-[10px] font-semibold text-muted-foreground">+{certification.tags.length - 3}</span>}</div>
                  <div className="credential-divider mt-auto pt-5">
                    {hasCredentialUrl ? <a href={credentialUrl} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-between text-sm font-semibold text-primary"><span>View credential</span><span className="grid h-9 w-9 place-items-center rounded-xl border border-primary/20 bg-primary/10 transition-all group-hover:bg-primary group-hover:text-primary-foreground"><ExternalLink size={15} /></span></a> : <div className="flex items-center justify-between text-sm"><span className="text-muted-foreground">Credential preview</span><span className="grid h-9 w-9 place-items-center rounded-xl border border-border text-muted-foreground"><BadgeCheck size={16} /></span></div>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {certifications.length > 6 && <div className="mt-10 text-center"><button type="button" onClick={() => setShowAll((value) => !value)} className="rounded-full border border-primary/40 px-6 py-3 font-medium text-primary transition-all hover:bg-primary hover:text-primary-foreground">{showAll ? "Show fewer credentials" : `View all ${certifications.length} credentials`}</button></div>}
      </div>
    </section>
  );
};
