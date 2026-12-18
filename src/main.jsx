import { hydrateRoot } from 'react-dom/client';
import { splashSeen } from './components/Splash.jsx';

// Each page is its own chunk, so a visitor downloads only the page they open (the HTML preloads it).
const pages = import.meta.glob('./pages/*.jsx');

// Clear CacheStorage once every 24 hours.
try {
  const lastClear = localStorage.getItem('lastCacheClear');
  const now = Date.now();
  if (!lastClear || now - parseInt(lastClear) >= 24 * 60 * 60 * 1000) {
    if ('caches' in window) {
      caches.keys().then((names) => names.forEach((name) => caches.delete(name)));
    }
    localStorage.setItem('lastCacheClear', now.toString());
  }
} catch (_error) {
  // Storage unavailable: skip.
}

// Repeat visit: hide the splash before hydration so it never flashes; <Splash> removes it once React runs.
if (splashSeen()) document.documentElement.classList.add('splash-seen');

// Deep link (#id): once everything has loaded, scroll the target just below the header.
window.addEventListener('load', () => {
  if (!window.location.hash) return;
  const target = document.querySelector(window.location.hash);
  if (!target) return;
  setTimeout(() => {
    const headerHeight = document.querySelector('.header').offsetHeight || 110;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - headerHeight, behavior: 'smooth' });
  }, 100);
});

const root = document.getElementById('root');
pages[`./pages/${root.dataset.page}.jsx`]().then(({ default: Page }) => hydrateRoot(root, <Page />));
