(function () {

  // Header: shadow once the page is scrolled
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Scroll reveal (staggered). Classes are removed once the animation is done so hover effects keep working.
  var targets = document.querySelectorAll('.hero-copy > *, .hx-copy > *, .hx-aside, .fs-grid > div, .bt, .svc-cards > *, .sec-head, .step, .domains li, .why-img, .why > *, .points li, .faq-side, .faq details, .trust-wrap, .cta2 .box, .page-head .wrap > *, .service, .tile, .about > *, .values div, .contact > *, .ticks li, .zone > *, .cta .wrap > *, .split-head, .row, .chips li, .band h2');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var el = e.target;
          el.classList.add('in');
          io.unobserve(el);
          setTimeout(function () { el.classList.remove('reveal', 'in'); el.style.removeProperty('--d'); }, 1500);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) {
      var pos = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty('--d', Math.min(pos, 6) * 0.07 + 's');
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Projects: optional photos. Drop assets/img/projets/<slug>.jpg and it appears automatically.
  document.querySelectorAll('.tile[data-slug]').forEach(function (tile) {
    var url = 'assets/img/projets/' + tile.getAttribute('data-slug') + '.jpg';
    var img = new Image();
    img.onload = function () {
      tile.style.backgroundImage = 'url("' + url + '")';
      tile.classList.add('has-photo');
    };
    img.src = url;
  });

  // Projects: category filter
  var filters = document.querySelectorAll('.filters button');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-cat');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      document.querySelectorAll('.tile').forEach(function (t) {
        t.hidden = !(cat === 'all' || t.getAttribute('data-cat') === cat);
      });
    });
  });

  // Contact form: opens WhatsApp or the mail client with the message pre-filled
  var form = document.getElementById('quote-form');
  var wanted = new URLSearchParams(window.location.search).get('service');
  var sel = document.getElementById('service');
  if (wanted && sel) {
    Array.prototype.forEach.call(sel.options, function (o) {
      if (o.text.toLowerCase() === wanted.toLowerCase()) { sel.value = o.value; }
    });
  }
  if (form) {
    var PHONE = '213550173785';
    var MAIL = 'construction_amirouche@hotmail.fr';

    var compose = function () {
      var d = new FormData(form);
      var lines = [
        'Bonjour AMC Construction,',
        '',
        'Nom : ' + (d.get('name') || ''),
        'Société : ' + (d.get('company') || '-'),
        'Téléphone : ' + (d.get('phone') || '-'),
        'Besoin : ' + (d.get('service') || '-'),
        '',
        d.get('message') || ''
      ];
      return lines.join('\n');
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      window.open('https://wa.me/' + (window.AMC_WA || PHONE) + '?text=' + encodeURIComponent(compose()), '_blank', 'noopener');
    });

    var mailBtn = document.getElementById('send-mail');
    if (mailBtn) {
      mailBtn.addEventListener('click', function () {
        if (!form.reportValidity()) return;
        var subject = 'Demande de devis - ' + (new FormData(form).get('name') || '');
        window.location.href = 'mailto:' + (window.AMC_MAIL || MAIL) + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(compose());
      });
    }
  }

})();

// Project gallery lightbox
(function () {
  var box = document.querySelector('.lightbox');
  var items = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  if (!box || !box.showModal) return;
  var i = 0;
  var show = function (n) {
    i = (n + items.length) % items.length;
    var img = box.querySelector('img');
    img.src = items[i].dataset.full; img.alt = items[i].dataset.cap;
    box.querySelector('p').textContent = items[i].dataset.cap + ' (' + (i + 1) + '/' + items.length + ')';
  };
  items.forEach(function (el, n) { el.addEventListener('click', function () { show(n); box.showModal(); }); });
  box.querySelectorAll('[data-go]').forEach(function (b) { b.addEventListener('click', function () { show(i + Number(b.dataset.go)); }); });
  box.querySelector('[data-close]').addEventListener('click', function () { box.close(); });
  box.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
})();
