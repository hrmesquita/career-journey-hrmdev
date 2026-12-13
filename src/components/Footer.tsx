import { ArrowUp, ArrowUpRight } from "lucide-react";

const Footer = () => (
  <footer className="portfolio-section">
    <h2>Get in touch</h2>
    <a className="email" href="mailto:hrainhamesquita@gmail.com">
      hrainhamesquita@gmail.com <ArrowUpRight size={20} aria-hidden />
    </a>
    <div className="credits">
      <span>© {new Date().getFullYear()} Hugo Mesquita</span>
      <a href="https://github.com/hrmesquita" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/hrainhamesquita/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="#top">Back to top <ArrowUp size={16} aria-hidden /></a>
    </div>
  </footer>
);

export default Footer;
