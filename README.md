# SisuMind homepage

**Building resilient software and intelligent tools with Nordic clarity.**

Organization homepage for [sisumind.org](https://sisumind.org), published with GitHub Pages.

The landing page presents SisuMind as an organization with a long-term product vision: building resilient software and intelligent tools with Nordic clarity. Finnish Learn is the featured product, followed by a games section linking to Chess and Sudoku, and a link to the Quant Core project.

## Personal profile

The English profile at [sisumind.org/about/](https://sisumind.org/about/) introduces Eelis Teng, engineering focus areas, selected projects and contact links. Its content and styles live in `about/index.html` and `about/about.css`. Professional roles and dates can be added there when available.

## Languages

The homepage is available in Chinese, English and Finnish. Text lives in `i18n.js` as three dictionaries; elements in `index.html` are tagged with `data-i18n`, `data-i18n-html` or `data-i18n-aria` keys.

- The language dropdown sits in the top navigation and always shows the current language; the choice is stored in `localStorage` (`sisumind-lang`).
- Keyboard: Enter/Space or Arrow keys open the list, Arrow keys move between options, Enter selects, Esc closes, clicking outside closes.
- `?lang=zh|en|fi` in the URL forces a language and is remembered, so links can be shared in a specific language.
- With no stored choice the page follows `navigator.language`, falling back to Chinese.
- Chinese is the default markup, so the page still reads correctly without JavaScript.

## Files

- `index.html` — homepage content and metadata
- `style.css` — responsive page styles
- `i18n.js` — language dictionaries and switching logic
- `favicon.ico` — 16/32/48 px icon fallback for browsers without SVG favicon support
- `assets/sisumind-icon.svg` — vector logo mark (used in the header, footer and as SVG favicon)
- `assets/icon-{32,120,152,180,512}.png` — raster logo mark for favicon fallback, Apple touch icons and social avatars
- `assets/og-image.png` — 1200×630 social share card
- `assets/finnish-splash.webp` — Finnish Learn hero artwork
- `CNAME` — custom domain configuration for `sisumind.org`
