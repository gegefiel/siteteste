(function() {
  var toggle = document.querySelector('.mobile-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function() {
      navLinks.classList.toggle('open');
    });
  }

  document.querySelectorAll('.faq-q').forEach(function(q) {
    q.addEventListener('click', function() {
      q.parentElement.classList.toggle('open');
    });
  });

  var stickyBar = document.querySelector('.sticky-bar');
  var backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', function() {
    var y = window.scrollY || window.pageYOffset;
    if (stickyBar) stickyBar.classList.toggle('show', y > 450);
    if (backToTop) backToTop.classList.toggle('show', y > 600);
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();