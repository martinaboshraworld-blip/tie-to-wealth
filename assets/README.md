# Assets

| File | What it is | Where it's used |
|---|---|---|
| `favicon.svg` | Browser tab icon (dark stamp version) | `<link rel="icon">` in every page |
| `logo-mark.svg` | Square logo mark only — no wordmark | Standalone use (social profiles, embeds) |
| `logo-full.svg` | Full logo: mark + "TIE TO WEALTH" wordmark | Standalone use (press, signatures) |
| `character.png` | **YOU NEED TO ADD THIS** — the chalk character with blue tie | Hero section of `index.html` |

## How to add the character image

1. Save the chalk-style character figure (white head, royal blue tie, white pinstripe shirt, small cross at the collar — on a black background) to this folder as exactly:

   **`character.png`**

   A transparent PNG works best, but the original black-background version also works since the hero section already has a black background.

2. Recommended size: at least 800&times;800px so it stays crisp on retina screens.

3. That's it — refresh the site. The hero will pick it up automatically.

If `character.png` is missing, the site falls back to a simple inline SVG version of the character so the page is never broken.
