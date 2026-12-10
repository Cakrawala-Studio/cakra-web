import { Suspense } from "react";
import { io } from "next/cache";
import { site } from "@/src/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <a className="footer-brand" href="#beranda">
            {site.brand}
          </a>
          <p>{site.footer.tagline}</p>
        </div>
        <p>
          <Suspense fallback={`© ${site.brand}. ${site.footer.copyright}`}>
            <CopyrightLine />
          </Suspense>
        </p>
      </div>
    </footer>
  );
}

async function CopyrightLine() {
  await io();
  return (
    <>
      © {new Date().getFullYear()} {site.brand}. {site.footer.copyright}
    </>
  );
}
