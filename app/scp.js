window.SCP_CHROME={"header": "<a class=\"scp-skip\" href=\"#scp-main\">Skip to content</a>\n<header class=\"scp-header\">\n  <div class=\"scp-wrap scp-header__in\">\n    <a class=\"scp-header__logo\" href=\"/\" aria-label=\"So Cal Paver Stones and Landscape, home\">\n      <img data-scp-src=\"brand/logo.png\" alt=\"So Cal Paver Stones and Landscape, Ventura-LA\" width=\"900\" height=\"267\">\n    </a>\n    <nav class=\"scp-nav\" id=\"scp-nav\" aria-label=\"Main\">\n      <a href=\"/services\">Services</a>\n      <a href=\"/projects\">Projects</a>\n      <a href=\"/about\">About</a>\n      <a href=\"/contact\">Contact</a>\n    </nav>\n    <a class=\"scp-header__tel\" href=\"tel:+18059086920\">805-908-6920</a>\n    <a class=\"scp-btn scp-btn--red scp-btn--sm\" href=\"/contact\" data-scp-quote>Request a quote</a>\n    <button class=\"scp-menu-btn\" type=\"button\" aria-expanded=\"false\" aria-controls=\"scp-nav\" aria-label=\"Menu\"><span></span></button>\n  </div>\n</header>\n", "footer": "<!-- Closing band. CSS hides it on pages that end with their own quote form (#quote): Home and Contact. -->\n<section class=\"scp-band\" aria-labelledby=\"scp-band-h\">\n  <div class=\"scp-wrap scp-band__in\">\n    <div>\n      <h2 id=\"scp-band-h\">Ready to start your <em>project</em>?</h2>\n      <p>Consultations are free. We come out, measure and talk it through.</p>\n    </div>\n    <div class=\"scp-band__actions\">\n      <a class=\"scp-btn scp-btn--red\" href=\"/contact\" data-scp-quote>Request a quote</a>\n      <a class=\"scp-btn scp-btn--line\" href=\"tel:+18059086920\">Call 805-908-6920</a>\n    </div>\n  </div>\n</section>\n<footer class=\"scp-footer\">\n  <div class=\"scp-wrap\">\n    <div class=\"scp-footer__grid\">\n      <div>\n        <a class=\"scp-footer__logo\" href=\"/\" aria-label=\"So Cal Paver Stones and Landscape, home\"><img data-scp-src=\"brand/logo.png\" alt=\"So Cal Paver Stones and Landscape, Ventura-LA\" width=\"900\" height=\"267\" loading=\"lazy\"></a>\n        <p>Paver patios, driveways, walls and landscaping in Ventura County and Los Angeles.</p>\n      </div>\n      <div>\n        <h2>Pages</h2>\n        <ul>\n          <li><a href=\"/services\">Services</a></li>\n          <li><a href=\"/projects\">Projects</a></li>\n          <li><a href=\"/about\">About</a></li>\n          <li><a href=\"/contact\">Contact</a></li>\n        </ul>\n      </div>\n      <div class=\"scp-footer__contact\">\n        <h2>Contact</h2>\n        <ul>\n          <li><a class=\"scp-footer__big\" href=\"tel:+18059086920\">805-908-6920</a></li>\n          <li><a class=\"scp-footer__big\" href=\"mailto:socalpaversventurala@gmail.com\">socalpaversventurala@gmail.com</a></li>\n          <li>Ventura County and Los Angeles</li>\n        </ul>\n      </div>\n      <div>\n        <h2>Follow</h2>\n        <ul>\n          <li><a href=\"https://www.facebook.com/profile.php?id=61591016817207\" rel=\"noopener\" target=\"_blank\">Facebook</a></li>\n          <li><a href=\"https://www.instagram.com/socalpaverstones/\" rel=\"noopener\" target=\"_blank\">Instagram</a></li>\n          <li><a href=\"https://www.yelp.com/biz/so-cal-paver-stones-and-landscape-ventura-la-thousand-oaks-2\" rel=\"noopener\" target=\"_blank\">Yelp</a></li>\n        </ul>\n      </div>\n    </div>\n    <!-- Required by the client for legal reasons, word for word from the live site. build.py refuses to build without them. -->\n    <div class=\"scp-footer__trust\">\n      <div class=\"scp-footer__legalbox\">\n        <p class=\"scp-footer__license\">A division of BLD Landscape Inc. <span class=\"scp-nowrap\">LIC #1147394</span></p>\n        <p class=\"scp-footer__badge\">Bonded &amp; Insured</p>\n      </div>\n      <div class=\"scp-footer__cta\">\n        <a class=\"scp-footer__tel\" href=\"tel:+18059086920\">805-908-6920</a>\n        <a class=\"scp-btn scp-btn--red scp-btn--sm\" href=\"/contact\" data-scp-quote>Request a quote</a>\n      </div>\n    </div>\n    <p class=\"scp-footer__legal\">&copy; <span data-scp-year>2026</span> <span translate=\"no\">So Cal Paver Stones and Landscape</span></p>\n  </div>\n</footer>\n"};window.SCP_FORM_ENDPOINT="https://formspree.io/f/mbdqbowr";window.SCP_RECAPTCHA_KEY="6LcoW0AuAAAAAMwYEXeNxXQhdChmtVBI-huBCiK_";
(function () {
  'use strict';
  var SELF = document.currentScript && document.currentScript.src;
  var APP = SELF && /\/app\/scp\.js(\?.*)?$/.test(SELF) ? SELF.replace(/scp\.js(\?.*)?$/, '') : null;
  var ASSETS = window.SCP_ASSET_BASE || (APP ? APP.replace(/app\/$/, '') : '');
  function fonts() {
    if (document.querySelector('link[data-scp-fonts]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.setAttribute('data-scp-fonts', '');
    l.href = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..700&family=Hanken+Grotesk:wght@400;500;600;700&display=swap';
    document.head.appendChild(l);
  }
  function images(root) {
    root.querySelectorAll('img[data-scp-src]').forEach(function (img) {
      if (img.getAttribute('src')) return;
      img.src = ASSETS + img.getAttribute('data-scp-src');
    });
  }
  function chrome() {
    var C = window.SCP_CHROME;
    if (C && !document.querySelector('.scp-header')) document.body.insertAdjacentHTML('afterbegin', C.header);
    if (C && !document.querySelector('.scp-footer')) {
      var main = document.querySelector('.scp-page');
      var host = main ? (main.closest('main') || main.parentNode) : document.body;
      host.insertAdjacentHTML('afterend', C.footer);
    }
  }
  function header() {
    var h = document.querySelector('.scp-header');
    if (!h || h.hasAttribute('data-ready')) return;
    h.setAttribute('data-ready', '');
    var btn = h.querySelector('.scp-menu-btn');
    if (btn) btn.addEventListener('click', function () {
      var open = h.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.documentElement.style.overflow = open ? 'hidden' : '';
    });
    var path = location.pathname.replace(/\/+$/, '') || '/';
    h.querySelectorAll('.scp-nav a').forEach(function (a) {
      if (a.getAttribute('href') === path) a.setAttribute('aria-current', 'page');
    });
    if (document.getElementById('quote')) {
      document.querySelectorAll('[data-scp-quote]').forEach(function (a) { a.setAttribute('href', '#quote'); });
    }
  }
  var MSG = {
    name: 'Write your name so we know who to ask for.',
    phone: 'Write a phone number we can call you back on.',
    email: 'Write an email address, like name@gmail.com.',
    city: 'Write the city the project is in.'
  };
  var captchaQueue = null;
  function captcha(cb) {
    if (window.grecaptcha && grecaptcha.render) { cb(); return; }
    if (captchaQueue) { captchaQueue.push(cb); return; }
    captchaQueue = [cb];
    window.scpCaptchaReady = function () { captchaQueue.forEach(function (f) { f(); }); };
    var s = document.createElement('script');
    s.src = 'https://www.google.com/recaptcha/api.js?onload=scpCaptchaReady&render=explicit';
    s.async = true;
    s.onerror = function () { console.error('[scp] reCAPTCHA script failed to load; quote forms cannot be sent'); };
    document.head.appendChild(s);
  }
  function forms(root) {
    root.querySelectorAll('form[data-scp-form]').forEach(function (form) {
      if (form.hasAttribute('data-ready')) return;
      form.setAttribute('data-ready', '');
      var status = form.querySelector('.scp-form__status');
      var cap = form.querySelector('[data-scp-captcha]'), capId = null;
      var KEY = window.SCP_RECAPTCHA_KEY;
      if (cap && KEY && window.SCP_FORM_ENDPOINT) {
        captcha(function () {
          capId = grecaptcha.render(cap, { sitekey: KEY, size: cap.clientWidth < 304 ? 'compact' : 'normal' });
        });
      } else if (cap) {
        cap.hidden = true;
        if (!KEY) console.warn('[scp] no recaptcha_site_key in config.json: quote forms are sent without a captcha');
      }
      function fail(msg) { if (status) { status.style.color = 'var(--scp-red)'; status.textContent = msg; } }
      function check(input) {
        var err = document.getElementById(input.id + '-err');
        var bad = !input.checkValidity() || (input.required && !input.value.trim());
        input.setAttribute('aria-invalid', bad ? 'true' : 'false');
        if (err) {
          err.textContent = bad ? (MSG[input.name] || 'Fill in this field.') : '';
          if (bad) input.setAttribute('aria-describedby', err.id); else input.removeAttribute('aria-describedby');
        }
        return !bad;
      }
      form.querySelectorAll('[required]').forEach(function (i) {
        i.addEventListener('blur', function () { if (i.value) check(i); });
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var first = null;
        form.querySelectorAll('[required]').forEach(function (i) { if (!check(i) && !first) first = i; });
        if (first) { first.focus(); return; }
        if (form.querySelector('[name="_gotcha"]').value) return; // filled by a bot
        var endpoint = window.SCP_FORM_ENDPOINT;
        var btn = form.querySelector('[type=submit]');
        if (!endpoint || !window.fetch) {
          var d = new FormData(form), lines = [];
          d.forEach(function (v, k) { if (k !== '_gotcha' && v) lines.push(k.replace('_', ' ') + ': ' + v); });
          location.href = 'mailto:socalpaversventurala@gmail.com?subject=' + encodeURIComponent('Quote request') + '&body=' + encodeURIComponent(lines.join('\n'));
          if (status) status.textContent = 'Your email app should open with the request filled in. Press send there to reach us.';
          return;
        }
        if (KEY && cap) {
          if (capId === null) { fail('The spam check did not load. Call 805-908-6920 or email socalpaversventurala@gmail.com instead.'); return; }
          if (!grecaptcha.getResponse(capId)) { fail("Tick the box that says I'm not a robot, then send again."); return; }
        }
        btn.disabled = true;
        if (status) { status.style.color = ''; status.textContent = 'Sending your request…'; }
        fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
          .then(function (r) {
            if (!r.ok) throw new Error(r.status);
            form.reset();
            if (status) status.textContent = 'Your quote request is in. We will call you to set up a consultation.';
          })
          .catch(function () {
            fail('The request did not go through. Call 805-908-6920 or email socalpaversventurala@gmail.com instead.');
          })
          .then(function () { btn.disabled = false; if (capId !== null) grecaptcha.reset(capId); }); // a token works once
      });
    });
  }
  function services(root) {
    root.querySelectorAll('.scp-svc').forEach(function (box) {
      if (box.hasAttribute('data-ready')) return;
      box.setAttribute('data-ready', '');
      var img = box.querySelector('.scp-svc__photo img');
      if (!img) { console.error('[scp] services list has no photo'); return; }
      var rows = box.querySelectorAll('a[data-scp-photo]');
      var canHover = window.matchMedia && matchMedia('(hover: hover)').matches;
      rows.forEach(function (a) {
        if (canHover) new Image().src = ASSETS + a.getAttribute('data-scp-photo'); // so the swap has no blank frame
        function show() {
          var src = ASSETS + a.getAttribute('data-scp-photo');
          box.querySelectorAll('a.is-active').forEach(function (o) { o.classList.remove('is-active'); });
          a.classList.add('is-active');
          if (img.src === new URL(src, location.href).href) return;
          img.classList.add('is-swapping');
          setTimeout(function () {
            img.src = src; img.alt = a.getAttribute('data-scp-alt') || '';
            img.classList.remove('is-swapping');
          }, 120);
        }
        a.addEventListener('mouseenter', show);
        a.addEventListener('focus', show);
      });
    });
  }
  function compare(root) {
    root.querySelectorAll('.scp-ba').forEach(function (box) {
      if (box.hasAttribute('data-ready')) return;
      box.setAttribute('data-ready', '');
      var range = box.querySelector('.scp-ba__range');
      if (!range || !box.querySelector('.scp-ba__before')) { console.error('[scp] before/after slider is missing its range or before photo'); return; }
      if (!window.PointerEvent) console.error('[scp] before/after slider: no pointer events in this browser, only the arrow keys move it');
      function set(pct) {
        if (pct == null) pct = +range.value; else range.value = Math.round(pct);
        box.style.setProperty('--scp-ba', pct + '%');
      }
      function at(x) { var r = box.getBoundingClientRect(); return Math.min(100, Math.max(0, (x - r.left) / r.width * 100)); }
      var drag = null; // the pointer that went down on the photo; a touch moves the split only once it goes sideways
      box.addEventListener('pointerdown', function (e) {
        if (e.button > 0) return;
        drag = { id: e.pointerId, x: e.clientX, moved: e.pointerType === 'mouse' };
        if (drag.moved) { e.preventDefault(); set(at(e.clientX)); } // mouse: no image drag or text selection
        try { box.setPointerCapture(e.pointerId); } catch (err) {  }
      });
      box.addEventListener('pointermove', function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        if (!drag.moved && Math.abs(e.clientX - drag.x) < 4) return;
        drag.moved = true; set(at(e.clientX));
      });
      box.addEventListener('pointerup', function (e) {
        if (drag && e.pointerId === drag.id && !drag.moved) set(at(e.clientX)); // a tap
        drag = null;
      });
      box.addEventListener('pointercancel', function () { drag = null; });
      range.addEventListener('input', function () { set(); });
      set();
    });
  }
  function year() {
    document.querySelectorAll('[data-scp-year]').forEach(function (s) { s.textContent = new Date().getFullYear(); });
  }
  function init() {
    chrome(); header(); images(document); services(document); compare(document); forms(document); year();
  }
  function boot() {
    fonts();
    var stubs = Array.prototype.slice.call(document.querySelectorAll('[data-scp-page]')).filter(function (el) { return !el.querySelector('.scp-page'); });
    if (!APP || !stubs.length) { init(); return; }
    Promise.all(stubs.map(function (el) {
      return fetch(APP + 'pages/' + el.getAttribute('data-scp-page') + '.html', { cache: 'no-cache' })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (html) { el.innerHTML = html; })
        .catch(function (err) { console.error('[scp] page load failed', err); });
    })).then(init);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
