/* eslint-disable @next/next/no-img-element -- static brand SVGs, no optimisation needed */
import Navbar from "./Navbar";
import PillButton from "./PillButton";
import Jar from "./Jar";
import CurvedMarquee from "./CurvedMarquee";
import { SHOP_URL, STATS } from "./constants";

/**
 * The hero "stage". Positions are measured from the reference at 1440px wide and
 * expressed in --u units (1u = 1px at 1440), so the layout scales with the viewport.
 */
export default function Stage() {
  return (
    <section className="stage" id="top">
      <Navbar />

      <img className="stage-logo" src="/brand/more-logo.svg" alt="More" width={901} height={304} />
      <PillButton href={SHOP_URL} className="stage-cta">Buy now</PillButton>

      {/* Jar area. `display: contents` on desktop (children position against the stage);
          its own positioned box on tablet/mobile. */}
      <div className="stage-jar">
      {/* White ring behind the jar */}
      <svg className="stage-ring" viewBox="0 0 729 816" fill="none" aria-hidden="true">
        <ellipse cx="364.5" cy="408" rx="350" ry="393" stroke="#fff" strokeWidth="14.5" />
      </svg>

      <div className="stage-canvas">
        <Jar />
      </div>

      <img className="stage-deco-text wiggle" src="/brand/real-matcha.svg" alt="Real Matcha, Original Taste" />
      <img className="stage-deco-arrow wiggle" src="/brand/sketch-arrow.svg" alt="" />

      <ul aria-label="Nutrition facts">
        {STATS.map((s) => (
          <li key={s.label} className="fact">
            <div className="fact-figure">
              <span className="fact-number">{s.value}</span>
              <span className="fact-unit">{s.unit}</span>
            </div>
            <span className="fact-text">{s.label}</span>
          </li>
        ))}
      </ul>
      </div>

      <div className="stage-copy">
        <h1 className="stage-heading">
          <span className="is-white">Matcha</span>
          <span>meets</span>
          <span>Protein</span>
        </h1>
        <p className="stage-sub">
          Our More Protein Iced Matcha Latte blends matcha with protein and
          glucomannan, a natural fiber that supports weight loss.
        </p>
        <img className="stage-subline wiggle" src="/brand/subline.svg" alt="" />
      </div>

      <CurvedMarquee />
    </section>
  );
}
