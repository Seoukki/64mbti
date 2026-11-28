/* ==========================================================================
   The Personality Archive — Bank pertanyaan
   64 pernyataan: 12 per dimensi utama (seimbang 6 : 6) dan 8 untuk Identity
   serta Social Orientation (seimbang 4 : 4).
   "key" adalah kutub yang didukung bila responden SETUJU dengan pernyataan.
   ========================================================================== */
(function () {
  'use strict';
  var TPA = (window.TPA = window.TPA || {});

  var BANK = {
    EI: [
      ['E', 'Setelah seharian bertemu banyak orang, saya justru merasa makin bersemangat.'],
      ['I', 'Saya butuh waktu sendiri untuk memulihkan tenaga, bahkan setelah acara yang menyenangkan.'],
      ['E', 'Saya sering baru memahami pikiran saya sendiri ketika sedang membicarakannya dengan orang lain.'],
      ['I', 'Dalam diskusi, saya lebih suka menimbang jawaban dengan matang sebelum mengucapkannya.'],
      ['E', 'Di ruangan yang penuh orang asing, saya cenderung memulai percakapan lebih dulu.'],
      ['I', 'Akhir pekan yang ideal bagi saya adalah akhir pekan yang tenang, tanpa banyak janji temu.'],
      ['E', 'Saya lebih produktif bekerja di ruang yang ramai dan hidup daripada di ruang yang sunyi.'],
      ['I', 'Saya lebih nyaman berbicara mendalam dengan satu orang daripada mengobrol ringan dalam kelompok besar.'],
      ['E', 'Saya senang berada di tengah kegiatan, misalnya memandu acara atau menggerakkan kelompok.'],
      ['I', 'Telepon yang datang tiba-tiba sering terasa mengganggu, meskipun dari orang yang saya sukai.'],
      ['E', 'Ketika punya kabar baik, dorongan pertama saya adalah segera menceritakannya kepada orang lain.'],
      ['I', 'Dunia batin saya jauh lebih ramai daripada yang terlihat oleh orang-orang di sekitar saya.']
    ],
    SN: [
      ['S', 'Saya lebih percaya pada pengalaman nyata daripada teori yang belum teruji.'],
      ['N', 'Saya sering menangkap pola atau makna tersembunyi di balik kejadian sehari-hari.'],
      ['S', 'Saat mempelajari hal baru, saya lebih suka contoh konkret dan langkah demi langkah.'],
      ['N', 'Pikiran saya mudah melompat dari satu gagasan ke kemungkinan-kemungkinan lain yang jauh.'],
      ['S', 'Saya cepat menyadari detail kecil, seperti perubahan tata letak ruangan atau angka yang keliru.'],
      ['N', 'Membayangkan bagaimana sesuatu bisa berubah di masa depan lebih menarik bagi saya daripada keadaannya sekarang.'],
      ['S', 'Saya lebih menyukai instruksi yang jelas dan spesifik daripada arahan longgar yang terbuka untuk ditafsirkan.'],
      ['N', 'Saya menikmati percakapan tentang hal-hal abstrak, seperti filsafat, simbol, atau pertanyaan "bagaimana jika".'],
      ['S', 'Saya cenderung menggambarkan sesuatu apa adanya, dengan fakta dan rincian yang tepat.'],
      ['N', 'Saya sering punya firasat tentang suatu hal sebelum bisa menjelaskan alasannya.'],
      ['S', 'Cara yang sudah terbukti berhasil biasanya lebih saya pilih daripada cara baru yang belum pasti.'],
      ['N', 'Saat membaca buku atau menonton film, saya lebih tertarik pada tema dan pesannya daripada alur kejadiannya.']
    ],
    TF: [
      ['T', 'Dalam mengambil keputusan, saya mengutamakan logika meskipun hasilnya mungkin tidak menyenangkan bagi sebagian orang.'],
      ['F', 'Saya mempertimbangkan perasaan orang lain sebelum menyampaikan pendapat yang tegas.'],
      ['T', 'Saya lebih menghargai kritik yang jujur dan lugas daripada pujian yang terlalu dijaga.'],
      ['F', 'Keharmonisan dalam kelompok sering lebih penting bagi saya daripada memenangkan perdebatan.'],
      ['T', 'Ketika teman bercerita tentang masalahnya, naluri pertama saya adalah mencarikan solusi.'],
      ['F', 'Saya mudah ikut merasakan suasana hati orang-orang di sekitar saya.'],
      ['T', 'Aturan yang adil semestinya berlaku sama bagi semua orang, tanpa pengecualian karena alasan pribadi.'],
      ['F', 'Bagi saya, keputusan yang baik adalah keputusan yang selaras dengan nilai-nilai yang saya yakini.'],
      ['T', 'Saya bisa menyisihkan perasaan pribadi ketika harus menilai pekerjaan orang yang saya sukai.'],
      ['F', 'Saya bisa kepikiran berhari-hari bila tanpa sengaja menyakiti perasaan seseorang.'],
      ['T', 'Dalam perdebatan, saya lebih fokus pada kuat-lemahnya argumen daripada siapa yang menyampaikannya.'],
      ['F', 'Saya lebih tergerak oleh kisah seseorang daripada oleh data statistik.']
    ],
    JP: [
      ['J', 'Saya merasa lebih tenang ketika rencana untuk esok hari sudah tersusun.'],
      ['P', 'Saya senang membiarkan pilihan tetap terbuka selama mungkin sebelum memutuskan.'],
      ['J', 'Saya biasanya menyelesaikan tugas jauh sebelum tenggat waktunya.'],
      ['P', 'Saya justru bekerja paling baik ketika tenggat sudah dekat dan tekanannya mulai terasa.'],
      ['J', 'Mencoret daftar tugas satu per satu memberi saya kepuasan tersendiri.'],
      ['P', 'Perubahan rencana yang mendadak lebih sering terasa menyegarkan daripada merepotkan.'],
      ['J', 'Ruang kerja yang rapi dan teratur membantu saya berpikir jernih.'],
      ['P', 'Saya sering memulai beberapa proyek sekaligus dan berpindah-pindah di antaranya.'],
      ['J', 'Saat bepergian, saya suka menyusun jadwal perjalanan secara rinci.'],
      ['P', 'Aturan dan prosedur yang kaku cenderung membuat saya merasa terkekang.'],
      ['J', 'Saya lebih suka cepat mengambil keputusan agar persoalan segera tuntas.'],
      ['P', 'Saya lebih suka mengikuti arus dan melihat ke mana hari akan membawa saya.']
    ]
  };

  /* Dua dimensi tambahan: 8 pernyataan masing-masing, seimbang 4 : 4. */
  var EXTRA = {
    AT: [
      ['A', 'Ketika rencana gagal, saya biasanya cepat menerima keadaan dan beralih ke langkah berikutnya.'],
      ['T', 'Setelah percakapan penting, saya sering memutar ulang apa yang saya katakan di kepala.'],
      ['A', 'Kritik terhadap pekerjaan saya jarang membuat saya meragukan kemampuan diri.'],
      ['T', 'Saya mudah khawatir hasil kerja saya belum cukup baik, walaupun orang lain sudah puas.'],
      ['A', 'Saya cukup yakin pada keputusan yang sudah saya ambil, bahkan ketika orang lain mempertanyakannya.'],
      ['T', 'Suasana hati saya cukup mudah terpengaruh oleh kejadian kecil dalam sehari.'],
      ['A', 'Di bawah tekanan tenggat, saya umumnya tetap tenang dan bisa berpikir jernih.'],
      ['T', 'Saya sering membandingkan pencapaian saya dengan pencapaian orang lain.']
    ],
    CS: [
      ['C', 'Sebelum memutuskan hal penting, saya suka meminta pendapat beberapa orang terlebih dahulu.'],
      ['S', 'Saya lebih suka mengerjakan tugas penting sendiri agar hasilnya sesuai standar saya.'],
      ['C', 'Keberhasilan yang diraih bersama terasa lebih memuaskan bagi saya daripada keberhasilan pribadi.'],
      ['S', 'Bila yakin benar, saya tetap pada pendirian meskipun sebagian besar orang tidak setuju.'],
      ['C', 'Saya bersedia menyesuaikan cara kerja saya agar kelompok bisa bergerak lebih lancar.'],
      ['S', 'Saya merasa kurang leluasa bila setiap keputusan harus disetujui bersama.'],
      ['C', 'Dalam proyek bersama, saya senang membagi peran dan saling mengandalkan.'],
      ['S', 'Saya jarang meminta bantuan, bahkan ketika pekerjaan sedang menumpuk.']
    ]
  };

  /* Disusun bergiliran (E/I → S/N → T/F → J/P), dengan pernyataan Identity (A/T)
     dan Social Orientation (C/S) disisipkan merata agar tidak ada tema yang menumpuk. */
  var CORE = ['EI', 'SN', 'TF', 'JP'];
  var DIMS = ['EI', 'SN', 'TF', 'JP', 'AT', 'CS'];
  var list = [], ex = 0;
  function push(dim, idx, item) {
    list.push({ id: dim.toLowerCase() + (idx + 1), dim: dim, key: item[0], text: item[1] });
  }
  for (var i = 0; i < 12; i++) {
    for (var d = 0; d < CORE.length; d++) {
      var dim = CORE[(d + i) % 4];
      push(dim, i, BANK[dim][i]);
      if (d === 1 && i % 3 !== 2) push('AT', ex, EXTRA.AT[ex]);
      if (d === 3 && i % 3 !== 2) { push('CS', ex, EXTRA.CS[ex]); ex++; }
    }
  }

  TPA.QUESTIONS = list;
  TPA.DIM_ORDER = DIMS;

  /* Skala persetujuan lima titik: -2 … +2 */
  TPA.SCALE = [
    { value: -2, label: 'Sangat tidak setuju' },
    { value: -1, label: 'Tidak setuju' },
    { value: 0, label: 'Netral' },
    { value: 1, label: 'Setuju' },
    { value: 2, label: 'Sangat setuju' }
  ];

  /* ------------------------------------------------------------------
     Penilaian (sama untuk keenam dimensi)
     Setiap jawaban v ∈ {-2..2}. Bila kunci pernyataan adalah kutub pertama
     (E, S, T, J, A, C) skor dimensi bertambah v; bila kutub kedua
     (I, N, F, P, T, S) berkurang v.
     Rentang skor mentah: −24 … +24 untuk empat dimensi utama,
     −16 … +16 untuk Identity dan Social Orientation.
     Persentase kutub pertama = 50 + (skor / skor maksimum) × 50.
     Bila tepat 50%, hasil condong ke kutub kedua.
     Kode akhir: 4 huruf utama + "-" + huruf Identity + huruf Social, mis. INFJ-AC.
     Catatan: persentase disimpan per dimensi (pct.TF.T, pct.AT.T) karena
     huruf T dan S dipakai di dua dimensi berbeda.
     ------------------------------------------------------------------ */
  TPA.score = function (answers) {
    var raw = {}, max = {};
    DIMS.forEach(function (d) { raw[d] = 0; max[d] = 0; });
    list.forEach(function (q) {
      max[q.dim] += 2;
      var v = answers[q.id];
      if (typeof v !== 'number') return;
      raw[q.dim] += q.key === q.dim[0] ? v : -v;
    });
    var pct = {}, letters = {};
    DIMS.forEach(function (dim) {
      var first = Math.round(50 + (raw[dim] / max[dim]) * 50);
      first = Math.max(0, Math.min(100, first));
      pct[dim] = {};
      pct[dim][dim[0]] = first;
      pct[dim][dim[1]] = 100 - first;
      letters[dim] = first > 50 ? dim[0] : dim[1];
    });
    var base = letters.EI + letters.SN + letters.TF + letters.JP;
    return { type: base + '-' + letters.AT + letters.CS, base: base, pct: pct, raw: raw };
  };
})();
