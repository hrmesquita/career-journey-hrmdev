import { ArrowDown, Github, Linkedin, MapPin } from "lucide-react";
import porto from "@/assets/porto.webp";

const Hero = () => (
  <section className="intro page-width" aria-labelledby="name">
    <div>
      <p className="location"><MapPin size={17} aria-hidden /> Porto, Portugal</p>
      <h1 id="name">Hugo Mesquita<span>.</span></h1>
      <p className="profession">AI &amp; Software Engineer</p>
      <p className="bio">
        I’ve spent 3+ years building backend systems and cloud infrastructure.
        At <strong>MaioLabs</strong>, I build tools that let teams control what AI agents can access and do.
      </p>
      <div className="intro-links">
        <a className="primary-link" href="#experience">
          View experience <ArrowDown size={18} aria-hidden />
        </a>
        <a href="https://github.com/hrmesquita" target="_blank" rel="noopener noreferrer">
          <Github size={19} aria-hidden /> GitHub
        </a>
        <a href="https://www.linkedin.com/in/hrainhamesquita/" target="_blank" rel="noopener noreferrer">
          <Linkedin size={19} aria-hidden /> LinkedIn
        </a>
      </div>
    </div>
    <img src={porto} width="1320" height="880" alt="The Luís I Bridge over the Douro river in Porto" />
  </section>
);

export default Hero;
