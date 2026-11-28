/* Notaviva — header, mobile nav, parallax, reveals, lightbox, video, forms. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  root.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header shade on scroll */
  var head = d.querySelector('.site-head');
  function onScroll() { if (head) head.classList.toggle('scrolled', window.scrollY > 40); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile nav + folder toggles */
  var burger = d.querySelector('.burger');
  if (burger) burger.addEventListener('click', function () {
    var open = d.body.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', open);
  });
  d.querySelectorAll('.nav button.fold').forEach(function (b) {
    b.addEventListener('click', function () {
      var li = b.parentElement, was = li.classList.contains('open');
      d.querySelectorAll('.nav li.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (!was) { li.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
  d.addEventListener('click', function (e) {
    if (!e.target.closest('.nav')) d.querySelectorAll('.nav li.open').forEach(function (x) { x.classList.remove('open'); });
  });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { d.body.classList.remove('nav-open'); d.querySelectorAll('.nav li.open').forEach(function (x) { x.classList.remove('open'); }); }
  });

  /* parallax on hero + photo bands */
  var layers = [].slice.call(d.querySelectorAll('.hero__bg img, .photo-band > .bg img'));
  if (!reduce && layers.length) {
    var ticking = false;
    var run = function () {
      var vh = window.innerHeight;
      layers.forEach(function (img) {
        var r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh;
        img.style.transform = 'translate3d(0,' + (p * -60).toFixed(1) + 'px,0) scale(1.08)';
      });
      ticking = false;
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }

  /* reveals */
  var rev = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rev.forEach(function (el) { io.observe(el); });
  } else rev.forEach(function (el) { el.classList.add('in'); });

  /* lightbox for any .gallery */
  var galleries = d.querySelectorAll('.gallery');
  if (galleries.length) {
    var lb = d.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
    lb.innerHTML = '<img alt=""><button class="x" aria-label="Close">&times;</button><button class="prev" aria-label="Previous">&#8249;</button><button class="next" aria-label="Next">&#8250;</button>';
    d.body.appendChild(lb);
    var big = lb.querySelector('img'), set = [], idx = 0, last = null;
    var show = function (i) { idx = (i + set.length) % set.length; big.src = set[idx].href; big.alt = set[idx].querySelector('img').alt; };
    var close = function () { lb.classList.remove('open'); if (last) last.focus(); };
    galleries.forEach(function (g) {
      var links = [].slice.call(g.querySelectorAll('a'));
      links.forEach(function (a, i) {
        a.addEventListener('click', function (e) { e.preventDefault(); set = links; last = a; show(i); lb.classList.add('open'); lb.querySelector('.x').focus(); });
      });
    });
    lb.querySelector('.x').onclick = close;
    lb.querySelector('.prev').onclick = function () { show(idx - 1); };
    lb.querySelector('.next').onclick = function () { show(idx + 1); };
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    d.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* YouTube: thumbnail until clicked */
  d.querySelectorAll('.yt').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = d.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.id + '?autoplay=1&rel=0';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true; f.title = b.dataset.title || 'Video';
      var box = d.createElement('div');
      box.className = 'yt';
      box.appendChild(f);
      b.replaceWith(box);    });
  });

  /* forms: post to data-endpoint if set, otherwise open the visitor's mail app */
  d.querySelectorAll('form[data-mailto]').forEach(function (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.querySelector('.hp input') && form.querySelector('.hp input').value) return;
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = new FormData(form), ep = form.getAttribute('data-endpoint');
      if (ep) {
        status.textContent = 'Sending…';
        fetch(ep, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (r) { if (!r.ok) throw 0; status.textContent = form.dataset.thanks || 'Thank you!'; form.reset(); })
          .catch(function () { status.textContent = 'Something went wrong. Please email info@notavivavineyards.com.'; });
        return;
      }
      var lines = [];
      data.forEach(function (v, k) { if (k !== 'company') lines.push(k + ': ' + v); });
      var subj = form.dataset.subject || 'Website enquiry';
      location.href = 'mailto:' + form.dataset.mailto + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n'));
      status.textContent = form.dataset.thanks || 'Thank you!';
    });
  });

  /* footer year */
  d.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
