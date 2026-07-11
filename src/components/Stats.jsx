// A slim brag strip right under the hero. Every number is real and lives in
// the repos: openapi.json (operations), iptv-org index size, the docs'
// quick-start claim, and the CDN-to-viewer byte path.
const STATS = [
  { value: "124", label: "API operations in the brain" },
  { value: "6", label: "media surfaces under one roof" },
  { value: "10,000+", label: "free-to-air live channels" },
  { value: "30 min", label: "from zero to a working castle" },
  { value: "≈0", label: "video bytes through your server" },
  { value: "100%", label: "open source, MIT licensed" },
];

export default function Stats() {
  return (
    <section className="stats-section" aria-label="Crimson Haven by the numbers">
      <dl className="stats">
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <dt className="stat-label">{s.label}</dt>
            <dd className="stat-value">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
