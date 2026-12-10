import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

// Scope: top of the page down to where "You deserve the best" begins.
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
      </main>
    </>
  );
}
