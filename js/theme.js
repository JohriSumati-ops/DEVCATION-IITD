/* ============================================================
   THEME MANAGEMENT
   ============================================================ */

const THEME_KEY = 'citadel-theme';
const DARK_THEME = 'dark';
const LIGHT_THEME = 'light';

/**
 * Initialize theme system
 */
function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = savedTheme || (prefersDark ? DARK_THEME : LIGHT_THEME);
  
  applyTheme(theme);
  updateThemeToggle(theme);
}

/**
 * Apply theme to document
 */
function applyTheme(theme) {
  const html = document.documentElement;
  html.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  updateThemeToggle(theme);
}

/**
 * Toggle between light and dark themes
 */
function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme') || DARK_THEME;
  const newTheme = currentTheme === DARK_THEME ? LIGHT_THEME : DARK_THEME;
  
  applyTheme(newTheme);
  showToast(`Switched to ${newTheme} mode`, newTheme === DARK_THEME ? '🌙' : '☀️');
}

/**
 * Update theme toggle button display
 */
function updateThemeToggle(theme) {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  
  const sun = toggle.querySelector('.sun');
  const moon = toggle.querySelector('.moon');
  
  if (theme === LIGHT_THEME) {
    if (sun) sun.style.display = 'inline';
    if (moon) moon.style.display = 'none';
  } else {
    if (sun) sun.style.display = 'none';
    if (moon) moon.style.display = 'inline';
  }
}

/**
 * Listen for system theme changes
 */
function setupThemeMediaListener() {
  const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
  
  darkModeQuery.addEventListener('change', (e) => {
    if (!localStorage.getItem(THEME_KEY)) {
      applyTheme(e.matches ? DARK_THEME : LIGHT_THEME);
    }
  });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initTheme);
setupThemeMediaListener();
