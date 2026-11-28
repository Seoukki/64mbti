/* The Personality Archive — Beranda */
(function () {
  'use strict';
  var TPA = window.TPA;

  document.addEventListener('DOMContentLoaded', function () {
    /* Lembar spesimen hari ini: berganti setiap hari */
    var plate = document.getElementById('hero-plate');
    if (plate) {
      var now = new Date();
      var day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
      var t = TPA.TYPES[TPA.TYPE_ORDER[day % 16]];
      plate.innerHTML = TPA.plateHTML(t, { label: 'Spesimen hari ini' });
    }

    /* Indeks 16 tipe, dikelompokkan per kabinet */
    var toc = document.getElementById('home-toc');
    if (toc) {
      toc.innerHTML = Object.keys(TPA.GROUPS).map(function (g) {
        var G = TPA.GROUPS[g];
        var items = TPA.TYPE_ORDER.filter(function (c) { return TPA.TYPES[c].group === g; }).map(function (c) {
          var t = TPA.TYPES[c];
          return '<li><a href="' + TPA.href('result', { type: c }) + '">' +
            '<span class="toc__code">' + c + '</span><span class="toc__name">' + t.name + '</span>' +
            '<span class="toc__no">No. ' + t.no + '</span></a></li>';
        }).join('');
        return '<div class="toc__group"><h3>' + G.name + '<small>' + G.cabinet + '</small></h3><ul class="toc__list">' + items + '</ul></div>';
      }).join('');
    }
  });
})();
