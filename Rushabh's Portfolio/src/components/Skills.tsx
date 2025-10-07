const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: [
        { name: 'React', level: 90 },
        { name: 'JavaScript', level: 95 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'Bootstrap', level: 88 },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Express', level: 85 },
        { name: 'MongoDB', level: 82 },
        { name: 'REST APIs', level: 90 },
      ],
    },
    {
      category: 'Tools & Others',
      skills: [
        { name: 'Git', level: 92 },
        { name: 'Github', level: 85 },
        { name: 'Vs Code', level: 100 },
        { name: 'Postman', level: 80 },
        { name: 'Moogose', level: 80 },
      ],
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">What I Know</span>
          <h2 className="section-title">My Skills</h2>
        </div>

        <div className="skills-container">
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex} className="skill-category">
              <h3 className="skill-category-title">{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-progress"
                        style={{
                          width: `${skill.level}%`,
                          animationDelay: `${(catIndex * 6 + skillIndex) * 0.1}s`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
