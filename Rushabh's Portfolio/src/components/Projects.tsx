import { ExternalLink, Github } from 'lucide-react';
const Projects = () => {
  const projects = [
    {
      title: ' Yellow-Cart E-Commerce ',
      description: 'To describe your "Yellow Cart" e-commerce portfolio, focus on your design approach, user experience features, and the overall goal of your cart',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'public/assest/images/project1.png',
      github: 'https://github.com/RATHOD122006/YELLOW-CART.git',
      demo: 'https://yellow-cart-9s9k.vercel.app/',
    },
    {
      title: 'Movie Project',
      description: 'A short, memorable, and unambiguous title for your movie project.Explain the problem or opportunity that this movie project addresses and why it is necessary. ',
      tech: ['Node.js','MongoDB', 'Express.js'],
      image: 'public/assest/images/project2.jpg',
      github: 'https://github.com/Rushabh07777/MOVIE-PROJECTS-',
      demo: '#',
    },
    {
      title: 'To-Do-List',
      description: 'A to-do list is a record of tasks or activities that a person intends to complete within a specific timeframe, often organized by priority to improve focus and productivity.',
      tech: ['Node.js','MongoDB', 'Express.js'],
      image: 'public/assest/images/project3.png',
      github: 'https://github.com/Rushabh07777/To-Do-List-',
      demo: '#',
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">My Work</span>
          <h2 className="section-title">Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} className="project-image" />
                <div className="project-placeholder">
                  <div className="project-number">{String(index + 1).padStart(2, '0')}</div>
                </div>
                <div className="project-overlay">
                  <a href={project.demo} className="project-link" target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={24} />
                  </a>
                  <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                    <Github size={24} />
                  </a>
                </div>
              </div>
              <div className="project-content">
                
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">  
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
