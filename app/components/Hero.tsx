import { ArrowRight } from "lucide-react";
import Jar from "./Jar";
import Reveal from "./Reveal";
import { Badge, SketchArrow, Underline } from "./Decorations";
import { SHOP_URL, STATS } from "./constants";

/*
 * Layout
 *  - mobile / tablet (< lg): one column, DOM order = headline, jar, stats, copy.
 *  - desktop (lg+): 3 columns x 2 rows
 *      [ headline ] [      ] [       ]
 *      [ copy+CTA ] [ jar  ] [ stats ]
 *    The jar and stats span both rows.
 *
 * Entrance order: headline lines -> jar -> stats -> copy -> badge.
 */
const BIG_LINE = "block text-[clamp(4rem,19vw,7.5rem)] lg:text-[clamp(5rem,8.5vw,8.5rem)]";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_55%,#ff2a1f_0%,var(--color-brand)_45%,var(--color-brand-dark)_100%)] text-cream"
    >
      <div className="mx-auto grid min-h-svh max-w-7xl grid-cols-1 items-center justify-items-center gap-6 px-5 pb-12 pt-28 md:px-8 md:pt-32 lg:grid-cols-[1fr_minmax(0,420px)_1fr] lg:grid-rows-[auto_auto] lg:gap-x-10 lg:gap-y-6 lg:pb-16">
        {/* Headline */}
        <h1 className="text-center font-display uppercase leading-[0.85] lg:col-start-1 lg:row-start-1 lg:self-end lg:justify-self-start lg:text-left">
          <Reveal as="span" className={BIG_LINE}>
            Matcha
          </Reveal>
          <Reveal
            as="span"
            delay={0.1}
            className="block font-hand text-[clamp(2.5rem,11vw,4.5rem)] normal-case leading-none text-blush lg:text-[clamp(3rem,5vw,5rem)]"
          >
            meets
          </Reveal>
          <Reveal as="span" delay={0.2} className={BIG_LINE}>
            <span className="relative inline-block">
              Protein
              <Underline className="absolute -bottom-[0.12em] left-0 h-[0.18em] w-full text-leaf" />
            </span>
          </Reveal>
        </h1>

        {/* 3D jar */}
        <Reveal
          delay={0.3}
          className="relative h-[52svh] max-h-[480px] min-h-[340px] w-full max-w-sm md:h-[58svh] md:max-w-md lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[78svh] lg:max-h-[760px] lg:max-w-none"
        >
          <Jar />
          <Reveal variant="pop" delay={1} className="absolute right-0 top-[6%] w-24 md:w-28 lg:-right-4 lg:w-32">
            <Badge />
          </Reveal>
          <SketchArrow label="Spin me!" className="absolute bottom-[14%] left-0 hidden md:flex lg:-left-8" />
        </Reveal>

        {/* Stats */}
        <ul className="grid w-full max-w-xl grid-cols-3 gap-3 md:gap-4 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:flex lg:max-w-none lg:flex-col lg:gap-8 lg:justify-self-end">
          {STATS.map((s, i) => (
            <Reveal
              as="li"
              key={s.label}
              delay={0.5 + i * 0.12}
              className="rounded-2xl bg-brand-deep/30 px-2 py-4 text-center ring-1 ring-cream/15 md:py-5 lg:bg-transparent lg:p-0 lg:text-right lg:ring-0"
            >
              <p className="font-display leading-none">
                <span className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl">{s.value}</span>
                <span className="ml-0.5 text-2xl md:text-3xl lg:text-4xl">{s.unit}</span>
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-blush md:text-sm">
                {s.label}
              </p>
            </Reveal>
          ))}
        </ul>

        {/* Copy + CTA */}
        <Reveal
          delay={0.7}
          className="flex max-w-md flex-col items-center gap-6 text-center lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start lg:justify-self-start lg:text-left"
        >
          <p className="text-base leading-relaxed text-cream/90 md:text-lg">
            The More Protein Iced Matcha Latte pairs real matcha with protein and
            glucomannan, a natural fibre that helps you stay full for longer.
          </p>
          <a
            href={SHOP_URL}
            className="group inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 font-bold text-brand shadow-lg shadow-brand-deep/30 transition hover:bg-white"
          >
            Buy now
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
