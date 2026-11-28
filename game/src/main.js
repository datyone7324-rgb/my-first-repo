import { Game } from './game.js';

function boot() {
  const canvas = document.getElementById('view');
  try {
    const game = new Game(canvas);
    window.__game = game; // exposed for automated QA scripts
  } catch (e) {
    console.error(e);
    const el = document.getElementById('fatal');
    el.textContent = 'This device could not start WebGL. ' + (e && e.message ? e.message : '');
    el.style.display = 'flex';
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
