# SVG Diagram for Chrome

This is the corresponding source for SVG Diagram's Chrome extension. It includes free diagram makers and optional generation using the user's SVG Diagram API key. Selected page text stays in the editable prompt until the user chooses to generate.

## Build

Install Bun 1.4.3, then run:

```sh
bun install --frozen-lockfile --ignore-scripts
bun run build
zip -qr svgdiagram-chrome.zip manifest.json background.js index.html icon.png LICENSE media
```

The source is licensed under GPL-2.0-or-later; see LICENSE. Third-party license notices are generated in `media/THIRD_PARTY_NOTICES.txt`.
