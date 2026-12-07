import { portfolioProjects, type PortfolioProject } from "@/data/projects";

const allProjects = portfolioProjects.filter((project) => project.group !== "empty");

function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
  const displayIndex = String(index + 1).padStart(2, "0");

  return (
    <article
      className="project-card"
      style={{ "--stack-index": index } as React.CSSProperties}
      data-reveal
    >
      <div className="project-card-main">
        <div className="project-card-meta">
          <span className="project-card-index">{displayIndex}</span>
          <span>{project.category}</span>
          <span className="project-card-year" aria-label={`Started ${project.startedYear}`}>{project.startedYear}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="project-tags" aria-label={`${project.name} technologies`}>
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        {project.note && <p className="project-note">{project.note}</p>}
      </div>

      <div className="project-card-side">
        {project.screenshot && project.name !== "TaskFlow" ? (
          <div className="project-image-wrap">
            {/* This is a genuine simulator screenshot stored in the TaskFlow repository. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="project-image" src={project.screenshot} alt="TaskFlow home dashboard in light mode" loading="lazy" />
          </div>
        ) : (
          <div className="project-spec-panel">
            <div className="project-spec-row">
              <span>{project.repository ? "REPOSITORY" : "PROJECT TYPE"}</span>
              <strong>{project.repository ?? "Industry Project"}</strong>
            </div>
            <div className="project-spec-row">
              <span>PRIMARY STACK</span>
              <strong>{project.technologies.slice(0, 2).join(" · ")}</strong>
            </div>
          </div>
        )}
        <div className="project-actions">
          {project.liveUrl && (
            <a className="project-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              View live site <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.repository && (
            <a className="project-link" href={`https://github.com/leenajilain7/${project.repository}`} target="_blank" rel="noopener noreferrer">
              View repository <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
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

      <div className="featured-projects" aria-label="Projects">
        {allProjects.map((project, index) => <ProjectCard key={project.repository ?? project.name} project={project} index={index} />)}
      </div>

    </section>
  );
}
