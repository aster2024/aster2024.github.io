(() => {
  const root = document.documentElement;
  const theme = document.getElementById('theme');
  theme.hidden = false;
  theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
    try { localStorage.setItem('theme', root.dataset.theme); } catch (_) {}
  });

  const archives = document.getElementById('archives');
  const earlier = document.getElementById('earlier');
  earlier.hidden = true;
  archives.hidden = false;
  archives.addEventListener('click', () => {
    earlier.hidden = !earlier.hidden;
    archives.setAttribute('aria-expanded', !earlier.hidden);
    archives.textContent = earlier.hidden ? 'All news' : 'Recent only';
  });

  const nav = [...document.querySelectorAll('nav a')];
  const sections = nav.map(link => document.getElementById(link.hash.slice(1)));
  function showSection() {
    let active = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 132) active = i;
    });
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) active = nav.length - 1;
    nav.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  showSection();
  window.addEventListener('scroll', showSection, {passive: true});
  window.addEventListener('resize', showSection);
})();
