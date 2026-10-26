// A condensed version of the docs' "Q&A: Lumi answers" page, in her voice.
// Native <details> elements, so no state and no JS beyond React rendering.
const QA = [
  {
    q: "Does the backend actually stream anything?",
    a: "Almost nothing. By default it serves metadata, accounts and orchestration, plus whatever you personally own: a local library, a cache, a Jellyfin. Third-party bytes flow CDN to viewer and skip it entirely.",
  },
  {
    q: "Is this legal?",
    a: "The software is plumbing; the water is yours to account for. The public repositories host no content and ship no scrapers or providers at all. What you connect to your instance, and whether that is lawful in your realm, is your responsibility.",
  },
  {
    q: "Do my visitors have to install the extension?",
    a: "No. The companion is a pure upgrade, and the native app has it built in. Without either, playback falls back to the edge proxy, and beneath that the backend floor guarantees that everything you own keeps working.",
  },
  {
    q: "Is there an app?",
    a: "Yes. The native app wraps the same client for Windows, Linux and Android, keeps downloads as real files and needs no extension. It connects to any Crimson backend, and members download it from their instance once signed in.",
  },
  {
    q: "Can I start with just the backend and the client?",
    a: "Yes. Backend, database and client give you full metadata, search, accounts, favorites and the catalogue. Add your sources for playback, then the proxy and the companion as you grow.",
  },
  {
    q: "What must I back up?",
    a: "PostgreSQL, and only PostgreSQL. It holds accounts and watch progress, which cannot be re-derived. Everything else in the castle is rebuildable from the repositories.",
  },
  {
    q: "What does it all cost?",
    a: "A small VPS, roughly €5 a month, plus a free TMDB key. The edge proxy runs on the free tiers of Netlify and Cloudflare, and the extension is just a browser extension. Music costs disk, and the optional Lumi chatbot is the one thing billed per message. Empresses appreciate a bargain.",
  },
];

export default function Faq() {
  return (
    <section className="section" id="faq">
      <p className="eyebrow">Questions & answers</p>
      <h2>Lumi answers</h2>
      <p className="section-lead">
        The most common questions mortals bring to the gate, answered plainly.
        The full Q&A lives in{" "}
        <a href="https://docs.crimsonhaven.org/help/faq/" target="_blank" rel="noreferrer">
          the Royal Archives
        </a>
        .
      </p>
      <div className="faq-list">
        {QA.map((item) => (
          <details className="faq-item" key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
