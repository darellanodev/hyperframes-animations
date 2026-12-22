# AGENTS.md

Motion graphics built with HyperFrames (https://github.com/heygen-com/hyperframes).

## Layout

- `animations/<name>/`: one animation per folder, with `index.html`, `meta.json` and `hyperframes.json`.
- `animations/<name>/compositions/`: extra compositions of that animation.
- `docs/usage.md`: preview, check and render commands for each animation.
- There is a single `package.json`, at the root. Do not add one per animation.

## Commands

Run them from the repository root and pass the animation folder:

    pnpm install
    pnpm dev animations/<name>      # preview server (long-running)
    pnpm check animations/<name>
    pnpm render animations/<name> --format webm -f 60 -q standard -o renders/<name>.webm

Add `-c compositions/<file>.html` to render an extra composition.

## Composition rules

- Keep the background transparent: these are overlays.
- Default format: 1920x1080, rendered to WebM at 60 fps.
- Timed elements need `data-start`, `data-duration`, `data-track-index` and `class="clip"`.
- GSAP timelines are paused and registered in `window.__timelines["<composition-id>"]`.
- Animations must be deterministic: no `Date.now()` or `Math.random()`.
- No CDNs: libraries and fonts live in `animations/<name>/assets/vendor/`, so renders work offline.
- Pin exact versions in `devDependencies`.

## When you change something

- Run `pnpm check` on the animation you touched.
- When adding or renaming an animation, update `README.md` and `docs/usage.md`.
- Bump `version` in `package.json`.
