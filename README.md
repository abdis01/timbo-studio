# timbo studio

A STEM workbench for mathematics, physics and computer science: interactive
simulations, Tanzanian syllabus notebooks, and timbo ai in one place.

- **Learn** — Tanzanian syllabus topics with worked examples and Python lessons.
- **Studio** — 14 tools: calculus, plotting, surfaces, set logic, physics labs,
  circuits, wave optics, logic gates, SQL, graph theory, sorting and a code lab.
- **timbo ai** — a tutor that can see the tool you are using and help with the
  equation, simulation or code in front of you.
- **Projects** — downloadable apps and links to their source.

## Live site

<https://abdis01.github.io/timbo-studio/>

Hosted on GitHub Pages from the `main` branch.

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

`npm run build` writes a static site to `dist/`. `npm start` serves the built
site with the small Express server in `server.ts`.

## AI

timbo ai does not keep a provider key in this repository. Requests go to the
same public Cloudflare Worker used by the Timbo Note Android app, which adds
the secret server-side.

- Locally, the browser calls `/api/chat` on the Node server, which forwards to
  the Worker.
- On GitHub Pages there is no Node server, so the browser calls the Worker
  directly. The Worker already allows cross-origin requests.

Override the defaults with `VITE_AI_PROXY_URL` and `VITE_AI_MODEL` (browser) or
`AI_PROXY_URL` and `AI_MODEL` (Node server). See `.env.example`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, builds with
`VITE_BASE=/timbo-studio/` and publishes to GitHub Pages.

## Layout

```
src/components/       screens and studio tools
src/curriculum/       syllabus topics and lesson reader
src/data/             projects, courses, tool metadata
src/lib/timboAi.ts    AI client (local server + Worker fallback)
public/assets/        logos, videos and images
server.ts             optional Express server for local/production Node hosting
```

## License

MIT © 2026 Timbo contributors. See [LICENSE](LICENSE).
