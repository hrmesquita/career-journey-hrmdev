import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import "@/portfolio.css";

const Index = () => {
  useEffect(() => {
    // On a direct link, the browser may look for the fragment before React mounts.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#experience">Skip to experience</a>
      <Navigation />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Education />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
