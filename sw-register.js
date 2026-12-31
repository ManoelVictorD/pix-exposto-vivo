// Registro do service worker (ESP-07), sem telemetria.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => { /* ESP-17: sem service worker o dossie abre igual pela rede; offline e bonus, nao requisito da leitura */ });
  });
}
