---
name: bilingual-content-update
description: >-
  Use whenever editing text, services, company details, phone numbers, email,
  address, or page links on the Luc Electro Pro website. Ensures Romanian and
  English pages, diacritics, clickable contact links, and SEO metadata stay
  consistent.
---

# Bilingual Content Update Guide (RO + EN)

This website has two mirrored languages:

| Page | Romanian (Default) | English |
| :--- | :--- | :--- |
| Home | `index.html` | `en/index.html` |
| Services | `services.html` | `en/services.html` |
| About Us | `about.html` | `en/about.html` |
| Contact | `contact.html` | `en/contact.html` |

## Checklist for Every Content Edit

1. **Update both languages**:
   - Whenever the user asks to change text, services, or company details in one language, update the matching page in the other language too (unless they explicitly ask for one language only).
2. **Keep Romanian diacritics correct**:
   - Always use proper Romanian characters (`ă, â, î, ș, ț`) across titles, headings, paragraphs, buttons, and metadata (e.g., `Instalații`, `Acasă`, `Solicită`, `Florești`, `Someșului`).
3. **Update contact details everywhere**:
   If a phone number, email, or street address changes, update **all** of these places:
   - Contact cards on `contact.html` and `en/contact.html` (both visible text and `tel:` / `mailto:` `href` attributes).
   - `data-email` attribute and status/note `mailto:` links on the contact form in `contact.html` and `en/contact.html`.
   - Footer contact blocks on all 8 HTML files.
   - Schema.org JSON-LD (`<script type="application/ld+json">`) in `index.html`, `contact.html`, `en/index.html`, and `en/contact.html`.
4. **Protect English internal links**:
   - Inside `en/*.html`, links to other English pages must stay relative without `../` (e.g., `href="contact.html"`, `href="services.html"`).
   - Only CSS (`../css/styles.css`), JS (`../js/main.js`), images (`../assets/img/...`), and the `RO` language switcher link should use `../`.
5. **Respect SEO & new-page hygiene**:
   - Keep `canonical`, `hreflang`, and `og:url` pointing to `https://lucelectropro.ro/...`.
   - If adding or removing a page, update the header nav, footer links on all pages, and `sitemap.xml`.
6. **Client privacy**:
   - Do not add client photos, client names, or private project galleries.
