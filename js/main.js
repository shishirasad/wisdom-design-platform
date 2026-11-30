(function () {
  'use strict';

  /* 1. Quote cards: the hovered / focused card becomes the highlighted one
        (the PSD shows the 2nd card highlighted by default). */
  var row = document.getElementById('quoteRow');
  if (row) {
    var cards = Array.prototype.slice.call(row.querySelectorAll('.quote-card'));
    var setActive = function (card) {
      cards.forEach(function (c) { c.classList.toggle('is-active', c === card); });
    };
    cards.forEach(function (card) {
      card.addEventListener('mouseenter', function () { setActive(card); });
      card.addEventListener('focus', function () { setActive(card); });
      card.addEventListener('click', function () { setActive(card); });
    });
  }

  /* 2. Nav: highlight the link of the section currently in view. */
  var links = Array.prototype.slice.call(document.querySelectorAll('.navbar-nav .nav-link'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* 3. Close the mobile menu after choosing a link. */
  var nav = document.getElementById('mainNav');
  links.forEach(function (a) {
    a.addEventListener('click', function () {
      if (nav && nav.classList.contains('show') && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });

  /* 4. Count-up for the "52%" stat when it scrolls into view. */
  var stat = document.getElementById('statValue');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (stat && 'IntersectionObserver' in window && !reduce) {
    var target = parseInt(stat.getAttribute('data-count'), 10) || 0;
    var counter = new IntersectionObserver(function (entries, obs) {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      var start = null, duration = 1200;
      function tick(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        stat.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    counter.observe(stat);
  }
})();
