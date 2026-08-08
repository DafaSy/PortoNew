import { ThemeToggle } from "../component/ThemeToggle.jsx";
import { StarBackground } from "../component/StarBackground.jsx";
import { Navbar } from "../component/Navbar.jsx";
import { Hero } from "../component/HeroSection.jsx";
import { About } from "../component/About.jsx";
import { Skills } from "../component/Skill.jsx";  
import { Project } from "../component/Project.jsx";
import { Certification } from "../component/Certification.jsx";
import { Contact } from "../component/Contact.jsx";
import { Footer } from "../component/Footer.jsx";
import { CreativeMarquee, PageEffects } from "../component/PageEffects.jsx";


export const Home = () => {
  return (
    <div className="portfolio-shell min-h-screen text-foreground overflow-x-hidden">
      {/* Theme */}
      <PageEffects />
      <ThemeToggle/>
       {/* Background */}
        <StarBackground />
        {/* Navbar*/} 
        <Navbar />
         {/* Main */}
         <Hero />
          <CreativeMarquee />
          <About />
          <Skills />
          <Project />
          <Certification />
          <Contact/>
         {/* footer */}
          <Footer />
    </div>
  )
}
