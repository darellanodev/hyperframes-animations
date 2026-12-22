# HyperFrames Animations

A collection of motion design and animations created with HyperFrames.

## Install (once, at the repository root)

    pnpm install

## Usage (from the repository root)

    pnpm dev animations/panel_steps
    pnpm check animations/panel_steps
    pnpm render animations/panel_steps -o renders/panel_steps.mp4

## Compositions

A composition is an HTML file that describes one video (size, duration and animation).
`index.html` is the main one; extra ones go in `compositions/`.

`arm_display` has two:

| Variant | File |
| --- | --- |
| Left | `index.html` |
| Right | `compositions/right.html` |

### Choose in the preview

    pnpm dev animations/arm_display

Open the **Comps** tab (left panel), click `index` or `right`, then press play.

### Choose when rendering

    pnpm render:arm-left
    pnpm render:arm-right

These are shortcuts for:

    pnpm render animations/arm_display -o renders/arm_left.mp4
    pnpm render animations/arm_display -c compositions/right.html -o renders/arm_right.mp4

Without `-c`, `index.html` is rendered.

## New animation

Create `animations/<name>/` with `index.html`, `meta.json` and `hyperframes.json`.
No `package.json` is needed.
