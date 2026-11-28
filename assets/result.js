/* The Personality Archive — Halaman hasil (64 varian) */
(function () {
  'use strict';
  var TPA = window.TPA;
  var esc = function (s) { return TPA.esc(s); };

  function strength(p) {
    if (p <= 55) return 'tipis';
    if (p <= 65) return 'ringan';
    if (p <= 80) return 'jelas';
    return 'sangat jelas';
  }

  /* huruf dominan untuk setiap dimensi, dibaca dari kode */
  function letterFor(r, dimId) {
    if (dimId === 'AT') return r.id;
    if (dimId === 'CS') return r.soc;
    return r.base.indexOf(dimId[0]) > -1 ? dimId[0] : dimId[1];
  }
  function dimsFor(r) {
    return TPA.DIMENSIONS.filter(function (d) { return !d.extra || r.v; });
  }

  function lettersHTML(r) {
    var suffix = r.v ? '<span class="type-letters__suffix"><span class="type-letters__dash">-</span>' + r.id + r.soc + '</span>' : '';
    return r.base.split('').map(function (l) { return '<span>' + l + '</span>'; }).join('') + suffix;
  }

  function prefsHTML(r, saved) {
    var dims = dimsFor(r);
    if (!saved) {
      var letters = dims.map(function (d) {
        var L = letterFor(r, d.id);
        return '<span><b>' + L + '</b>' + d.poles[L].name + '</span>';
      }).join('');
      return '<div class="pref-letters">' + letters + '</div>' +
        '<div class="pref-empty"><p>Persentase preferensi bersifat pribadi, sehingga tidak ikut tersimpan di tautan yang dibagikan. ' +
        'Ikuti tes untuk melihat seberapa kuat kecenderungan Anda pada setiap dimensi.</p>' +
        '<p><a class="link-arrow" href="' + TPA.href('test') + '">Ikuti tes</a></p></div>';
    }
    return '<div class="prefs">' + dims.map(function (d) {
      var a = d.id[0], b = d.id[1], P = saved.pct[d.id] || {};
      var pa = P[a], pb = P[b];
      var dom = letterFor(r, d.id), dp = P[dom];
      var leftDom = dom === a;
      return '<div class="pref' + (d.extra ? ' pref--extra' : '') + '">' +
        '<div class="pref__head">' +
          '<span class="pref__pole' + (leftDom ? ' is-dominant' : '') + '"><b>' + a + '</b>' + d.poles[a].name + ' <span class="pref__pct">' + pa + '%</span></span>' +
          '<span class="pref__pole' + (!leftDom ? ' is-dominant' : '') + '"><span class="pref__pct">' + pb + '%</span> ' + d.poles[b].name + '<b>' + b + '</b></span>' +
        '</div>' +
        '<div class="pref__bar" role="img" aria-label="' + d.title + ': ' + d.poles[a].name + ' ' + pa + ' persen, ' + d.poles[b].name + ' ' + pb + ' persen">' +
          '<span class="pref__fill pref__fill--' + (leftDom ? 'left' : 'right') + '" data-w="' + dp + '"></span><span class="pref__mid"></span>' +
        '</div>' +
        '<p class="pref__note">' + TPA.roman(TPA.DIMENSIONS.indexOf(d) + 1) + '. ' + d.title + ': preferensi ' + strength(dp) + ' ke arah ' + d.poles[dom].name + '.</p>' +
      '</div>';
    }).join('') + '</div>';
  }

  function traits(list) {
    return list.map(function (s) { return '<li><strong>' + esc(s[0]) + '</strong><span>' + esc(s[1]) + '</span></li>'; }).join('');
  }

  function variantLabel(id, soc) {
    return TPA.VARIANT_LABEL[id] + ' &middot; ' + TPA.VARIANT_LABEL[soc];
  }

  function variantList(base, current) {
    return '<ul class="variant-list">' + TPA.VARIANT_KEYS.map(function (k) {
      var code = base + '-' + k, v = TPA.VARIANTS[code], cur = code === current;
      return '<li><a href="' + TPA.href('result', { type: code }) + '"' + (cur ? ' aria-current="page"' : '') + '>' +
        '<span class="variant-list__code">' + base + '<i>-' + k + '</i></span>' +
        '<span class="variant-list__body"><b>' + esc(v.epithet) + '</b><small>' + variantLabel(k[0], k[1]) + '</small>' +
        '<span>' + esc(v.tagline) + '</span></span></a></li>';
    }).join('') + '</ul>';
  }

  function render(r, saved) {
    var t = r.t, v = r.v, g = TPA.GROUPS[t.group];
    var own = !!saved;
    var shareUrl = TPA.shareUrl(r.code);
    var date = own && saved.date ? TPA.formatDate(new Date(saved.date)) : null;
    var siblings = TPA.TYPE_ORDER.filter(function (c) { return TPA.TYPES[c].group === t.group && c !== t.code; });
    var n = 0;
    var num = function () { return '%%NUM%%'; }; /* diberi nomor setelah urutan bagian ditentukan */

    var chapters = [
      ['Gaya berpikir &amp; pengambilan keputusan', t.thinking],
      ['Hubungan sosial &amp; komunikasi', t.social],
      ['Lingkungan belajar &amp; bekerja', t.work],
      ['Menghadapi masalah', t.problem]
    ];

    var hero = '' +
      '<div class="wrap"><div class="result-meta">' +
        '<span>Arsip No. ' + t.no + (v ? ' &middot; Varian ' + r.id + r.soc : '') + ' &middot; ' + g.cabinet + '</span>' +
        '<span>' + (own ? 'Diterbitkan ' + date : 'Salinan arsip publik') + '</span>' +
      '</div></div>' +
      '<section class="result-hero wrap" aria-labelledby="type-title">' +
        '<div class="result-hero__grid">' +
          '<div>' +
            '<p class="kicker">' + (own ? 'Varian kepribadian Anda' : (v ? 'Profil varian kepribadian' : 'Profil tipe dasar')) + '</p>' +
            '<p class="type-letters is-revealing" aria-hidden="true">' + lettersHTML(r) + '</p>' +
            '<h1 class="type-name" id="type-title"><span class="sr-only">' + r.code + ', </span>' + esc(t.name) + '</h1>' +
            (v ? '<p class="type-epithet">' + esc(v.epithet) + '</p>' : '') +
            '<span class="type-en">' + esc(t.en) + (v ? ' &middot; ' + variantLabel(r.id, r.soc) : ' &middot; ' + g.name) + '</span>' +
            '<p class="type-motto">' + esc(v ? v.tagline : t.motto) + '</p>' +
            '<p class="lead type-summary">' + esc(t.summary) + '</p>' +
            (own ? '' : (v
              ? '<div class="notice"><div><span class="label">Berkas yang dibagikan</span><p>Anda sedang membaca varian ' + r.code + '. Ingin tahu varian Anda sendiri?</p></div><a class="btn btn--primary" href="' + TPA.href('test') + '">Ikuti Tes</a></div>'
              : '<div class="notice"><div><span class="label">Tipe dasar</span><p>' + t.code + ' memiliki empat varian. Pilih salah satu di bawah, atau ikuti tes untuk menemukan varian Anda.</p></div><a class="btn btn--primary" href="' + TPA.href('test') + '">Ikuti Tes</a></div>')) +
          '</div>' +
          '<figure class="plate result-hero__plate">' + TPA.plateHTML(t, { label: r.code, seal: v ? r.id + r.soc : null }) + '</figure>' +
        '</div>' +
      '</section>';

    var variantSection = v ? (
      '<div class="chapter reveal" style="border-top:0;padding-top:0">' +
        '<div class="chapter__label"><span class="numeral" aria-hidden="true">' + num() + '</span><h2>Potret varian ' + r.id + r.soc + '</h2></div>' +
        '<div class="profile">' +
          '<div class="profile__text">' +
            '<p class="variant-key"><span><b>' + r.id + '</b> ' + TPA.VARIANT_LABEL[r.id] + '</span><span><b>' + r.soc + '</b> ' + TPA.VARIANT_LABEL[r.soc] + '</span></p>' +
            '<p class="dropcap">' + esc(v.text) + '</p>' +
            '<h3 class="mini-head">Tanda yang mungkin Anda kenali</h3>' +
            '<ul class="signs">' + v.signs.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
            '<p class="watch"><span class="label">Yang perlu dirawat</span>' + esc(v.watch) + '</p>' +
          '</div>' +
          '<figure class="profile__quote"><blockquote>' + esc(v.quote) + '</blockquote><figcaption>Dari arsip ' + r.code + '</figcaption></figure>' +
        '</div>' +
      '</div>') : (
      '<div class="chapter reveal" style="border-top:0;padding-top:0">' +
        '<div class="chapter__label"><span class="numeral" aria-hidden="true">' + num() + '</span><h2>Empat varian ' + t.code + '</h2></div>' +
        '<div><p class="muted" style="margin-bottom:1.25rem">Dua huruf setelah tanda hubung menunjukkan Identity (A: Assertive, T: Turbulent) dan Social Orientation (C: Cooperative, S: Independent).</p>' + variantList(t.code, null) + '</div>' +
      '</div>');

    var foundation = '' +
      '<div class="chapter reveal">' +
        '<div class="chapter__label"><span class="numeral" aria-hidden="true">' + num() + '</span><h2>' + (v ? 'Fondasi ' + t.code : 'Potret singkat') + '</h2></div>' +
        '<div class="profile' + (v ? ' profile--single' : '') + '">' +
          '<div class="profile__text">' + t.intro.map(function (p, i) { return '<p' + (i === 0 && !v ? ' class="dropcap"' : '') + '>' + esc(p) + '</p>'; }).join('') + '</div>' +
          (v ? '' : '<figure class="profile__quote"><blockquote>' + esc(t.quote) + '</blockquote><figcaption>Dari arsip ' + t.code + '</figcaption></figure>') +
        '</div>' +
      '</div>';

    var prefs = '<div class="chapter reveal">' +
      '<div class="chapter__label"><span class="numeral" aria-hidden="true">' + num() + '</span><h2>Peta preferensi</h2></div>' +
      '<div>' + prefsHTML(r, saved) + '</div></div>';

    var top = v ? variantSection + prefs + foundation : foundation + prefs + variantSection;
    top = top.replace(/%%NUM%%/g, function () { n++; return TPA.roman(n).toLowerCase() + '.'; });

    return hero +
      '<div class="divider" aria-hidden="true"><span></span></div>' +
      '<section class="wrap" aria-label="Profil">' + top + '</section>' +

      '<div class="divider" aria-hidden="true"><span></span></div>' +

      '<section class="wrap duo reveal" aria-label="Kekuatan dan tantangan">' +
        '<div><h3>Kekuatan <small>Fondasi ' + t.code + '</small></h3><ol class="traits">' + traits(t.strengths) + '</ol></div>' +
        '<div><h3>Tantangan <small>Yang perlu dirawat</small></h3><ol class="traits traits--challenge">' + traits(t.challenges) + '</ol></div>' +
      '</section>' +

      '<div class="divider" aria-hidden="true"><span></span></div>' +

      '<section class="wrap" aria-label="Uraian">' +
        chapters.map(function (c, i) {
          return '<div class="chapter reveal"' + (i === 0 ? ' style="border-top:0;padding-top:0"' : '') + '>' +
            '<div class="chapter__label"><span class="numeral" aria-hidden="true">' + TPA.roman(i + 1) + '.</span><h2>' + c[0] + '</h2></div>' +
            '<div class="chapter__body"><p>' + esc(c[1]) + '</p></div></div>';
        }).join('') +
      '</section>' +

      '<div class="divider" aria-hidden="true"><span></span></div>' +

      '<section class="wrap advice reveal" aria-label="Catatan dari arsip">' +
        '<p class="kicker kicker--center">Catatan dari arsip</p>' +
        '<p>' + esc(t.advice) + '</p>' +
      '</section>' +

      '<div class="divider" aria-hidden="true"><span></span></div>' +

      '<section class="wrap" aria-labelledby="share-title">' +
        '<div class="share">' +
          '<div>' +
            '<p class="kicker">Salinan untuk diedarkan</p>' +
            '<h2 id="share-title">Bagikan <em>berkas ini.</em></h2>' +
            '<p class="muted">Kirim tautan profil ' + r.code + ' atau simpan kartu arsipnya sebagai gambar.</p>' +
            '<div class="share__actions">' +
              '<button class="btn btn--primary" type="button" id="share-native">Bagikan Hasil</button>' +
              '<button class="btn" type="button" id="share-copy">Salin Tautan</button>' +
              '<button class="btn" type="button" id="share-card">Lihat Kartu</button>' +
              '<button class="btn" type="button" id="share-download">Unduh Gambar</button>' +
            '</div>' +
            '<div class="share__url"><label class="sr-only" for="share-url">Tautan hasil</label>' +
              '<input id="share-url" type="text" readonly value="' + esc(shareUrl) + '"><button type="button" id="share-url-copy">Salin</button></div>' +
            '<p class="share__privacy">Yang dibagikan hanya kode tipe. Jawaban dan persentase Anda tetap tersimpan di perangkat ini saja.</p>' +
          '</div>' +
          '<figure class="share__preview"><img id="card-preview" alt="Kartu arsip ' + r.code + ' sedang disiapkan" width="1080" height="1350" decoding="async">' +
            '<figcaption>Pratinjau kartu &middot; 2160 &times; 2700 px</figcaption></figure>' +
        '</div>' +
      '</section>' +

      (v ? '<div class="divider" aria-hidden="true"><span></span></div>' +
        '<section class="wrap next-reading reveal" aria-labelledby="var-title">' +
          '<div><p class="kicker">Saudara varian</p><h2 id="var-title" style="font-size:clamp(1.8rem,4vw,2.4rem)">Empat wajah ' + t.code + '</h2>' +
          '<p class="muted" style="margin-top:.8rem">Fondasinya sama, tetapi cara menanggapi tekanan dan cara bergerak bersama orang lain membuat setiap varian terasa berbeda.</p></div>' +
          variantList(t.code, r.code) +
        '</section>' : '') +

      '<div class="divider" aria-hidden="true"><span></span></div>' +

      '<section class="wrap next-reading reveal" aria-labelledby="next-title">' +
        '<div><p class="kicker">Bacaan berikutnya</p><h2 id="next-title" style="font-size:clamp(1.8rem,4vw,2.4rem)">Dari ' + g.cabinet + '</h2>' +
          '<p class="muted" style="margin-top:.8rem">' + esc(g.text) + '</p>' +
          '<p><a class="link-arrow" href="' + TPA.href('personalities') + '">Seluruh 64 tipe</a></p>' +
          '<p><a class="link-arrow" href="' + TPA.href('test') + '">' + (own ? 'Ulangi tes' : 'Ikuti tes') + '</a></p></div>' +
        '<ul class="next-reading__list">' + siblings.map(function (c) {
          var s = TPA.TYPES[c];
          var target = v ? c + '-' + r.id + r.soc : c;
          return '<li><a href="' + TPA.href('result', { type: target }) + '">' + TPA.art.plant(s.plant.kind) +
            '<span><b>' + target + '</b><i>' + esc(s.name) + (v ? ' &middot; ' + esc(TPA.VARIANTS[target].epithet) : '') + '</i></span></a></li>';
        }).join('') + '</ul>' +
      '</section>';
  }

  function emptyState(invalid) {
    return '<div class="wrap empty-state">' +
      '<p class="kicker kicker--center">' + (invalid ? 'Berkas tidak dikenali' : 'Laci masih kosong') + '</p>' +
      '<h1>' + (invalid ? 'Arsip ini <em>tidak ditemukan.</em>' : 'Belum ada berkas <em>atas nama Anda.</em>') + '</h1>' +
      '<p class="muted">' + (invalid
        ? 'Kode pada tautan tidak valid. Kode terdiri dari empat huruf utama dan dua huruf tambahan, misalnya INFJ-AC atau ESTP-TS.'
        : 'Ikuti tes untuk menyusun profil Anda, atau jelajahi ensiklopedia 64 tipe.') + '</p>' +
      '<div class="hero__actions"><a class="btn btn--primary" href="' + TPA.href('test') + '">Mulai Tes</a>' +
      '<a class="link-arrow" href="' + TPA.href('personalities') + '">Jelajahi 64 tipe</a></div></div>';
  }

  function setMeta(r) {
    var t = r.t;
    var title = r.code + ' · ' + t.name + (r.v ? ' (' + r.v.epithet + ')' : '') + ' · The Personality Archive';
    var desc = r.v ? r.code + ', ' + t.name + ': ' + r.v.tagline : t.code + ' (' + t.name + '): ' + t.summary;
    document.title = title;
    var set = function (sel, val) { var el = document.querySelector(sel); if (el) el.setAttribute('content', val); };
    set('meta[name="description"]', desc);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', desc);
  }

  function bindShare(r, own) {
    var t = r.t;
    var url = TPA.shareUrl(r.code);
    var title = r.code + ' · ' + t.name;
    var quote = r.v ? r.v.quote : t.quote;
    var text = own
      ? 'Varian kepribadian saya ' + r.code + ', ' + t.name + (r.v ? ' (' + r.v.epithet + ')' : '') + '. "' + quote + '"'
      : 'Profil ' + r.code + ', ' + t.name + ', dari The Personality Archive.';

    function copyLink() {
      return TPA.copy(url).then(function (ok) {
        TPA.toast(ok ? 'Tautan disalin ke papan klip.' : 'Gagal menyalin. Salin tautan secara manual dari kolom di bawah.');
        if (!ok) { var inp = document.getElementById('share-url'); inp.focus(); inp.select(); }
      });
    }

    document.getElementById('share-native').addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({ title: title, text: text, url: url }).catch(function (e) {
          if (e && e.name !== 'AbortError') copyLink();
        });
      } else {
        copyLink();
      }
    });
    document.getElementById('share-copy').addEventListener('click', copyLink);
    document.getElementById('share-url-copy').addEventListener('click', copyLink);
    document.getElementById('share-url').addEventListener('focus', function () { this.select(); });

    function download() {
      TPA.shareCard.get(r).then(function (c) {
        var a = document.createElement('a');
        a.href = c.url; a.download = TPA.shareCard.filename(r);
        document.body.appendChild(a); a.click(); a.remove();
        TPA.toast('Kartu arsip sedang diunduh.');
      }).catch(function () { TPA.toast('Maaf, kartu belum bisa dibuat di browser ini.'); });
    }
    function shareImage() {
      TPA.shareCard.get(r).then(function (c) {
        var file = new File([c.blob], TPA.shareCard.filename(r), { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          return navigator.share({ files: [file], title: title, text: text + ' ' + url }).catch(function () {});
        }
        TPA.toast('Berbagi gambar tidak didukung di sini. Kartu diunduh sebagai gantinya.');
        download();
      });
    }

    document.getElementById('share-download').addEventListener('click', download);
    document.getElementById('card-download').addEventListener('click', download);
    document.getElementById('card-share').addEventListener('click', shareImage);

    var dialog = document.getElementById('card-dialog');
    var dImg = document.getElementById('card-dialog-img');
    dImg.alt = 'Kartu arsip ' + r.code + ', ' + t.name;
    document.getElementById('share-card').addEventListener('click', function () {
      TPA.shareCard.get(r).then(function (c) {
        dImg.src = c.url;
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else { window.open(c.url, '_blank'); }
      }).catch(function () { TPA.toast('Maaf, kartu belum bisa dibuat di browser ini.'); });
    });
    document.getElementById('card-close').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });

    var preview = document.getElementById('card-preview');
    var make = function () {
      TPA.shareCard.get(r).then(function (c) { preview.src = c.url; preview.alt = 'Kartu arsip ' + r.code + ', ' + t.name; })
        .catch(function () { preview.alt = 'Pratinjau kartu tidak tersedia'; });
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { make(); io.disconnect(); } }, { rootMargin: '400px' });
      io.observe(preview);
    } else make();
  }

  function animateBars() {
    var fills = document.querySelectorAll('.pref__fill');
    if (!fills.length) return;
    var run = function () { fills.forEach(function (f) { f.style.width = 'calc(' + f.getAttribute('data-w') + '% - 4px)'; }); };
    if (!('IntersectionObserver' in window) || TPA.reducedMotion()) return run();
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(fills[0].closest('.prefs'));
  }

  document.addEventListener('DOMContentLoaded', function () {
    var app = document.getElementById('result-app');
    var raw = new URLSearchParams(location.search).get('type');
    var saved = TPA.local.get('tpa.result');
    if (saved && saved.v !== 2) saved = null; /* hasil versi lama (16 tipe) tidak memuat persentase 6 dimensi */
    var r = TPA.resolve(raw || (saved && saved.type));

    if (!r) {
      app.innerHTML = emptyState(!!raw);
      return;
    }
    if (!raw || raw !== r.code) {
      try { history.replaceState(null, '', TPA.href('result', { type: r.code })); } catch (e) { /* ignore */ }
    }

    var own = saved && saved.type === r.code && saved.pct ? saved : null;
    setMeta(r);
    app.innerHTML = render(r, own);
    TPA.initReveal();
    animateBars();
    bindShare(r, !!own);
  });
})();
