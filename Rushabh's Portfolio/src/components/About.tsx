import { User, Code, Award, Coffee } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Code size={32} />, value: '1.5+', label: 'Years Experience At Red And White Multimedia Education Traning....', },
  ];

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">Get To Know</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-content">
          <div className="about-image">
            <div className="about-image-wrapper">
              <div className="about-placeholder">
                <img src="my picture.jpg" alt="" />
              </div>
            </div>
          </div>

          <div className="about-text">
            <p className="about-description">
              I'm a passionate Full Stack Developer with expertise in building modern,
              scalable web applications. I love transforming ideas into reality through
              clean, efficient code.
            </p>
            <p className="about-description">
              My journey in web development has equipped me with a diverse skill set
              spanning both frontend and backend technologies. I'm constantly learning
              and adapting to new technologies to deliver the best solutions.
            </p>

            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <h3 className="stat-value">{stat.value}</h3>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
