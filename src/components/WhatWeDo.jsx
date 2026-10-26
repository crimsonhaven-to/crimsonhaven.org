const PILLARS = [
  {
    title: "A sanctuary, not a service",
    body: "We host nothing and run nothing for you. Crimson Haven is software you raise on your own server: your members, your catalogue, your rules. Every instance is its own castle.",
    icon: "🏰",
  },
  {
    title: "Small pieces, honestly split",
    body: "One backend for identity and metadata, one client your visitors see, one edge proxy, one tiny companion extension and one native app. None of them is enormous, and three are enough to begin.",
    icon: "🦇",
  },
  {
    title: "Open source, heart-first",
    body: "Everything public ships under MIT. Take it, fork it, remix it, build something lovely with it; we only ask (as a kindness, not a clause) for a little link back home.",
    icon: "🩸",
  },
];

export default function WhatWeDo() {
  return (
    <section className="section" id="what-we-do">
      <p className="eyebrow">What we do</p>
      <h2>In one breath</h2>
      <p className="section-lead">
        Crimson Haven is a <strong>self-hostable streaming sanctuary</strong>.
        You run it on your own server; your members log in behind a
        members-only wall and browse a beautiful catalogue of titles with rich
        metadata, accounts, favorites and watch-progress sync. Movies, series,
        anime, manga, live TV, music and your own local library, all under one
        roof, in the browser or in the desktop and Android app.
      </p>
      <div className="card-grid card-grid-3">
        {PILLARS.map((p) => (
          <article className="card" key={p.title}>
            <span className="card-icon" aria-hidden="true">
              {p.icon}
            </span>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
