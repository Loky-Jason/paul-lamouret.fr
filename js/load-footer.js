(function () {
  var html = '\
  <footer class="footer">\
    <div class="container">\
      <div class="footer-grid">\
        <div>\
          <span class="footer-eyebrow">\u00C0 propos</span>\
          <p class="footer-title">Pr\u00e9sentation</p>\
          <p class="footer-text">Micro-entrepreneur en \u00cele-de-France : conseil et automatisation de processus (no-code, IA), montage vid\u00e9o, cr\u00e9ation graphique et gestion de projet num\u00e9rique. Fondateur de The Project, association de jeux vid\u00e9o ind\u00e9pendants.</p>\
        </div>\
        <div>\
          <p class="footer-social-title">R\u00e9seaux</p>\
          <div class="footer-social-links">\
            <a href="https://www.linkedin.com/in/paul-lamouret/" target="_blank" rel="noopener noreferrer" class="footer-social-link">\
              <i class="fab fa-linkedin-in"></i><span>LinkedIn</span>\
            </a>\
            <a href="https://www.artstation.com/kenji-ashirogy" target="_blank" rel="noopener noreferrer" class="footer-social-link">\
              <i class="fab fa-artstation"></i><span>Artstation</span>\
            </a>\
          </div>\
        </div>\
      </div>\
    </div>\
    <div class="footer-bottom">\
      <span>All\u00e9e de Bellevue \u2014 94170 Le Perreux-sur-Marne</span>\
      <span>06 65 65 88 62</span>\
      <span>SIREN 132 947 250</span>\
      <span>\u00a9 Paul Lamouret \u2014 <a href="mentions-legales.html">Mentions l\u00e9gales</a> \u00b7 <a href="#" data-cookie-settings>G\u00e9rer les cookies</a></span>\
    </div>\
  </footer>\
  <button id="back-to-top" aria-label="Retour en haut" title="Retour en haut">\
    <i class="fas fa-arrow-up"></i>\
  </button>';

  document.body.insertAdjacentHTML('beforeend', html);

  // ===== RETOUR EN HAUT =====
  var btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', function () {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== BANNIÈRE DE CONSENTEMENT (chargée sur toutes les pages) =====
  var consent = document.createElement('script');
  consent.src = './js/consent.js?v=1.1';
  document.body.appendChild(consent);
})();
