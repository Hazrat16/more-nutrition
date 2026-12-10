import Navbar from "./Navbar";
import PillButton from "./PillButton";
import { SHOP_URL } from "./constants";

/**
 * The hero "stage". Positions are measured from the reference at 1440px wide and
 * expressed in --u units (1u = 1px at 1440), so the layout scales with the viewport.
 * Step 1: navbar, wordmark, Buy now. Jar, stats, headline and marquee come next.
 */
export default function Stage() {
  return (
    <section className="stage" id="top">
      <Navbar />

      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG wordmark */}
      <img className="stage-logo" src="/brand/more-logo.svg" alt="More" width={901} height={304} />

      <PillButton href={SHOP_URL} className="stage-cta">Buy now</PillButton>
    </section>
  );
}
