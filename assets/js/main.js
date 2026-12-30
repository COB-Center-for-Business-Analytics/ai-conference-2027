/*
 * CSUS Interdisciplinary AI Conference 2027
 * Progressive enhancements. The site remains fully usable without JavaScript.
 */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  var collapseQuery = window.matchMedia('(max-width: 74.99em)');

  /* ---- Mobile navigation ------------------------------------------------ */
  function setNavOpen(open, returnFocus) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (!open && returnFocus) toggle.focus();
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNavOpen(toggle.getAttribute('aria-expanded') !== 'true', false);
    });

    // Close after choosing a link on small screens.
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a') && collapseQuery.matches) setNavOpen(false, false);
    });

    // Escape closes the menu and returns focus to the toggle.
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setNavOpen(false, true);
      }
    });

    // Close when focus or a click moves outside the header.
    document.addEventListener('click', function (event) {
      if (collapseQuery.matches && !header.contains(event.target)) setNavOpen(false, false);
    });
    header.addEventListener('focusout', function (event) {
      if (collapseQuery.matches && event.relatedTarget && !header.contains(event.relatedTarget)) {
        setNavOpen(false, false);
      }
    });

    // Reset state when switching to the wide layout.
    var onQueryChange = function (e) { if (!e.matches) setNavOpen(false, false); };
    if (collapseQuery.addEventListener) collapseQuery.addEventListener('change', onQueryChange);
    else if (collapseQuery.addListener) collapseQuery.addListener(onQueryChange);
  }

  /* ---- Header shadow on scroll ------------------------------------------ */
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Highlight the current section in the navigation ------------------ */
  if (nav && 'IntersectionObserver' in window) {
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var sections = links
      .map(function (link) { return document.getElementById(link.getAttribute('href').slice(1)); })
      .filter(Boolean);

    if (sections.length) {
      var visible = new Map();
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { visible.set(entry.target.id, entry.isIntersecting); });
        var current = null;
        for (var i = 0; i < sections.length; i++) {
          if (visible.get(sections[i].id)) { current = sections[i].id; break; }
        }
        links.forEach(function (link) {
          if (current && link.getAttribute('href') === '#' + current) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });

      sections.forEach(function (section) { observer.observe(section); });
    }
  }
})();
