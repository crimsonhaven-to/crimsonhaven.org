// The technical showpiece: the journey of one play, then the New System's
// four execution environments (E0 to E3) and the five walls of the browser.
// All of it is lifted from the architecture docs and New_System.md.
const JOURNEY = [
  {
    lead: "The client asks the brain for metadata.",
    body: "Titles, seasons and artwork come from TMDB and AniList, mapped per season and served from your own PostgreSQL.",
  },
  {
    lead: "The backend answers with the sources it owns.",
    body: "The /watch endpoint streams one JSON line per source as each resolves, so the fastest stream plays first. On a fresh install that list is honest and short.",
  },
  {
    lead: "An engine wakes in the visitor's own browser.",
    body: "At the same time, the in-browser sources engine resolves your private providers, asking the backend for tiny login-gated grants whenever a secret is involved.",
  },
  {
    lead: "Both feeds merge into one list.",
    body: "The engine emits the exact same line shape as the backend, so a locally resolved stream is indistinguishable from a backend one. The player needs no changes.",
  },
  {
    lead: "Video bytes flow CDN → viewer.",
    body: "Your server orchestrates and authenticates, then steps out of the byte path. Its egress collapses to roughly zero video plus a whisper of signing per play.",
  },
];

const ENVIRONMENTS = [
  {
    badge: "E0",
    name: "The backend",
    body: "The floor. It serves operator-owned sources, holds every secret, and guarantees that nothing you love ever stops working.",
  },
  {
    badge: "E1",
    name: "The browser",
    body: "A real browser fingerprint on a real residential connection, held back only by CORS and the headers a page may never set.",
  },
  {
    badge: "E2",
    name: "The edge",
    body: "A signed, HLS-aware relay on free Netlify and Cloudflare tiers. It injects gated headers and rewrites playlists, and it cannot be abused as an open proxy.",
  },
  {
    badge: "E3",
    name: "The companion",
    body: "The extension, or the native app, which plays the same part: a real browser, a residential IP, header rewriting and CORS bypass at once. Streams flow CDN → viewer with nothing in between.",
  },
];

const WALLS = [
  "CORS",
  "forbidden headers",
  "TLS fingerprints",
  "IP-bound tokens",
  "server-held secrets",
];

export default function NewSystem() {
  return (
    <section className="section" id="under-the-hood">
      <p className="eyebrow">Under the hood</p>
      <h2>The journey of one play</h2>
      <p className="section-lead">
        Press play on any title and five things happen in about a second. This
        is the whole architecture in one breath:
      </p>
      <ol className="journey">
        {JOURNEY.map((step) => (
          <li key={step.lead}>
            <strong>{step.lead}</strong> {step.body}
          </li>
        ))}
      </ol>

      <h3 className="subheading">Four places a stream can be born</h3>
      <p className="section-lead">
        A browser is a hostile place to fetch gated streams from. Five walls
        stand in the way:
      </p>
      <ul className="walls" aria-label="The five walls">
        {WALLS.map((w) => (
          <li className="wall-chip" key={w}>
            {w}
          </li>
        ))}
      </ul>
      <p className="section-lead">
        The trick is that two of those walls invert inside a real browser: a
        visitor's browser passes fingerprint checks natively, and tokens minted
        on their connection are valid for their connection. So every source
        declares what it needs, and the system routes it to the cheapest
        environment that can still run it.
      </p>
      <div className="card-grid card-grid-4">
        {ENVIRONMENTS.map((env) => (
          <article className="card" key={env.badge}>
            <span className="env-badge">{env.badge}</span>
            <h3>{env.name}</h3>
            <p>{env.body}</p>
          </article>
        ))}
      </div>
      <blockquote className="doctrine-quote routing-rule">
        For each source, pick the leftmost environment in [E3, E2, E1, E0]
        whose capabilities meet its needs, always keeping E0 as the floor.
      </blockquote>
    </section>
  );
}
