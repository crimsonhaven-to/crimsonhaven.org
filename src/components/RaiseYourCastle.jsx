// The self-hosting pitch: what the quick start actually needs, and how far
// the deployment ladder climbs once a community outgrows one machine.
const NEEDS = [
  {
    lead: "One small server.",
    body: "A €5-per-month VPS with 1 or 2 GB of RAM is genuinely plenty, because video bytes do not flow through it. A spare PC or NAS works just as well.",
  },
  {
    lead: "One free secret.",
    body: "A TMDB API key is the only credential the quick start requires. Everything else, from the proxy secret to invite codes, is yours to mint.",
  },
  {
    lead: "One compose file.",
    body: "Docker Compose raises the backend, the database and the client together. The schema migrates itself on boot; you only need an empty database.",
  },
];

const LADDER = [
  "Single host",
  "Swarm cluster",
  "CI/CD pipeline",
  "Nightshade",
];

export default function RaiseYourCastle() {
  return (
    <section className="section" id="raise-your-castle">
      <p className="eyebrow">Raise your own</p>
      <h2>A castle in thirty minutes</h2>
      <p className="section-lead">
        The Royal Archives walk you from an empty server to a working
        sanctuary in about half an hour, and Lumi narrates every step. No deep
        wizardry required: if you can copy, paste and edit a text file, you can
        raise a Haven.
      </p>
      <ol className="journey">
        {NEEDS.map((n) => (
          <li key={n.lead}>
            <strong>{n.lead}</strong> {n.body}
          </li>
        ))}
      </ol>

      <h3 className="subheading">Then grow at your own pace</h3>
      <p className="section-lead">
        Every rung of the ladder is documented, from a single Compose file to a
        self-healing Swarm cluster with zero-downtime rollouts, HA Postgres and
        encrypted off-site backups. The last rung is a privacy blueprint for
        castles that prefer not to exist on paper at all.
      </p>
      <div className="ladder" role="list" aria-label="Deployment options, simplest first">
        {LADDER.map((step, i) => (
          <span className="ladder-item" role="listitem" key={step}>
            <span className="ladder-step">{step}</span>
            {i < LADDER.length - 1 && (
              <span className="ladder-arrow" aria-hidden="true">
                →
              </span>
            )}
          </span>
        ))}
      </div>

      <div className="hero-actions castle-actions">
        <a
          className="btn btn-primary"
          href="https://docs.crimsonhaven.org/getting-started/quick-start/"
          target="_blank"
          rel="noreferrer"
        >
          Start the 30-minute quick start
        </a>
        <a
          className="btn btn-ghost"
          href="https://docs.crimsonhaven.org/deployment/single-host/"
          target="_blank"
          rel="noreferrer"
        >
          Browse the deployment guides →
        </a>
      </div>
    </section>
  );
}
