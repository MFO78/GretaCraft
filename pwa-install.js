'use strict';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch((err) => {
      console.warn('Service Worker registration failed:', err);
    });
  });
}

let deferredInstallPrompt = null;

function ensureInstallButton() {
  let btn = document.getElementById('btnInstallApp');
  if (!btn) {
    const startInner = document.querySelector('#startDialog .modal-inner');
    if (!startInner) return null;
    btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btnInstallApp';
    btn.className = 'secondary-btn';
    btn.textContent = '📲 INSTALL GRETACRAFT APP';
    btn.hidden = true;
    startInner.appendChild(btn);
  }
  return btn;
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  const btn = ensureInstallButton();
  if (btn) {
    btn.hidden = false;
    btn.onclick = async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      btn.hidden = true;
    };
  }
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  const btn = document.getElementById('btnInstallApp');
  if (btn) btn.hidden = true;
});
