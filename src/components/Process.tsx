import { site } from "@/src/data/site";

export function Process() {
  return (
    <section
      className="section-shell section-block process-section"
      id="cara-kerja"
      aria-labelledby="process-title"
    >
      <div className="section-heading">
        <p className="eyebrow">{site.process.eyebrow}</p>
        <h2 id="process-title">{site.process.title}</h2>
      </div>
      <ol className="process-grid">
        {site.process.steps.map((step) => (
          <li className="process-step" key={step.number}>
            <span className="process-number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
