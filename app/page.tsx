import Navbar from "./components/Navbar";
import Jar from "./components/Jar";

// Step 2 checkpoint: navbar + jar only. Hero and Marquee come next.
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative grid min-h-svh place-items-center bg-brand pt-24">
          <div className="h-[70svh] w-full max-w-md">
            <Jar />
          </div>
        </section>
        <div className="h-[100svh]" />
      </main>
    </>
  );
}
