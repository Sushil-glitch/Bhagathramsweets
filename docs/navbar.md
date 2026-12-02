# Navbar, Announcement & Scroll Progress

- **What the visitor sees:** A rose-to-marigold announcement strip at the top, a thin multicolour scroll-progress bar fixed to the top edge, and a transparent navbar with the `BHAGATHRAM` wordmark, descriptor, 5 section links, and an outlined `Explore Menu` button.
- **Behaviour:** Navbar has zero background, blur, border, or shadow at all times. On scroll, it slides to the top edge, shrinks the wordmark, fades out the descriptor, and flips text colour between ivory and maroon based on each section's `data-nav-theme` attribute via `document.elementsFromPoint` (throttled with `requestAnimationFrame`). Mobile (<960px) opens a full-screen wine drawer with Escape close, Tab trap, scroll lock, and focus return.
- **How to edit:** Edit `business.announcement`, `business.wordmark`, `business.descriptor`, and `navLinks` in `src/data/business.js`.
- **Owner confirmation:** Confirm announcement text and whether any extra navigation links are needed.
