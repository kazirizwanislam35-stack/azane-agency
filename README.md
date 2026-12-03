# Azane Agency — Static website

A responsive, dark-first agency website with a custom SVG mark, green/purple ambient accents, scroll reveals, smooth anchor transitions, a mobile navigation menu and reduced-motion support.

## Preview locally

1. Extract the ZIP.
2. Open `index.html` in a browser, or run a local static server from this folder:
   - Python: `python -m http.server 8000`
   - Then visit `http://localhost:8000`

## Before publishing

1. Open `config.js`.
2. Set `contactEmail` to an email address you control. Do not put API keys or passwords in this file.
3. Replace the concept projects in the Work section when you have real client work. They are explicitly labelled as concepts.
4. Review service prices and descriptions before showing them to customers.

## Free hosting (no platform watermark)

### Cloudflare Pages — recommended
1. Create a GitHub repository and upload the contents of this folder (not the ZIP itself).
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository. For a plain HTML site, leave the build command empty and set the build output directory to `/` (or the repository root, depending on the setup screen).
4. Deploy. Cloudflare provides a `*.pages.dev` address without adding a visible platform watermark.

### Netlify Drop — quick alternative
1. Sign in to Netlify and open its manual deploy / drag-and-drop page.
2. Drag the extracted website folder into the deploy area.
3. Netlify provides a `*.netlify.app` address. The static site itself does not add a watermark.

Free plan limits and dashboard labels can change. A custom domain is optional and usually costs money; the free subdomain is enough to start.

## Notes
- The contact button opens the visitor's email app after `contactEmail` is configured. There is no backend form or database in this static version.
- No third-party tracking, payment flow, customer login or analytics are included.
- The site uses Google Fonts when internet access is available; system sans-serif fallbacks remain available offline.
- The Islamic/halal-conscious wording describes the agency's intended ethical approach. It is not a certification or a religious ruling.
