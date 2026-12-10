import { site } from "@/src/data/site";

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#beranda" aria-label={site.brand}>
          <svg
            className="brand-mark"
            viewBox="0 0 32 32"
            aria-hidden="true"
          >
            <path
              d="M5 22a11 11 0 0 1 22 0"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <path
              d="M3 24h26"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <circle cx="16" cy="21" r="4" fill="currentColor" />
          </svg>
          <span>{site.brand}</span>
        </a>

        <nav className="desktop-nav" aria-label={site.navigationLabel}>
          {site.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-contact" href="#kontak">
          {site.headerContactLabel}
        </a>
      </div>
    </header>
  );
}
