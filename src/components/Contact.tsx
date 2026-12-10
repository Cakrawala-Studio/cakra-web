import { site } from "@/src/data/site";

export function Contact() {
  return (
    <section
      className="section-shell contact-section"
      id="kontak"
      aria-labelledby="contact-title"
    >
      <div className="contact-copy">
        <p className="eyebrow">{site.contact.eyebrow}</p>
        <h2 id="contact-title">{site.contact.title}</h2>
        <p>{site.contact.description}</p>
      </div>
      <div className="contact-action">
        <a
          className="button button-primary"
          href={site.whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          {site.contact.action}
          <span aria-hidden="true">↗</span>
        </a>
        <span>{site.contact.note}</span>
      </div>
    </section>
  );
}
