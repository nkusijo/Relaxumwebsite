// Curated public-domain reading list for the Relaxum Books section.
const publicDomainBooks = [
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    year: '1813',
    source: 'Project Gutenberg eBook #1342',
    url: 'https://www.gutenberg.org/ebooks/1342'
  },
  {
    title: 'Frankenstein; or, The Modern Prometheus',
    author: 'Mary Wollstonecraft Shelley',
    year: '1818',
    source: 'Project Gutenberg eBook #84',
    url: 'https://www.gutenberg.org/ebooks/84'
  },
  {
    title: "Alice's Adventures in Wonderland",
    author: 'Lewis Carroll',
    year: '1865',
    source: 'Project Gutenberg eBook #11',
    url: 'https://www.gutenberg.org/ebooks/11'
  }
];

const renderPublicDomainBooks = () => {
  const section = document.getElementById('books');
  if (!section) return;

  section.className = 'books-section';
  section.setAttribute('aria-labelledby', 'books-title');
  section.innerHTML = `
    <div class="section-heading">
      <p class="eyebrow">Curated reading <span class="demo-label">Public domain</span></p>
      <h2 id="books-title">Three classics to discover</h2>
      <p>These public-domain works are included for readers to explore and are not presented as Relaxum publications.</p>
    </div>
    <div class="book-grid">
      ${publicDomainBooks.map((book) => `
        <article class="book-card">
          <span class="book-public-domain">Public domain</span>
          <h3>${book.title}</h3>
          <p class="book-author">By ${book.author}</p>
          <p class="book-year">First published ${book.year}</p>
          <a class="book-link" href="${book.url}" target="_blank" rel="noopener noreferrer" aria-label="Read ${book.title} at Project Gutenberg">
            Read on Project Gutenberg →
          </a>
          <small>${book.source}</small>
        </article>
      `).join('')}
    </div>
  `;
};

renderPublicDomainBooks();
