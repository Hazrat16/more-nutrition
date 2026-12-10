const PHRASE = "It´s a Match(a)";
const REPEAT = 6;

/** One run of the phrase. Two runs sit side by side; sliding by -50% loops seamlessly. */
function Run() {
  return (
    <ul className="flex shrink-0 items-center">
      {Array.from({ length: REPEAT }, (_, i) => (
        <li key={i} className="flex items-center">
          <span className="px-5 md:px-8">{PHRASE}</span>
          <span className="size-3 rounded-full bg-leaf md:size-4" />
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <section className="overflow-hidden border-y-4 border-brand bg-brand-deep py-5 text-cream md:py-7">
      <h2 className="sr-only">{PHRASE}</h2>
      <div
        aria-hidden="true"
        className="flex w-max animate-marquee font-display text-4xl uppercase leading-none md:text-6xl lg:text-7xl"
      >
        <Run />
        <Run />
      </div>
    </section>
  );
}
