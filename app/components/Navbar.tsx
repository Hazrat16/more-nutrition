import PillButton from "./PillButton";
import { NAV_LINKS, SHOP_URL, SOCIALS } from "./constants";

export default function Navbar() {
  return (
    <nav className="nav" aria-label="Main">
      <ul className="socials">
        {SOCIALS.map((s) => (
          <li key={s.label}>
            <a className="social" href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
              {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG icon */}
              <img src={s.icon} alt="" />
            </a>
          </li>
        ))}
      </ul>

      <ul className="nav-links">
        {NAV_LINKS.map((l) => (
          <li key={l.href}>
            <a className="nav-pill" href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>

      <PillButton href={SHOP_URL} white className="nav-end">Shop all</PillButton>
    </nav>
  );
}
