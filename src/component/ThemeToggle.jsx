import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utility";

export const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((current) => !current);
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "group fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-full border border-border bg-card/90 p-2 shadow-[0_12px_36px_hsl(var(--foreground)/0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 md:bottom-auto md:top-20",
        "focus:outline-none focus:ring-2 focus:ring-primary/60"
      )}
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDarkMode ? (
        <span className="grid h-9 w-9 place-items-center rounded-full bg-amber-400/15"><Sun className="h-5 w-5 text-amber-400 transition-transform duration-500 group-hover:rotate-45" /></span>
      ) : (
        <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/10"><Moon className="h-5 w-5 text-primary transition-transform duration-500 group-hover:-rotate-12" /></span>
      )}
      <span className="hidden pr-2 text-xs font-semibold sm:block">{isDarkMode ? "Light mode" : "Dark mode"}</span>
    </button>
  );
};
