/*
 * Velune – navbar.
 * 1. Mobile menu: the hamburger button opens and closes the nav panel (below 768px).
 * 2. Marks the nav link of the section you are looking at with aria-current="true".
 *    (The CSS draws the blue underline for it, and screen readers announce it.)
 */
(function () {
  'use strict';

  // Tells the CSS that JavaScript works. Without this class the links stay visible
  // on phones as a normal second row (no hidden menu without a way to open it).
  document.documentElement.classList.add('js');

  initMenu();
  initActiveLink();

  /* ---------- 1. Mobile menu ---------- */

  function initMenu() {
    var header = document.querySelector('.site-header');
    var toggle = header && header.querySelector('.nav-toggle');
    var nav = toggle && document.getElementById(toggle.getAttribute('aria-controls'));
    if (!toggle || !nav) return; // nothing to do if the markup is missing

    var desktop = window.matchMedia('(min-width: 768px)');

    function isOpen() {
      return toggle.getAttribute('aria-expanded') === 'true';
    }

    // One place that keeps the button, its label and the panel in step.
    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
    }

    toggle.addEventListener('click', function () {
      setOpen(!isOpen());
    });

    // A click on a link closes the menu; the link itself still works (scroll or page change).
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    // Escape closes the menu and gives the focus back to the button.
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    // A click anywhere outside the header closes the menu.
    document.addEventListener('click', function (event) {
      if (isOpen() && !header.contains(event.target)) setOpen(false);
    });

    // Tabbing out of the open menu closes it, so it does not stay open behind the page.
    header.addEventListener('focusout', function (event) {
      if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
    });

    // Growing to 768px or wider: back to the closed state (the desktop nav is always visible).
    function onWidthChange() {
      if (desktop.matches) setOpen(false);
    }
    if (desktop.addEventListener) desktop.addEventListener('change', onWidthChange);
    else desktop.addListener(onWidthChange); // older Safari
  }

  /* ---------- 2. Current section in the nav ---------- */

  function initActiveLink() {
    // Old browsers without IntersectionObserver: do nothing, the links still work.
    if (!('IntersectionObserver' in window)) return;
    // The details page marks its own link with aria-current="page": leave it alone.
    if (document.querySelector('.site-header nav [aria-current="page"]')) return;

    // Which section belongs to which nav link (section id -> link href).
    var SECTIONS = [
      { id: 'top', href: '#top' },        // hero    -> Home
      { id: 'offices', href: '#offices' }, // offices -> Our spaces
      { id: 'contact', href: '#contact' }  // footer  -> Contact
    ];

    var links = {};
    SECTIONS.forEach(function (s) {
      links[s.id] = document.querySelector('.site-header nav a[href="' + s.href + '"]');
    });

    var visible = {};        // ids of sections inside the "reading area"
    var footerFullyShown = false;

    // Give aria-current to one link and take it away from the others.
    function setActive(activeId) {
      SECTIONS.forEach(function (s) {
        var link = links[s.id];
        if (!link) return;
        if (s.id === activeId) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }

    function update() {
      // At the very bottom of the page the footer is fully visible: Contact wins.
      if (footerFullyShown) return setActive('contact');

      // Otherwise take the last section (in page order) that touches the reading area.
      var active = null;
      SECTIONS.forEach(function (s) {
        if (visible[s.id]) active = s.id;
      });
      if (active) setActive(active);
    }

    // Reading area: from just under the sticky header down to the middle of the screen.
    var readingArea = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });
      update();
    }, { rootMargin: '-80px 0px -50% 0px' });

    // The footer is short, so it may never reach the middle of the screen.
    // This second observer tells us when it is completely on screen.
    var footerWatcher = new IntersectionObserver(function (entries) {
      footerFullyShown = entries[0].intersectionRatio >= 0.99;
      update();
    }, { threshold: [0, 0.99, 1] });

    SECTIONS.forEach(function (s) {
      var el = document.getElementById(s.id);
      if (el) readingArea.observe(el);
    });

    var footer = document.getElementById('contact');
    if (footer) footerWatcher.observe(footer);
  }
})();
