/* ==========================================================================
   The Personality Archive — Share Card (PNG, 2160 × 2700) · mendukung 64 varian
   Digambar di <canvas>; hanya memuat informasi tipe, tanpa jawaban pribadi.
   ========================================================================== */
(function () {
  'use strict';
  var TPA = (window.TPA = window.TPA || {});

  var W = 1080, H = 1350, SCALE = 2;
  var C = { parchment: '#E9DDC5', ivory: '#F4EBDD', walnut: '#493526', burgundy: '#792F32', gold: '#B49A70' };
  var F = {
    display: '"Cormorant Garamond", "Cormorant", Garamond, "Times New Roman", serif',
    text: '"EB Garamond", Garamond, Georgia, serif',
    ui: '"DM Sans", system-ui, sans-serif'
  };

  function loadFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var list = [
      '500 220px "Cormorant Garamond"', 'italic 400 76px "Cormorant Garamond"',
      'italic 400 36px "EB Garamond"', '500 24px "DM Sans"', '400 20px "DM Sans"'
    ];
    var all = Promise.all(list.map(function (f) { return document.fonts.load(f).catch(function () {}); }));
    var timeout = new Promise(function (res) { setTimeout(res, 3000); });
    return Promise.race([all, timeout]);
  }

  function svgImage(svg) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = reject;
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }

  function spaced(ctx, text, x, y, spacing) {
    var chars = Array.from(text), widths = chars.map(function (ch) { return ctx.measureText(ch).width; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + spacing * (chars.length - 1);
    var cx = x - total / 2;
    var prev = ctx.textAlign;
    ctx.textAlign = 'left';
    chars.forEach(function (ch, i) { ctx.fillText(ch, cx, y); cx += widths[i] + spacing; });
    ctx.textAlign = prev;
    return total;
  }

  function wrap(ctx, text, maxW) {
    var words = text.split(' '), lines = [], line = '';
    words.forEach(function (w) {
      var test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }

  function rng(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

  var CORNER = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><g fill="none" stroke="#493526" stroke-width=".9" stroke-linecap="round"><path d="M2 38V8q0-6 6-6h30"/><path d="M6 38V12q0-6 6-6h26" stroke-width=".5"/><path d="M12 14c3-1 5 1 4 4c-3 1-5-1-4-4z" fill="#B49A70" fill-opacity=".45"/></g></svg>';
  var DIVIDER = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 20"><g fill="none" stroke="#493526" stroke-width="1" stroke-linecap="round"><path d="M38 10h12M70 10h12"/><path d="M50 10l3-3 3 3-3 3z" fill="#B49A70" fill-opacity=".5"/><path d="M64 10l3-3 3 3-3 3z" fill="#B49A70" fill-opacity=".5"/><path d="M60 3c2 3 2 5 0 7c-2-2-2-4 0-7zM60 17c2-3 2-5 0-7c-2 2-2 4 0 7z"/><circle cx="60" cy="10" r="1.3" fill="#792F32" stroke="none"/></g></svg>';

  function render(r) {
    var t = r.t, v = r.v;
    var group = TPA.GROUPS[t.group];
    var canvas = document.createElement('canvas');
    canvas.width = W * SCALE; canvas.height = H * SCALE;
    var ctx = canvas.getContext('2d');
    ctx.scale(SCALE, SCALE);

    var plantSvg = TPA.art.plant(t.plant.kind, { width: 480, height: 640, paper: C.ivory });
    var emblemSvg = TPA.art.emblem(t.emblem, { width: 160 });

    return Promise.all([loadFonts(), svgImage(plantSvg), svgImage(emblemSvg), svgImage(CORNER), svgImage(DIVIDER)])
      .then(function (res) {
        var plant = res[1], emblem = res[2], corner = res[3], divider = res[4];

        /* kertas */
        ctx.fillStyle = C.parchment;
        ctx.fillRect(0, 0, W, H);
        var R = rng(t.index * 7919 + 13);
        for (var i = 0; i < 2600; i++) {
          ctx.fillStyle = 'rgba(73,53,38,' + (0.025 + R() * 0.05).toFixed(3) + ')';
          var s = R() * 1.6 + 0.4;
          ctx.fillRect(R() * W, R() * H, s, s);
        }
        /* bingkai */
        ctx.strokeStyle = C.walnut;
        ctx.lineWidth = 2;
        ctx.strokeRect(40, 40, W - 80, H - 80);
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.5;
        ctx.strokeRect(52, 52, W - 104, H - 104);
        ctx.globalAlpha = 1;
        var cs = 64;
        [[64, 64, 1, 1], [W - 64, 64, -1, 1], [64, H - 64, 1, -1], [W - 64, H - 64, -1, -1]].forEach(function (p) {
          ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(p[2], p[3]); ctx.drawImage(corner, 0, 0, cs, cs); ctx.restore();
        });

        /* kop */
        ctx.fillStyle = C.walnut;
        ctx.textBaseline = 'alphabetic';
        ctx.textAlign = 'center';
        ctx.font = '500 24px ' + F.ui;
        var tw = spaced(ctx, 'THE PERSONALITY ARCHIVE', W / 2, 128, 7);
        ctx.strokeStyle = 'rgba(73,53,38,.55)';
        ctx.beginPath();
        ctx.moveTo(W / 2 - tw / 2 - 90, 120); ctx.lineTo(W / 2 - tw / 2 - 24, 120);
        ctx.moveTo(W / 2 + tw / 2 + 24, 120); ctx.lineTo(W / 2 + tw / 2 + 90, 120);
        ctx.stroke();
        ctx.fillStyle = 'rgba(73,53,38,.75)';
        ctx.font = '400 19px ' + F.ui;
        spaced(ctx, ('ARSIP NO. ' + t.no + (v ? '  ·  VARIAN ' + r.id + r.soc : '') + '  ·  ' + group.cabinet).toUpperCase(), W / 2, 166, 4);

        /* plate */
        var px = W / 2 - 190, py = 206, pw = 380, ph = 470;
        ctx.fillStyle = C.ivory;
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeStyle = 'rgba(73,53,38,.55)'; ctx.lineWidth = 1;
        ctx.strokeRect(px, py, pw, ph);
        ctx.strokeStyle = 'rgba(73,53,38,.26)';
        ctx.strokeRect(px + 7, py + 7, pw - 14, ph - 14);
        ctx.drawImage(plant, px + 46, py + 30, pw - 92, (pw - 92) * 4 / 3);
        ctx.fillStyle = 'rgba(73,53,38,.8)';
        ctx.font = 'italic 400 20px ' + F.text;
        ctx.fillText(t.plant.latin, W / 2, py + ph - 20);
        ctx.font = '500 13px ' + F.ui;
        ctx.textAlign = 'left';
        ctx.fillText('PL. ' + t.no, px + 22, py + 32);
        ctx.textAlign = 'right';
        ctx.fillText(r.code, px + pw - 22, py + 32);
        ctx.textAlign = 'center';
        /* emblem */
        ctx.fillStyle = C.parchment;
        ctx.beginPath(); ctx.arc(px + pw, py + ph * 0.42, 46, 0, Math.PI * 2); ctx.fill();
        ctx.drawImage(emblem, px + pw - 42, py + ph * 0.42 - 42, 84, 84);

        /* kode: empat huruf utama + dua huruf varian */
        var baseY = 892;
        ctx.font = '500 ' + (v ? 214 : 230) + 'px ' + F.display;
        var sp = 6, chars = Array.from(t.code);
        var wMain = chars.reduce(function (a, ch) { return a + ctx.measureText(ch).width; }, 0) + sp * (chars.length - 1);
        var suffix = v ? '-' + r.id + r.soc : '';
        ctx.font = '500 92px ' + F.display;
        var wSuf = v ? ctx.measureText(suffix).width + 10 : 0;
        var x0 = W / 2 - (wMain + wSuf) / 2;
        ctx.fillStyle = C.burgundy;
        ctx.font = '500 ' + (v ? 214 : 230) + 'px ' + F.display;
        spaced(ctx, t.code, x0 + wMain / 2, baseY, sp);
        if (v) {
          ctx.textAlign = 'left';
          ctx.fillStyle = C.walnut;
          ctx.font = '500 92px ' + F.display;
          ctx.fillText(suffix, x0 + wMain + 10, baseY);
          ctx.textAlign = 'center';
        }

        /* nama & julukan */
        ctx.fillStyle = C.walnut;
        ctx.font = 'italic 400 ' + (v ? 70 : 78) + 'px ' + F.display;
        ctx.fillText(t.name, W / 2, v ? 968 : 984);
        if (v) {
          ctx.fillStyle = C.burgundy;
          ctx.font = 'italic 400 31px ' + F.text;
          ctx.fillText(v.epithet, W / 2, 1012);
        }
        ctx.font = '500 ' + (v ? 18 : 21) + 'px ' + F.ui;
        ctx.fillStyle = 'rgba(73,53,38,.75)';
        var sub = v ? t.en + '  ·  ' + TPA.VARIANT_LABEL[r.id] + '  ·  ' + TPA.VARIANT_LABEL[r.soc] : t.en + '  ·  ' + group.name;
        spaced(ctx, sub.toUpperCase(), W / 2, v ? 1050 : 1030, 5);

        ctx.drawImage(divider, W / 2 - 120, v ? 1066 : 1052, 240, 40);

        /* kutipan */
        ctx.fillStyle = C.walnut;
        ctx.font = 'italic 400 ' + (v ? 34 : 37) + 'px ' + F.text;
        var lines = wrap(ctx, '\u201C' + (v ? v.quote : t.quote) + '\u201D', 800).slice(0, 3);
        var ly = (v ? 1150 : 1140) + (3 - lines.length) * 14;
        lines.forEach(function (l, k) { ctx.fillText(l, W / 2, ly + k * 44); });

        /* kaki */
        ctx.fillStyle = 'rgba(73,53,38,.7)';
        ctx.font = '400 17px ' + F.ui;
        var host = /^https?:/.test(location.protocol) && TPA.cleanUrls ? location.host : 'The Personality Archive';
        spaced(ctx, ('Temukan tipe Anda  ·  ' + host).toUpperCase(), W / 2, 1282, 4);

        return canvas;
      });
  }

  function toBlob(canvas) {
    return new Promise(function (resolve, reject) {
      try {
        canvas.toBlob(function (b) { b ? resolve(b) : reject(new Error('toBlob gagal')); }, 'image/png');
      } catch (e) { reject(e); }
    });
  }

  var cache = {};
  TPA.shareCard = {
    /* returns Promise<{ blob, url }> */
    get: function (t) {
      if (!t.t) t = TPA.resolve(t.code);
      if (cache[t.code]) return cache[t.code];
      cache[t.code] = render(t).then(toBlob).then(function (blob) {
        return { blob: blob, url: URL.createObjectURL(blob) };
      }, function (err) { delete cache[t.code]; throw err; });
      return cache[t.code];
    },
    filename: function (r) { return 'the-personality-archive-' + r.code.toLowerCase() + '.png'; }
  };
})();
