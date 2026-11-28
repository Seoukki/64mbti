/* ==========================================================================
   The Personality Archive — Core: navigasi, footer, utilitas bersama
   ========================================================================== */
(function () {
  'use strict';
  var TPA = (window.TPA = window.TPA || {});

  /* ---------- URL ---------- */
  var local = location.protocol === 'file:' ||
    /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname);
  TPA.cleanUrls = !local;

  var PAGES = { home: '', test: 'test', result: 'result', personalities: 'personalities', about: 'about' };

  TPA.href = function (page, params, hash) {
    var slug = PAGES.hasOwnProperty(page) ? PAGES[page] : page;
    var path = TPA.cleanUrls ? '/' + slug : (slug ? slug + '.html' : 'index.html');
    var qs = params ? '?' + new URLSearchParams(params).toString() : '';
    return path + qs + (hash ? '#' + hash : '');
  };

  TPA.shareUrl = function (code) {
    if (TPA.cleanUrls) return location.origin + '/result?type=' + code;
    return new URL('result.html?type=' + code, location.href).href;
  };

  /* ---------- storage (aman bila diblokir) ---------- */
  function store(kind) {
    return {
      get: function (k) {
        try { var v = window[kind].getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; }
      },
      set: function (k, v) { try { window[kind].setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
      remove: function (k) { try { window[kind].removeItem(k); } catch (e) { /* ignore */ } }
    };
  }
  TPA.session = store('sessionStorage');
  TPA.local = store('localStorage');

  /* ---------- helpers ---------- */
  TPA.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  TPA.roman = function (n) {
    var map = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    var out = '';
    map.forEach(function (m) { while (n >= m[0]) { out += m[1]; n -= m[0]; } });
    return out;
  };
  TPA.formatDate = function (d) {
    try { return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(d); }
    catch (e) { return d.toDateString(); }
  };
  TPA.reducedMotion = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  /* ---------- toast ---------- */
  var toastEl, toastTimer;
  TPA.toast = function (msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  };

  /* ---------- clipboard ---------- */
  TPA.copy = function (text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  };
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  /* ---------- header & footer ---------- */
  var NAV = [
    ['home', 'Beranda'],
    ['test', 'Tes Kepribadian'],
    ['personalities', '64 Tipe'],
    ['about', 'Tentang']
  ];

  function header(current) {
    var items = NAV.map(function (n) {
      var cur = n[0] === current ? ' aria-current="page"' : '';
      return '<li><a href="' + TPA.href(n[0]) + '"' + cur + '>' + n[1] + '</a></li>';
    }).join('');
    return '' +
      '<div class="strip"><div class="wrap strip__inner">' +
        '<span>Vol. XVI &middot; Edisi Bahasa Indonesia</span>' +
        '<span class="strip__date">' + TPA.formatDate(new Date()) + '</span>' +
      '</div></div>' +
      '<div class="wrap masthead">' +
        '<a class="wordmark" href="' + TPA.href('home') + '" aria-label="The Personality Archive, ke beranda">' +
          '<span class="wordmark__the">The</span> Personality Archive' +
        '</a>' +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">' +
          '<span class="nav-toggle__bars" aria-hidden="true"></span><span class="nav-toggle__label">Menu</span>' +
        '</button>' +
        '<nav id="site-nav" class="site-nav" aria-label="Navigasi utama"><ul>' + items + '</ul></nav>' +
      '</div>';
  }

  function footer() {
    var year = new Date().getFullYear();
    return '' +
      '<div class="wrap">' +
        '<div class="footer__orn" aria-hidden="true"></div>' +
        '<div class="footer__grid">' +
          '<div class="footer__brand">' +
            '<p class="footer__title"><span class="wordmark__the">The</span> Personality Archive</p>' +
            '<p>Arsip kecil tentang cara manusia berpikir, merasa, dan memilih. Disusun dengan cermat, dihitung sepenuhnya di perangkat Anda.</p>' +
          '</div>' +
          '<div class="footer__col">' +
            '<h2 class="footer__head">Indeks</h2>' +
            '<ul>' + NAV.map(function (n) { return '<li><a href="' + TPA.href(n[0]) + '">' + n[1] + '</a></li>'; }).join('') + '</ul>' +
          '</div>' +
          '<div class="footer__col">' +
            '<h2 class="footer__head">Keterangan</h2>' +
            '<ul>' +
              '<li><a href="' + TPA.href('about') + '">About this project</a></li>' +
              '<li><a href="' + TPA.href('about', null, 'metode') + '">Metode penilaian</a></li>' +
              '<li><a href="' + TPA.href('about', null, 'varian') + '">Sistem 64 varian</a></li>' +
              '<li><a href="' + TPA.href('about', null, 'privasi') + '">Privasi</a></li>' +
              '<li><a href="' + TPA.href('about', null, 'disclaimer') + '">Disclaimer</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer__read">' +
            '<h2 class="footer__head">A Little More to Read</h2>' +
            '<p class="footer__read-text">&ldquo;Discover more writings, thoughts, and interesting things.&rdquo;</p>' +
            '<a class="footer__read-link" href="https://blog.itsseon.xyz" target="_blank" rel="noopener">blog.itsseon.xyz<span aria-hidden="true"> &#8599;</span><span class="sr-only"> (membuka tab baru)</span></a>' +
          '</div>' +
        '</div>' +
        '<p class="footer__disclaimer" id="footer-disclaimer"><strong>Disclaimer.</strong> The Personality Archive adalah proyek independen untuk refleksi diri dan hiburan edukatif. Tes ini tidak berafiliasi dengan The Myers-Briggs Company dan bukan instrumen MBTI&reg; resmi, serta tidak dimaksudkan sebagai alat diagnosis psikologis, seleksi kerja, atau pengganti konsultasi profesional.</p>' +
        '<div class="footer__bottom">' +
          '<span>&copy; ' + year + ' The Personality Archive. Hak cipta dilindungi.</span>' +
          '<span>Dicetak di atas kertas digital &middot; tanpa pelacak, tanpa basis data.</span>' +
        '</div>' +
      '</div>';
  }

  function initNav() {
    var btn = document.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');
    if (!btn || !nav) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      document.body.classList.toggle('nav-open', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        btn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
        btn.focus();
      }
    });
  }

  /* Link statis di HTML memakai atribut data-page agar berfungsi di Vercel (clean URL) maupun lokal. */
  function rewriteLinks(root) {
    (root || document).querySelectorAll('a[data-page]').forEach(function (a) {
      var params = a.getAttribute('data-params');
      a.setAttribute('href', TPA.href(a.getAttribute('data-page'), params ? Object.fromEntries(new URLSearchParams(params)) : null, a.getAttribute('data-hash')));
    });
  }
  TPA.rewriteLinks = rewriteLinks;

  /* ---------- plate ilustrasi (dipakai beranda & hasil) ---------- */
  TPA.plateHTML = function (t, opts) {
    opts = opts || {};
    var plant = TPA.art.plant(t.plant.kind, { title: 'Ilustrasi botani ' + t.plant.latin + ' untuk tipe ' + t.code });
    return '' +
      '<span class="plate__corner plate__corner--tl"></span><span class="plate__corner plate__corner--tr"></span>' +
      '<span class="plate__corner plate__corner--bl"></span><span class="plate__corner plate__corner--br"></span>' +
      '<div class="plate__head"><span>Pl. ' + t.no + '</span><span>' + (opts.label || t.code) + '</span></div>' +
      '<div class="plate__art">' + plant + '</div>' +
      '<figcaption class="plate__caption"><span class="plate__latin">' + t.plant.latin + '</span>' +
      '<span class="plate__common">' + t.plant.name + ' &middot; ' + t.name + '</span></figcaption>' +
      (opts.emblem === false ? '' : '<span class="plate__emblem">' + TPA.art.emblem(t.emblem) + '</span>') +
      (opts.seal ? '<span class="plate__seal" aria-hidden="true"><span>' + opts.seal + '</span></span>' : '');
  };

  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || TPA.reducedMotion()) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  }
  TPA.initReveal = initReveal;

  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(initReveal, 0);
    var page = document.body.getAttribute('data-page') || '';
    var h = document.getElementById('site-header');
    var f = document.getElementById('site-footer');
    if (h) h.innerHTML = header(page);
    if (f) f.innerHTML = footer();
    initNav();
    rewriteLinks();
  });
})();
