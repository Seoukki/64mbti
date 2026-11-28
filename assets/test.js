/* The Personality Archive — Alur tes */
(function () {
  'use strict';
  var TPA = window.TPA;
  var KEY = 'tpa.progress';
  var Q, N, state, els = {}, advanceTimer = null, viaPointer = false;

  function $(id) { return document.getElementById(id); }
  function answeredCount() { return Object.keys(state.answers).length; }
  function save() { TPA.session.set(KEY, state); }

  function show(view) {
    ['test-intro', 'test-run', 'test-done'].forEach(function (id) { $(id).hidden = id !== view; });
  }

  function buildScale() {
    els.options.innerHTML = TPA.SCALE.map(function (o, i) {
      return '<label class="scale__opt">' +
        '<input type="radio" name="answer" value="' + o.value + '" data-key="' + (i + 1) + '">' +
        '<span class="scale__dot" aria-hidden="true"></span>' +
        '<span class="scale__text">' + o.label + '</span></label>';
    }).join('');
    els.radios = Array.prototype.slice.call(els.options.querySelectorAll('input'));
    els.options.addEventListener('pointerdown', function () { viaPointer = true; });
    els.radios.forEach(function (r) {
      r.addEventListener('change', function () { choose(Number(r.value), viaPointer); viaPointer = false; });
    });
  }

  function render(animate) {
    var q = Q[state.index];
    var n = state.index + 1;
    els.qNo.textContent = 'No. ' + TPA.roman(n);
    els.qText.textContent = q.text;
    els.current.textContent = n;
    var done = answeredCount();
    var pct = Math.round((done / N) * 100);
    els.fill.style.width = pct + '%';
    els.pct.textContent = pct + '%';
    els.bar.setAttribute('aria-valuenow', String(done));
    els.bar.setAttribute('aria-valuetext', done + ' dari ' + N + ' pertanyaan terjawab');

    var val = state.answers[q.id];
    els.radios.forEach(function (r) {
      r.checked = typeof val === 'number' && Number(r.value) === val;
      r.setAttribute('aria-describedby', 'q-text');
    });

    els.prev.disabled = state.index === 0;
    var last = state.index === N - 1;
    els.next.innerHTML = last ? 'Lihat Hasil &rarr;' : 'Berikutnya &rarr;';
    els.next.classList.toggle('btn--primary', last);
    els.next.disabled = typeof val !== 'number';

    if (animate && !TPA.reducedMotion()) {
      els.question.classList.remove('is-entering');
      void els.question.offsetWidth;
      els.question.classList.add('is-entering');
    }
  }

  function go(index, focus) {
    clearTimeout(advanceTimer);
    state.index = Math.max(0, Math.min(N - 1, index));
    save();
    render(true);
    if (focus) els.qText.focus({ preventScroll: true });
    var top = els.run.getBoundingClientRect().top;
    if (top < 0) window.scrollTo({ top: window.scrollY + top - 90, behavior: TPA.reducedMotion() ? 'auto' : 'smooth' });
  }

  function choose(value, autoAdvance) {
    var q = Q[state.index];
    var wasAnswered = typeof state.answers[q.id] === 'number';
    state.answers[q.id] = value;
    save();
    render(false);
    if (autoAdvance && !wasAnswered && state.index < N - 1) {
      clearTimeout(advanceTimer);
      var at = state.index;
      advanceTimer = setTimeout(function () { if (state.index === at) go(at + 1, true); }, 380);
    }
  }

  function next() {
    var q = Q[state.index];
    if (typeof state.answers[q.id] !== 'number') { TPA.toast('Pilih salah satu jawaban terlebih dahulu.'); return; }
    if (state.index < N - 1) go(state.index + 1, true);
    else finish();
  }

  function finish() {
    var missing = -1;
    for (var i = 0; i < N; i++) if (typeof state.answers[Q[i].id] !== 'number') { missing = i; break; }
    if (missing > -1) {
      TPA.toast('Masih ada pertanyaan yang belum dijawab.');
      go(missing, true);
      return;
    }
    var res = TPA.score(state.answers);
    TPA.local.set('tpa.result', { v: 2, type: res.type, pct: res.pct, date: new Date().toISOString() });
    TPA.session.remove(KEY);
    show('test-done');
    window.scrollTo(0, 0);
    setTimeout(function () {
      location.href = TPA.href('result', { type: res.type });
    }, TPA.reducedMotion() ? 200 : 1300);
  }

  function start(fresh) {
    if (fresh) state = { answers: {}, index: 0 };
    save();
    show('test-run');
    render(true);
    els.qText.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function onKey(e) {
    if (els.run.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'textarea' || (tag === 'input' && e.target.type !== 'radio')) return;
    if (/^[1-5]$/.test(e.key)) {
      var r = els.radios[Number(e.key) - 1];
      r.checked = true;
      choose(Number(r.value), true);
      e.preventDefault();
      return;
    }
    if (e.target.type === 'radio') return; /* biarkan panah mengubah pilihan radio */
    if (e.key === 'ArrowRight') { if (!els.next.disabled) next(); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { if (state.index > 0) go(state.index - 1, true); e.preventDefault(); }
  }

  document.addEventListener('DOMContentLoaded', function () {
    Q = TPA.QUESTIONS; N = Q.length;
    els = {
      run: $('test-run'), question: $('question'), qNo: $('q-no'), qText: $('q-text'),
      options: $('scale-options'), prev: $('btn-prev'), next: $('btn-next'),
      current: $('p-current'), fill: $('p-fill'), pct: $('p-pct'), bar: $('p-bar')
    };
    $('p-total').textContent = N;
    els.bar.setAttribute('aria-valuemax', String(N));
    buildScale();

    var saved = TPA.session.get(KEY);
    state = saved && saved.answers ? saved : { answers: {}, index: 0 };
    var count = answeredCount();

    var startBtn = $('btn-start');
    if (count > 0) {
      startBtn.textContent = 'Lanjutkan (' + count + '/' + N + ')';
      var restart = document.createElement('button');
      restart.type = 'button';
      restart.className = 'btn';
      restart.textContent = 'Mulai dari awal';
      restart.addEventListener('click', function () { start(true); });
      $('intro-actions').appendChild(restart);
      var note = $('resume-note');
      note.hidden = false;
      note.textContent = 'Berkas Anda masih terbuka: ' + count + ' dari ' + N + ' pertanyaan sudah terjawab di tab ini.';
    }
    startBtn.addEventListener('click', function () { start(false); });

    els.prev.addEventListener('click', function () { go(state.index - 1, true); });
    els.next.addEventListener('click', next);
    document.addEventListener('keydown', onKey);
  });
})();
