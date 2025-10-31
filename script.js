// script.js
document.addEventListener('DOMContentLoaded', () => {
  // Display current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Copy address to clipboard
  const copyBtn = document.getElementById('copyBtn');
  const addressText = document.getElementById('addressText');

  copyBtn.addEventListener('click', async () => {
    const text = addressText.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = 'Copied!';
      setTimeout(()=> copyBtn.textContent = 'Copy', 1500);
    } catch {
      copyBtn.textContent = 'Failed';
      setTimeout(()=> copyBtn.textContent = 'Copy', 1500);
    }
  });

  // Show/hide extra info
  const showMore = document.getElementById('showMore');
  const moreArea = document.getElementById('moreArea');
  showMore.addEventListener('click', () => {
    moreArea.hidden = !moreArea.hidden;
    showMore.textContent = moreArea.hidden ? 'Show More' : 'Hide';
  });

  // Theme toggle (light/dark)
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  function setTheme(mode) {
    if (mode === 'dark') {
      root.setAttribute('data-theme', 'dark');
      themeToggle.setAttribute('aria-pressed', 'true');
    } else {
      root.removeAttribute('data-theme');
      themeToggle.setAttribute('aria-pressed', 'false');
    }
    localStorage.setItem('siteTheme', mode);
  }

  const saved = localStorage.getItem('siteTheme');
  if (saved) setTheme(saved);
  else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
  }

  themeToggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    setTheme(isDark ? 'light' : 'dark');
  });
});
