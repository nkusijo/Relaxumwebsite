# Hosting and deployment

Relaxum is a static website: its pages are HTML, styles are CSS, and browser behavior is JavaScript. It does not require a particular cloud provider, server runtime, database, build tool, or package manager. You can serve the site from any provider that can publish static files, including Google hosting products, GitHub Pages, object storage/CDNs, or a conventional web server.

## Deploy the site

1. Upload or publish the repository's static site files, preserving their directory structure. Keep `index.html`, `academy.html`, `styles.css`, and `app.js` together in the published site root.
2. Configure the provider's document root to that directory. Set `index.html` as the default document if the provider requires it.
3. Attach a domain and enable HTTPS using the provider's instructions, if desired.
4. Open the home page and `academy.html` on the deployed domain and check that styles and scripts load. The site uses relative asset paths, so it can be served from a domain root or a subdirectory as long as the files remain together.

No provider-specific deployment configuration is needed for the current site. Do not configure a single-page-app catch-all or rewrite rules; the site uses separate HTML pages and normal links.

## Optional services and external dependencies

- The stylesheet currently loads DM Sans and Manrope from Google Fonts. The site remains usable if those fonts are unavailable, with local system-font fallbacks. For deployments that must avoid third-party requests, remove the Google Fonts import in `styles.css` or self-host licensed font files and update the CSS.
- The Academy registration form is a disabled preview and does not transmit or store information. To accept registrations, configure a form provider or backend endpoint, then enable submission only after testing the endpoint and its privacy and security settings. Do not put secret keys or credentials in browser-side files.

## Provider-specific settings

Domain setup, HTTPS, caching, and upload workflows vary by provider. Use the chosen provider's documentation for those account and DNS steps; the site itself has no provider-specific runtime dependency.
