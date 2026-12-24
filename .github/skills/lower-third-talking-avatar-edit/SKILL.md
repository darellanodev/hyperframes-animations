---
name: lower-third-talking-avatar-edit
description: Edit the text and highlighted spans in lower_third_slide_talking_avatar, calculate its typing end from the same runtime formula, cover the timeline with woodpecker loop clips, and validate the result.
---

# Lower Third Talking Avatar Text Edit

Use this skill when editing the text of `animations/lower_third_slide_talking_avatar/index.html`.

## Input

Accept text with `*...*` around highlighted spans, for example:

```text
El poder de *Magnet* creo que es para *atraer los items* que sueltan los enemigos al destruirlos
```

Run the helper from the repository root:

```bash
node .github/skills/lower-third-talking-avatar-edit/scripts/edit.mjs --text "El poder de *Magnet* creo que es para *atraer los items* que sueltan los enemigos al destruirlos"
```

The helper:

1. Parses non-nested `*highlight*` markers.
2. Replaces the composition `#text` markup while preserving `<em>` highlighting.
3. Rebuilds enough `woodpecker.mp3` clips to cover the composition timeline.
4. Leaves the runtime typing calculation and dynamic timeline mute tied to the same character count.

## Timing contract

The composition uses:

- `TYPE_START = 0.7`
- `step = Math.min(0.055, 5.5 / chars.length)`
- `typeEnd = TYPE_START + chars.length * step`

The helper must not replace this with a hand-tuned duration. The runtime schedules characters and audio mute from the computed `typeEnd`.

Audio loop clips start at `0.7 + n * 1.669`; their authored duration is the source duration (`1.669`) except for the final clip, which is clipped to the root composition duration.

## Validation

Run:

```bash
pnpm check animations/lower_third_slide_talking_avatar
```

Inspect text rendering and highlights. Render only after the user approves. When verifying audio, confirm the rendered track becomes silent after the final character frame.

## Rules

- Do not edit another animation.
- Do not remove `*` markers while leaving highlight markup stale.
- Do not hard-code a new `typeEnd` into HTML.
- Keep every generated `data-hf-id` unique within the composition.
- If text exceeds the existing loop coverage, regenerate loop clips instead of extending a clip beyond the available source duration.
