import { useEffect, useState } from "react";
import { cn } from "@/lib/utility";
import { Menu, X } from "lucide-react";

const NavItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Capabilities", href: "#skills" },
  { name: "Work", href: "#projects" },
  { name: "Credentials", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    const sections = NavItems.map((item) => document.querySelector(item.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      }),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-300",
        isScrolled
          ? "py-3 bg-background/75 backdrop-blur-xl border-b border-border/60"
          : "py-5",
      )}
    >
      <div className="container flex justify-between items-center">
        <a
          className="text-xl font-bold tracking-tight text-primary flex items-center"
          href="#hero"
        >
          <span className="relative z-10 opacity-0 animate-fade-in-delay-2">
            <span className="text-glow text-foreground opacity-0 animate-fade-in-delay-2">dafa</span><span className="text-primary">.</span>portfolio
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-7 animate-fade-in-delay-2">
          {NavItems.map((item, key) => (
            <a
              key={key}
              href={item.href}
              className={cn("relative text-sm transition-colors duration-300 after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-primary after:transition-all", activeSection === item.href.slice(1) ? "text-primary after:w-full" : "text-muted-foreground hover:text-primary after:w-0")}
            >
              {item.name}
            </a>
          ))}
          <a href="/admin" className="rounded-full border border-primary/40 px-4 py-2 text-sm text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300">Admin</a>
        </div>

        {/* { MOBILE MENU} */}

        <button onClick={() => setIsMenuOpen((prev) => !prev)} 
        className="md:hidden p-2 text-foreground z-50"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
            {''}
            {isMenuOpen ? <X size={24} className="text-foreground" /> : <Menu size={24} className="text-foreground" />}
        </button>
        <div
          className={cn(
            'fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center',
            'transition-transform duration-300 md:hidden',
            isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
          )}
        >
          <div className="flex flex-col items-center space-y-8 text-2xl animate-fade-in-delay-2">
            {NavItems.map((item, key) => (
              <a
                key={key}
                href={item.href}
                className={cn("transition-colors duration-300", activeSection === item.href.slice(1) ? "text-primary" : "text-foreground hover:text-primary")}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a href="/admin" className="rounded-full border border-primary/50 px-6 py-2 text-base text-primary" onClick={() => setIsMenuOpen(false)}>Admin</a>
          </div>
        </div>
      </div>
    </nav>
  );
};
