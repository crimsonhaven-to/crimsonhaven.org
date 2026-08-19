import lumiPeace from "../assets/lumi-peace.png";
import { GitHubIcon } from "./Nav.jsx";

export default function OpenSource() {
  return (
    <section className="section" id="open-source">
      <div className="open-source">
        <div className="open-source-copy">
          <p className="eyebrow">Open source</p>
          <h2>Take it, fork it, build something lovely</h2>
          <p className="section-lead">
            Everything public is released under the <strong>MIT License</strong>.
            A tiny request from Lumi, heart-to-heart: the license only asks that
            you keep the copyright notice, but she'd <em>so</em> appreciate a
            little link back home to{" "}
            <a
              href="https://gitlab.ramon.moe/crimsonhaven-to"
              target="_blank"
              rel="noreferrer"
            >
              crimsonhaven-to
            </a>{" "}
            in anything you build on top. Not a legal demand, just a kindness
            between mortals and curators.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href="https://gitlab.ramon.moe/crimsonhaven-to"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon />
              Visit the organisation
            </a>
            <a
              className="btn btn-ghost"
              href="https://docs.crimsonhaven.org/getting-started/quick-start/"
              target="_blank"
              rel="noreferrer"
            >
              Raise your own castle →
            </a>
          </div>
        </div>
        <img
          className="open-source-art"
          src={lumiPeace}
          alt="Lumi flashing a peace sign"
          loading="lazy"
        />
      </div>
    </section>
  );
}
