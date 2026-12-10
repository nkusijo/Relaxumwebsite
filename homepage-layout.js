(() => {
  const sitePages = [
    { title: 'Home', url: 'index.html#home', keywords: 'relaxum welcome home' },
    { title: 'News and updates', url: 'index.html#news', keywords: 'international Rwanda national news feeds updates' },
    { title: 'YouTube programmes', url: 'index.html#programmes', keywords: 'youtube videos programme schedule' },
    { title: 'Music', url: 'index.html#music', keywords: 'music recordings listen' },
    { title: 'Books', url: 'index.html#books', keywords: 'books reading' },
    { title: 'Academy', url: 'academy.html', keywords: 'academy learning mentor courses showcase' },
    { title: 'Courses', url: 'courses.html', keywords: 'courses learning students' },
    { title: 'Showcase', url: 'showcase.html', keywords: 'showcase talent video audio articles' },
    { title: 'Mentor', url: 'mentor.html', keywords: 'mentor guidance' },
    { title: 'About Relaxum', url: 'index.html#about', keywords: 'about' },
    { title: 'Contact', url: 'index.html#contact', keywords: 'contact' }
  ];

  const header = document.querySelector('.site-header');
  const nav = header?.querySelector('nav');
  if (header && nav && !header.querySelector('.header-tools')) {
    const tools = document.createElement('div');
    tools.className = 'header-tools';
    const searchForm = document.createElement('form');
    searchForm.className = 'site-search';
    searchForm.setAttribute('role', 'search');
    searchForm.innerHTML = '<label class="visually-hidden" for="relaxum-search">Search Relaxum</label><input id="relaxum-search" type="search" placeholder="Search or research…" autocomplete="off"><button type="submit" aria-label="Search">⌕</button><div class="site-search-results" role="status" aria-live="polite" hidden></div>';
    tools.append(searchForm);
    const languageSwitcher = nav.querySelector('.language-switcher');
    if (languageSwitcher) tools.append(languageSwitcher);
    header.append(tools);

    const searchInput = searchForm.querySelector('input');
    const results = searchForm.querySelector('.site-search-results');
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const query = searchInput.value.trim().toLocaleLowerCase();
      results.replaceChildren();
      if (!query) {
        results.textContent = 'Enter a word or topic to search Relaxum.';
        results.hidden = false;
        return;
      }
      const matches = sitePages.filter((page) => `${page.title} ${page.keywords}`.toLocaleLowerCase().includes(query));
      if (!matches.length) {
        results.textContent = 'No matching Relaxum pages found. Try another search.';
      } else {
        const list = document.createElement('ul');
        matches.forEach((page) => {
          const item = document.createElement('li');
          const link = document.createElement('a');
          link.href = page.url;
          link.textContent = page.title;
          item.append(link);
          list.append(item);
        });
        results.append(list);
      }
      results.hidden = false;
    });
    searchInput.addEventListener('input', () => {
      if (!searchInput.value.trim()) results.hidden = true;
    });
    document.addEventListener('click', (event) => {
      if (!searchForm.contains(event.target)) results.hidden = true;
    });
  }

  const main = document.querySelector('main#main');
  if (!main || !/^(?:index\.html)?$/i.test(window.location.pathname.split('/').pop() || 'index.html')) return;
  document.body.classList.add('relaxum-home');

  // Make the app shortcuts prominent and link external services directly.
  const addAppStyles = () => {
    if (document.getElementById('relaxum-app-shortcut-styles')) return;
    const style = document.createElement('style');
    style.id = 'relaxum-app-shortcut-styles';
    style.textContent = `
      .app-rail-content .app-shortcut{display:flex!important;width:100%;min-height:48px!important;align-items:center;gap:12px;padding:8px 10px!important;margin:4px 0!important;border:1px solid #e6eaf2;border-radius:10px;background:#fff;color:#17243b;font-size:14px!important;font-weight:700;}
      .app-rail-content .app-shortcut:hover,.app-rail-content .app-shortcut:focus-visible{border-color:#b9c9ed;background:#f4f7ff;color:#1746a2;}
      .app-rail-content .app-shortcut span:first-child{width:32px!important;height:32px!important;flex:0 0 32px;display:grid;place-items:center;border-radius:9px;background:#eef3ff;color:#1746a2;font-size:17px!important;font-weight:900;}
      .app-rail-content .app-shortcut .google-app-icon{background:#fff;color:#4285f4!important;font-family:Arial,sans-serif;font-size:22px!important;}
    `;
    document.head.append(style);
  };
  addAppStyles();

  if (main.querySelector('.relaxum-home-grid')) {
    const existingPanel = main.querySelector('.imigongo-panel');
    if (existingPanel) existingPanel.replaceChildren();
    return;
  }

  const layout = document.createElement('div');
  layout.className = 'relaxum-home-grid';
  const leftRail = document.createElement('aside');
  leftRail.className = 'home-app-rail';
  leftRail.setAttribute('aria-label', 'Relaxum app links');
  leftRail.innerHTML = `
    <div class="imigongo-panel" role="img" aria-label="Decorative geometric pattern"></div>
    <div class="app-rail-content"><p class="rail-eyebrow">Explore Relaxum</p><h2>Apps & sections</h2>
      <a class="app-shortcut" href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span><span>YouTube</span></a>
      <a class="app-shortcut" href="https://www.google.com/" target="_blank" rel="noopener noreferrer"><span class="google-app-icon" aria-hidden="true">G</span><span>Google</span></a>
      <a class="app-shortcut" href="#music"><span aria-hidden="true">♫</span><span>Music</span></a>
      <a class="app-shortcut" href="#books"><span aria-hidden="true">▤</span><span>Books</span></a>
      <a class="app-shortcut" href="academy.html"><span aria-hidden="true">✦</span><span>Academy</span></a>
      <p class="app-connection-note">More app links can be added when you choose the services.</p>
    </div>`;

  const content = document.createElement('div');
  content.className = 'home-main-content';
  const rightRail = document.createElement('aside');
  rightRail.className = 'home-ad-rail';
  rightRail.setAttribute('aria-label', 'Advertising space');
  rightRail.innerHTML = '<section class="ad-placeholder"><p class="rail-eyebrow">Reserved space</p><h2>Google Ads</h2><div class="ad-placeholder-lines" aria-hidden="true"><i></i><i></i><i></i></div><p>Advertising will appear here after an AdSense account and approved ad unit are connected.</p></section>';

  Array.from(main.children).forEach((child) => content.append(child));
  layout.append(leftRail, content, rightRail);
  main.append(layout);

  const feeds = document.createElement('section');
  feeds.className = 'news-feeds-section';
  feeds.setAttribute('aria-labelledby', 'news-feeds-title');
  feeds.innerHTML = `
    <div class="news-feeds-heading"><p class="rail-eyebrow">News from around the world and home</p><h2 id="news-feeds-title">News Feeds</h2><p>International and national updates will be presented here.</p></div>
    <div class="news-feeds-grid">
      <article class="news-feed-card"><span class="feed-label">International</span><h3>World News</h3><p>A dedicated space for international headlines. A trusted RSS/feed source still needs to be selected and connected.</p><a href="https://www.bbc.com/news/world" target="_blank" rel="noopener noreferrer">Visit BBC World News <span aria-hidden="true">↗</span></a></article>
      <article class="news-feed-card"><span class="feed-label">National</span><h3>National News</h3><p>A dedicated space for national headlines. The preferred news source still needs to be selected and connected.</p><a href="https://www.rba.co.rw/" target="_blank" rel="noopener noreferrer">Visit Rwanda Broadcasting Agency <span aria-hidden="true">↗</span></a></article>
    </div>
    <p class="news-feed-note">These are source links, not live embedded feeds yet. Live headlines can be added after confirming the feed sources and their terms.</p>`;
  content.append(feeds);
})();
