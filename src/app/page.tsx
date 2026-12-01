import Stack from "@/components/Stack";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Navbar from "../components/NavBar";

export default function Home() {
  return (
    <div className="site-container">
      <Navbar />

      <main className="home-page">
        <Hero />

        <Projects />

        <About />

        <Stack />

        <Contact />
      </main>

      <footer className="site-footer">
        <span>© 2026 Ruj Garcia</span>
        <span>Built with Next.js & TypeScript</span>
      </footer>
    </div>
  );
}
