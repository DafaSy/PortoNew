import {
  Award,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Coffee,
  Database,
  FlaskConical,
  Globe2,
  GraduationCap,
  Languages,
  Megaphone,
  Palette,
  Search,
  Server,
  Sparkles,
  Users,
} from "lucide-react";

export const CONTENT_ICON_OPTIONS = [
  { value: "sparkles", label: "Creative", Icon: Sparkles },
  { value: "code", label: "Code", Icon: Code2 },
  { value: "globe", label: "Website", Icon: Globe2 },
  { value: "bot", label: "AI & Automation", Icon: Bot },
  { value: "brain", label: "Strategy", Icon: BrainCircuit },
  { value: "database", label: "Database", Icon: Database },
  { value: "server", label: "Backend", Icon: Server },
  { value: "research", label: "Research", Icon: FlaskConical },
  { value: "award", label: "Achievement", Icon: Award },
  { value: "education", label: "Education", Icon: GraduationCap },
  { value: "briefcase", label: "Professional", Icon: BriefcaseBusiness },
  { value: "users", label: "Teamwork", Icon: Users },
  { value: "palette", label: "Design", Icon: Palette },
  { value: "languages", label: "Language", Icon: Languages },
  { value: "coffee", label: "Business", Icon: Coffee },
  { value: "megaphone", label: "Marketing", Icon: Megaphone },
];

const iconAliases = {
  ai: Bot,
  agent: BrainCircuit,
  backend: Server,
  cafe: Coffee,
  campaign: Megaphone,
  Database,
  english: Languages,
  javascript: Globe2,
  portfolio: Globe2,
  software: Code2,
  webinar: BriefcaseBusiness,
  web: Globe2,
  search: Search,
};

const iconMap = Object.fromEntries(CONTENT_ICON_OPTIONS.map(({ value, Icon }) => [value, Icon]));

export const getContentIcon = (value, fallback = "briefcase") =>
  iconMap[value] || iconAliases[value] || iconMap[fallback] || Sparkles;

export const getContentIconLabel = (value) =>
  CONTENT_ICON_OPTIONS.find((option) => option.value === value)?.label || "Custom icon";
