import Link from "next/link";
import { SITE } from "@/data/site.ts";
import { OrderButton } from "./OrderButton.tsx";

export const NAV = [
  { href: "/menu", label: "Menu" },
  { href: "/menu/brunch", label: "Brunch" },
  { href: "/menu/bar", label: "Bar" },
  { href: "/catering", label: "Catering" },
  { href: "/gift-cards", label: "Gift Cards" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label={`${SITE.name} home`}>
          <img src="/brand/icon.png" alt="Street's Fine Chicken rooster icon" width={44} height={44} />
          <span className="logo-word">Street&rsquo;s <em>Fine Chicken</em></span>
        </Link>
        <nav aria-label="Main">
          <ul className="nav">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <details className="nav-mobile">
          <summary aria-label="Open menu">
            <span className="nav-burger" aria-hidden="true" />
          </summary>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/hiring">Careers</Link>
            </li>
          </ul>
        </details>
        <OrderButton from="header" className="btn btn-primary header-order" />
      </div>
    </header>
  );
}
