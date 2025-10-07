import { Code2, Smartphone, Database, Globe, Palette, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code2 size={40} />,
      title: 'Web Development',
      description: 'Building responsive and dynamic websites using modern frameworks and technologies.',
    },
    {
      icon: <Database size={40} />,
      title: 'Backend Development',
      description: 'Developing robust APIs and server-side applications with scalable architectures.',
    },
    {
      icon: <Globe size={40} />,
      title: 'Full Stack Solutions',
      description: 'End-to-end development from database design to frontend implementation.',
    },

  ];

  return (
    <section id="services" className="services-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">What I Offer</span>
          <h2 className="section-title">My Services</h2>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
