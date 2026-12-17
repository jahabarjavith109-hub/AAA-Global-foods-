# Hero — video background

The home hero uses `HeroGlobe` (`src/components/hero/HeroGlobe.tsx`), which renders
a full-bleed animated background behind the hero copy.

## Current assets

Desktop / wide screens (16:9):

- `global-trade-orbits.mp4` — 1920x1080, 30 fps, H.264, no audio
- `global-trade-orbits.webm` — 1920x1080, 30 fps, VP9, no audio
- `global-trade-orbits-poster.jpg` — first-frame poster, 1920x1080

Tablet / phone (9:16):

- `global-trade-orbits-vertical.mp4` — 1080x1920, 30 fps, H.264, no audio
- `global-trade-orbits-vertical.webm` — 1080x1920, 30 fps, VP9, no audio
- `global-trade-orbits-vertical-poster.jpg` — poster, 1080x1920

`HeroGlobe` swaps to the vertical render with a `<source media="(max-width: 991px)">`
pair, so narrow screens never crop the globe. The vertical render keeps the
full square animation centred on a blurred, darkened fill of the same footage.

Both renders use `object-fit: cover`, so the video fills the hero band at every
breakpoint without letterboxing or stretching. The dark gradient overlay keeps
the headline readable, and users with `prefers-reduced-motion: reduce` get the
poster frame instead of the moving video.

## Replacing the render

1. Export a 16:9 H.264 MP4 at 1920x1080 (or 3840x2160), 30 fps, silent.
2. Export a VP9 WebM at the same resolution for smaller payloads.
3. Export a poster JPG from the first frame.
4. Repeat for the 9:16 vertical variant (1080x1920).
5. Keep the filenames above, or update the paths in `HeroGlobe.tsx`.

Recommended composition: keep the left third clear for the headline and place
the visual subject toward the right/centre.
