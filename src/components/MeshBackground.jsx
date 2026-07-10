// Animated crimson mesh-gradient backdrop — the same castle glow as
// crimson-client's MeshBackground, ported over so the front gate reads as the
// same building. Pure CSS (styles in index.css): soft radial blobs drift on
// compositor-only transforms, and prefers-reduced-motion freezes the drift.
// Purely decorative, so it's hidden from assistive tech.
export default function MeshBackground() {
  return (
    <div className="mesh-bg" aria-hidden="true">
      <span className="mesh-blob mesh-blob-1" />
      <span className="mesh-blob mesh-blob-2" />
      <span className="mesh-blob mesh-blob-3" />
      <span className="mesh-blob mesh-blob-4" />
      <div className="mesh-vignette" />
    </div>
  );
}
