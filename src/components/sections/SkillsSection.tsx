import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="skills-heading" data-reveal>
        <p className="section-kicker">05 / TECHNICAL ARCHITECTURE</p>
        <h2 id="skills-title">Technical <em>Skills</em></h2>
        <p className="skills-intro">A growing toolkit for building useful digital experiences across mobile and web.</p>
      </div>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <article
            className={`skill-category skill-category-${index + 1}${index === 0 ? " skill-category-featured" : ""}`}
            key={category.id}
            aria-labelledby={`${category.id}-title`}
            data-reveal
          >
            <div className="skill-category-top">
              <span className="skill-category-number">0{index + 1}</span>
              <span className="skill-category-count">{category.skills.length} STACK ITEMS</span>
            </div>
            <div className="skill-category-heading">
              <h3 id={`${category.id}-title`}>{category.title}</h3>
              <p>{category.description}</p>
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
