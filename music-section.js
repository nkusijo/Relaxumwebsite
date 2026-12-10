const publicDomainRecordings = [
  {
    title: 'Symphony No. 5, 1st Movement',
    composer: 'Ludwig van Beethoven',
    detail: 'United States Marine Band recording',
    page: 'https://commons.wikimedia.org/wiki/File:Beethoven_-_symphony_no._5_in_c_minor,_op._67_-_i._allegro_con_brio.ogg',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/b/b6/Beethoven_-_symphony_no._5_in_c_minor,_op._67_-_i._allegro_con_brio.ogg'
  },
  {
    title: 'Clair de lune',
    composer: 'Claude Debussy',
    detail: 'Public-domain performance recording',
    page: 'https://commons.wikimedia.org/wiki/File:Debussy_-_Suite_bergamasque_-_3._Clair_de_Lune.ogg',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Debussy_-_Suite_bergamasque_-_3._Clair_de_Lune.ogg'
  },
  {
    title: 'Brandenburg Concerto No. 3, 1st Movement',
    composer: 'Johann Sebastian Bach',
    detail: 'United States Air Force Band recording',
    page: 'https://commons.wikimedia.org/wiki/File:Bach_BWV_1048_Brandenburg_Concerto_No_3_in_G_major_-_1._Allegro.ogg',
    audio: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Bach_BWV_1048_Brandenburg_Concerto_No_3_in_G_major_-_1._Allegro.ogg'
  }
];

const renderPublicDomainMusic = () => {
  const section = document.getElementById('music');
  if (!section) return;

  section.className = 'music-section';
  section.setAttribute('aria-labelledby', 'music-title');
  section.innerHTML = `
    <div class="section-heading">
      <p class="eyebrow">Curated listening <span class="demo-label">Public domain</span></p>
      <h2 id="music-title">Three classical recordings</h2>
      <p>These recordings are shared from Wikimedia Commons for discovery and are not presented as Relaxum releases.</p>
    </div>
    <div class="music-grid">
      ${publicDomainRecordings.map((recording) => `
        <article class="music-card">
          <span class="music-public-domain">Public-domain recording</span>
          <h3>${recording.title}</h3>
          <p class="music-composer">${recording.composer}</p>
          <p class="music-detail">${recording.detail}</p>
          <audio controls preload="none" src="${recording.audio}">
            Your browser does not support embedded audio.
          </audio>
          <a class="music-source" href="${recording.page}" target="_blank" rel="noopener noreferrer">View source and licence on Wikimedia Commons →</a>
        </article>
      `).join('')}
    </div>
  `;
};

renderPublicDomainMusic();
