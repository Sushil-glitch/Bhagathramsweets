# Marquee Ticker

- **What the visitor sees:** A marigold-gold horizontal strip below the hero displaying menu item names separated by rose dots.
- **Behaviour:** Scrolls continuously sideways, pauses on hover, and is hidden from screen readers (`aria-hidden="true"`) so it does not clutter assistive navigation. Respects `prefers-reduced-motion`.
- **How to edit:** Automatically reads item names from `menuItems` in `src/data/menu.js`. Styles live in `src/styles/sections.css`.
- **Owner confirmation:** Updates automatically once `src/data/menu.js` is finalized.
