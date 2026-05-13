Vocabulary image folders:

- cards: card images, 960x540 px, 16:9, WebP preferred
- detail: detail page images, 1600x900 px or 1920x1080 px, 16:9, WebP preferred
- shared: optional fallback images, 1600x900 px, 16:9

Default naming:

- Use lowercase English words.
- Replace spaces and punctuation with hyphens.
- Example: "human to computer interfaces" becomes human-to-computer-interfaces.webp

The app automatically checks these paths:

- /vocab-images/cards/word-slug.webp
- /vocab-images/detail/word-slug.webp
- /vocab-images/shared/word-slug.webp

If you need a custom file name, map it in src/data/vocab.jsx under imageByWord.
If an image is missing, the app falls back to the generated vocabulary graphic.
