import NavBar from "@/components/NavBar";
import Hero from "@/components/home/Hero";
import Projects from "@/components/projects/Projects";
import About from "@/components/home/About";
import Stack from "@/components/home/Stack";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <NavBar />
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
