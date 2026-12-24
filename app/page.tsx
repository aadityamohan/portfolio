import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <nav className="cutter" aria-label="Main">
        <a href="#top" className="cutter-name">Aaditya</a>
        <a href="#work">Work</a>
        <a href="#projects">Projects</a>
        <a href="#stack">Stack</a>
        <a href="#contact">Contact</a>
      </nav>
      <main>
        <Hero />
        <Work />
        <Projects />
        <Stack />
      </main>
      <Contact />
    </>
  );
}
