import { Github, Linkedin, Mail, Download } from 'lucide-react';

const Home = () => {
  return (
    <section id="home" className="home-section">
      <div className="home-container">
        <div className="home-content">
          <div className="greeting">Hello, I'm</div>
          <h1 className="name">
            Rushabh Savaliya<span className="wave">👋</span>
          </h1>
          <h2 className="title">
            Full Stack <span className="accent">Developer</span>
          </h2>
          <p className="description">
            Passionate about creating elegant solutions to complex problems.
            Specializing in modern web technologies and full-stack development.
          </p>

          <div className="home-buttons">
            <a href="#contact" className="btn btn-primary">
              Hire Me
            </a>
            <a
              href="/Rushabh_Resume.pdf"
              download="Rushabh_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={18} />
              Download CV
            </a>

          </div>

          <div className="social-links">
            <a href="https://github.com/Rushabh07777" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/rushabh-savaliya-4772462b3/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Linkedin size={24} />
            </a>
            <a href="rushabhsavaliya5@gmail.com" className="social-icon">
              <Mail size={24} />
            </a>
          </div>
        </div>

        <div className="home-image">
          <div className="image-wrapper">
            <div className="image-placeholder">
              <div className="avatar-text">
                <img src="https://img.freepik.com/free-vector/computer-with-keyboard-icon-3d-style-colorful-realistic-pc-with-blank-monitor-white-background-flat-vector-illustration-cyberspace-internet-device-gadget-technology-concept_778687-1035.jpg?semt=ais_hybrid&w=740&q=80"  alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Home;
