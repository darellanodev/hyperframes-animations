# Usage

Run all commands from the repository root. [Back to README](../README.md)

## panel_steps

```bash
# Preview
pnpm dev animations/panel_steps

# Check
pnpm check animations/panel_steps

# Render WebM (1920x1080, 60 fps, standard)
pnpm render animations/panel_steps --format webm -f 60 -q standard -o renders/panel_steps.webm
```

## arm_display

Preview and check (in the preview, open **Comps** and click `index` or `right`):

```bash
pnpm dev animations/arm_display
pnpm check animations/arm_display
```

Left (`index.html`):

```bash
# Render WebM (1920x1080, 60 fps, standard)
pnpm render animations/arm_display --format webm -f 60 -q standard -o renders/arm_left.webm
```

Right (`compositions/right.html`):

```bash
# Render WebM (1920x1080, 60 fps, standard)
pnpm render animations/arm_display -c compositions/right.html --format webm -f 60 -q standard -o renders/arm_right.webm
```

Shortcuts: `pnpm render:arm-left` and `pnpm render:arm-right`.

## lower_third_slide

```bash
# Preview
pnpm dev animations/lower_third_slide

# Check
pnpm check animations/lower_third_slide

# Render WebM (1920x1080, 60 fps, standard)
pnpm render animations/lower_third_slide --format webm -f 60 -q standard -o renders/lower_third_slide.webm
```

## lower_third_slide_talking_avatar

```bash
# Preview
pnpm dev animations/lower_third_slide_talking_avatar

# Check
pnpm check animations/lower_third_slide_talking_avatar

# Render WebM (1920x1080, 60 fps, standard)
pnpm render animations/lower_third_slide_talking_avatar --format webm -f 60 -q standard -o renders/lower_third_slide_talking_avatar.webm
```
