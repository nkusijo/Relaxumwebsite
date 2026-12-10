const scriptUrl = document.currentScript?.src || new URL('app.js', document.baseURI).href;

// Stage 1: shared navigation and layout audit styles.
const auditStyles = ['improvements.css', 'navigation-audit.css'];
auditStyles.forEach((fileName) => {
  if (!document.querySelector(`link[data-relaxum-audit="${fileName}"]`)) {
    const styleLink = document.createElement('link');
    styleLink.rel = 'stylesheet';
    styleLink.href = new URL(fileName, scriptUrl).href;
    styleLink.dataset.relaxumAudit = fileName;
    document.head.append(styleLink);
  }
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Keep search and social metadata consistent with the real hosting location.
try {
  const canonicalUrl = new URL(window.location.pathname, 'https://nkusijo.github.io/Relaxumwebsite/').href;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.append(canonical);
  }
  canonical.href = canonicalUrl;

  if (/academy-success\.html$/i.test(window.location.pathname)) {
    const robots = document.querySelector('meta[name="robots"]') || document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, follow';
    if (!robots.isConnected) document.head.append(robots);
  }
} catch (_error) {
  // Metadata enhancement is optional; the rest of the site should remain usable.
}

// Improve keyboard visibility and mark the current page in navigation.
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.site-header nav a').forEach((link) => {
  const linkPath = link.getAttribute('href')?.split('#')[0].split('/').pop();
  if (linkPath && linkPath.toLowerCase() === currentPath.toLowerCase()) {
    link.setAttribute('aria-current', 'page');
  }
});

// Add native image-loading optimizations where useful.
document.querySelectorAll('img').forEach((image) => {
  if (!image.hasAttribute('loading')) image.loading = 'lazy';
  if (!image.hasAttribute('decoding')) image.decoding = 'async';
});

// Keep every Academy learning-area card explicit about its preview status.
document.querySelectorAll('.topic-status').forEach((status) => {
  status.textContent = 'Preview · Not open yet';
});

const registrationForm = document.querySelector('.registration-form');
if (registrationForm) {
  const notice = registrationForm.querySelector('.registration-notice');
  const submitButton = registrationForm.querySelector('.registration-submit');
  const registrationIntro = document.querySelector('.registration-heading > p:last-child');
  const registrationCaption = document.getElementById('registration-caption');
  const configUrl = new URL('academy-form-config.json', scriptUrl);

  const setNotice = (message, state = '') => {
    if (notice) {
      notice.textContent = message;
      notice.setAttribute('aria-live', 'polite');
      notice.dataset.state = state;
    }
  };

  const addHiddenField = (name, value) => {
    if (registrationForm.querySelector(`[name="${name}"]`)) return;
    const field = document.createElement('input');
    field.type = 'hidden';
    field.name = name;
    field.value = value;
    registrationForm.append(field);
  };

  fetch(configUrl)
    .then((response) => {
      if (!response.ok) throw new Error('Form configuration could not be loaded.');
      return response.json();
    })
    .then((config) => {
      const endpoint = typeof config.academyFormEndpoint === 'string'
        ? config.academyFormEndpoint.trim()
        : '';

      if (!endpoint) {
        setNotice('Registration is not active yet. No information is being sent or stored.', 'inactive');
        return;
      }

      let endpointUrl;
      try {
        endpointUrl = new URL(endpoint);
      } catch {
        setNotice('Registration is unavailable: the configured form endpoint is invalid.', 'error');
        return;
      }

      const isLocalHttp = endpointUrl.protocol === 'http:' &&
        ['localhost', '127.0.0.1', '[::1]'].includes(endpointUrl.hostname);
      if (endpointUrl.protocol !== 'https:' && !isLocalHttp) {
        setNotice('Registration is unavailable: the form endpoint must use HTTPS.', 'error');
        return;
      }

      registrationForm.action = endpointUrl.href;
      registrationForm.method = 'post';
      registrationForm.enctype = 'application/x-www-form-urlencoded';
      addHiddenField('_subject', 'Relaxum Academy — Student registration');
      addHiddenField('_next', new URL('academy-success.html', scriptUrl).href);

      const honeypot = document.createElement('input');
      honeypot.type = 'text';
      honeypot.name = '_gotcha';
      honeypot.tabIndex = -1;
      honeypot.autocomplete = 'off';
      honeypot.setAttribute('aria-hidden', 'true');
      honeypot.className = 'honeypot';
      registrationForm.append(honeypot);

      registrationForm.querySelectorAll('input, select, textarea').forEach((field) => {
        if (field.name !== '_gotcha') field.disabled = false;
      });
      const nameField = registrationForm.querySelector('[name="name"]');
      const emailField = registrationForm.querySelector('[name="email"]');
      const topicField = registrationForm.querySelector('[name="topic"]');
      if (nameField) nameField.required = true;
      if (emailField) emailField.required = true;
      if (topicField) topicField.required = true;
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.type = 'submit';
        submitButton.textContent = 'Send registration interest';
      }
      if (registrationIntro) {
        registrationIntro.textContent = 'This preview form is connected to the Academy interest service. Share your interests to let us know what you would like to learn.';
      }
      if (registrationCaption) {
        registrationCaption.textContent = 'Submitting sends the details you enter to Relaxum’s configured form service. You can review your information before sending.';
      }
      setNotice('The form service is configured. Your details will be sent securely when you submit.', 'active');
    })
    .catch(() => {
      setNotice('Registration is not active right now. The preview form is unavailable, and no information has been sent.', 'inactive');
    });
}

// Protect application forms from accidental submission before JavaScript-enhanced pages load.
document.querySelectorAll('form.application-form').forEach((form) => {
  form.setAttribute('accept-charset', 'UTF-8');
  form.querySelectorAll('input, select, textarea').forEach((field) => {
    if (!field.classList.contains('honeypot') && field.type !== 'hidden') {
      field.setAttribute('aria-required', field.required ? 'true' : 'false');
    }
  });

  form.addEventListener('submit', () => {
    const button = form.querySelector('button[type="submit"]');
    if (button) {
      button.disabled = true;
      button.textContent = 'Sending…';
    }
  });
});

// Make external links easier to identify without breaking relative site links.
document.querySelectorAll('a[href^="http"]').forEach((link) => {
  if (!link.href.startsWith('https://nkusijo.github.io/Relaxumwebsite')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
});
