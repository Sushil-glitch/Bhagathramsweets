# Bhagathram Sweets — Version 2 Documentation Index

Frontend-only React + Vite + Motion demonstration site for **Bhagathram Sweets, Chaats & Fast Foods** (Commercial Street, Shivaji Nagar, Bengaluru).

## Section Guides

| Section | Guide |
| --- | --- |
| Navbar, Announcement & Scroll Progress | [navbar.md](./navbar.md) |
| Hero | [hero.md](./hero.md) |
| Marquee Ticker | [marquee.md](./marquee.md) |
| Signature Favourites | [favourites.md](./favourites.md) |
| Menu & Hover Preview | [menu.md](./menu.md) |
| Our Story | [story.md](./story.md) |
| Gallery & Lightbox | [gallery.md](./gallery.md) |
| Visit Us | [visit.md](./visit.md) |
| Footer | [footer.md](./footer.md) |

## Editable Content Map

| File | Purpose |
| --- | --- |
| `src/data/business.js` | Name, wordmark, announcement text, address, coordinates, phone, hours, social links. |
| `src/data/menu.js` | Category definitions, colours, and menu item names/descriptions/prices/images. |
| `src/data/images.js` | Central image registry (`src`, `alt`, `credit`, dimensions). |
| `src/data/gallery.js` | 7-photo gallery items, captions, grid spans, and accent colours. |
| `index.html` | Page title, meta description, Open Graph tags, JSON-LD structured data, favicons. |

## Colour Palette (`src/styles/variables.css`)

- **Core:** Maroon `#5B1725`, Wine `#351018`, Antique Gold `#C49A55`, Ivory `#F8F2E8`, Cream `#FFFDF8`, Charcoal `#292321`.
- **Festive Accents:** Saffron `#E8801F`, Marigold `#F4B63A`, Rose `#C8456F`, Pistachio `#8DAE5B`, Peacock Teal `#12636B` / Deep Teal `#0C4A50`.
- **Section Washes:** Saffron tint `#FDF4E7`, Pistachio tint `#F2F6EA`.

## Open Items for the Owner

1. Confirm phone number, opening hours, and social media URLs in `src/data/business.js`.
2. Verify all menu item names, categories, availability, and add confirmed `price` values in `src/data/menu.js`.
3. Replace Wikimedia Commons demo imagery in `src/data/images.js` with owner-approved store and food photography (and supply photos for Gulab Jamun, Kaju Katli, Mysore Pak, and other items marked `null`).
4. Update `og:image`, `telephone`, and `openingHours` in `index.html` once verified.
