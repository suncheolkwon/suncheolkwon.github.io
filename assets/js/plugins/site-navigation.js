/* Responsive navigation and fixed-header anchor spacing. */
(function () {
  var nav = document.getElementById('site-nav');
  if (!nav) return;

  var masthead = document.querySelector('.masthead');
  var toggle = nav.querySelector('.site-nav__toggle');
  var sections = nav.querySelectorAll('details');
  var desktop = window.matchMedia('(min-width: 925px)');

  function updateHeight() {
    var height = masthead.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--masthead-height', height + 'px');
    document.body.style.paddingTop = height + 'px';
  }

  function closeNavigation() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    sections.forEach(function (details) { details.open = false; });
    updateHeight();
  }

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    updateHeight();
  });

  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) closeNavigation();
  });

  document.addEventListener('click', function (event) {
    if (!nav.contains(event.target)) closeNavigation();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    var activeDetails = Array.from(sections).find(function (details) { return details.open; });
    if (activeDetails) {
      activeDetails.open = false;
      activeDetails.querySelector('summary').focus();
    } else if (nav.classList.contains('is-open')) {
      closeNavigation();
      toggle.focus();
    }
  });

  desktop.addEventListener('change', closeNavigation);
  if ('ResizeObserver' in window) new ResizeObserver(updateHeight).observe(masthead);
  window.addEventListener('resize', updateHeight);
  updateHeight();
}());
