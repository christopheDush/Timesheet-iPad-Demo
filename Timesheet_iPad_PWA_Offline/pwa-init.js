/* Demo-only PWA registration. Does not transmit data. */
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.warn('Offline installation unavailable:', error.message);
    });
  });
}
