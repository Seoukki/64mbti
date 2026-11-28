/* ==========================================================================
   The Personality Archive — Botanical engravings & emblems
   Setiap tipe memiliki satu spesimen tumbuhan dan satu emblem.
   Semua digambar sebagai SVG prosedural (tanpa file gambar eksternal),
   sehingga bisa dipakai di halaman maupun di kanvas Share Card.
   ========================================================================== */
(function () {
  'use strict';
  var TPA = (window.TPA = window.TPA || {});

  var D2R = Math.PI / 180;
  var r1 = function (n) { return Math.round(n * 10) / 10; };

  function rng(seed) {
    var s = seed >>> 0 || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  }
  function seedOf(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  /* ---------- geometry helpers ---------- */
  function cr(p0, p1, p2, p3, t) {
    var t2 = t * t, t3 = t2 * t;
    return [0, 1].map(function (k) {
      return 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t +
        (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 +
        (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
    });
  }
  var denseCache = new WeakMap();
  function densify(pts) {
    if (denseCache.has(pts)) return denseCache.get(pts);
    var out = [], segs = pts.length - 1, steps = 24;
    for (var i = 0; i < segs; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      for (var s = 0; s < steps; s++) out.push(cr(p0, p1, p2, p3, s / steps));
    }
    out.push(pts[pts.length - 1]);
    var len = [0];
    for (var j = 1; j < out.length; j++) {
      len.push(len[j - 1] + Math.hypot(out[j][0] - out[j - 1][0], out[j][1] - out[j - 1][1]));
    }
    var res = { p: out, l: len, total: len[len.length - 1] };
    denseCache.set(pts, res);
    return res;
  }
  /* point along a curve: [x, y, angle] — angle 0 = up, positive = clockwise */
  function along(pts, t) {
    var d = densify(pts), target = Math.max(0, Math.min(1, t)) * d.total, i = 1;
    while (i < d.l.length - 1 && d.l[i] < target) i++;
    var a = d.p[i - 1], b = d.p[i], seg = d.l[i] - d.l[i - 1] || 1;
    var u = (target - d.l[i - 1]) / seg;
    var x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u;
    var ang = Math.atan2(b[0] - a[0], -(b[1] - a[1])) / D2R;
    return [x, y, ang];
  }
  function smoothPath(pts) {
    var d = 'M' + r1(pts[0][0]) + ' ' + r1(pts[0][1]);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += 'C' + r1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + r1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        r1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + r1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' +
        r1(p2[0]) + ' ' + r1(p2[1]);
    }
    return d;
  }
  function g(x, y, a, inner, sc) {
    return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ')' +
      (a ? ' rotate(' + r1(a) + ')' : '') + (sc ? ' scale(' + sc + ')' : '') + '">' + inner + '</g>';
  }
  function polar(x, y, ang, len) {
    return [x + Math.sin(ang * D2R) * len, y - Math.cos(ang * D2R) * len];
  }
  function halfW(t) { return Math.sin(Math.PI * Math.pow(Math.max(0, Math.min(1, t)), 0.8)); }

  /* transformed outline of a small leaf (for combining many into one path) */
  function leafD(x, y, ang, len, w) {
    var c = Math.cos(ang * D2R), s = Math.sin(ang * D2R);
    function P(px, py) { return r1(x + px * c - py * s) + ' ' + r1(y + px * s + py * c); }
    return 'M' + P(0, 0) + 'C' + P(w, -len * 0.25) + ' ' + P(w * 0.9, -len * 0.75) + ' ' + P(0, -len) +
      'C' + P(-w * 0.9, -len * 0.75) + ' ' + P(-w, -len * 0.25) + ' ' + P(0, 0) + 'Z';
  }

  function stem(pts, w) {
    return '<path d="' + smoothPath(pts) + '" stroke-width="' + (w || 1.4) + '"/>';
  }

  /* ---------- botanical primitives ---------- */
  function leaf(c, x, y, ang, len, w, o) {
    o = o || {};
    var veins = o.veins || Math.max(3, Math.round(len / 9));
    var d = 'M0 0C' + r1(w) + ' ' + r1(-len * 0.22) + ' ' + r1(w * 0.92) + ' ' + r1(-len * 0.68) + ' 0 ' + r1(-len) +
      'C' + r1(-w * 0.92) + ' ' + r1(-len * 0.68) + ' ' + r1(-w) + ' ' + r1(-len * 0.22) + ' 0 0Z';
    var s = '<path d="' + d + '" fill="' + (o.fill || c.paper) + '"/>';
    if (o.tint) s += '<path d="' + d + '" fill="' + o.tint + '" fill-opacity="' + (o.tintOp || 0.14) + '" stroke="none"/>';
    s += '<path d="M0 ' + r1(len * 0.04) + 'Q' + r1(w * 0.08) + ' ' + r1(-len * 0.5) + ' 0 ' + r1(-len * 0.95) + '" stroke-width=".8"/>';
    var v = '', h = '';
    for (var i = 1; i <= veins; i++) {
      var t = i / (veins + 1), yy = -len * t, hw = halfW(t) * w * 0.72, dy = -len * 0.1;
      v += 'M0 ' + r1(yy) + 'Q' + r1(hw * 0.5) + ' ' + r1(yy + dy * 0.35) + ' ' + r1(hw) + ' ' + r1(yy + dy) +
        'M0 ' + r1(yy) + 'Q' + r1(-hw * 0.5) + ' ' + r1(yy + dy * 0.35) + ' ' + r1(-hw) + ' ' + r1(yy + dy);
    }
    s += '<path d="' + v + '" stroke-width=".5"/>';
    if (o.hatch !== false) {
      for (var k = 2; k < veins * 2; k++) {
        var tt = k / (veins * 2 + 1), y2 = -len * tt, hw2 = halfW(tt) * w * 0.8;
        h += 'M' + r1(-hw2 * 0.55) + ' ' + r1(y2) + 'L' + r1(-hw2 * 0.86) + ' ' + r1(y2 - len * 0.025);
      }
      s += '<path d="' + h + '" stroke-width=".4" opacity=".75"/>';
    }
    return g(x, y, ang, s);
  }

  function shapedLeaf(c, x, y, ang, len, w, edge, o) {
    o = o || {};
    var N = o.N || 72, R = [], L = [];
    for (var i = 1; i < N; i++) {
      var t = i / N, hw = halfW(t) * w * edge(t);
      R.push([hw, -len * t]); L.push([-hw, -len * t]);
    }
    var pts = [[0, 0]].concat(R, [[0, -len]], L.reverse());
    var d = 'M' + pts.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L') + 'Z';
    var s = '<path d="' + d + '" fill="' + (o.fill || c.paper) + '"/>';
    if (o.tint) s += '<path d="' + d + '" fill="' + o.tint + '" fill-opacity="' + (o.tintOp || 0.14) + '" stroke="none"/>';
    s += '<path d="M0 ' + r1(len * 0.05) + 'L0 ' + r1(-len * 0.95) + '" stroke-width=".8"/>';
    var veins = o.veins || 6, v = '';
    for (var k = 1; k <= veins; k++) {
      var tt = k / (veins + 1), yy = -len * tt, hw2 = halfW(Math.min(1, tt + 0.06)) * w * 0.66;
      v += 'M0 ' + r1(yy) + 'L' + r1(hw2) + ' ' + r1(yy - len * 0.09) + 'M0 ' + r1(yy) + 'L' + r1(-hw2) + ' ' + r1(yy - len * 0.09);
    }
    s += '<path d="' + v + '" stroke-width=".5"/>';
    return g(x, y, ang, s);
  }

  /* a long blade-like leaf following a curve */
  function blade(c, pts, w0, o) {
    o = o || {};
    var d = densify(pts).p, n = d.length, Lp = [], Rp = [];
    for (var i = 0; i < n; i++) {
      var t = i / (n - 1);
      var a = d[Math.max(0, i - 1)], b = d[Math.min(n - 1, i + 1)];
      var dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
      var nx = -dy / m, ny = dx / m;
      var w = w0 * Math.pow(1 - t, 0.65) * (t < 0.1 ? 0.55 + 4.5 * t : 1) + 0.2;
      Lp.push([d[i][0] + nx * w, d[i][1] + ny * w]);
      Rp.push([d[i][0] - nx * w, d[i][1] - ny * w]);
    }
    var all = Lp.concat(Rp.reverse());
    var path = 'M' + all.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L') + 'Z';
    var s = '<path d="' + path + '" fill="' + c.paper + '"/>';
    if (o.tint) s += '<path d="' + path + '" fill="' + o.tint + '" fill-opacity="' + (o.tintOp || 0.12) + '" stroke="none"/>';
    s += '<path d="' + smoothPath(pts) + '" stroke-width=".5"/>';
    var h = '';
    for (var k = 3; k < n - 4; k += 3) {
      var p = Rp[n - 1 - k], q = d[k];
      h += 'M' + r1(p[0] + (q[0] - p[0]) * 0.15) + ' ' + r1(p[1] + (q[1] - p[1]) * 0.15) + 'L' + r1(p[0] + (q[0] - p[0]) * 0.55) + ' ' + r1(p[1] + (q[1] - p[1]) * 0.55);
    }
    s += '<path d="' + h + '" stroke-width=".4" opacity=".7"/>';
    return s;
  }

  function dots(c, list, r, fill) {
    return list.map(function (p) {
      return '<circle cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="' + (p[2] || r) + '" fill="' + (fill || c.ink) + '" stroke="none"/>';
    }).join('');
  }

  var EDGE = {
    serrate: function (t) { return 0.86 + 0.14 * ((t * 9) % 1); },
    oak: function (t) { return 0.5 + 0.5 * Math.abs(Math.sin(4.5 * Math.PI * t)); },
    spiny: function (t) { var f = (t * 7) % 1; return 0.5 + 0.7 * Math.pow(f, 4); },
    runcinate: function (t) { var f = (t * 5.5) % 1; return 0.3 + 0.8 * (1 - f); }
  };

  /* ---------- flower heads & fruits ---------- */
  function cone(c, cx, cy, ang, rx, ry) {
    var s = '<ellipse rx="' + rx + '" ry="' + ry + '" fill="' + c.paper + '" stroke-width="1.1"/>' +
      '<ellipse rx="' + rx + '" ry="' + ry + '" fill="' + c.gold + '" fill-opacity=".28" stroke="none"/>';
    var rows = 9, d = '';
    for (var i = 0; i < rows; i++) {
      var y = -ry + (2 * ry) * (i + 0.75) / (rows + 0.5);
      var hw = rx * Math.sqrt(Math.max(0, 1 - (y / ry) * (y / ry))) * 0.96;
      var k = i % 2 ? 3 : 4, sw = (2 * hw) / k, sh = (ry * 2 / rows) * 0.9;
      for (var j = 0; j < k; j++) {
        var x0 = -hw + sw * j, x1 = x0 + sw, xm = (x0 + x1) / 2;
        d += 'M' + r1(x0) + ' ' + r1(y - sh * 0.3) + 'Q' + r1(xm) + ' ' + r1(y + sh * 0.75) + ' ' + r1(x1) + ' ' + r1(y - sh * 0.3);
        d += 'M' + r1(xm - sw * 0.18) + ' ' + r1(y + sh * 0.05) + 'L' + r1(xm + sw * 0.14) + ' ' + r1(y + sh * 0.22);
      }
    }
    s += '<path d="' + d + '" stroke-width=".6"/>';
    return g(cx, cy, ang, s);
  }

  function acorn(c, x, y, ang, s) {
    var nut = '<ellipse cx="0" cy="' + r1(s * 0.75) + '" rx="' + r1(s * 0.5) + '" ry="' + r1(s * 0.72) + '" fill="' + c.paper + '"/>' +
      '<ellipse cx="0" cy="' + r1(s * 0.75) + '" rx="' + r1(s * 0.5) + '" ry="' + r1(s * 0.72) + '" fill="' + c.gold + '" fill-opacity=".3" stroke="none"/>' +
      '<path d="M0 ' + r1(s * 1.47) + 'L0 ' + r1(s * 1.62) + 'M' + r1(s * 0.22) + ' ' + r1(s * 0.5) + 'Q' + r1(s * 0.34) + ' ' + r1(s * 0.85) + ' ' + r1(s * 0.18) + ' ' + r1(s * 1.2) + '" stroke-width=".6"/>';
    var cup = 'M' + r1(-s * 0.6) + ' ' + r1(s * 0.3) + 'Q' + r1(-s * 0.66) + ' ' + r1(-s * 0.32) + ' 0 ' + r1(-s * 0.36) +
      'Q' + r1(s * 0.66) + ' ' + r1(-s * 0.32) + ' ' + r1(s * 0.6) + ' ' + r1(s * 0.3) + 'Q0 ' + r1(s * 0.42) + ' ' + r1(-s * 0.6) + ' ' + r1(s * 0.3) + 'Z';
    var marks = '';
    for (var i = 0; i < 4; i++) {
      for (var j = -3; j <= 3; j++) {
        var mx = j * s * 0.16 + (i % 2 ? s * 0.08 : 0), my = -s * 0.2 + i * s * 0.13;
        if (Math.abs(mx) > s * (0.42 + i * 0.04)) continue;
        marks += 'M' + r1(mx - s * 0.05) + ' ' + r1(my) + 'L' + r1(mx) + ' ' + r1(my + s * 0.06) + 'L' + r1(mx + s * 0.05) + ' ' + r1(my);
      }
    }
    var cupS = '<path d="' + cup + '" fill="' + c.paper + '"/><path d="' + marks + '" stroke-width=".55"/>' +
      '<path d="M0 ' + r1(-s * 0.36) + 'L0 ' + r1(-s * 0.7) + '" stroke-width="1.2"/>';
    return g(x, y, ang, nut + cupS);
  }

  function bell(c, x, y, ang, s) {
    var d = 'M' + r1(-s * 0.16) + ' 0C' + r1(-s * 0.2) + ' ' + r1(s * 0.4) + ' ' + r1(-s * 0.46) + ' ' + r1(s * 0.78) + ' ' + r1(-s * 0.52) + ' ' + r1(s * 1.04) +
      'Q0 ' + r1(s * 1.2) + ' ' + r1(s * 0.52) + ' ' + r1(s * 1.04) + 'C' + r1(s * 0.46) + ' ' + r1(s * 0.78) + ' ' + r1(s * 0.2) + ' ' + r1(s * 0.4) + ' ' + r1(s * 0.16) + ' 0Z';
    var inner = '<path d="' + d + '" fill="' + c.paper + '"/>' +
      '<path d="' + d + '" fill="' + c.accent + '" fill-opacity=".2" stroke="none"/>' +
      '<ellipse cx="0" cy="' + r1(s * 1.07) + '" rx="' + r1(s * 0.5) + '" ry="' + r1(s * 0.12) + '" fill="' + c.paper + '" stroke-width=".8"/>' +
      '<path d="M' + r1(-s * 0.06) + ' ' + r1(s * 0.1) + 'C' + r1(-s * 0.1) + ' ' + r1(s * 0.5) + ' ' + r1(-s * 0.26) + ' ' + r1(s * 0.8) + ' ' + r1(-s * 0.3) + ' ' + r1(s * 1.0) +
      'M' + r1(s * 0.1) + ' ' + r1(s * 0.12) + 'C' + r1(s * 0.14) + ' ' + r1(s * 0.5) + ' ' + r1(s * 0.3) + ' ' + r1(s * 0.78) + ' ' + r1(s * 0.34) + ' ' + r1(s * 0.98) + '" stroke-width=".5"/>' +
      dots(c, [[-s * 0.16, s * 1.06, 0.9], [s * 0.05, s * 1.1, 0.9], [s * 0.22, s * 1.05, 0.8], [-s * 0.02, s * 0.98, 0.7]], 0.8, c.accent);
    return g(x, y, ang, inner);
  }

  function petal(c, len, w, notch, fillTint, op) {
    var n = notch ? len * 0.12 : 0;
    var d = 'M0 0C' + r1(w * 0.9) + ' ' + r1(-len * 0.2) + ' ' + r1(w * 1.1) + ' ' + r1(-len * 0.85) + ' ' + r1(w * 0.4) + ' ' + r1(-len) +
      'Q0 ' + r1(-len + n) + ' ' + r1(-w * 0.4) + ' ' + r1(-len) +
      'C' + r1(-w * 1.1) + ' ' + r1(-len * 0.85) + ' ' + r1(-w * 0.9) + ' ' + r1(-len * 0.2) + ' 0 0Z';
    var s = '<path d="' + d + '" fill="' + c.paper + '"/>';
    if (fillTint) s += '<path d="' + d + '" fill="' + fillTint + '" fill-opacity="' + (op || 0.15) + '" stroke="none"/>';
    return s;
  }

  function radialFlower(c, x, y, o) {
    var s = '', n = o.n, R = o.r, L = o.len, W = o.w, i, a;
    var sq = o.squash || 1;
    var ring = function (offset, tint, op) {
      var out = '';
      for (i = 0; i < n; i++) {
        a = (360 / n) * i + offset;
        var pd = 'M0 0C' + r1(W) + ' ' + r1(-L * 0.25) + ' ' + r1(W * 0.8) + ' ' + r1(-L * 0.8) + ' 0 ' + r1(-L) +
          'C' + r1(-W * 0.8) + ' ' + r1(-L * 0.8) + ' ' + r1(-W) + ' ' + r1(-L * 0.25) + ' 0 0Z';
        var p = polar(0, 0, a, R * 0.92);
        var inner = '<path d="' + pd + '" fill="' + c.paper + '"/>' +
          (tint ? '<path d="' + pd + '" fill="' + tint + '" fill-opacity="' + op + '" stroke="none"/>' : '') +
          '<path d="M0 ' + r1(-L * 0.12) + 'L0 ' + r1(-L * 0.82) + '" stroke-width=".45"/>';
        out += g(p[0], p[1], a, inner);
      }
      return out;
    };
    if (o.back) s += ring(180 / n, o.backTint || c.gold, o.backOp || 0.35);
    s += ring(0, o.tint, o.tintOp || 0.12);
    s += '<circle r="' + R + '" fill="' + c.paper + '" stroke-width="1"/>';
    if (o.diskTint) s += '<circle r="' + R + '" fill="' + o.diskTint + '" fill-opacity="' + (o.diskOp || 0.3) + '" stroke="none"/>';
    if (o.phyllo) {
      var pts = [], count = o.phyllo;
      for (i = 1; i < count; i++) {
        var rr = (R - 1.5) * Math.sqrt(i / count), th = i * 137.508 * D2R;
        pts.push([Math.cos(th) * rr, Math.sin(th) * rr, 0.55 + 0.5 * (rr / R)]);
      }
      s += dots(c, pts, 0.8);
    }
    return g(x, y, o.ang || 0, s, sq === 1 ? 0 : '1 ' + sq);
  }

  /* ---------- the sixteen specimens ---------- */
  var PLANTS = {
    /* INTJ — Pinus sylvestris */
    conifer: function (c) {
      var main = [[40, 308], [66, 252], [100, 188], [136, 126], [172, 68], [194, 34]];
      var twA = [[84, 220], [60, 184], [46, 146], [42, 112]];
      var twB = [[146, 110], [176, 100], [204, 82]];
      var s = stem(main, 2.6) + stem(twA, 1.6) + stem(twB, 1.4);
      var needles = function (pts, from, to, maxL, dens) {
        var o = '', N = Math.round((to - from) * dens);
        for (var i = 0; i <= N; i++) {
          var t = from + (to - from) * i / N, P = along(pts, t);
          var L = maxL * (0.6 + 0.4 * Math.sin(Math.PI * Math.min(1, t * 1.05))) * (0.85 + c.R() * 0.3);
          [-1, 1].forEach(function (side) {
            var aa = P[2] + side * (36 + c.R() * 16);
            var e = polar(P[0], P[1], aa, L), m = polar(P[0], P[1], aa + side * 6, L * 0.55);
            o += 'M' + r1(P[0]) + ' ' + r1(P[1]) + 'Q' + r1(m[0]) + ' ' + r1(m[1]) + ' ' + r1(e[0]) + ' ' + r1(e[1]);
          });
        }
        return '<path d="' + o + '" stroke-width=".55"/>';
      };
      s += needles(main, 0.06, 0.99, 27, 80) + needles(twA, 0.04, 1, 21, 40) + needles(twB, 0.05, 1, 18, 26);
      var p = along(main, 0.43);
      s += stem([[p[0], p[1]], [p[0] + 10, p[1] + 14], [p[0] + 16, p[1] + 26]], 1.2);
      s += cone(c, p[0] + 26, p[1] + 60, -18, 17, 34);
      var q = along(twA, 0.98);
      s += cone(c, q[0] - 2, q[1] - 6, -8, 5, 9);
      return s;
    },

    /* INTP — Polypodium vulgare */
    fern: function (c) {
      var rach = [[128, 308], [124, 250], [116, 186], [102, 124], [84, 72], [68, 30]];
      var s = '', lobes = '', axes = '';
      var N = 24;
      for (var i = 0; i < N; i++) {
        var t = 0.1 + 0.88 * i / (N - 1), P = along(rach, t);
        var L = Math.pow(1 - t, 0.75) * 70 + 5;
        [-1, 1].forEach(function (side) {
          var pa = P[2] + side * (70 - t * 20);
          var e = polar(P[0], P[1], pa, L);
          axes += 'M' + r1(P[0]) + ' ' + r1(P[1]) + 'L' + r1(e[0]) + ' ' + r1(e[1]);
          var n = Math.max(2, Math.round(L / 5.4));
          for (var k = 0; k < n; k++) {
            var u = (k + 0.6) / (n + 0.4), pp = polar(P[0], P[1], pa, L * u);
            var sz = (1 - u * 0.6) * Math.min(7.5, L * 0.16 + 2.4);
            lobes += leafD(pp[0], pp[1], pa - 62, sz, sz * 0.42) + leafD(pp[0], pp[1], pa + 62, sz, sz * 0.42);
          }
          lobes += leafD(e[0], e[1], pa, 4, 1.8);
        });
      }
      s += '<path d="' + axes + '" stroke-width=".55"/>';
      s += '<path d="' + lobes + '" fill="' + c.paper + '" stroke-width=".55"/>';
      s += stem(rach, 1.7);
      /* fiddlehead */
      var fp = [[128, 308], [152, 292], [172, 268], [184, 240]];
      var spiral = [], cx = 172, cy = 226;
      for (var th = 0; th <= 4.2 * Math.PI; th += 0.18) {
        var rr = 15 * (1 - th / (4.6 * Math.PI));
        spiral.push([cx - rr * Math.cos(th + Math.PI), cy + rr * Math.sin(th + Math.PI)]);
      }
      s += stem(fp, 1.3) + '<path d="M' + spiral.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L') + '" stroke-width="1.3"/>';
      var bumps = '';
      for (var b = 2; b < spiral.length - 6; b += 2) {
        var sp = spiral[b], dxs = sp[0] - cx, dys = sp[1] - cy, m = Math.hypot(dxs, dys) || 1;
        bumps += 'M' + r1(sp[0]) + ' ' + r1(sp[1]) + 'l' + r1(dxs / m * 3) + ' ' + r1(dys / m * 3);
      }
      s += '<path d="' + bumps + '" stroke-width=".6"/>';
      return s;
    },

    /* ENTJ — Quercus robur */
    oak: function (c) {
      var br = [[64, 308], [88, 252], [114, 192], [130, 128], [146, 64]];
      var s = stem(br, 2.4);
      var spec = [[0.22, -58, 74, 26], [0.38, 50, 80, 27], [0.6, -40, 72, 25], [0.78, 34, 66, 23], [1, 8, 60, 21]];
      spec.forEach(function (sp) {
        var P = along(br, sp[0]);
        s += shapedLeaf(c, P[0], P[1], P[2] + sp[1], sp[2], sp[3], EDGE.oak, { veins: 5, tint: c.gold, tintOp: 0.12 });
      });
      var a = along(br, 0.5);
      s += stem([[a[0], a[1]], [a[0] + 18, a[1] + 8], [a[0] + 30, a[1] + 22]], 1.1);
      s += acorn(c, a[0] + 30, a[1] + 32, -8, 16) + acorn(c, a[0] + 46, a[1] + 26, -32, 13);
      var b2 = along(br, 0.3);
      s += acorn(c, b2[0] - 18, b2[1] + 26, 28, 11);
      return s;
    },

    /* ENTP — Cirsium vulgare */
    thistle: function (c) {
      var st = [[120, 308], [121, 232], [118, 160], [116, 100]];
      var br = [[119, 205], [146, 172], [162, 140]];
      var s = stem(st, 1.8) + stem(br, 1.3);
      [[0.12, -58, 66, 18], [0.28, 54, 62, 17], [0.44, -50, 52, 15], [0.6, 46, 40, 12]].forEach(function (sp) {
        var P = along(st, sp[0]);
        s += shapedLeaf(c, P[0], P[1], P[2] + sp[1], sp[2], sp[3], EDGE.spiny, { veins: 6 });
      });
      var head = function (x, y, R, nF) {
        var o = '', fl = '';
        for (var i = 0; i < nF; i++) {
          var a = -62 + 124 * i / (nF - 1) + (c.R() - 0.5) * 4;
          var L = R * (1.7 + c.R() * 0.3), e = polar(x, y - R * 0.7, a, L);
          fl += 'M' + r1(x + Math.sin(a * D2R) * R * 0.3) + ' ' + r1(y - R * 0.7) + 'L' + r1(e[0]) + ' ' + r1(e[1]);
          o += '<circle cx="' + r1(e[0]) + '" cy="' + r1(e[1]) + '" r=".9" fill="' + c.accent + '" stroke="none"/>';
        }
        var res = '<path d="' + fl + '" stroke="' + c.accent + '" stroke-width=".7"/>' + o;
        res += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r1(R) + '" ry="' + r1(R * 0.92) + '" fill="' + c.paper + '" stroke-width="1"/>';
        var m = '';
        for (var row = 0; row < 5; row++) {
          var yy = y - R * 0.6 + row * R * 0.3, hw = R * Math.sqrt(Math.max(0, 1 - Math.pow((yy - y) / (R * 0.92), 2))) * 0.9;
          for (var xx = -hw + (row % 2) * R * 0.15; xx <= hw; xx += R * 0.3) {
            m += 'M' + r1(x + xx - R * 0.12) + ' ' + r1(yy - R * 0.08) + 'L' + r1(x + xx) + ' ' + r1(yy + R * 0.1) + 'L' + r1(x + xx + R * 0.12) + ' ' + r1(yy - R * 0.08);
          }
        }
        res += '<path d="' + m + '" stroke-width=".55"/>';
        var sp = '';
        for (var k = 0; k < 9; k++) {
          var ang = 100 + k * 20, p0 = polar(x, y, ang, R * 0.92), p1 = polar(x, y, ang, R * 1.3);
          sp += 'M' + r1(p0[0]) + ' ' + r1(p0[1]) + 'L' + r1(p1[0]) + ' ' + r1(p1[1]);
        }
        return res + '<path d="' + sp + '" stroke-width=".6"/>';
      };
      s += head(116, 84, 21, 30) + head(163, 128, 11, 12);
      return s;
    },

    /* INFJ — Digitalis purpurea */
    foxglove: function (c) {
      var st = [[120, 308], [122, 222], [120, 140], [116, 62], [112, 24]];
      var s = '';
      [[-62, 84, 24, 116, 304], [-26, 92, 22, 118, 306], [28, 88, 23, 122, 306], [64, 78, 22, 124, 304]].forEach(function (L) {
        s += leaf(c, L[3], L[4], L[0], L[1], L[2], { veins: 8 });
      });
      s += stem(st, 1.7);
      for (var i = 0; i < 10; i++) {
        var t = 0.3 + i * 0.058, P = along(st, t), side = i % 3 === 1 ? -1 : 1;
        var sz = 27 - i * 1.7;
        var e = polar(P[0], P[1], P[2] + side * 70, 6);
        s += '<path d="M' + r1(P[0]) + ' ' + r1(P[1]) + 'Q' + r1(e[0]) + ' ' + r1(e[1] - 2) + ' ' + r1(e[0] + side * 3) + ' ' + r1(e[1] + 2) + '" stroke-width=".8"/>';
        s += bell(c, e[0] + side * 3, e[1] + 2, -side * 38, sz);
      }
      var buds = '';
      for (var j = 0; j < 5; j++) {
        var q = along(st, 0.89 + j * 0.025), sd = j % 2 ? -1 : 1;
        var bp = polar(q[0], q[1], q[2] + sd * 60, 5 - j * 0.5);
        buds += '<ellipse cx="' + r1(bp[0]) + '" cy="' + r1(bp[1] + 2) + '" rx="' + r1(2.8 - j * 0.35) + '" ry="' + r1(4.6 - j * 0.5) + '" transform="rotate(' + (-sd * 30) + ' ' + r1(bp[0]) + ' ' + r1(bp[1] + 2) + ')" fill="' + c.paper + '"/>';
      }
      return s + buds;
    },

    /* INFP — Rosa canina */
    rose: function (c) {
      var st = [[92, 308], [104, 252], [116, 202], [124, 152], [128, 122]];
      var side = [[122, 168], [98, 142], [86, 116]];
      var s = stem(st, 1.6) + stem(side, 1.1);
      var th = '';
      [0.12, 0.26, 0.4, 0.55, 0.7].forEach(function (t, i) {
        var P = along(st, t), sd = i % 2 ? 1 : -1, a = P[2] + sd * 90;
        var b1 = polar(P[0], P[1], P[2] - 6, 2.4), b2 = polar(P[0], P[1], P[2] + 6, -2.4), tip = polar(P[0], P[1], a - sd * 30, 6);
        th += 'M' + r1(b1[0]) + ' ' + r1(b1[1]) + 'L' + r1(tip[0]) + ' ' + r1(tip[1]) + 'L' + r1(b2[0]) + ' ' + r1(b2[1]) + 'Z';
      });
      s += '<path d="' + th + '" fill="' + c.ink + '" stroke-width=".5"/>';
      var compound = function (t, sd) {
        var P = along(st, t), a = P[2] + sd * 55, pts = [[P[0], P[1]]];
        var e = polar(P[0], P[1], a, 46);
        pts.push(polar(P[0], P[1], a + sd * 5, 24), e);
        var o = stem(pts, 0.9);
        [0.38, 0.68].forEach(function (u) {
          var q = along(pts, u);
          o += shapedLeaf(c, q[0], q[1], q[2] - 58, 20, 8, EDGE.serrate, { veins: 4 }) + shapedLeaf(c, q[0], q[1], q[2] + 58, 20, 8, EDGE.serrate, { veins: 4 });
        });
        return o + shapedLeaf(c, e[0], e[1], a + sd * 8, 22, 9, EDGE.serrate, { veins: 4 });
      };
      s += compound(0.3, -1) + compound(0.52, 1);
      var bud = '<path d="M0 0C6 -4 7 -14 0 -22C-7 -14 -6 -4 0 0Z" fill="' + c.paper + '"/>' +
        '<path d="M0 0C6 -4 7 -14 0 -22C-7 -14 -6 -4 0 0Z" fill="' + c.accent + '" fill-opacity=".22" stroke="none"/>' +
        '<path d="M0 2C-6 -2 -9 -8 -10 -16M0 2C6 -2 9 -8 10 -16M0 2L0 -12" stroke-width=".7"/>';
      s += g(86, 116, -18, bud);
      var R = 44, cx = 132, cy = 92, fl = '';
      for (var i = 0; i < 5; i++) {
        var a = i * 72 + 12;
        var ve = '<path d="M0 -6L0 ' + -R * 0.8 + 'M0 -6Q' + R * 0.2 + ' ' + -R * 0.5 + ' ' + R * 0.3 + ' ' + -R * 0.82 + 'M0 -6Q' + -R * 0.2 + ' ' + -R * 0.5 + ' ' + -R * 0.3 + ' ' + -R * 0.82 + '" stroke-width=".45"/>';
        fl += g(cx, cy, a, petal(c, R, R * 0.62, true, c.accent, 0.14) + ve);
      }
      s += fl + '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + c.paper + '"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + c.gold + '" fill-opacity=".45" stroke="none"/>';
      var stam = '', sd2 = [];
      for (var k = 0; k < 22; k++) {
        var aa = k * (360 / 22), p0 = polar(cx, cy, aa, 9), p1 = polar(cx, cy, aa, 15 + (k % 3) * 2);
        stam += 'M' + r1(p0[0]) + ' ' + r1(p0[1]) + 'L' + r1(p1[0]) + ' ' + r1(p1[1]);
        sd2.push([p1[0], p1[1], 1.1]);
      }
      return s + '<path d="' + stam + '" stroke-width=".5"/>' + dots(c, sd2, 1);
    },

    /* ENFJ — Helianthus annuus */
    sunflower: function (c) {
      var st = [[120, 308], [117, 240], [115, 180], [118, 148]];
      var s = '';
      s += leaf(c, along(st, 0.22)[0], along(st, 0.22)[1], -64, 78, 36, { veins: 7 });
      s += leaf(c, along(st, 0.45)[0], along(st, 0.45)[1], 58, 72, 34, { veins: 7 });
      s += leaf(c, along(st, 0.7)[0], along(st, 0.7)[1], -38, 50, 24, { veins: 5 });
      s += stem(st, 2.8) + '<path d="' + smoothPath(st.map(function (p) { return [p[0] + 2.2, p[1]]; })) + '" stroke-width=".5"/>';
      s += radialFlower(c, 118, 104, { n: 22, r: 32, len: 34, w: 8, back: true, backTint: c.gold, backOp: 0.45, tint: c.gold, tintOp: 0.22, diskTint: c.ink, diskOp: 0.12, phyllo: 170 });
      return s;
    },

    /* ENFP — Taraxacum officinale */
    dandelion: function (c) {
      var s = '';
      [[-72, 84, 16], [-40, 96, 15], [36, 92, 15], [70, 80, 14]].forEach(function (L, i) {
        s += shapedLeaf(c, 118 + i * 2, 306, L[0], L[1], L[2], EDGE.runcinate, { veins: 7 });
      });
      var tall = [[116, 306], [118, 222], [123, 152], [126, 102]];
      var short = [[124, 306], [138, 262], [152, 230], [158, 210]];
      s += stem(tall, 1.3) + stem(short, 1.2);
      s += radialFlower(c, 160, 200, { n: 34, r: 4.5, len: 13, w: 2.2, tint: c.gold, tintOp: 0.45, back: true, backTint: c.gold, backOp: 0.5, ang: 18, squash: 0.62 });
      var cx = 126, cy = 82, R = 40, seeds = '', pap = '';
      for (var i = 0; i < 48; i++) {
        var a = i * 7.5 + (c.R() - 0.5) * 4, len = R * (0.82 + c.R() * 0.12);
        var p0 = polar(cx, cy, a, 4), p1 = polar(cx, cy, a, len);
        seeds += 'M' + r1(p0[0]) + ' ' + r1(p0[1]) + 'L' + r1(p1[0]) + ' ' + r1(p1[1]);
        for (var k = -2; k <= 2; k++) {
          var e = polar(p1[0], p1[1], a + k * 22, 6.5);
          pap += 'M' + r1(p1[0]) + ' ' + r1(p1[1]) + 'L' + r1(e[0]) + ' ' + r1(e[1]);
        }
      }
      s += '<path d="' + seeds + '" stroke-width=".45"/><path d="' + pap + '" stroke-width=".35"/>';
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="5" ry="4.2" fill="' + c.paper + '"/>' + dots(c, [[cx - 1.5, cy - 1], [cx + 1.6, cy + 0.6], [cx, cy + 1.6]], 0.7);
      var fly = [[176, 64, 40], [196, 40, 58], [214, 92, 30], [188, 112, 70], [222, 26, 20]];
      fly.forEach(function (f) {
        var o = '<path d="M0 6L0 -9" stroke-width=".5"/><ellipse cx="0" cy="8" rx="1.1" ry="2.4" fill="' + c.ink + '" stroke="none"/>';
        for (var k = -3; k <= 3; k++) { var e = polar(0, -9, k * 20, 6); o += '<path d="M0 -9L' + r1(e[0]) + ' ' + r1(e[1]) + '" stroke-width=".35"/>'; }
        s += g(f[0], f[1], f[2], o);
      });
      return s;
    },

    /* ISTJ — Laurus nobilis */
    laurel: function (c) {
      var br = [[70, 308], [94, 252], [122, 196], [138, 140], [148, 82], [154, 30]];
      var s = stem(br, 1.9);
      var berries = [];
      for (var i = 0; i < 9; i++) {
        var t = 0.1 + i * 0.1, P = along(br, t), L = 50 - i * 2.8, W = 12 - i * 0.5;
        s += leaf(c, P[0], P[1], P[2] - 42, L, W, { veins: 6 }) + leaf(c, P[0], P[1], P[2] + 42, L, W, { veins: 6 });
        if (i === 2 || i === 4 || i === 6) {
          var sd = i === 4 ? -1 : 1, q = polar(P[0], P[1], P[2] + sd * 100, 10);
          s += '<path d="M' + r1(P[0]) + ' ' + r1(P[1]) + 'L' + r1(q[0]) + ' ' + r1(q[1]) + '" stroke-width=".7"/>';
          berries.push([q[0], q[1] + 3], [q[0] + sd * 7, q[1] + 1], [q[0] + sd * 3, q[1] + 9]);
        }
      }
      var top = along(br, 1);
      s += leaf(c, top[0], top[1], top[2], 26, 7, { veins: 4 });
      berries.forEach(function (b) {
        s += '<circle cx="' + r1(b[0]) + '" cy="' + r1(b[1]) + '" r="4.2" fill="' + c.ink + '" stroke-width=".6"/>' +
          '<circle cx="' + r1(b[0] - 1.3) + '" cy="' + r1(b[1] - 1.4) + '" r="1" fill="' + c.paper + '" stroke="none"/>';
      });
      return s;
    },

    /* ISFJ — Lavandula angustifolia */
    lavender: function (c) {
      var stems = [[[120, 308], [112, 220], [98, 140], [84, 58]], [[120, 308], [121, 210], [122, 120], [124, 36]], [[120, 308], [130, 220], [146, 140], [162, 66]]];
      var s = '';
      [[-28, 62, 3.4], [-12, 70, 3.2], [10, 66, 3.2], [26, 58, 3.4], [-40, 48, 3], [40, 46, 3]].forEach(function (L) {
        s += leaf(c, 120, 306, L[0], L[1], L[2], { veins: 2, hatch: false });
      });
      stems.forEach(function (st) {
        s += stem(st, 1.1);
        [0.28, 0.42].forEach(function (t) {
          var P = along(st, t);
          s += leaf(c, P[0], P[1], P[2] - 34, 18, 2.6, { veins: 2, hatch: false }) + leaf(c, P[0], P[1], P[2] + 34, 18, 2.6, { veins: 2, hatch: false });
        });
        var buds = '';
        for (var k = 0; k < 13; k++) {
          var t = 0.64 + k * 0.028, P = along(st, t), sz = 4.6 - k * 0.18;
          [-1, 0, 1].forEach(function (sd) {
            var bp = polar(P[0], P[1], P[2] + sd * 64, sd ? sz * 0.7 : 0);
            buds += '<ellipse cx="' + r1(bp[0]) + '" cy="' + r1(bp[1]) + '" rx="' + r1(sz * 0.42) + '" ry="' + r1(sz * 0.7) + '" transform="rotate(' + r1(P[2] + sd * 34) + ' ' + r1(bp[0]) + ' ' + r1(bp[1]) + ')"/>';
          });
        }
        s += '<g fill="' + c.paper + '" stroke-width=".55">' + buds + '</g>' +
          '<g fill="' + c.accent + '" fill-opacity=".22" stroke="none">' + buds + '</g>';
      });
      s += '<path d="M106 262C112 258 128 258 134 262M107 268C113 264 127 264 133 268" stroke="' + c.accent + '" stroke-width="1.2"/>' +
        '<path d="M120 264C108 252 96 254 100 262C104 270 116 266 120 264ZM120 264C132 252 144 254 140 262C136 270 124 266 120 264Z" fill="' + c.paper + '" stroke="' + c.accent + '" stroke-width="1"/>' +
        '<path d="M119 266C114 278 108 286 102 292M121 266C126 280 132 286 138 290" stroke="' + c.accent + '" stroke-width="1"/>';
      return s;
    },

    /* ESTJ — Triticum aestivum */
    wheat: function (c) {
      var stalks = [[[120, 308], [114, 210], [104, 130], [94, 56]], [[120, 308], [121, 200], [122, 120], [123, 40]], [[120, 308], [128, 210], [140, 130], [152, 62]]];
      var s = '';
      s += blade(c, [[120, 270], [96, 230], [74, 200], [58, 186]], 4.5) + blade(c, [[121, 250], [150, 214], [176, 196], [190, 200]], 4.2);
      stalks.forEach(function (st) {
        s += stem(st, 1.1);
        var ker = '', awn = '';
        for (var k = 0; k < 12; k++) {
          var t = 0.66 + k * 0.028, P = along(st, t), sd = k % 2 ? 1 : -1, sz = 8.5 - k * 0.25;
          var bp = polar(P[0], P[1], P[2] + sd * 50, 2);
          ker += leafD(bp[0], bp[1], P[2] + sd * 24, sz, sz * 0.42);
          var tip = polar(bp[0], bp[1], P[2] + sd * 24, sz), e = polar(tip[0], tip[1], P[2] + sd * 10, 24 - k * 0.6);
          awn += 'M' + r1(tip[0]) + ' ' + r1(tip[1]) + 'L' + r1(e[0]) + ' ' + r1(e[1]);
        }
        s += '<path d="' + awn + '" stroke-width=".4"/>' +
          '<path d="' + ker + '" fill="' + c.paper + '" stroke-width=".6"/>' +
          '<path d="' + ker + '" fill="' + c.gold + '" fill-opacity=".35" stroke="none"/>';
      });
      s += '<path d="M106 254Q120 260 136 252M106 260Q120 266 136 258" stroke="' + c.gold + '" stroke-width="2.2"/>' +
        '<path d="M106 254Q120 260 136 252M106 260Q120 266 136 258" stroke-width=".5"/>';
      return s;
    },

    /* ESFJ — Matricaria chamomilla */
    chamomile: function (c) {
      var main = [[118, 308], [118, 250], [118, 200]];
      var branches = [
        [[118, 200], [104, 160], [86, 118]], [[118, 200], [120, 140], [120, 78]], [[118, 220], [140, 170], [160, 100]],
        [[118, 236], [134, 196], [142, 156]], [[118, 246], [104, 210], [96, 172]]
      ];
      var s = stem(main, 1.3), fol = '';
      branches.forEach(function (b) { s += stem(b, 0.9); });
      [[main, 0.3, -1], [main, 0.55, 1], [branches[0], 0.4, -1], [branches[2], 0.45, 1], [branches[1], 0.5, -1]].forEach(function (f) {
        var P = along(f[0], f[1]), a = P[2] + f[2] * 55, e = polar(P[0], P[1], a, 26);
        fol += 'M' + r1(P[0]) + ' ' + r1(P[1]) + 'L' + r1(e[0]) + ' ' + r1(e[1]);
        for (var k = 1; k <= 4; k++) {
          var q = polar(P[0], P[1], a, 26 * k / 5);
          [-1, 1].forEach(function (sd) {
            var e2 = polar(q[0], q[1], a + sd * 40, 9 - k), e3 = polar(e2[0], e2[1], a + sd * 15, 4);
            fol += 'M' + r1(q[0]) + ' ' + r1(q[1]) + 'L' + r1(e2[0]) + ' ' + r1(e2[1]) + 'L' + r1(e3[0]) + ' ' + r1(e3[1]);
          });
        }
      });
      s += '<path d="' + fol + '" stroke-width=".55"/>';
      var heads = [[86, 112, 0, 1], [120, 72, 0, 1], [160, 94, 16, 0.62], [142, 150, -10, 1], [96, 166, -20, 0.58]];
      heads.forEach(function (h) {
        s += radialFlower(c, h[0], h[1], { n: 15, r: 6.5, len: 13, w: 3.6, diskTint: c.gold, diskOp: 0.55, phyllo: 26, ang: h[2], squash: h[3] });
      });
      return s;
    },

    /* ISTP — Typha latifolia */
    cattail: function (c) {
      var s = '';
      s += blade(c, [[112, 308], [98, 230], [80, 150], [54, 86], [40, 60]], 5.5);
      s += blade(c, [[126, 308], [140, 236], [168, 170], [196, 150], [210, 162]], 5);
      var st = [[[118, 308], [114, 200], [108, 60]], [[122, 308], [132, 210], [150, 92]], [[116, 308], [104, 230], [86, 144]]];
      var heads = [[0.62, 64], [0.6, 54], [0.56, 44]];
      st.forEach(function (p, i) {
        s += stem(p, 1.2);
        var t0 = heads[i][0], A = along(p, t0), B = along(p, t0 + heads[i][1] / densify(p).total);
        var len = heads[i][1], w = 7.2 - i * 0.6, ang = (A[2] + B[2]) / 2;
        var body = '<rect x="' + -w + '" y="' + -len + '" width="' + w * 2 + '" height="' + len + '" rx="' + w + '" fill="' + c.paper + '" stroke-width="1"/>' +
          '<rect x="' + -w + '" y="' + -len + '" width="' + w * 2 + '" height="' + len + '" rx="' + w + '" fill="' + c.ink + '" fill-opacity=".14" stroke="none"/>';
        var hd = '', dd = [];
        for (var k = 0; k < 7; k++) { var xx = -w * 0.75 + k * w * 0.25; hd += 'M' + r1(xx) + ' ' + r1(-len + 5) + 'L' + r1(xx) + ' ' + -4; }
        for (var j = 0; j < 60; j++) dd.push([(c.R() - 0.5) * w * 1.6, -4 - c.R() * (len - 8), 0.5]);
        body += '<path d="' + hd + '" stroke-width=".35" opacity=".6"/>' + dots(c, dd, 0.5);
        body += '<path d="M0 ' + (-len) + 'L0 ' + (-len - 26) + '" stroke-width=".9"/>';
        s += g(A[0], A[1], ang, body);
      });
      s += blade(c, [[118, 308], [124, 246], [118, 190], [100, 160], [84, 168]], 4.6, { tint: c.gold, tintOp: 0.12 });
      return s;
    },

    /* ISFP — Tulipa sylvestris */
    tulip: function (c) {
      var s = '';
      s += blade(c, [[118, 306], [92, 256], [82, 206], [90, 166]], 13);
      var st = [[120, 308], [121, 232], [119, 162], [118, 120]];
      var st2 = [[124, 308], [140, 252], [152, 206], [156, 180]];
      s += stem(st, 1.6) + stem(st2, 1.2);
      s += blade(c, [[122, 306], [150, 268], [164, 226], [160, 196]], 11, { tint: c.gold, tintOp: 0.1 });
      var cup = function (x, y, S, ang) {
        var back = 'M0 0C' + -S * 0.9 + ' ' + -S * 0.2 + ' ' + -S * 0.9 + ' ' + -S * 1.1 + ' ' + -S * 0.3 + ' ' + -S * 1.45 + 'C' + -S * 0.1 + ' ' + -S * 1.1 + ' ' + S * 0.1 + ' ' + -S * 1.1 + ' ' + S * 0.3 + ' ' + -S * 1.45 + 'C' + S * 0.9 + ' ' + -S * 1.1 + ' ' + S * 0.9 + ' ' + -S * 0.2 + ' 0 0Z';
        var front = 'M0 0C' + -S * 0.62 + ' ' + -S * 0.2 + ' ' + -S * 0.62 + ' ' + -S * 1.0 + ' 0 ' + -S * 1.5 + 'C' + S * 0.62 + ' ' + -S * 1.0 + ' ' + S * 0.62 + ' ' + -S * 0.2 + ' 0 0Z';
        var ve = '';
        for (var k = -2; k <= 2; k++) ve += 'M' + k * S * 0.06 + ' ' + -S * 0.1 + 'Q' + k * S * 0.22 + ' ' + -S * 0.7 + ' ' + k * S * 0.1 + ' ' + -S * 1.32;
        return g(x, y, ang,
          '<path d="' + back + '" fill="' + c.paper + '"/><path d="' + back + '" fill="' + c.accent + '" fill-opacity=".3" stroke="none"/>' +
          '<path d="' + front + '" fill="' + c.paper + '"/><path d="' + front + '" fill="' + c.accent + '" fill-opacity=".18" stroke="none"/>' +
          '<path d="' + ve + '" stroke-width=".45"/>');
      };
      s += cup(118, 122, 30, 0) + cup(156, 182, 15, 14);
      return s;
    },

    /* ESTP — Sorbus aucuparia */
    rowan: function (c) {
      var br = [[60, 308], [84, 252], [104, 200], [118, 150]];
      var s = stem(br, 2);
      var pinnate = function (t, sd, len) {
        var P = along(br, t), a = P[2] + sd * 62, pts = [[P[0], P[1]], polar(P[0], P[1], a + sd * 6, len * 0.5), polar(P[0], P[1], a, len)];
        var o = stem(pts, 0.8);
        for (var k = 1; k <= 5; k++) {
          var q = along(pts, k / 6.2);
          o += shapedLeaf(c, q[0], q[1], q[2] - 64, 17, 5.6, EDGE.serrate, { veins: 4 }) + shapedLeaf(c, q[0], q[1], q[2] + 64, 17, 5.6, EDGE.serrate, { veins: 4 });
        }
        var e = along(pts, 1);
        return o + shapedLeaf(c, e[0], e[1], e[2], 18, 6, EDGE.serrate, { veins: 4 });
      };
      s += pinnate(0.28, -1, 92) + pinnate(0.55, 1, 84) + pinnate(0.82, -1, 64);
      var top = along(br, 1), ped = '', ber = '';
      var cluster = [];
      for (var i = 0; i < 17; i++) {
        var ang = -70 + 140 * (i / 16) + (c.R() - 0.5) * 8, rad = 34 + (i % 3) * 8 + c.R() * 4;
        cluster.push(polar(top[0] + 6, top[1] - 4, ang, rad));
      }
      cluster.forEach(function (b) {
        var m = [(top[0] + b[0]) / 2 + 3, (top[1] + b[1]) / 2 + 6];
        ped += 'M' + r1(top[0]) + ' ' + r1(top[1]) + 'Q' + r1(m[0]) + ' ' + r1(m[1]) + ' ' + r1(b[0]) + ' ' + r1(b[1]);
      });
      cluster.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (b) {
        ber += '<circle cx="' + r1(b[0]) + '" cy="' + r1(b[1]) + '" r="5.6" fill="' + c.paper + '" stroke-width=".8"/>' +
          '<circle cx="' + r1(b[0]) + '" cy="' + r1(b[1]) + '" r="5.6" fill="' + c.accent + '" fill-opacity=".42" stroke="none"/>' +
          '<path d="M' + r1(b[0] - 3.6) + ' ' + r1(b[1] + 1.2) + 'Q' + r1(b[0]) + ' ' + r1(b[1] + 5) + ' ' + r1(b[0] + 3.6) + ' ' + r1(b[1] + 1.2) + '" stroke-width=".45"/>' +
          '<circle cx="' + r1(b[0] - 1.8) + '" cy="' + r1(b[1] - 2) + '" r="1.1" fill="' + c.paper + '" stroke="none"/>';
      });
      return s + '<path d="' + ped + '" stroke-width=".6"/>' + ber;
    },

    /* ESFP — Papaver rhoeas */
    poppy: function (c) {
      var st = [[106, 308], [116, 244], [110, 186], [120, 134], [128, 112]];
      var st2 = [[118, 308], [146, 248], [164, 196], [162, 168], [150, 160]];
      var s = '';
      [[-60, 64, 16], [-26, 54, 14], [44, 60, 15]].forEach(function (L) { s += shapedLeaf(c, 110, 304, L[0], L[1], L[2], EDGE.oak, { veins: 5 }); });
      s += stem(st, 1.3) + stem(st2, 1.1);
      var hairs = '';
      [st, st2].forEach(function (p) {
        for (var k = 0; k < 36; k++) {
          var P = along(p, 0.08 + k * 0.024), sd = k % 2 ? 1 : -1, e = polar(P[0], P[1], P[2] + sd * 60, 3);
          hairs += 'M' + r1(P[0]) + ' ' + r1(P[1]) + 'L' + r1(e[0]) + ' ' + r1(e[1]);
        }
      });
      s += '<path d="' + hairs + '" stroke-width=".35"/>';
      var bud = '<ellipse cx="0" cy="9" rx="6" ry="10" fill="' + c.paper + '"/><ellipse cx="0" cy="9" rx="6" ry="10" fill="' + c.ink + '" fill-opacity=".08" stroke="none"/>' +
        '<path d="M0 -1L0 19M-3 2l-2 -2M3 4l2 -2M-4 8l-2 -1M4 11l2 -1M-3 14l-2 0M3 16l2 0" stroke-width=".45"/>';
      s += g(150, 160, 24, bud);
      var cx = 128, cy = 88, R = 46, fl = '';
      var petalP = function (a, L, op) {
        var w = L * 0.78;
        var d = 'M0 0C' + r1(w) + ' ' + r1(-L * 0.08) + ' ' + r1(w * 1.12) + ' ' + r1(-L * 0.82) + ' ' + r1(w * 0.42) + ' ' + r1(-L * 0.98) +
          'Q' + r1(w * 0.2) + ' ' + r1(-L * 0.9) + ' 0 ' + r1(-L) + 'Q' + r1(-w * 0.2) + ' ' + r1(-L * 0.9) + ' ' + r1(-w * 0.42) + ' ' + r1(-L * 0.98) +
          'C' + r1(-w * 1.12) + ' ' + r1(-L * 0.82) + ' ' + r1(-w) + ' ' + r1(-L * 0.08) + ' 0 0Z';
        var folds = '';
        for (var k = -3; k <= 3; k++) folds += 'M' + r1(k * 1.2) + ' -4Q' + r1(k * w * 0.18 + 3) + ' ' + r1(-L * 0.5) + ' ' + r1(k * w * 0.16) + ' ' + r1(-L * 0.9);
        return g(cx, cy, a, '<path d="' + d + '" fill="' + c.paper + '"/><path d="' + d + '" fill="' + c.accent + '" fill-opacity="' + op + '" stroke="none"/><path d="' + folds + '" stroke-width=".4"/>' +
          '<path d="M0 0C' + r1(w * 0.3) + ' -4 ' + r1(w * 0.3) + ' -10 0 -12C' + r1(-w * 0.3) + ' -10 ' + r1(-w * 0.3) + ' -4 0 0Z" fill="' + c.ink + '" fill-opacity=".55" stroke="none"/>');
      };
      fl += petalP(-50, R * 0.9, 0.5) + petalP(50, R * 0.9, 0.5) + petalP(-128, R * 0.8, 0.36) + petalP(128, R * 0.8, 0.36);
      s += fl + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="8.5" ry="7.5" fill="' + c.paper + '"/>' +
        '<ellipse cx="' + cx + '" cy="' + cy + '" rx="8.5" ry="7.5" fill="' + c.gold + '" fill-opacity=".45" stroke="none"/>';
      var rays = '', st3 = [];
      for (var k = 0; k < 8; k++) { var a = k * 45, e = polar(cx, cy, a, 7); rays += 'M' + cx + ' ' + cy + 'L' + r1(e[0]) + ' ' + r1(e[1]); }
      for (var j = 0; j < 26; j++) { var p = polar(cx, cy, j * 13.8, 11 + (j % 2) * 2.5); st3.push([p[0], p[1], 1.1]); }
      return s + '<path d="' + rays + '" stroke-width=".6"/>' + dots(c, st3, 1);
    }
  };

  /* ---------- emblems (48 × 48) ---------- */
  var EMBLEMS = {
    compass: '<circle cx="24" cy="10" r="3"/><path d="M24 4V7M22.4 12.5L14 40M25.6 12.5L34 40M14 40l-1 3M17.5 30Q24 34.5 30.5 30"/>',
    orbit: '<circle cx="24" cy="24" r="4.5"/><ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(-28 24 24)"/><ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(28 24 24)"/><circle cx="38.6" cy="16" r="1.6" fill="currentColor"/>',
    crown: '<path d="M11 34L12.5 17L19 26L24 13L29 26L35.5 17L37 34Z"/><path d="M11.5 30H36.5M11 37.5H37"/><circle cx="12.5" cy="15.5" r="1.4"/><circle cx="24" cy="11.4" r="1.4"/><circle cx="35.5" cy="15.5" r="1.4"/>',
    spark: '<path d="M24 6V42M6 24H42M13 13L35 35M35 13L13 35" stroke-width=".9"/><path d="M24 14L26.5 21.5L34 24L26.5 26.5L24 34L21.5 26.5L14 24L21.5 21.5Z" fill="currentColor" fill-opacity=".14"/>',
    moon: '<path d="M30 9A15 15 0 1 0 30 39A11.5 11.5 0 1 1 30 9Z"/><path d="M36 14l1 2.4l2.4 1l-2.4 1l-1 2.4l-1 -2.4l-2.4 -1l2.4 -1Z" fill="currentColor"/>',
    quill: '<path d="M14 40C18 28 26 16 39 7C36 18 29 27 18 35Z"/><path d="M18 35L33 14M22 30l-3.5 -1M25.5 26l-3 -2M29 21.5l-2.5 -2.5M14 40L10.5 44"/>',
    sun: '<circle cx="24" cy="24" r="7.5"/><path d="M24 6V12M24 36V42M6 24H12M36 24H42M11.3 11.3L15.5 15.5M32.5 32.5L36.7 36.7M36.7 11.3L32.5 15.5M15.5 32.5L11.3 36.7"/><circle cx="24" cy="24" r="3.2" fill="currentColor" fill-opacity=".2"/>',
    comet: '<circle cx="32" cy="16" r="4"/><path d="M29 19Q20 26 9 39M31 20.5Q24 29 15 41M28 17.5Q19 22 7 31" stroke-width=".9"/>',
    key: '<circle cx="15" cy="16" r="7"/><circle cx="15" cy="16" r="2.6"/><path d="M20 21L39 40M33 34l-3.5 3.5M36.5 37.5l-2.5 2.5M28.5 29.5l-2.5 2.5"/>',
    candle: '<rect x="19.5" y="20" width="9" height="18" rx="1"/><path d="M24 20v-3M24 17c-3-3-1.5-7 0-10c1.5 3 3 7 0 10Z"/><path d="M12 40H36M15 43H33M14.5 40q9.5 5 19 0"/>',
    column: '<path d="M13 11H35M15 14H33M16 14V36M32 14V36M21.5 16V34M26.5 16V34M14 36H34M12 40H36M13 11Q11 8.5 13.5 8M35 11Q37 8.5 34.5 8"/>',
    teacup: '<path d="M11 21H35C35 31 30 36 23 36C16 36 11 31 11 21Z"/><path d="M35 24C40 24 40 31 34 31"/><ellipse cx="23" cy="39" rx="15" ry="2.6"/><path d="M19 17C17 14.5 21 12.5 19 10M26 17C24 14.5 28 12.5 26 10" stroke-width=".9"/>',
    gear: '<path d="M22 8H26L27 12.5L30.8 14.1L34.8 11.6L37.6 14.4L35.1 18.4L36.7 22.2L41.2 23.2V27.2L36.7 28.2L35.1 32L37.6 36L34.8 38.8L30.8 36.3L27 37.9L26 42.4H22L21 37.9L17.2 36.3L13.2 38.8L10.4 36L12.9 32L11.3 28.2L6.8 27.2V23.2L11.3 22.2L12.9 18.4L10.4 14.4L13.2 11.6L17.2 14.1L21 12.5Z" transform="translate(0 -1.2)"/><circle cx="24" cy="24" r="5"/>',
    palette: '<path d="M24 8C14 8 7 15 7 23C7 33 15 40 24 40C28 40 29 37 27 34.5C25.5 32.5 27 30 30 30H34C38.5 30 41 27 41 23C41 14.5 33.5 8 24 8Z"/><circle cx="16" cy="20" r="2.4"/><circle cx="23" cy="15" r="2.4" fill="currentColor" fill-opacity=".35"/><circle cx="31" cy="17" r="2.4"/><circle cx="15" cy="29" r="2.4" fill="currentColor" fill-opacity=".35"/>',
    arrow: '<path d="M8 40L38 10M38 10L28.5 12M38 10L36 19.5M8 40l-1 -6M8 40l6 1M12 36l-1.5 -6M12 36l6 1.5"/>',
    mask: '<path d="M7 19C13 15 35 15 41 19C41.5 29 33 34 24 29.5C15 34 6.5 29 7 19Z"/><ellipse cx="16.5" cy="22.5" rx="4" ry="2.6"/><ellipse cx="31.5" cy="22.5" rx="4" ry="2.6"/><path d="M7 19C4 18 3 21 2 25M41 19C44 18 45 21 46 25" stroke-width=".9"/>'
  };

  var DEFAULT = { ink: '#493526', paper: '#F4EBDD', accent: '#792F32', gold: '#B49A70' };

  function plantSVG(kind, opts) {
    opts = opts || {};
    var c = {
      ink: opts.ink || DEFAULT.ink, paper: opts.paper || DEFAULT.paper,
      accent: opts.accent || DEFAULT.accent, gold: opts.gold || DEFAULT.gold,
      R: rng(seedOf(kind))
    };
    var fn = PLANTS[kind];
    if (!fn) return '';
    var title = opts.title ? '<title>' + opts.title + '</title>' : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320"' +
      (opts.width ? ' width="' + opts.width + '" height="' + opts.height + '"' : '') +
      (opts.title ? ' role="img" aria-label="' + opts.title + '"' : ' aria-hidden="true" focusable="false"') + '>' + title +
      '<g fill="none" stroke="' + c.ink + '" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">' + fn(c) + '</g></svg>';
  }

  function emblemSVG(name, opts) {
    opts = opts || {};
    var ink = opts.ink || DEFAULT.ink;
    var inner = (EMBLEMS[name] || '').replace(/currentColor/g, ink);
    var ring = opts.ring === false ? '' :
      '<circle cx="24" cy="24" r="23" stroke-width=".8"/><circle cx="24" cy="24" r="20.5" stroke-width=".5"/>';
    var scale = opts.ring === false ? '' : ' transform="translate(7.2 7.2) scale(.7)"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"' +
      (opts.width ? ' width="' + opts.width + '" height="' + opts.width + '"' : '') + ' aria-hidden="true" focusable="false">' +
      '<g fill="none" stroke="' + ink + '" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round">' + ring +
      '<g' + scale + '>' + inner + '</g></g></svg>';
  }

  TPA.art = { plant: plantSVG, emblem: emblemSVG, kinds: Object.keys(PLANTS), emblems: Object.keys(EMBLEMS) };
})();
