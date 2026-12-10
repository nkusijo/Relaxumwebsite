const licensedRecordings = [
  {
    title: 'Bach Cello Suite No. 1 in G, BWV 1007',
    performer: 'Colin Carr',
    license: 'CC BY-NC 3.0',
    detail: 'MIT OpenCourseWare recording',
    page: 'https://archive.org/details/MIT21M_065F07',
    audio: 'https://archive.org/download/MIT21M_065F07/06bach_cello_suiteno1_ing_minorcolin_carr.mp3'
  },
  {
    title: 'Symphony No. 5, 1st Movement',
    performer: 'Musopen Symphony Orchestra',
    license: 'CC0',
    detail: 'Musopen recording',
    page: 'https://musopen.org/music/1399-symphony-no-5-op-67/',
    audio: 'https://cdn.musopen.org/media/audio/downloads/33104/Beethoven_-_Symphony_no_5__1st_movement.mp3'
  },
  {
    title: 'Waltz of the Flowers',
    performer: 'United States Air Force Band',
    license: 'CC BY 3.0',
    detail: 'Wikimedia Commons recording',
    page: 'https://commons.wikimedia.org/wiki/File:Tchaikovsky_-_Nutcracker_-_Waltz_of_the_Flowers.ogg',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Tchaikovsky_-_Nutcracker_-_Waltz_of_the_Flowers.ogg'
  }
];

const renderLicensedMusic = () => {
  const section = document.getElementById('music');
  if (!section) return;

  const grid = section.querySelector('.music-grid');
  if (!grid) return;

  licensedRecordings.forEach((recording) => {
    const article = document.createElement('article');
    article.className = 'music-card';
    article.innerHTML = `
      <span class="music-public-domain">${recording.license}</span>
      <h3>${recording.title}</h3>
      <p class="music-composer">${recording.performer}</p>
      <p class="music-detail">${recording.detail}</p>
      <audio controls preload="none" src="${recording.audio}">
        Your browser does not support embedded audio.
      </audio>
      <a class="music-source" href="${recording.page}" target="_blank" rel="noopener noreferrer">View recording and licence →</a>
    `;
    grid.append(article);
  });
};

renderLicensedMusic();
