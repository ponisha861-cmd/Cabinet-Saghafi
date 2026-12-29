/* ظاهر شدن تدریجی بخش‌ها هنگام اسکرول (با فاصلهٔ زمانی کوتاه بین اجزا)
   اگر مرورگر پشتیبانی نکند یا کاربر انیمیشن را خاموش کرده باشد، همه‌چیز عادی دیده می‌شود. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var STEP = 120;   // فاصلهٔ زمانی بین اجزای یک بخش (میلی‌ثانیه)
  var MAX = 600;    // بیشترین تأخیر

  // هر آرایه = یک گروه که پشت‌سرهم ظاهر می‌شود. mode "grid": تأخیر بر اساس ستون
  var groups = [
    { sel: '.Portfolio > .eyebrow, .Portfolio > .section-title, .Portfolio > .nav-n, .gallery' },
    { sel: '.gallery-card:not(.hide)', grid: 3 },
    { sel: '.gallery-pagination' },
    { sel: '.about-text > *, .about-img' },
    { sel: '.why-text > .eyebrow, .why-text > .section-title, .why-text > p, .why-text .amar-work > div, .why-img' },
    { sel: '.services > .eyebrow, .services > .section-title, .services-intro' },
    { sel: '.service-card', grid: 4 },
    { sel: '.services-area' },
    { sel: '.info > .eyebrow, .info > .section-title, .info-box' },
    { sel: '.faq > .eyebrow, .faq > .section-title' },
    { sel: '.faq-list details', grid: 1 },
    { sel: '.footer-top > *' },
    { sel: '.footer-social, .footer-location' }
  ];

  var targets = [];
  groups.forEach(function (g) {
    var els = document.querySelectorAll(g.sel);
    var seen = [];
    Array.prototype.forEach.call(els, function (el, i) {
      if (seen.indexOf(el) !== -1) return;
      seen.push(el);
      var idx = g.grid ? i % g.grid : i;
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(idx * STEP, MAX) + 'ms';
      targets.push(el);
    });
  });

  document.documentElement.classList.add('reveal-on');

  function done(el) {
    el.classList.remove('reveal', 'in');
    el.style.transitionDelay = '';
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      io.unobserve(el);
      el.classList.add('in');
      var fin = function (ev) {
        if (ev && ev.target !== el) return;
        el.removeEventListener('transitionend', fin);
        done(el);
      };
      el.addEventListener('transitionend', fin);
      setTimeout(fin, 2000); // اگر transitionend نیامد
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(function (el) { io.observe(el); });

  // چاپ: همه‌چیز دیده شود
  window.addEventListener('beforeprint', function () {
    targets.forEach(function (el) { io.unobserve(el); done(el); });
  });
})();
