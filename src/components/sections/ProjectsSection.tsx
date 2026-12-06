import { portfolioProjects, type PortfolioProject } from "@/data/projects";

const featuredProjects = portfolioProjects.filter((project) => project.group === "featured");
const moreProjects = portfolioProjects.filter((project) => project.group === "more");
const emptyProjects = portfolioProjects.filter((project) => project.group === "empty");

function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
  const displayIndex = String(index + 1).padStart(2, "0");

  return (
    <article className="project-card" data-reveal>
      {project.screenshot ? (
        <div className="project-image-wrap">
          <span className="project-card-index" aria-hidden="true">{displayIndex}</span>
          {/* This is a genuine simulator screenshot stored in the TaskFlow repository. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="project-image" src={project.screenshot} alt="TaskFlow home dashboard in light mode" loading="lazy" />
        </div>
      ) : (
        <div className="project-art" aria-hidden="true">
          <span className="project-card-index">{displayIndex}</span>
          <span className="project-art-grid" />
          <span className="project-art-orbit project-art-orbit-one" />
          <span className="project-art-orbit project-art-orbit-two" />
          <span className="project-art-mark">{project.name.slice(0, 1)}</span>
          <span className="project-art-caption">{project.category}</span>
        </div>
      )}
      <div className="project-card-content">
        <div className="project-card-meta"><span>{project.category}</span><span aria-hidden="true">↗</span></div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="project-tags" aria-label={`${project.name} technologies`}>
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        {project.note && <p className="project-note">{project.note}</p>}
        <a className="project-link" href={`https://github.com/leenajilain7/${project.repository}`} target="_blank" rel="noreferrer">
          View repository <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="projects-heading" data-reveal>
        <p className="section-kicker">06 / SELECTED WORKS</p>
        <h2 id="projects-title">Projects built<br /><em>with purpose.</em></h2>
        <p className="projects-intro">A selection of applications, learning projects, and open-source work from my public repositories.</p>
      </div>

      <div className="featured-projects" aria-label="Featured projects">
        {featuredProjects.map((project, index) => <ProjectCard key={project.repository} project={project} index={index} />)}
      </div>

      <div className="more-projects-heading">
        <div><p className="section-kicker">MORE ON GITHUB</p><h3>More things I&apos;ve explored</h3></div>
        <a href="https://github.com/leenajilain7" target="_blank" rel="noreferrer">Visit GitHub profile <span aria-hidden="true">↗</span></a>
      </div>
      <div className="more-projects-grid">
        {moreProjects.map((project) => (
          <article className="more-project-card" key={project.repository} data-reveal>
            <div className="more-project-top"><span className="more-project-mark" aria-hidden="true">{project.name.slice(0, 1)}</span><span className="more-project-kind">{project.category}</span></div>
            <h4>{project.name}</h4>
            <p>{project.description}</p>
            <div className="more-project-bottom">
              <span>{project.technologies.length ? project.technologies.join(" · ") : "Repository contents"}</span>
              <a href={`https://github.com/leenajilain7/${project.repository}`} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>↗</a>
            </div>
          </article>
        ))}
      </div>

      <div className="empty-projects" aria-label="Empty repositories">
        <span className="empty-project-label">Not published yet</span>
        <p>{emptyProjects.map((project, index) => (
          <span key={project.repository}>{index > 0 && " · "}<a href={`https://github.com/leenajilain7/${project.repository}`} target="_blank" rel="noreferrer" title={project.description}>{project.name}</a></span>
        ))}</p>
      </div>
    </section>
  );
}
