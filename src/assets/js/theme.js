/* Light is the default. Color mode changes apply only to the current page. */
(() => {
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let button;

  const applyMode = (value) => {
    const dark = value === 'dark';
    root.dataset.bsTheme = dark ? 'dark' : 'light';
    if (themeColor) themeColor.content = dark ? '#151a1f' : '#ffffff';
    if (button) {
      const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', label);
      button.title = label;
    }
  };

  applyMode('light');

  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('[data-theme-toggle]');
    if (!button) return;
    applyMode(root.dataset.bsTheme);
    button.hidden = false;
    button.addEventListener('click', () => {
      const mode = root.dataset.bsTheme === 'dark' ? 'light' : 'dark';
      applyMode(mode);
    });
  });
})();
