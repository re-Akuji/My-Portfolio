import Stack from "@/components/Stack";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Navbar from "@/components/NavBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Stack />
        <Contact />
      </main>
    </>
  );
}
