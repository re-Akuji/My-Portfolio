import Icon from "@/components/Icon";
import StackDiagram from "./StackDiagram";

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="role"><Icon name="terminal" /> Full-Stack Web Developer</p>
        <h1 id="hero-title">Ruj Michael<br />Garcia<span>.</span></h1>
        <p className="hero-description">
          I build web applications with React, Node.js, and Laravel, from the user interface to the API and database.
        </p>
        <div className="actions">
          <a href="#projects" className="button primary">View projects <Icon name="down" /></a>
          <a href="https://github.com/re-Akuji" target="_blank" rel="noopener noreferrer" className="button">
            <Icon name="github" /> GitHub
          </a>
        </div>
      </div>
      <StackDiagram />
    </section>
  );
}
