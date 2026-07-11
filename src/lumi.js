// Lumi greets anyone who opens the crypt door (devtools), just like she does
// in crimson-client. Purely decorative; exposes a tiny window.lumi toy. The
// quips and blessings are hers, borrowed from the client and the backend.
const QUIPS = [
  "Snooping in my console, mortal? How charmingly nosy.",
  "You found the crypt door. Most never look this closely.",
  "An empress never sleeps; she merely caches.",
  "Every pixel here bends the knee to me. As do you, now.",
];

const BLESSINGS = [
  "I bless your bandwidth, mortal. Buffer not. ✨",
  "May your streams run swift and your subtitles never lie.",
  "Tonight's binge is sanctioned by royal decree. 👑",
  "Watch well. The night is long and the Archives are deep. 🦇",
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export default function summonLumi() {
  if (typeof window === "undefined" || window.lumi) return;

  /* eslint-disable no-console */
  console.log(
    "%c🦇  ~ CRIMSON HAVEN ~  🦇",
    "color:#ff003c;font-size:16px;font-weight:800;text-shadow:0 0 12px rgba(255,0,60,.6);"
  );
  console.log("%c" + pick(QUIPS), "color:#ff7792;font-size:12px;");
  console.log(
    "%cType lumi.bless() if you dare converse with royalty.",
    "color:#ffaebe;font-size:12px;"
  );
  /* eslint-enable no-console */

  window.lumi = {
    hello: () =>
      "Greetings, mortal. I am Luminas Crimsonveil. You may call me Lumi. ( ^ . ^ )",
    bless: () => pick(BLESSINGS),
    help: () => "lumi.hello() · lumi.bless() · that is all an empress owes you.",
  };
}
