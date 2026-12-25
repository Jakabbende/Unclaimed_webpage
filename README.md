# Unclaimed website

The website of the game Unclaimed. Made with React, JavaScript, Vite and normal CSS.

## See it on your PC

Open a terminal in this folder.

1. Only the first time: `npm install` (downloads what the site needs)
2. `npm run dev` (starts the site)
3. Open the address it shows, normally http://localhost:5173/Unclaimed_webpage/

When you save a file, the page updates by itself. Stop it with Ctrl + C.

## Where to change things

| I want to change | File |
|---|---|
| Trailer, download link | `src/config/site.js` |
| Monsters, luggage, items, keys | `src/content/` |
| The three 3D planets | `src/content/planets.js` (texts, size), `src/components/planetScene.js` (turning, light) |
| Colours and fonts | `src/styles/tokens.css` |
| Other texts | `src/pages/` |
| Pictures | `src/assets/images/` (small WebP copies, the originals stay in `Game/Pictures`) |

**Trailer is ready:** put the YouTube id in `trailer.youtubeId`.
**Game is ready:** fill in everything under `download`. The buttons and the board change by themselves.

## When a planet in the game changes

The files in `src/assets/models/` are copies of the planets in the main menu of the game. To make them again:

1. Work in a **copy** of the Unity project. Put `tools/planets/WebExport.cs` in `Assets/WebExport/Editor/`.
2. Make a folder `raw` next to that copy and start Unity with `-batchmode -executeMethod WebExport.Run`.
3. Make a folder `tools` next to `raw`, put `pack.mjs` in it, and install `@gltf-transform/core`,
   `@gltf-transform/functions`, `@gltf-transform/extensions`, `meshoptimizer` and `sharp` there.
4. Run `node pack.mjs PATH-TO/WebPage/src/assets/models`.

## The login is not connected

The buttons on `/account` are there, but they only show a message. They call the functions in
`src/account/auth.js`. That is the only file that has to change to connect a login service. After that,
set `account.ready` to `true` in `src/config/site.js` and update `src/pages/Privacy.jsx`.

## How it goes online (GitHub Pages)

Only once, on GitHub:

1. The repository must be public (free accounts cannot use Pages with a private one).
2. Settings, Pages, Source: GitHub Actions.

After that, every push to `main` publishes the site (`.github/workflows/deploy.yml`) at
https://jakabbende.github.io/Unclaimed_webpage/

If the repository gets a new name or its own domain, change `base` in `vite.config.js` and `url` in
`src/config/site.js`. Never put the Unity project in this repository.

To test the finished version on your PC: `npm run build`, then `npm run preview`.
