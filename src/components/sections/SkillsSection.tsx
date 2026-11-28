import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="skills-heading">
        <p className="section-kicker">TOOLS I WORK WITH</p>
        <h2 id="skills-title">Technical <em>Skills</em></h2>
        <p className="skills-intro">A growing toolkit for building useful digital experiences across mobile and web.</p>
      </div>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <article
            className={`skill-category${index === 0 ? " skill-category-featured" : ""}`}
            key={category.id}
            aria-labelledby={`${category.id}-title`}
            data-reveal
          >
            <div className="skill-category-heading">
              <span className="skill-category-number">0{index + 1}</span>
              <div>
                <h3 id={`${category.id}-title`}>{category.title}</h3>
                <p>{category.description}</p>
              </div>
            </div>
            <ul className="skill-list" aria-label={`${category.title} technologies`}>
              {category.skills.map((skill) => (
                <li className="skill-item" key={skill.name}>
                  <span className="skill-mark" aria-hidden="true">{skill.mark}</span>
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
