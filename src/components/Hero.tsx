import { site } from "@/src/data/site";

export function Hero() {
  return (
    <section className="hero section-shell" id="beranda" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {site.hero.eyebrow}
        </p>
        <h1 id="hero-title">{site.hero.title}</h1>
        <p className="hero-description">{site.hero.description}</p>
        <div className="hero-actions">
          <a className="button button-primary" href={site.whatsappUrl}>
            {site.hero.primaryAction}
            <span aria-hidden="true">↗</span>
          </a>
          <a className="button button-secondary" href="#proyek">
            {site.hero.secondaryAction}
          </a>
        </div>
        <p className="hero-footnote">{site.hero.audienceNote}</p>
      </div>

      <div className="hero-art">
        <svg
          className="sunrise-art"
          viewBox="0 0 560 440"
          role="img"
          aria-label={site.hero.illustrationLabel}
        >
          <defs>
            <clipPath id="sky-above-horizon">
              <rect x="0" y="0" width="560" height="254" />
            </clipPath>
          </defs>
          <circle
            className="sun-disc"
            cx="280"
            cy="254"
            r="130"
            fill="var(--sun)"
            clipPath="url(#sky-above-horizon)"
          />
          <path
            d="M84 254h392"
            stroke="var(--text)"
            strokeOpacity=".7"
            strokeWidth="1.5"
          />
          <path
            d="M84 277h392M130 300h300"
            stroke="var(--text)"
            strokeOpacity=".13"
            strokeWidth="1"
          />
          <path
            d="M120 328c46-21 86-21 132 0s86 21 132 0 62-18 76-12"
            fill="none"
            stroke="var(--teal)"
            strokeOpacity=".36"
            strokeWidth="1.5"
          />
          <circle cx="108" cy="115" r="3" fill="var(--teal)" opacity=".55" />
          <circle cx="446" cy="138" r="2" fill="var(--teal)" opacity=".55" />
          <circle cx="410" cy="82" r="1.5" fill="var(--teal)" opacity=".4" />
          <path
            d="M0 366c92-25 164-37 280-37s188 12 280 37v74H0z"
            fill="var(--mist)"
          />
          <path
            d="M0 366c92-25 164-37 280-37s188 12 280 37"
            fill="none"
            stroke="var(--line)"
            strokeWidth="1.5"
          />
        </svg>
        <span className="art-caption">{site.hero.illustrationCaption}</span>
      </div>
    </section>
  );
}
