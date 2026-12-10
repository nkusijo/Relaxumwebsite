const scriptUrl = document.currentScript?.src || new URL('app.js', document.baseURI).href;

// Stage 5: performance and deployment resilience.
const performanceStyle = document.createElement('link');
performanceStyle.rel = 'stylesheet';
performanceStyle.href = new URL('performance-audit.css', scriptUrl).href;
performanceStyle.dataset.relaxumPerformance = 'true';
document.head.append(performanceStyle);

const addResourceHint = (rel, href, crossorigin = null) => {
  if (document.querySelector(`link[rel="${rel}"][href="${href}"]`)) return;
  const link = document.createElement('link');
  link.rel = rel;
  link.href = href;
  if (crossorigin) link.crossOrigin = crossorigin;
  document.head.append(link);
};

addResourceHint('preconnect', 'https://fonts.googleapis.com');
addResourceHint('preconnect', 'https://fonts.gstatic.com', 'anonymous');

// Add native lazy loading and async decoding to non-critical images.
document.querySelectorAll('img').forEach((image) => {
  if (!image.hasAttribute('loading')) image.loading = 'lazy';
  if (!image.hasAttribute('decoding')) image.decoding = 'async';
});

// Keep layout stable for content images with missing dimensions.
document.querySelectorAll('img:not([width]):not([height])').forEach((image) => {
  image.setAttribute('decoding', 'async');
});

// Public pages should remain usable even if a script enhancement fails.
window.addEventListener('error', (event) => {
  if (event.target instanceof HTMLScriptElement || event.target instanceof HTMLLinkElement) {
    event.target.dataset.relaxumFallback = 'degraded';
  }
}, true);
