import { site } from "@/src/data/site";

export function Services() {
  return (
    <section
      className="section-shell section-block services-section"
      id="layanan"
      aria-labelledby="services-title"
    >
      <div className="section-heading">
        <p className="eyebrow">{site.services.eyebrow}</p>
        <h2 id="services-title">{site.services.title}</h2>
        <p>{site.services.description}</p>
      </div>

      <div className="service-grid">
        {site.services.items.map((service) => (
          <article className="service-card" key={service.number}>
            <span className="service-number">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
