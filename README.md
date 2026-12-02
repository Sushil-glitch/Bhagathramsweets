# Bhagathram Sweets: frontend demo

React + Vite + Motion single-page site. Frontend only: no backend, ordering or payments.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in /dist
```

## Before showing this as a real site

Everything the owner must confirm is marked in code:

| File | What to confirm |
| --- | --- |
| `src/data/business.js` | Phone number (`phone`), opening hours (`hours`), social links. Blank values are hidden from the page. |
| `src/data/menu.js` | Item names, descriptions, categories, availability. Add `price` only once confirmed. |
| `src/data/images.js` | All photos are **demo imagery** from Wikimedia Commons (CC BY / CC BY-SA). Replace with owner-approved photos; keep credits if you keep any of these. Three tiles (gulab jamun, kaju katli, mysore pak) show a "Photo to be added" slot until real photos are supplied. |
| `index.html` | `og:image` and JSON-LD (add phone/hours only when verified). |

Replacing an image: put the file in `public/images/...` and set `src: '/images/...'` in `src/data/images.js`.

## Notes

- No founding year, heritage claim, bestseller claim, price or hours is stated as fact.
- Images load from Wikimedia Commons at runtime, so the demo needs internet access.
- Motion respects the OS "reduce motion" setting.
