# Hosting and deployment

Relaxum is a static website made of HTML, CSS, and browser-side JavaScript. It has no required hosting provider, server runtime, database, build tool, or package manager. You can move the files to any provider that serves static files, including Google hosting products, GitHub Pages, object storage/CDNs, or a conventional web server.

## Deploy the site

1. Publish the static site files and preserve their directory structure. Keep `index.html`, `academy.html`, `academy-success.html`, `styles.css`, `app.js`, and `academy-form-config.json` together in the published site root.
2. Configure the provider's document root to that directory, and use `index.html` as the default document if required.
3. Attach a domain and enable HTTPS using the provider's instructions, if desired.
4. Check the home page and `academy.html` on the deployed site. The current pages use relative links and assets, so they can be hosted at a domain root or a subdirectory as long as these files remain together.

No provider-specific deployment configuration is needed. Do not configure a single-page-app catch-all or rewrite rules; Relaxum uses separate HTML pages and normal links.

## Academy form endpoint

The Academy form is configured separately from the hosting provider in `academy-form-config.json`. To enable it, set `academyFormEndpoint` to the HTTPS POST URL supplied by a form service or backend. The endpoint must accept `application/x-www-form-urlencoded` fields named `name`, `email`, `topic`, and `message`.

The site redirects to `academy-success.html` after submission using Formspree's `_next` field. It also adds a `_gotcha` honeypot field to help filter automated submissions. These are basic protections, not a guarantee against spam; review Formspree's spam controls and enable any available CAPTCHA or filtering in the Formspree form settings if needed.

To receive email notifications, sign in to Formspree, open the Relaxum Academy form, and configure its notification/recipient settings for the address where you want new submissions delivered. Confirm the recipient address and test with a fresh submission. Notification preferences and spam controls are managed by Formspree, not by this static website; they cannot be enabled from repository code. Avoid sending notification secrets or API keys to the browser.

An empty endpoint leaves the form disabled. The configuration file is public, so only put a submission URL there—never API keys, passwords, or other secrets. Use a provider that explains its privacy, retention, spam-protection, and data-processing practices. The browser sends registration data to the configured endpoint; the hosting provider itself does not receive form submissions unless it also hosts that endpoint.

## Optional external dependency

The stylesheet loads DM Sans and Manrope from Google Fonts, with system-font fallbacks. For deployments that should avoid third-party font requests, remove the Google Fonts import in `styles.css` or self-host appropriately licensed font files and update the CSS.

Domain setup, HTTPS, caching, and upload workflows vary by provider; follow the chosen provider's documentation for those account and DNS steps.
