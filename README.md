# LOCAL+

Landing page for a local-products monthly subscription with a personal shopper tour.

Static site: open `index.html`, or host it free with GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

## Versions
- `index.html`, `tours.html`: the Local+ site. Colour schemes live in `themes.css` (original, earthy, ocean = green & blue, bold). Set one with `<html data-theme="earthy">`.
- `wns/`: the Why Not Sustainable version (WNS green/blue), with the impact calculator and "why buy local" section.
- `preview.js`: review-only switcher for colour schemes and for placing "This month's box" before/after the form (`?theme=ocean&layout=after` also works). Remove its `<script>` tag when decided.
- New copy is English only; `i18n.js` still translates the older strings.
