/* Loaded in <head> so the page never flashes the wrong theme.
   A saved choice wins; otherwise it follows the visitor's local time. */
(() => {
  let saved = null;
  try { saved = localStorage.getItem('foxraft-theme'); } catch (e) {}
  const d = new Date(), h = d.getHours() + d.getMinutes() / 60;
  const night = saved ? saved === 'night' : (h >= 18.5 || h < 5.75);
  document.documentElement.classList.toggle('night', night);
})();
