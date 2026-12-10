"use client";

import { useEffect, useRef } from "react";

const PHRASE = "It´s a Match(a) · ";
const REPEAT = 6; // enough copies to cover the whole curve plus one phrase of travel
const SCROLL_FACTOR = 0.8; // px the text travels along the curve per px scrolled

// Centre line of the band, in the 1440 x 442 drawing (reference measurements at 1440px wide).
const CURVE = "M -120 410 C 400 0, 1250 0, 1560 290"; // peak near x 900, like the reference

/** Arched band whose text slides along the curve as the page scrolls. */
export default function CurvedMarquee() {
  const textPath = useRef<SVGTextPathElement>(null);
  const text = useRef<SVGTextElement>(null);

  useEffect(() => {
    const tp = textPath.current;
    const t = text.current;
    if (!tp || !t) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // One phrase's length: shifting by a multiple of this loops seamlessly.
    const loop = t.getComputedTextLength() / REPEAT;
    let raf = 0;
    const update = () => {
      raf = 0;
      const offset = (window.scrollY * SCROLL_FACTOR) % loop;
      tp.setAttribute("startOffset", String(-offset));
    };
    // Only moves while scrolling; batched to one update per frame.
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="stage-marquee">
      <h2 className="sr-only">It´s a Match(a)</h2>
      <svg viewBox="0 0 1440 442" preserveAspectRatio="none" aria-hidden="true" overflow="visible">
        <defs>
          <path id="marquee-curve" d={CURVE} />
        </defs>
        {/* Pale section under the arch */}
        <path d={`${CURVE} L 1560 442 L -120 442 Z`} fill="var(--color-pale)" />
        {/* The band */}
        <use href="#marquee-curve" fill="none" stroke="var(--color-band)" strokeWidth="165" />
        <text ref={text} className="marquee-text" dominantBaseline="central">
          <textPath ref={textPath} href="#marquee-curve">
            {PHRASE.repeat(REPEAT)}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
