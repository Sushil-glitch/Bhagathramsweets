# Menu & Hover Preview

- **What the visitor sees:** Cream section with a search input, 10 coloured category tabs (`View all` plus 9 categories), and a two-column list of items with coloured category bars.
- **Behaviour:** Active category tab has a sliding coloured pill (`layoutId`). Hovering or focusing a row shifts it, tints it in the category colour, and pops up a cursor-following photo card (`HoverPreview.jsx`, flips left near the right edge; shows a coloured `Photo coming soon` card if no photo exists). Touch devices show an inline row thumbnail instead. Empty categories show `Items coming soon`; unmatched searches show a `Show all items` button.
- **How to edit:** Edit `categories` and `menuItems` in `src/data/menu.js`. Add `price: 'Rs. ...'` only when confirmed.
- **Owner confirmation:** Verify all item names, descriptions, availability, and supply prices and missing item photos.
