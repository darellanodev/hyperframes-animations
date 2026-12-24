# HyperFrames Animations

A collection of motion design and animations created with HyperFrames.

## Install (once, at the repository root)

Requires Node.js 22 or later.

    pnpm install

## Usage

Pick an animation to see its commands:

- [panel_steps](docs/usage.md#panel_steps)
- [arm_display](docs/usage.md#arm_display)
- [lower_third_slide](docs/usage.md#lower_third_slide)
- [lower_third_slide_talking_avatar](docs/usage.md#lower_third_slide_talking_avatar)
- [Extra render options](docs/usage.md#extra-render-options)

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

    pnpm render animations/arm_display --format webm -f 60 -q standard -o renders/arm_left.webm
    pnpm render animations/arm_display -c compositions/right.html --format webm -f 60 -q standard -o renders/arm_right.webm

Without `-c`, `index.html` is rendered.

## New animation

Create `animations/<name>/` with `index.html`, `meta.json` and `hyperframes.json`.
No `package.json` is needed.
Put libraries and fonts in `assets/vendor/` instead of loading them from a CDN.
