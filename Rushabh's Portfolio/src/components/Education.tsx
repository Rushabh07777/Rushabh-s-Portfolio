import { GraduationCap, BookOpen, Award, Briefcase } from 'lucide-react';

const Education = () => {
  const timeline = [
       {
      icon: <GraduationCap size={32} />,
      year: '2022 - 2025',
      title: '12(Science)',
      institution: 'National Institute of Open Schooling',
      description: 'Class 12 Science is a senior secondary stream focused on Physics, Chemistry, Biology, and Mathematics, with compulsory English and a possible skill-based subject like Computer Science.',
    },
    {
      icon: <GraduationCap size={32} />,
      year: '2025 (Present)',
      title: 'Bachelor of Science in Information Technology (BSc IT),',
      institution: 'Swarrnim Startup and Innovation University Gandhinagar',
      description: 'Graduated with honors, specializing in software engineering and web technologies.',
    },
    {
      icon: <Award size={32} />,
      year: '2025',
      title: 'Full Stack Development Certification',
      institution: ' Red & White Multimedia Education',
      description: 'Red & White Multimedia Education is an IT and multimedia training institute based in Gujarat, India, offering practical, skill-oriented courses like web design, graphic design, animation, and game development to prepare students for IT careers.',
    },

  ];

  return (
    <section id="education" className="education-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">My Journey</span>
          <h2 className="section-title">Education & Experience</h2>
        </div>

        <div className="timeline">
          {timeline.map((item, index) => (
            <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-content">
                <div className="timeline-icon">{item.icon}</div>
                <span className="timeline-year">{item.year}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <h4 className="timeline-institution">{item.institution}</h4>
                <p className="timeline-description">{item.description}</p>
              </div>
            </div>
          ))}
          <div className="timeline-line"></div>
        </div>
      </div>
    </section>
  );
};

export default Education;
