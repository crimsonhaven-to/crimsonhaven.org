export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-title">Crimson Haven</p>
          <p className="footer-note">
            "Thank you for visiting the front gate. May your streams be swift
            and your servers cold. ( ^ . ^ )" · Lumi
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <a href="/about/">About us · the court</a>
          <a href="https://gitlab.ramon.moe/crimsonhaven-to" target="_blank" rel="noreferrer">
            GitHub · crimsonhaven-to
          </a>
          <a href="https://docs.crimsonhaven.org" target="_blank" rel="noreferrer">
            The Royal Archives (docs)
          </a>
          <a
            href="https://gitlab.ramon.moe/crimsonhaven-to/crimsonhaven.org"
            target="_blank"
            rel="noreferrer"
          >
            Source of this page
          </a>
        </nav>
      </div>
      <p className="footer-legal">
        © {new Date().getFullYear()} Crimson Haven (crimsonhaven-to) · Released
        under the MIT License · Built with 🩸 by the curators
      </p>
    </footer>
  );
}
