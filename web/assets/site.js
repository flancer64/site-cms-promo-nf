const root = document.documentElement;
const themeButton = document.querySelector('[data-theme-toggle]');

function getTheme() {
  if (root.dataset.theme === 'light' || root.dataset.theme === 'dark') return root.dataset.theme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function updateThemeButton() {
  const nextTheme = getTheme() === 'dark' ? 'light' : 'dark';
  themeButton.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
  themeButton.setAttribute('title', `Switch to ${nextTheme} theme`);
}

if (themeButton) {
  themeButton.hidden = false;
  updateThemeButton();
  themeButton.addEventListener('click', () => {
    const nextTheme = getTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem('site-theme', nextTheme);
    } catch (error) {
      console.info('Theme preference could not be saved for the next visit.', error);
    }
    updateThemeButton();
  });
}
