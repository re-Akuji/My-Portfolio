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
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <div className="site-container">
      <header className="site-header">
        <Link href="" className="logo">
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

        <Skills />

        <Projects />

        <About />

        <Contact />
      </main>

      <footer className="site-footer">
        <span>© 2026 Ruj Garcia</span>
        <span>Built with Next.js & TypeScript</span>
      </footer>
    </div>
  );
}
