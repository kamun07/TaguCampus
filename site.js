// Shared behaviour for every page: mobile menu and "Log in" coming-soon modal.
(function () {
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.getElementById('mobile-menu');
  var menuIcon = document.querySelector('[data-menu-icon]');
  var modal = document.getElementById('login-modal');
  var dialog = modal && modal.querySelector('[role="dialog"]');
  var lastFocus = null;

  // ---------- Mobile menu ----------
  function isMenuOpen() { return !!menu && !menu.hidden; }

  function setMenu(open) {
    if (!toggle || !menu) return;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (menuIcon) menuIcon.textContent = open ? 'close' : 'menu';
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () { setMenu(!isMenuOpen()); });

    // Any link in the menu (including same-page #anchors) closes it.
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });

    // Click outside the menu and its toggle closes it.
    document.addEventListener('click', function (e) {
      if (isMenuOpen() && !menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });

    // Close if the viewport grows past the mobile breakpoint.
    var desktop = window.matchMedia('(min-width: 768px)');
    var onChange = function (e) { if (e.matches) setMenu(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', onChange);
    else if (desktop.addListener) desktop.addListener(onChange);
  }

  // ---------- Login modal ----------
  function isModalOpen() { return !!modal && !modal.hidden; }

  function focusables() {
    return Array.prototype.filter.call(
      dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      function (el) { return el.offsetParent !== null; }
    );
  }

  function openModal(trigger) {
    if (!modal) return;
    setMenu(false);
    lastFocus = trigger || document.activeElement;
    modal.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    var primary = modal.querySelector('[data-login-primary]');
    (primary || dialog).focus();
  }

  function closeModal() {
    if (!isModalOpen()) return;
    modal.hidden = true;
    document.documentElement.style.overflow = '';
    // The trigger may be inside the (now closed) mobile menu; fall back to the menu toggle.
    var target = lastFocus && lastFocus.offsetParent !== null ? lastFocus : toggle;
    if (target && target.focus) target.focus();
  }

  if (modal && dialog) {
    document.querySelectorAll('[data-login-open]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openModal(btn);
      });
    });
    modal.querySelectorAll('[data-login-close]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });

    // Keep keyboard focus inside the dialog while it is open.
    modal.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var items = focusables();
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  // ---------- Escape closes whichever is open ----------
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (isModalOpen()) { closeModal(); return; }
    if (isMenuOpen()) { setMenu(false); toggle.focus(); }
  });
})();
