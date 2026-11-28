/* The Personality Archive — Ensiklopedia 64 tipe: pencarian & filter */
(function () {
  'use strict';
  var TPA = window.TPA;

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('catalog');
    if (!root) return;
    var letterNames = function (code) {
      return TPA.DIMENSIONS.filter(function (d) { return !d.extra; }).map(function (d) {
        var L = code.indexOf(d.id[0]) > -1 ? d.id[0] : d.id[1];
        return d.poles[L].name;
      }).join(' · ');
    };

    root.innerHTML = Object.keys(TPA.GROUPS).map(function (g) {
      var G = TPA.GROUPS[g];
      var entries = TPA.TYPE_ORDER.filter(function (c) { return TPA.TYPES[c].group === g; }).map(function (c) {
        var t = TPA.TYPES[c];
        var variants = TPA.VARIANT_KEYS.map(function (k) {
          var code = c + '-' + k, v = TPA.VARIANTS[code];
          var hay = norm([code, code.replace('-', ''), t.name, t.en, v.epithet, v.tagline, t.plant.latin, t.plant.name, TPA.VARIANT_LABEL[k[0]], TPA.VARIANT_LABEL[k[1]], G.name].join(' '));
          return '<li data-code="' + code + '" data-id="' + k[0] + '" data-soc="' + k[1] + '" data-hay="' + TPA.esc(hay) + '">' +
            '<a href="' + TPA.href('result', { type: code }) + '"><b>-' + k + '</b><span><i>' + TPA.esc(v.epithet) + '</i>' +
            '<small>' + TPA.VARIANT_LABEL[k[0]] + ' · ' + TPA.VARIANT_LABEL[k[1]] + '</small></span></a></li>';
        }).join('');
        return '<article class="entry" id="' + c.toLowerCase() + '">' +
          '<div class="entry__art">' + TPA.art.plant(t.plant.kind) + '</div>' +
          '<div>' +
            '<span class="entry__no">No. ' + t.no + ' &middot; ' + letterNames(c) + '</span>' +
            '<h3><span class="entry__code">' + c + '</span><span class="entry__name">' + TPA.esc(t.name) + '</span></h3>' +
            '<span class="entry__latin">' + t.plant.latin + ' &mdash; &ldquo;' + TPA.esc(t.motto) + '&rdquo;</span>' +
            '<p>' + TPA.esc(t.summary) + '</p>' +
            '<ul class="entry__variants" aria-label="Empat varian ' + c + '">' + variants + '</ul>' +
            '<a class="link-arrow" href="' + TPA.href('result', { type: c }) + '" aria-label="Baca profil dasar ' + c + ', ' + TPA.esc(t.name) + '">Profil dasar ' + c + '</a>' +
          '</div></article>';
      }).join('');
      return '<section class="group-block reveal" data-group="' + g + '" aria-labelledby="g-' + g + '">' +
        '<div class="group-block__head"><div><p class="kicker">' + G.cabinet + '</p><h2 id="g-' + g + '">Para <em>' + G.name + '</em></h2></div>' +
        '<p>' + G.text + '</p></div>' +
        '<div class="entries">' + entries + '</div></section>';
    }).join('') + '<p class="no-results" id="no-results" hidden>Tidak ada varian yang cocok. Coba kata kunci lain atau atur ulang filter.</p>';
    TPA.initReveal();

    var state = { group: 'all', id: 'all', soc: 'all', q: '' };
    var search = document.getElementById('catalog-search');
    var count = document.getElementById('result-count');

    function apply(silent) {
      var q = norm(state.q), qCompact = q.replace(/ /g, ''), total = 0;
      var suffix = /^-?\s*([at][cs])$/i.exec(state.q.trim()); /* "TS" / "-ac" → cari akhiran varian */
      suffix = suffix ? suffix[1].toUpperCase() : null;
      root.querySelectorAll('.group-block').forEach(function (sec) {
        var groupOk = state.group === 'all' || sec.getAttribute('data-group') === state.group;
        var secCount = 0;
        sec.querySelectorAll('.entry').forEach(function (en) {
          var enCount = 0;
          en.querySelectorAll('.entry__variants li').forEach(function (li) {
            var hay = li.getAttribute('data-hay');
            var ok = groupOk &&
              (state.id === 'all' || li.getAttribute('data-id') === state.id) &&
              (state.soc === 'all' || li.getAttribute('data-soc') === state.soc) &&
              (suffix ? li.getAttribute('data-code').slice(5) === suffix :
                (!q || hay.indexOf(q) > -1 || (qCompact.length >= 2 && hay.replace(/ /g, '').indexOf(qCompact) > -1)));
            li.hidden = !ok;
            if (ok) enCount++;
          });
          en.hidden = enCount === 0;
          secCount += enCount;
        });
        sec.hidden = secCount === 0;
        if (!sec.hidden) sec.classList.add('is-in');
        total += secCount;
      });
      count.textContent = 'Menampilkan ' + total + ' dari 64 varian';
      document.getElementById('no-results').hidden = total > 0;
      document.querySelectorAll('[data-filter-key]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(state[b.getAttribute('data-filter-key')] === b.getAttribute('data-filter')));
      });
      if (!silent) {
        var p = new URLSearchParams();
        if (state.group !== 'all') p.set('kabinet', state.group);
        if (state.id !== 'all') p.set('identity', state.id);
        if (state.soc !== 'all') p.set('social', state.soc);
        if (state.q) p.set('q', state.q);
        var qs = p.toString();
        try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash); } catch (e) { /* ignore */ }
      }
    }

    document.querySelectorAll('[data-filter-key]').forEach(function (b) {
      b.addEventListener('click', function () {
        state[b.getAttribute('data-filter-key')] = b.getAttribute('data-filter');
        apply();
      });
    });
    var timer;
    search.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { state.q = search.value.trim(); apply(); }, 120);
    });
    search.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { search.value = ''; state.q = ''; apply(); }
    });

    var p = new URLSearchParams(location.search);
    if (TPA.GROUPS[p.get('kabinet')]) state.group = p.get('kabinet');
    if (/^[AT]$/.test(p.get('identity') || '')) state.id = p.get('identity');
    if (/^[CS]$/.test(p.get('social') || '')) state.soc = p.get('social');
    if (p.get('q')) { state.q = p.get('q').slice(0, 60); search.value = state.q; }
    apply(true);

    if (location.hash) {
      var el = document.getElementById(location.hash.slice(1).toLowerCase());
      if (el) { el.closest('.group-block').classList.add('is-in'); setTimeout(function () { el.scrollIntoView(); }, 50); }
    }
  });
})();
