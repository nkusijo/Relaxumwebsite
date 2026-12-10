const scriptUrl = document.currentScript?.src || new URL('app.js', document.baseURI).href;

const stageStyles = ['improvements.css', 'navigation-audit.css', 'collections.css', 'form-audit.css', 'music-section.css', 'academy-navigation.css', 'language-switcher.css', 'homepage-layout.css'];
stageStyles.forEach((fileName) => {
  if (!document.querySelector(`link[data-relaxum-style="${fileName}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    const version = fileName === 'homepage-layout.css' ? '?v=20261210-4' : '';
    link.href = new URL(`${fileName}${version}`, scriptUrl).href;
    link.dataset.relaxumStyle = fileName;
    document.head.append(link);
  }
});

const stageScripts = ['collections.js', 'form-audit.js', 'music-section.js', 'licensed-music-section.js', 'homepage-layout.js', 'social-links.js'];
stageScripts.forEach((fileName) => {
  if (!document.querySelector(`script[data-relaxum-script="${fileName}"]`)) {
    const script = document.createElement('script');
    const version = fileName === 'homepage-layout.js' ? '?v=20261210-4' : '';
    script.src = new URL(`${fileName}${version}`, scriptUrl).href;
    script.defer = true;
    script.dataset.relaxumScript = fileName;
    document.head.append(script);
  }
});

const canonicalUrl = new URL(window.location.pathname, 'https://nkusijo.github.io/Relaxumwebsite/').href;
let canonical = document.querySelector('link[rel="canonical"]');
if (!canonical) {
  canonical = document.createElement('link');
  canonical.rel = 'canonical';
  document.head.append(canonical);
}
canonical.href = canonicalUrl;

const addMeta = (attributes) => {
  const key = attributes.property ? 'property' : 'name';
  const value = attributes.property || attributes.name;
  let meta = document.querySelector(`meta[${key}="${value}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(key, value);
    document.head.append(meta);
  }
  meta.content = attributes.content;
};

const pageTitle = document.title || 'Relaxum — Music, Books & Learning';
const pageDescription = document.querySelector('meta[name="description"]')?.content ||
  'Relaxum brings music, books, learning and upcoming YouTube programmes together.';

addMeta({ name: 'robots', content: 'index, follow, max-image-preview:large' });
addMeta({ property: 'og:type', content: 'website' });
addMeta({ property: 'og:site_name', content: 'Relaxum' });
addMeta({ property: 'og:title', content: pageTitle });
addMeta({ property: 'og:description', content: pageDescription });
addMeta({ property: 'og:url', content: canonicalUrl });
addMeta({ name: 'twitter:card', content: 'summary' });
addMeta({ name: 'twitter:title', content: pageTitle });
addMeta({ name: 'twitter:description', content: pageDescription });

if (/academy-success\.html$/i.test(window.location.pathname)) {
  addMeta({ name: 'robots', content: 'noindex, follow' });
}

if (!document.querySelector('script[data-relaxum-seo="organization"]')) {
  const organization = document.createElement('script');
  organization.type = 'application/ld+json';
  organization.dataset.relaxumSeo = 'organization';
  organization.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Relaxum',
    url: 'https://nkusijo.github.io/Relaxumwebsite/',
    description: 'Music, books, learning and mentoring resources.'
  });
  document.head.append(organization);
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

if (!document.querySelector('.skip-link')) {
  const skip = document.createElement('a');
  skip.className = 'skip-link';
  skip.href = '#main';
  skip.textContent = 'Skip to content';
  document.body.prepend(skip);
}

const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.site-header nav a').forEach((link) => {
  const href = link.getAttribute('href') || '';
  const linkPath = href.split('#')[0].split('/').pop();
  if (linkPath && linkPath.toLowerCase() === currentPath.toLowerCase()) {
    link.setAttribute('aria-current', 'page');
  }
});

const primaryNav = document.querySelector('.site-header nav');
if (primaryNav && !primaryNav.querySelector('.academy-nav-group')) {
  const links = Array.from(primaryNav.querySelectorAll('a'));
  const fileNameFor = (link) => (link?.getAttribute('href') || '').split('#')[0].split('/').pop().toLowerCase();
  const academyLink = links.find((link) => fileNameFor(link) === 'academy.html');

  if (academyLink) {
    const courseLink = links.find((link) => fileNameFor(link) === 'courses.html');
    const showcaseLink = links.find((link) => fileNameFor(link) === 'showcase.html');
    const group = document.createElement('div');
    group.className = 'academy-nav-group';
    const toggle = document.createElement('button');
    toggle.className = 'academy-nav-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Open Academy submenu');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<span aria-hidden="true">⌄</span>';
    const submenu = document.createElement('div');
    submenu.className = 'academy-submenu';
    submenu.id = 'academy-submenu';
    submenu.hidden = true;

    const addSubmenuLink = (existingLink, label, href) => {
      const link = existingLink || document.createElement('a');
      link.textContent = label;
      link.href = href;
      link.removeAttribute('aria-current');
      if (currentPath.toLowerCase() === href.toLowerCase()) link.setAttribute('aria-current', 'page');
      submenu.append(link);
      if (existingLink) existingLink.remove();
    };

    addSubmenuLink(courseLink, 'Courses', 'courses.html');
    addSubmenuLink(showcaseLink, 'Showcase', 'showcase.html');
    toggle.setAttribute('aria-controls', submenu.id);
    group.append(academyLink, toggle, submenu);
    primaryNav.insertBefore(group, academyLink);

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Open Academy submenu' : 'Close Academy submenu');
      submenu.hidden = isOpen;
      group.classList.toggle('is-open', !isOpen);
    });
    document.addEventListener('click', (event) => {
      if (!group.contains(event.target)) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open Academy submenu');
        submenu.hidden = true;
        group.classList.remove('is-open');
      }
    });
    group.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open Academy submenu');
        submenu.hidden = true;
        group.classList.remove('is-open');
        toggle.focus();
      }
    });
  }
}

