// ─── i18n language switch ───
(function () {
  var STORAGE_KEY = 'site-lang';
  var DEFAULT_LANG = 'en';

  function setLang(lang) {
    var html = document.documentElement;
    // Remove both classes, add the new one
    html.classList.remove('lang-en', 'lang-es');
    html.classList.add('lang-' + lang);
    html.lang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    // Update button pressed state
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isActive = btn.dataset.lang === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function init() {
    var saved = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    setLang(saved);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.dataset.lang);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// ─── Smooth scroll ───
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── Active nav link on scroll ───
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-header a[href^="#"]');

window.addEventListener('scroll', function () {
  var scrollY = window.scrollY + 80;
  sections.forEach(function (section) {
    if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(function (link) { link.classList.remove('active'); });
      var active = document.querySelector('.nav-header a[href="#' + section.id + '"]');
      if (active) active.classList.add('active');
    }
  });
});
