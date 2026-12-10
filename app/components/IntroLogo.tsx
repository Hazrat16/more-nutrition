"use client";

/* eslint-disable @next/next/no-img-element -- static SVG wordmark */
import { useLayoutEffect, useRef, useState } from "react";
import { useAnimate } from "framer-motion";

/**
 * Page-load intro, as on the reference:
 *  1. a full-screen red cover hides the page;
 *  2. the "More" wordmark rises into view in the middle of the screen;
 *  3. it travels up to its place in the hero while the cover fades away.
 * Skipped for users who prefer reduced motion.
 */
export default function IntroLogo() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const cover = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    const wrap = scope.current;
    const img = wrap?.querySelector("img");
    if (!wrap || !img || !cover.current) return;

    // Reduced motion: CSS hides the cover and shows the logo in place; nothing to animate.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    window.scrollTo(0, 0);
    document.documentElement.style.overflow = "hidden"; // no scrolling during the intro

    // Distance from the logo's final spot to the middle of the screen.
    const r = wrap.getBoundingClientRect();
    const dy = window.innerHeight / 2 - (r.top + r.height / 2);

    let cancelled = false;
    (async () => {
      await animate(img, { y: dy, scale: 1.12, clipPath: "inset(100% 0% 0% 0%)" }, { duration: 0 });
      await animate(img, { clipPath: "inset(0% 0% 0% 0%)" }, { duration: 0.8, ease: [0.65, 0, 0.35, 1] });
      await new Promise((r) => setTimeout(r, 250));
      if (cancelled) return;
      animate(cover.current!, { opacity: 0 }, { duration: 0.7, delay: 0.25, ease: "easeOut" });
      await animate(img, { y: 0, scale: 1 }, { duration: 1, ease: [0.76, 0, 0.24, 1] });
      if (cancelled) return;
      document.documentElement.style.overflow = "";
      setDone(true);
    })();

    return () => {
      cancelled = true;
      document.documentElement.style.overflow = "";
    };
  }, [animate, scope]);

  return (
    <>
      {!done && <div ref={cover} className="intro-cover" aria-hidden="true" />}
      <div ref={scope} className={`stage-logo ${done ? "" : "is-intro"}`}>
        <img src="/brand/more-logo.svg" alt="More" width={901} height={304} />
      </div>
    </>
  );
}
