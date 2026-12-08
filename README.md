# SVG Diagram for Chrome and Edge

Browse the SVG Diagram template catalog, restyle examples, and save diagrams as SVG files. Templates and previews load from svgdiagram.ai and require internet access. Optional AI generation uses your SVG Diagram API key. Selected page text stays in the editable prompt until you choose to generate.

## Build

Install Bun 1.4.3, then run:

```sh
bun install --frozen-lockfile --ignore-scripts
bun run build
zip -qr svgdiagram-chrome.zip manifest.json background.js index.html icon.png LICENSE media
```

The source is licensed under GPL-2.0-or-later. See `LICENSE`. The build writes third-party license notices to `media/THIRD_PARTY_NOTICES.txt`.
