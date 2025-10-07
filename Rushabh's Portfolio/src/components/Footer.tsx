import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-logo">
              Rushabh<span className="accent">.</span>
            </h3>
            <p className="footer-tagline">Building digital experiences that matter</p>
          </div>

          <div className="footer-links">
            <h4 className="footer-heading">Quick Links</h4>
            <a href="#home" className="footer-link">Home</a>
            <a href="#about" className="footer-link">About</a>
            <a href="#services" className="footer-link">Services</a>
            <a href="#projects" className="footer-link">Projects</a>
          </div>

          <div className="footer-links">
            <h4 className="footer-heading">Services</h4>
            <a href="#services" className="footer-link">Web Development</a>
            <a href="#services" className="footer-link">Full Stack Solutions</a>
            <a href="#services" className="footer-link">Backend Development</a>
          </div>

          <div className="footer-social">
            <h4 className="footer-heading">Connect</h4>
            <div className="footer-social-links">
              <a href="https://github.com/Rushabh07777" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/rushabh-savaliya-4772462b3/" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                <Linkedin size={20} />
              </a>
              <a href="mailto:rushabhsavaliya5@gmail.com" className="footer-social-link">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            Made with <Heart size={16} className="heart-icon" /> by Rushabh Savaliya © {currentYear}
          </p>
        </div>

        <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
          <ArrowUp size={24} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
