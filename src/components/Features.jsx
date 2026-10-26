// The feature grid: everything notable that lives inside a raised castle.
// Every claim traces back to crimson-backend, crimson-client or the docs.
const FEATURES = [
  {
    icon: "❤️",
    title: "The Crimson Player",
    body: "A custom, ad-free HLS and MP4 player: quality selection, subtitles, skip intro and outro, auto-next with a countdown, picture-in-picture, downloads and full keyboard shortcuts.",
  },
  {
    icon: "🔑",
    title: "Twelve words, no password",
    body: "An account can simply be an Ed25519 key derived from a 12-word phrase, entirely in the browser. The server stores a public key and verifies signatures; it never sees a secret. Classic email and password sign-in coexists for the less dramatic.",
  },
  {
    icon: "🧱",
    title: "The login wall",
    body: "The whole API is members-only by default, so strangers cannot turn your instance into a free relay. Invites arrive as shared codes, single-use tokens, or straight from a little Discord bot.",
  },
  {
    icon: "👑",
    title: "The admin wing",
    body: "Thirteen dashboard tabs cover users, invites, bridge keys, source health, metrics, cache, downloads, music, Lumi and a security ledger that remembers every denied knock at the gate for ninety days.",
  },
  {
    icon: "🗝️",
    title: "The Vault",
    body: "Favorites, named watchlists with import and export, per-episode progress synced across devices, episodes saved for offline viewing, and a Crimson Wrapped that looks back on your year.",
  },
  {
    icon: "🌹",
    title: "Lumi, in person",
    body: "An optional chatbot drawer where members ask Lumi what to watch and she answers from your own catalogue, with a button straight to the episode. Off by default, and granted member by member.",
  },
  {
    icon: "📅",
    title: "Never miss a night",
    body: "A weekly airing calendar from AniList. Members follow a title with one bell and, if you switch it on, get an email when a new episode of it airs.",
  },
  {
    icon: "🕯️",
    title: "Signed and sealed",
    body: "Every proxy link is HMAC-signed, secrets never reach a browser, SSRF guards watch every upstream, and passwords take 600,000 PBKDF2 iterations to even begin arguing with.",
  },
  {
    icon: "🏗️",
    title: "Scales like a castle",
    body: "The API is stateless, so replicas multiply behind a load balancer. The Swarm stack ships rolling updates with auto-rollback, Patroni-managed Postgres failover and encrypted pgBackRest backups.",
  },
  {
    icon: "📱",
    title: "Feels like an app",
    body: "Installable as a PWA or as the native desktop and Android app, with Discord Rich Presence, a changelog drawn from GitHub Releases, a welcome tour for newcomers and themes down to a suspiciously cute light mode.",
  },
  {
    icon: "🦇",
    title: "Haunted, lovingly",
    body: "Every response carries an X-Lumi header with a rotating quip, the console talks back to anyone who opens the crypt door, and the old Konami code still opens a secret shrine.",
  },
  {
    icon: "🌒",
    title: "The Nightshade wing",
    body: "For the truly cautious, the docs sketch an absolute-privacy blueprint: Tor-only administration, disposable nodes, and a castle that leaves no footprints in the snow. Purely theoretical, Lumi insists.",
  },
];

export default function Features() {
  return (
    <section className="section" id="inside-the-castle">
      <p className="eyebrow">Inside the castle</p>
      <h2>Far more than a pretty gate</h2>
      <p className="section-lead">
        The doctrine keeps the architecture honest; these are the comforts that
        make an instance feel lived-in. All of it ships in the public
        repositories, ready the moment your castle stands.
      </p>
      <div className="card-grid card-grid-3">
        {FEATURES.map((f) => (
          <article className="card" key={f.title}>
            <span className="card-icon" aria-hidden="true">
              {f.icon}
            </span>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
