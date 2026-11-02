import Link from "next/link";
import Skills from "@/components/Skills";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Navbar from "../components/NavBar";

type NavigationItem = {
  label: string;
  href: string;
};

const navigation: NavigationItem[] = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <div className="site-container">
      <Navbar />

      <main>
        <Hero />

        <Projects />

        <About />

        <Skills />

        <Contact />
      </main>

      <footer className="site-footer">
        <span>© 2026 Ruj Garcia</span>
        <span>Built with Next.js & TypeScript</span>
      </footer>
    </div>
  );
}