// GTranslate language selector. Keep 'rw' as the internal language code,
// but display the requested full language name to visitors.
if (primaryNav && !document.querySelector('.language-switcher')) {
  const switcher = document.createElement('div');
  switcher.className = 'language-switcher';
  switcher.setAttribute('aria-label', 'Choose website language');
  const wrapper = document.createElement('div');
  wrapper.className = 'gtranslate_wrapper';
  switcher.append(wrapper);
  primaryNav.append(switcher);

  window.gtranslateSettings = {
    default_language: 'en',
    languages: ['en', 'fr', 'de', 'es', 'it', 'pt', 'no', 'sv', 'sw', 'rw'],
    wrapper_selector: '.gtranslate_wrapper',
    switcher_horizontal_position: 'right',
    switcher_vertical_position: 'top'
  };

  if (!document.querySelector('script[data-relaxum-language="gtranslate"]')) {
    const translator = document.createElement('script');
    translator.src = 'https://cdn.gtranslate.net/widgets/latest/dropdown.js';
    translator.defer = true;
    translator.dataset.relaxumLanguage = 'gtranslate';
    document.head.append(translator);
  }

  const showKinyarwandaName = () => {
    document.querySelectorAll('.gtranslate_wrapper option, .gtranslate_wrapper a, .gtranslate_wrapper button, .gtranslate_wrapper span').forEach((element) => {
      if ((element.value === 'rw' || element.getAttribute('data-lang') === 'rw' || element.textContent.trim().toLowerCase() === 'rw')) {
        if ('value' in element && element.tagName === 'OPTION') element.textContent = 'Kinyarwanda';
        else element.textContent = 'Kinyarwanda';
      }
    });
  };
  showKinyarwandaName();
  const languageObserver = new MutationObserver(showKinyarwandaName);
  languageObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
  window.setTimeout(() => languageObserver.disconnect(), 30000);
}

document.querySelectorAll('img').forEach((image) => {
  if (!image.hasAttribute('loading')) image.loading = 'lazy';
  if (!image.hasAttribute('decoding')) image.decoding = 'async';
});

const registrationForm = document.querySelector('.registration-form');
if (registrationForm) {
  const notice = registrationForm.querySelector('.registration-notice');
  const submitButton = registrationForm.querySelector('.registration-submit');
  const configUrl = new URL('academy-form-config.json', scriptUrl);

  const setNotice = (message) => {
    if (notice) {
      notice.textContent = message;
      notice.setAttribute('aria-live', 'polite');
    }
  };

  fetch(configUrl)
    .then((response) => {
      if (!response.ok) throw new Error('Form configuration could not be loaded.');
      return response.json();
    })
    .then((config) => {
      let endpoint;
      try { endpoint = new URL(config.academyFormEndpoint); } catch { return; }
      if (endpoint.protocol !== 'https:' && endpoint.protocol !== 'http:') return;

      registrationForm.action = endpoint.href;
      registrationForm.method = 'post';
      registrationForm.enctype = 'application/x-www-form-urlencoded';

      ['_subject', '_next'].forEach((name) => {
        if (!registrationForm.querySelector(`[name="${name}"]`)) {
          const field = document.createElement('input');
          field.type = 'hidden';
          field.name = name;
          field.value = name === '_subject'
            ? 'Relaxum Academy — Student registration'
            : new URL('academy-success.html', scriptUrl).href;
          registrationForm.append(field);
        }
      });

      registrationForm.querySelectorAll('input, select, textarea').forEach((field) => {
        if (field.type !== 'hidden') field.disabled = false;
      });
      ['name', 'email', 'topic'].forEach((name) => {
        const field = registrationForm.querySelector(`[name="${name}"]`);
        if (field) field.required = true;
      });
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.type = 'submit';
        submitButton.textContent = 'Send registration interest';
      }
      setNotice('The form service is configured. Your details will be sent securely when you submit.');
    })
    .catch(() => {
      setNotice('Registration is not active right now. The preview form is unavailable, and no information has been sent.');
    });
}
