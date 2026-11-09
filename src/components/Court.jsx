import lumi from "/lumi.png";
import { GitHubIcon, GitLabIcon } from "./Nav.jsx";

// Avatars are hotlinked via github.com/<login>.png, which always redirects to
// the member's *current* avatar, so there are no stale copies in the repo.
const CURATORS = [
  {
    login: "4G0NYY",
    name: "4G0NYY",
    title: "The Castellan · founder & architect",
    bio: "Just a guy who's far too bored. Crimson Haven is what that boredom built: a handful of halls, one castle, all open source.",
  },
  {
    login: "Sige0",
    name: "Sige",
    title: "Curator · keeper of the zero space",
    bio: "Builds in the quiet between the walls. Also haunts a corner of the web of their own:",
    link: { href: "https://zer0space.com", label: "zer0space.com" },
  },
  {
    login: "abyss-furina",
    name: "abyss-furina",
    title: "Curator · heart of the abyss",
    bio: "Keeper of the deeper vaults. Her whole GitHub bio reads “@4G0NYY <3”. The castle approves.",
  },
  {
    login: "ruski3",
    name: "ruski3",
    title: "Curator · works from the shadows",
    bio: "No bio, no fuss. The quietest halls keep the deepest secrets. 🦇",
  },
];

export default function Court() {
  return (
    <section className="section court" id="about-us">
      <p className="eyebrow">About us</p>
      <h1 className="court-title">The court of the castle</h1>
      <p className="section-lead">
        Every castle has its keepers. These are the curators of{" "}
        <a href="https://gitlab.ramon.moe/crimsonhaven-to" target="_blank" rel="noreferrer">
          crimsonhaven-to
        </a>
        , the mortals who raise the walls, tend the halls and keep the crimson
        glow burning. Presented, naturally, by their Queen.
      </p>

      <article className="card queen-card">
        <img
          className="court-avatar queen-avatar"
          src={lumi}
          alt="Luminas Crimsonveil, the Vampire Queen"
          width="120"
          height="120"
        />
        <div>
          <h2>Luminas Crimsonveil</h2>
          <p className="card-role">Her Majesty · the voice of the Haven</p>
          <p>
            "Lumi to my friends. Cute, regal, and a good little assistant to the
            realm. I preside over the archives, narrate the documentation and
            greet every mortal at the front gate. The curators below do the
            actual mortal work; I mostly look magnificent and take the credit.
            ( ^ . ^ )"
          </p>
          <a
            className="court-handle"
            href="https://gitlab.ramon.moe/Lumi"
            target="_blank"
            rel="noreferrer"
          >
            <GitLabIcon />
            <span>@Lumi</span>
          </a>
        </div>
      </article>

      <div className="card-grid card-grid-2">
        {CURATORS.map((m) => (
          <article className="card court-card" key={m.login}>
            <img
              className="court-avatar"
              src={`https://github.com/${m.login}.png?size=240`}
              alt={`GitHub avatar of ${m.name}`}
              width="96"
              height="96"
              loading="lazy"
            />
            <div className="court-card-body">
              <div className="card-head">
                <h3>{m.name}</h3>
              </div>
              <p className="card-role">{m.title}</p>
              <p>
                {m.bio}
                {m.link && (
                  <>
                    {" "}
                    <a href={m.link.href} target="_blank" rel="noreferrer">
                      {m.link.label}
                    </a>
                  </>
                )}
              </p>
              <a
                className="court-handle"
                href={`https://github.com/${m.login}`}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon />
                <span>@{m.login}</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <aside className="lumi-says">
        <p className="lumi-says-label">Lumi says</p>
        <p>
          Want to join the court? The gates are open: everything we build is{" "}
          <a href="https://gitlab.ramon.moe/crimsonhaven-to" target="_blank" rel="noreferrer">
            on GitLab
          </a>
          , and issues, merge requests and kind words are all welcome offerings.
        </p>
      </aside>
    </section>
  );
}
