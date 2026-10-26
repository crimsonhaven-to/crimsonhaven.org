# crimsonhaven.org 🏰🩸

**The Front Gate of the castle**: the public face of Crimson Haven, presented
by Lumi herself. What we do, what we build, the one thing the backend
deliberately does *not* do, plus the six media surfaces, the halls (native app
included), the journey of one play, the E0 to E3 ladder, the 30-minute quick
start and Lumi's Q&A. Open the devtools console for a small surprise. 🦇

Live at **[crimsonhaven.org](https://crimsonhaven.org)** · Docs at
**[docs.crimsonhaven.org](https://docs.crimsonhaven.org)** · Everything else at
**[`crimsonhaven-to`](https://gitlab.ramon.moe/crimsonhaven-to)**.

## The stack

React 19 + Vite, plain CSS (the crimson scale lifted verbatim from
`crimson-client`, mesh background and all). No frameworks beyond React, no
runtime dependencies beyond `react` / `react-dom`.

```bash
npm install     # summon the dependencies
npm run dev     # open the gate locally (http://localhost:5173)
npm run build   # raise the production build into dist/
```

## Deployment

Every push to `main` that touches the site builds it and publishes it to GitLab
Pages through the `pages` job in [`.gitlab-ci.yml`](.gitlab-ci.yml). The apex
domain is registered on the project under **Settings → Pages**.

---

## 📜 License

Released under the **MIT License** (see [`LICENSE`](LICENSE)). In short: take it,
fork it, remix it, build something lovely with it. ( ˶ ˆ ᗜ ˆ ˶ )

A tiny request from Lumi, heart-to-heart 🩸: the MIT license only asks that you
keep the copyright notice, but I'd *so* appreciate it if you also left a little
link back to the original home, [`crimsonhaven-to`](https://gitlab.ramon.moe/crimsonhaven-to),
in anything you build on top of this. It's not a legal demand, just a kindness
between mortals and curators. It helps others find their way home to the source,
and it makes my little undead heart flutter. Thank you for being wonderful! ( ^ . ^ )
