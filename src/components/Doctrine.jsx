const UPSHOTS = [
  {
    title: "Bandwidth that scales kindly",
    body: "Your server's cost scales with how many titles and members you have — not how many hours people watch. Video bytes flow CDN → viewer, skipping your server almost entirely.",
  },
  {
    title: "Public repositories, safe to share",
    body: "The open-source stack contains no scrapers and ships no streaming providers at all. What we publish is the castle — not the keys.",
  },
  {
    title: "Your secrets stay yours",
    body: "The actual stream providers live in your own private repository that only you control, bundled into the client at build time.",
  },
];

export default function Doctrine() {
  return (
    <section className="section" id="the-doctrine">
      <p className="eyebrow">The doctrine</p>
      <h2>The one thing the backend does NOT do</h2>
      <p className="section-lead">
        This is the heart of the design, so read it twice:
      </p>
      <blockquote className="doctrine-quote">
        The backend does not scrape or resolve third-party streaming sites.
      </blockquote>
      <p className="section-lead">
        In older designs, a streaming server fetches every video itself —
        heavy, slow and fraught. Crimson Haven was deliberately split so the{" "}
        <strong>backend stays the brain</strong> (metadata, identity, secrets,
        orchestration) while the finding-and-fetching of streams happens in
        each visitor's <strong>own browser</strong>, helped by the companion
        extension and the edge proxy.
      </p>
      <div className="card-grid card-grid-3">
        {UPSHOTS.map((u) => (
          <article className="card" key={u.title}>
            <h3>{u.title}</h3>
            <p>{u.body}</p>
          </article>
        ))}
      </div>
      <aside className="lumi-says">
        <p className="lumi-says-label">Lumi says</p>
        <p>
          You do <strong>not</strong> need all five halls to begin. A backend, a
          database and the client are enough to log in and browse — add the
          proxy, the companion and your sources as you grow. The{" "}
          <a
            href="https://docs.crimsonhaven.to/getting-started/quick-start/"
            target="_blank"
            rel="noreferrer"
          >
            quick start
          </a>{" "}
          raises a working castle in about 30 minutes. 🦇
        </p>
      </aside>
    </section>
  );
}
