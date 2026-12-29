import '../styles/Skills.css'

function Skills({ skills }) {
  return (
    <section className="skills section-wrap" id="skills">
      <div className="section-heading">
        <p className="eyebrow">02 / What I work with</p>
        <h2>Tools for turning ideas into interfaces.</h2>
        <p className="section-description">A practical toolkit for building polished interfaces, reliable web experiences and smarter workflows.</p>
      </div>
      <div className="skill-grid">
        {skills.map((skill) => (
          <article className="skill-card" key={skill.name}>
            <span className="skill-icon">{skill.icon}</span><span className="skill-level">{skill.level}</span>
            <h3>{skill.name}</h3><p>{skill.type}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
