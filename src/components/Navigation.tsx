import { ArrowUpRight } from "lucide-react";

const Navigation = () => (
  <header className="masthead">
    <div className="page-width">
      <a href="#top" className="monogram" aria-label="Hugo Mesquita, back to top">
        HM<span>.</span>
      </a>
      <nav aria-label="Portfolio">
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
      </nav>
      <a className="contact-link" href="mailto:hrainhamesquita@gmail.com">
        Get in touch <ArrowUpRight size={18} aria-hidden />
      </a>
    </div>
  </header>
);

export default Navigation;
