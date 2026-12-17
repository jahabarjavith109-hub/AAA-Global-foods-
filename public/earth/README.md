# Earth & globe artwork

These assets are generated, not hand-authored. Pipeline (Playwright MCP):

1. Fetch the public-domain **BlankMap-World.svg** equirectangular land silhouette
   from Wikimedia Commons (PD — no attribution required, credited to Wikimedia
   contributors).
2. Rasterise it in-browser to a 2048x1024 canvas.
3. Recolour: emerald-green ocean gradient + metallic-gold continents, gold
   graticule (15° spacing), polar fade, subtle vignette.
4. Save as `earth-texture.png` (sphere albedo) and `world-gold.png`
   (transparent gold land, used by the Global-presence section).

| File | Use |
| --- | --- |
| `earth-texture.png` | Equirectangular albedo mapped onto the hero globe |
| `world-gold.png` | Flat transparent gold map for the Global-presence band |
| `_mask-raw.png` | Intermediate land silhouette (safe to delete) |

To refresh: re-run the generator and overwrite these files. Nothing else in the
codebase needs to change.
