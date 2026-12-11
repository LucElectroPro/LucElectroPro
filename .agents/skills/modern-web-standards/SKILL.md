---
name: modern-web-standards
description: >-
  Use before making any HTML, CSS, SVG, or JavaScript layout, styling, theme,
  form, or accessibility changes on this website. Keeps the site lightweight,
  accessible, mobile-friendly, and aligned with modern web best practices.
---

# Modern Web Standards (Static Site Edition)

Use this guide for all visual, layout, CSS, HTML, and JavaScript updates.
If `npx` and internet access are available and you are building a new interactive UI pattern, you can also consult the latest web platform guidance via:
```sh
npx -y modern-web-guidance@latest search "<2-5 word UI pattern>"
```

## Architecture & Styling Rules

1. **Stay dependency-free**:
   - Keep pure HTML, `css/styles.css`, and `js/main.js`. Do not add frameworks, bundlers, or external JS libraries.
2. **Use `:root` CSS tokens for theme edits**:
   - All theme colors live at the top of `css/styles.css` (`--bg`, `--panel`, `--text`, `--muted`, `--accent`, `--accent-soft`, `--line`, `--input-border`).
   - Change theme colors by editing `:root` tokens rather than sprinkling hardcoded hex colors or inline `style="..."` attributes into HTML.
   - If you change the color theme significantly, update the SVG fill colors in `assets/img/` so illustrations match the page.
3. **Maintain accessible contrast (WCAG AA)**:
   - Normal text: at least **4.5:1** contrast against its background.
   - Large headings, icons, focus rings, and input borders: at least **3:1** contrast.
   - Keep `color-scheme: light;` on `:root` unless implementing a deliberate dark mode.

## Accessibility & UX Rules

1. **Semantic HTML first**:
   - Use one `<h1>` per page, sequential headings (`h1` → `h2` → `h3`), `<button type="button">` for actions, and `<a href="...">` for navigation.
   - Keep the skip link (`<a class="skip-link visually-hidden" href="#main-content">`) and `aria-current="page"` on the active nav link.
   - Give informative `alt` text to meaningful images and `aria-hidden="true"` to decorative icons/marks.
2. **Keyboard & focus states**:
   - Never remove focus outlines (`outline: none`) without keeping a high-contrast `:focus-visible` outline.
   - Keep tap/click targets at least `44–48px` tall on mobile.
3. **Respect motion preferences**:
   - Wrap smooth scrolling and `[data-reveal]` transitions inside `@media (prefers-reduced-motion: no-preference)` so users who prefer reduced motion see content immediately without movement.
4. **Forms**:
   - Always pair `<label for="...">` with matching `id`, set `autocomplete` (`name`, `email`, `tel`), keep `font-size: max(1rem, 1em)` to prevent iOS zoom, use `:user-invalid` for post-interaction validation, and announce status updates via `role="status" aria-live="polite"`.

## Local Preview & Verification

Before finishing any visual or structural edit:
1. Preview locally:
   ```sh
   python3 -m http.server 8765
   ```
2. Check both **desktop (~1440px)** and **mobile (~390px)** widths:
   - No horizontal scrolling/overflow.
   - Header fits cleanly and mobile menu opens and closes with click and `Escape`.
   - Zero broken images, zero 404s, and zero console errors.
