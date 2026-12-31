// Runs before the first paint, so a saved theme never flashes the other one.
(() => {
  let saved = null;
  try { saved = localStorage.getItem('vlcm-admin-theme'); } catch { /* storage blocked: follow the system */ }
  const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();
