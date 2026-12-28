// AOG Feldeditor – als App installieren (Progressive Web App)
// Knopf „Installieren“ oben rechts erscheint nur, wenn der Browser es anbietet (Chrome/Edge) bzw. auf iPhone/iPad mit Hinweis.
// In der Einzeldatei (file://) gibt es keinen Service Worker und keinen Knopf.

let pwaPrompt = null;
const pwaBtn = $('btnInstall');
const pwaStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const pwaIos = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol))
  navigator.serviceWorker.register('sw.js').catch(e => console.warn('Service Worker:', e));

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();                                     // eigenen Knopf zeigen statt Browser-Hinweis
  pwaPrompt = e;
  pwaBtn.hidden = false;
});
window.addEventListener('appinstalled', () => { pwaPrompt = null; pwaBtn.hidden = true; setStatus(t('pwaDone'), 'ok'); });

if (pwaIos && !pwaStandalone() && /^https?:$/.test(location.protocol)) pwaBtn.hidden = false;   // Safari: nur über „Teilen“

pwaBtn.onclick = async () => {
  if (pwaPrompt) {
    const p = pwaPrompt; pwaPrompt = null;
    p.prompt();
    const r = await p.userChoice;
    if (r.outcome !== 'accepted') pwaPrompt = null;        // Chrome bietet es später wieder an (neues Ereignis)
    pwaBtn.hidden = true;
  } else if (pwaIos) setStatus(t('pwaIos'), 'warn');
};
