(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try { preference = localStorage.getItem('dmc-theme'); } catch (_) {}
  function apply(theme) {
    root.dataset.theme = theme;
    const button = document.querySelector('.theme-toggle');
    if (button) {
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
      button.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode');
    }
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#11191f' : '#f7f9fa';
  }
  const valid = () => preference === 'dark' || preference === 'light';
  apply(valid() ? preference : system.matches ? 'dark' : 'light');
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    button.hidden = false;
    apply(root.dataset.theme);
    button.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('dmc-theme', preference); } catch (_) {}
      apply(preference);
    });
  });
  system.addEventListener('change', () => { if (!valid()) apply(system.matches ? 'dark' : 'light'); });
})();
