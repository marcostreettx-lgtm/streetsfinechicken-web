import Link from "next/link";
import { BRUNCH_HOURS, SITE } from "@/data/site.ts";
import { Hours } from "./Hours.tsx";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="pattern-band" aria-hidden="true" />
      <div className="container footer-grid">
        <div>
          <img src="/brand/logo.png" alt={SITE.name} width={2097} height={578} className="footer-logo" />
        </div>
        <div>
          <h2 className="footer-h">Visit</h2>
          <p>
            <a href={SITE.mapsUrl}>
              {SITE.address.street}
              <br />
              {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
            </a>
          </p>
          <p>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
        <div>
          <h2 className="footer-h">Hours</h2>
          <Hours className="hours hours-footer" />
          <p className="small">Weekend brunch: {BRUNCH_HOURS}</p>
        </div>
        <div>
          <h2 className="footer-h">More</h2>
          <ul className="footer-links">
            <li><Link href="/catering">Catering</Link></li>
            <li><Link href="/gift-cards">Gift Cards</Link></li>
            <li><Link href="/hiring">Careers</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><a href={SITE.social.instagram}>Instagram</a></li>
            <li><a href={SITE.social.facebook}>Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} {SITE.name}</span>
        <Link href="/accessibility">Accessibility</Link>
      </div>
    </footer>
  );
}
