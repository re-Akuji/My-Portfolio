import Link from "next/link";
import Skills from "@/components/Skills";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";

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
      <header className="site-header">
        <Link href="#hero" className="logo">
          akuji<span>.</span>
        </Link>

        <nav aria-label="Main Navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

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
