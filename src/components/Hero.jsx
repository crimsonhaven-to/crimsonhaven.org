import lumiHero from "../assets/lumi-hero.png";
import { GitLabIcon } from "./Nav.jsx";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">The front gate of the castle</p>
        <h1 className="hero-title">Crimson Haven</h1>
        <p className="hero-tagline">Self-host your own streaming sanctuary.</p>
        <p className="hero-lumi">
          "Welcome, mortal. I am <strong>Luminas Crimsonveil</strong>, Lumi to
          my friends, and this is the home of everything we build. A handful
          of small projects, one castle, all open source. Come in; I'll show
          you around personally. ( ^ . ^ )"
        </p>
        <div className="hero-actions">
          <a
            className="btn btn-primary"
            href="https://gitlab.ramon.moe/crimsonhaven-to"
            target="_blank"
            rel="noreferrer"
          >
            <GitLabIcon />
            Explore on GitLab
          </a>
          <a
            className="btn btn-ghost"
            href="https://docs.crimsonhaven.org"
            target="_blank"
            rel="noreferrer"
          >
            Read the Royal Archives →
          </a>
        </div>
      </div>
      <div className="hero-art">
        <img
          src={lumiHero}
          alt="Luminas Crimsonveil, the Vampire Queen, holding a crimson rose"
          loading="eager"
        />
      </div>
    </section>
  );
}
