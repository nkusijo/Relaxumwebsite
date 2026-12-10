/* Stage 2: Music and Books catalog enhancements */

const collectionStyles = document.createElement('link');
collectionStyles.rel = 'stylesheet';
collectionStyles.href = new URL('collections.css', document.currentScript?.src || new URL('app.js', document.baseURI)).href;
collectionStyles.dataset.relaxumCollection = 'true';
document.head.append(collectionStyles);

const catalogData = {
  music: {
    eyebrow: 'Music',
    title: 'Explore the music collection',
    introduction: 'Discover upcoming releases and curated listening selections from Relaxum.',
    status: 'Release catalogue in preparation',
    items: [
      { label: 'New releases', text: 'Song and album announcements will appear here when release details are confirmed.' },
      { label: 'Listening themes', text: 'Calm, inspiration, reflection and uplifting collections will be organised for easy discovery.' },
      { label: 'Artist stories', text: 'Approved artist profiles and release notes will be added before public launch.' }
    ]
  },
  books: {
    eyebrow: 'Books',
    title: 'Explore the book collection',
    introduction: 'Browse planned digital and print editions, and prepare for upcoming reading programmes.',
    status: 'Catalogue in preparation',
    items: [
      { label: 'Digital editions', text: 'Digital formats and platform availability will be published when confirmed.' },
      { label: 'Print editions', text: 'Print titles and ordering options will be listed after publication arrangements are complete.' },
      { label: 'Reading themes', text: 'Selected reading lists will cover learning, creativity, wellbeing and personal growth.' }
    ]
  }
};

function renderCollection(sectionId) {
  const section = document.getElementById(sectionId);
  const data = catalogData[sectionId];
  if (!section || !data) return;

  section.className = 'collection-section';
  section.innerHTML = `
    <div class="collection-heading">
      <p class="eyebrow">${data.eyebrow}</p>
      <h2>${data.title}</h2>
      <p>${data.introduction}</p>
      <span class="collection-status">${data.status}</span>
    </div>
    <div class="collection-grid">
      ${data.items.map((item, index) => `
        <article class="collection-card">
          <span class="collection-number">${String(index + 1).padStart(2, '0')}</span>
          <h3>${item.label}</h3>
          <p>${item.text}</p>
        </article>
      `).join('')}
    </div>
  `;
}

renderCollection('music');
renderCollection('books');
