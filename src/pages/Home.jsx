import { SystemChrome } from "../components/SystemChrome";
import { Ticker } from "../components/Ticker";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { ServicesSection } from "../components/ServicesSection";
import { SkillsSection } from "../components/SkillsSection";
import { ExperimentsSection } from "../components/ExperimentsSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { OpenSourceSection } from "../components/OpenSourceSection";
import { LeetCodeSection } from "../components/LeetCodeSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { site } from "@/data/site";

export const Home = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip text-fg">
      <Ticker />
      <SystemChrome />

      <main id="main">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <OpenSourceSection />
        {site.openToProjects && <ServicesSection />}
        <SkillsSection />
        <LeetCodeSection />
        <ExperimentsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};
