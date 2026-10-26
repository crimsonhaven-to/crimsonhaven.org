const ORG = "https://gitlab.ramon.moe/crimsonhaven-to";

const HALLS = [
  {
    name: "crimson-backend",
    role: "The brain",
    body: "Metadata, accounts, the login wall, grants and orchestration across 178 API operations. It knows everything, and it deliberately scrapes nothing.",
    stack: "Python · FastAPI · PostgreSQL",
    href: `${ORG}/crimson-backend`,
  },
  {
    name: "crimson-client",
    role: "The face",
    body: "The React single-page app your visitors actually see and click (search, catalogue, the Crimson Player) and the host for the in-browser sources engine.",
    stack: "React 19 · Vite · Tailwind CSS 4",
    href: `${ORG}/crimson-client`,
  },
  {
    name: "crimson-native",
    role: "The keep you carry",
    body: "The client as a desktop app for Windows and Linux, and an Android app. Downloads become real files that never get evicted, and it plays the companion's part itself, so no extension is needed. Members download it from their own instance.",
    stack: "Electron · Capacitor",
    href: `${ORG}/crimson-native`,
  },
  {
    name: "crimson-proxy",
    role: "The edge",
    body: "A signed, HLS-aware CORS relay on free edge hosting that carries heavy video bytes so your own server never has to.",
    stack: "TypeScript · Nitro · Netlify / Cloudflare",
    href: `${ORG}/crimson-proxy`,
  },
  {
    name: "crimson-extension",
    role: "The familiar",
    body: "A tiny browser companion that unlocks the smoothest, most direct playback. One button, no build step, and it holds no secrets.",
    stack: "Plain JavaScript · Chromium MV3",
    href: `${ORG}/crimson-extension`,
  },
  {
    name: "your sources",
    role: "The secret",
    body: "Your own private repository of stream providers, the only piece that knows how to find streams. The public stack deliberately ships none.",
    stack: "TypeScript · private & yours",
    href: "https://docs.crimsonhaven.org/self-hosting/sources/",
    private: true,
  },
  {
    name: "crimson-docs",
    role: "The Royal Archives",
    body: "Every hall of the castle, explained by Lumi herself, from a 30-minute quick start to production Swarm clusters and the Nightshade privacy wing.",
    stack: "Astro · Starlight",
    href: `${ORG}/crimson-docs`,
  },
];

export default function Halls() {
  return (
    <section className="section" id="the-halls">
      <p className="eyebrow">What we build</p>
      <h2>The halls of the castle</h2>
      <p className="section-lead">
        Crimson Haven is split across small repositories under{" "}
        <a href={ORG} target="_blank" rel="noreferrer">
          crimsonhaven-to
        </a>
        . Five public ones make up the stack. Your sources are private and
        yours, as are the optional backend overlay and music provider. The
        Archives document them all.
      </p>
      <div className="card-grid card-grid-3">
        {HALLS.map((h) => (
          <a
            className="card card-link"
            key={h.name}
            href={h.href}
            target="_blank"
            rel="noreferrer"
          >
            <div className="card-head">
              <h3>
                <code>{h.name}</code>
              </h3>
              <span className={`pill${h.private ? " pill-private" : ""}`}>
                {h.private ? "private" : "public"}
              </span>
            </div>
            <p className="card-role">{h.role}</p>
            <p>{h.body}</p>
            <p className="card-stack">{h.stack}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
