import { site } from "@/src/data/site";

export function Projects() {
  return (
    <section
      className="section-shell section-block projects-section"
      id="proyek"
      aria-labelledby="projects-title"
    >
      <div className="section-heading projects-heading">
        <div>
          <p className="eyebrow">{site.projects.eyebrow}</p>
          <h2 id="projects-title">{site.projects.title}</h2>
        </div>
        <p>{site.projects.description}</p>
      </div>

      <div className="project-grid">
        {site.projects.items.map((project) => (
          <article className="project-card" key={project.name}>
            <div
              className={`project-preview project-preview-${project.theme}`}
              role="img"
              aria-label={project.ariaLabel}
            >
              <div className="preview-browser">
                <div className="browser-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <i />
                </div>
                <div className="preview-content">
                  <span className="preview-kicker">{project.previewKicker}</span>
                  <strong>{project.previewTitle}</strong>
                  <span className="preview-action">{project.previewAction}</span>
                </div>
              </div>
              <span className="concept-badge">{site.projects.conceptLabel}</span>
            </div>
            <div className="project-details">
              <h3>{project.name}</h3>
              <p>{project.category}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
