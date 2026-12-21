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

  const filters = document.querySelector('.filters');
  const buttons = filters.querySelectorAll('button');
  const more = document.querySelectorAll('.additional');
  const applyFilter = (all) => {
    buttons.forEach(b => b.setAttribute('aria-pressed', (b.dataset.filter === 'all') === all));
    more.forEach(entry => entry.hidden = !all);
  };
  const linkedPaper = () => document.getElementById(location.hash.slice(1));
  filters.hidden = false;
  buttons.forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.filter === 'all')));
  applyFilter(Boolean(linkedPaper()?.matches('.additional')));
  window.addEventListener('hashchange', () => {
    const entry = linkedPaper();
    if (entry?.matches('.additional[hidden]')) {
      applyFilter(true);
      entry.scrollIntoView();
    }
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
