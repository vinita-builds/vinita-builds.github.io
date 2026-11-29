(function () {
  'use strict';
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  var links = menu.querySelectorAll('a');

  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  links.forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Highlight the nav link for the section in view
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s) io.observe(s);
    });
  }

  // Resume: if assets/resume.pdf has not been added yet, show a message instead of a 404
  document.querySelectorAll('[data-resume]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      fetch(a.href, { method: 'HEAD' }).then(function (r) {
        if (r.ok) { window.location.href = a.href; } else { showToast(); }
      }).catch(function () { window.location.href = a.href; });
    });
  });
  function showToast() {
    var t = document.querySelector('.toast');
    t.hidden = false;
    t.scrollIntoView({ block: 'center' });
  }

  // Certificate placeholders should not navigate
  document.querySelectorAll('[data-todo]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
