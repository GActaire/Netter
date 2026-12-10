/* ============ pwa.js — Netter en appli (version GitHub seulement) ============
   Le service worker garde l'appli hors ligne et la met à jour toute seule ; le bouton « Installer » met l'icône
   sur l'écran d'accueil. Dans la version privée (artifact), rien de tout ça ne tourne. */
const Pwa = {
  prompt: null,
  enCours: () => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } },
  ios: () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
  dispo: () => BUILD === 'public' && typeof navigator !== 'undefined' && 'serviceWorker' in navigator && /^https:$|^http:$/.test(location.protocol) && window.top === window.self,
  init() {
    if (!this.dispo()) return;
    try {
      navigator.serviceWorker.register('sw.js').then((reg) => {
        reg.addEventListener('updatefound', () => {
          const w = reg.installing;
          if (!w || !navigator.serviceWorker.controller) return;
          w.addEventListener('statechange', () => { if (w.state === 'activated') toast('Netter vient de se mettre à jour.', 'ok'); });
        });
      }).catch(() => {});
    } catch (e) { /* pas de service worker ici : l'appli marche quand même */ }
    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); this.prompt = e; document.body.classList.add('installable'); });
    window.addEventListener('appinstalled', () => { this.prompt = null; document.body.classList.remove('installable'); toast('Netter est installé : retrouve-le sur ton écran d\'accueil.', 'ok'); });
  },
  installer() {
    if (!this.prompt) return Promise.resolve(false);
    const p = this.prompt; this.prompt = null; document.body.classList.remove('installable');
    p.prompt();
    return p.userChoice.then((c) => c && c.outcome === 'accepted').catch(() => false);
  },
  /* La ligne « Appli » des réglages */
  ligne() {
    if (BUILD !== 'public') return '';
    let droite;
    if (this.enCours()) droite = `<span class="fine">${ico('check')} Installée</span>`;
    else if (this.prompt) droite = `<button class="btn" id="pwa-inst">Installer Netter</button>`;
    else if (this.ios()) droite = `<p class="fine">Dans Safari : bouton Partager, puis « Sur l'écran d'accueil ».</p>`;
    else droite = `<p class="fine">Dans Chrome : menu ⋮, puis « Installer l'application ».</p>`;
    return `<div class="setrow"><span>Appli</span>${droite}</div>`;
  },
  lier(apres) {
    const b = document.getElementById('pwa-inst');
    if (b) b.onclick = () => this.installer().then(apres);
  },
};
