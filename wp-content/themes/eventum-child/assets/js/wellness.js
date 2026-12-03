/**
 * Eventum Wellness — menu v telefonu (tlačítko, Esc, zavření po výběru odkazu).
 */
(function () {
  'use strict';
  var btn = document.querySelector('.wl-menu-btn');
  var nav = document.getElementById('wl-mobile-nav');
  if (!btn || !nav) { return; }

  function set(open) {
    nav.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function () { set(nav.hidden); });
  nav.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a')) { set(false); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !nav.hidden) { set(false); btn.focus(); }
  });
})();
