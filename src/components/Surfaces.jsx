// The six media surfaces one instance serves. All of them are additive:
// each can be toggled on or off per instance, and none is required to begin.
const SURFACES = [
  {
    icon: "🌸",
    name: "Anime",
    body: "AniList and TMDB, natively mapped per season with graceful fallback. Skip-intro and skip-outro windows come from AniSkip, so the opening never outstays its welcome.",
  },
  {
    icon: "🎬",
    name: "Movies & shows",
    body: "Trending, catalogue, search and genre recommendations, all drawn from TMDB and served out of your own PostgreSQL. Curated by Luminas from what you adore.",
  },
  {
    icon: "📖",
    name: "Manga",
    body: "A full reading surface. Discovery and metadata run through AniList on the backend; the pages themselves resolve in each visitor's own browser, true to the doctrine.",
  },
  {
    icon: "📡",
    name: "Live TV",
    body: "Around 10,000 free-to-air channels from the public iptv-org index, refreshed twice a day. No API key, no extra database table, and direct-first playback.",
  },
  {
    icon: "💾",
    name: "Local library",
    body: "Point the backend at your own disk. It reads .nfo files, embedded tags or plain filenames, fetches a portrait from the archives, and direct-plays with full seeking.",
  },
  {
    icon: "🎵",
    name: "Music",
    body: "Import playlists from Spotify, a link or a CSV, and the castle keeps a tagged copy on a share you own, fetched by a music provider you bring. When Spotify drops a song, yours stays. It plays in the background, on the lock screen and over Bluetooth.",
  },
];

export default function Surfaces() {
  return (
    <section className="section" id="the-surfaces">
      <p className="eyebrow">The surfaces</p>
      <h2>Six wings under one roof</h2>
      <p className="section-lead">
        One instance serves anime, shows, movies, manga, live TV, music and
        your own local files, each behind the same login wall and the same
        accounts. Every wing is optional; every wing is a toggle away.
      </p>
      <div className="card-grid card-grid-3">
        {SURFACES.map((s) => (
          <article className="card" key={s.name}>
            <span className="card-icon" aria-hidden="true">
              {s.icon}
            </span>
            <h3>{s.name}</h3>
            <p>{s.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
