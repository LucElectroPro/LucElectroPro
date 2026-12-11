# Luc Electro Pro — Website Guidelines for AI Assistants

This repository is a **public, static HTML/CSS/JS website** hosted on **GitHub Pages** at `https://lucelectropro.ro`.
The site owner is **not a programmer** and uses AI assistants for simple updates (text changes, phone numbers, services, small visual tweaks).

## Core Rules (Always Follow)

1. **Explain in plain language**: Avoid heavy technical jargon. Briefly summarize what you changed, which pages were affected, and ask before running destructive or publishing actions.
2. **Never commit secrets or private data**: This repository is **public**—anyone on the internet can read every file and commit history.
   - Never add API keys, tokens, passwords, `.env` files, Hostinger login details, or private client info/photos.
   - Use the `secret-safety-check` skill before every commit or when the user asks to integrate a third-party service (forms, maps, analytics, email).
3. **Keep it pure static HTML/CSS/JS**: Do **not** introduce React, Next.js, Tailwind, Vite, Node build pipelines, or external CDNs/frameworks unless explicitly asked. GitHub Pages serves these files directly from the repo root.
4. **Keep Romanian and English in sync**:
   - Romanian pages live at the root (`index.html`, `services.html`, `about.html`, `contact.html`) and must use proper Romanian diacritics (`ă, â, î, ș, ț`).
   - English pages live in `en/` (`en/index.html`, `en/services.html`, `en/about.html`, `en/contact.html`). Internal links inside `en/` must stay inside `en/` (never point English buttons to `../contact.html`).
   - Use the `bilingual-content-update` skill whenever editing text, services, or contact details.
5. **Respect client privacy**: Never add a public photo gallery of client homes or reveal client names/addresses.
6. **Protect live domain files**: Never delete or modify `CNAME`, `robots.txt`, or `sitemap.xml` unless the user explicitly asks to change the domain or add/remove pages.
7. **Use safe Git practices**: Follow the `safe-git-workflow` skill—never force-push, never rewrite public history, and check `git diff` before committing.
8. **Follow modern web standards**: Follow the `modern-web-standards` skill for any HTML, CSS, or JavaScript edits, and preview changes locally before publishing.
