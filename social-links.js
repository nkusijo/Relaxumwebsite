(() => {
  const socialApps = [
    { name: 'Facebook', url: 'https://www.facebook.com/', icon: 'f', className: 'facebook' },
    { name: 'WhatsApp', url: `https://wa.me/?text=${encodeURIComponent('Visit Relaxum: https://nkusijo.github.io/Relaxumwebsite/')}`, icon: '◉', className: 'whatsapp' },
    { name: 'X', url: 'https://x.com/', icon: '𝕏', className: 'x' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/', icon: 'in', className: 'linkedin' },
    { name: 'TikTok', url: 'https://www.tiktok.com/', icon: '♪', className: 'tiktok' }
  ];

  const addSocialApps = () => {
    const container = document.querySelector('.app-rail-content');
    if (!container) return false;

    const panelHeading = container.querySelector('h2');
    if (panelHeading) panelHeading.textContent = 'You can find Relaxum on the following apps:';

    if (!document.getElementById('relaxum-social-app-styles')) {
      const style = document.createElement('style');
      style.id = 'relaxum-social-app-styles';
      style.textContent = `
        .app-rail-content h2{line-height:1.35}
        .social-app-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:12px 0 4px}
        .social-app-link{display:flex;align-items:center;gap:7px;min-width:0;min-height:40px;padding:6px 8px;border:1px solid #e6eaf2;border-radius:9px;background:#fff;color:#344054;font-size:12px;font-weight:700;text-decoration:none}
        .social-app-link:hover,.social-app-link:focus-visible{background:#f4f7ff;border-color:#b9c9ed;color:#1746a2}
        .social-app-icon{width:25px;height:25px;flex:0 0 25px;display:grid;place-items:center;border-radius:7px;background:#eef3ff;color:#1746a2;font-size:13px;font-weight:900}
        .social-app-icon.facebook{background:#1877f2;color:#fff}.social-app-icon.whatsapp{background:#25d366;color:#fff}.social-app-icon.linkedin{background:#0a66c2;color:#fff;font-size:10px}.social-app-icon.tiktok{background:#111;color:#fff}.social-app-icon.x{background:#111;color:#fff;font-size:15px}
        .social-app-note{grid-column:1/-1;margin:2px 0 0;color:#64718a;font-size:10px;line-height:1.5}
      `;
      document.head.append(style);
    }

    if (container.querySelector('.social-app-links')) return true;

    const heading = document.createElement('p');
    heading.className = 'rail-eyebrow social-app-heading';
    heading.textContent = 'Social apps';
    const links = document.createElement('div');
    links.className = 'social-app-links';
    links.setAttribute('aria-label', 'Social apps');
    socialApps.forEach((app) => {
      const link = document.createElement('a');
      link.className = 'social-app-link';
      link.href = app.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const icon = document.createElement('span');
      icon.className = `social-app-icon ${app.className}`;
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = app.icon;
      const label = document.createElement('span');
      label.textContent = app.name;
      link.append(icon, label);
      links.append(link);
    });
    const note = document.createElement('p');
    note.className = 'social-app-note';
    note.textContent = 'Send Relaxum’s official profile links to connect these apps to Relaxum pages.';
    links.append(note);

    const existingNote = container.querySelector('.app-connection-note');
    if (existingNote) existingNote.before(heading, links);
    else container.append(heading, links);
    return true;
  };

  if (addSocialApps()) return;
  const observer = new MutationObserver(() => {
    if (addSocialApps()) observer.disconnect();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  window.setTimeout(() => observer.disconnect(), 15000);
})();
