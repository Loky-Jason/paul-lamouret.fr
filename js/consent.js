/**
 * BANNIÈRE DE CONSENTEMENT — Portfolio Paul Lamouret
 * ──────────────────────────────────────────────────
 * Conforme RGPD / CNIL — Google Consent Mode v2.
 *
 * Le fichier gtag.js de Google Analytics n'est PAS chargé tant que le
 * visiteur n'a pas accepté : aucune requête vers Google avant son accord.
 * Le <head> des pages prépare seulement le consentement par défaut ('denied')
 * dans window.dataLayer.
 *   — « Accepter » → mise à jour du consentement + chargement de gtag.js
 *   — « Refuser »  → rien n'est chargé ni collecté
 *
 * Le choix est mémorisé dans localStorage ('cookieConsent'). Un lien
 * « Gérer les cookies » (attribut data-cookie-settings) permet de le retirer.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'cookieConsent';
  var GA_ID = 'G-K46004C3VR';

  // Lecture défensive de localStorage (mode privé / cookies bloqués)
  function getChoice() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      return (v === 'granted' || v === 'denied') ? v : null;
    } catch (e) { return null; }
  }
  function setChoice(value) {
    try { localStorage.setItem(STORAGE_KEY, value); }
    catch (e) { /* silencieux : ne pas bloquer l'utilisateur */ }
  }
  function clearChoice() {
    try { localStorage.removeItem(STORAGE_KEY); }
    catch (e) { /* silencieux */ }
  }

  // Met à jour Google Consent Mode si gtag est disponible
  function updateConsent(granted) {
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        'analytics_storage': granted ? 'granted' : 'denied'
      });
    }
  }

  // Charge gtag.js une seule fois, uniquement après accord
  var gaLoaded = false;
  function loadAnalytics() {
    if (gaLoaded) { return; }
    gaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  // Supprime les cookies Google Analytics (_ga, _ga_XXXX) lors d'un refus
  function deleteAnalyticsCookies() {
    var host = location.hostname.split('.');
    var domains = ['', location.hostname, '.' + location.hostname];
    if (host.length > 2) { domains.push('.' + host.slice(-2).join('.')); }
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) { return; }
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' +
          (d ? '; domain=' + d : '');
      });
    });
  }

  var banner = null;

  function dismiss() {
    if (!banner) { return; }
    var b = banner;
    banner = null;
    b.classList.remove('visible');
    b.addEventListener('transitionend', function handler() {
      b.removeEventListener('transitionend', handler);
      if (b.parentNode) { b.parentNode.removeChild(b); }
    });
  }

  function showBanner() {
    if (banner) { return; }
    banner = document.createElement('div');
    banner.className = 'consent-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', 'Gestion des cookies');
    banner.innerHTML =
      '<div class="consent-inner">' +
        '<div class="consent-copy">' +
          '<span class="consent-eyebrow">Confidentialité</span>' +
          '<p class="consent-text">Ce site utilise des cookies de mesure d’audience (Google Analytics) ' +
          'pour comprendre la navigation et améliorer votre expérience. ' +
          'Aucune donnée n’est collectée sans votre accord.</p>' +
        '</div>' +
        '<div class="consent-actions">' +
          '<button type="button" class="consent-btn consent-btn-refuse" id="consent-refuse">Refuser</button>' +
          '<button type="button" class="consent-btn consent-btn-accept" id="consent-accept">Accepter</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(banner);

    // Affichage avec une légère temporisation (transition d'entrée)
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { if (banner) { banner.classList.add('visible'); } });
    });

    document.getElementById('consent-accept').addEventListener('click', function () {
      setChoice('granted');
      updateConsent(true);
      loadAnalytics();
      dismiss();
    });

    document.getElementById('consent-refuse').addEventListener('click', function () {
      var wasLoaded = gaLoaded;
      setChoice('denied');
      updateConsent(false);
      deleteAnalyticsCookies();
      dismiss();
      // gtag.js ne peut pas être déchargé : on recharge pour repartir sans lui
      if (wasLoaded) { location.reload(); }
    });
  }

  // Lien « Gérer les cookies » : retire le choix et rouvre la bannière
  document.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== document) {
      if (t.hasAttribute && t.hasAttribute('data-cookie-settings')) {
        e.preventDefault();
        clearChoice();
        showBanner();
        return;
      }
      t = t.parentNode;
    }
  });

  // Au chargement : accord déjà donné → analytics ; choix déjà fait → pas de bannière
  var choice = getChoice();
  if (choice === 'granted') { loadAnalytics(); }
  if (!choice) { showBanner(); }
})();
