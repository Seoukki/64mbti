/* ==========================================================================
   The Personality Archive — Ensiklopedia 16 tipe dasar (fondasi 64 varian)
   ========================================================================== */
(function () {
  'use strict';
  var TPA = (window.TPA = window.TPA || {});

  TPA.DIMENSIONS = [
    {
      id: 'EI', numeral: 'I', title: 'Energi', question: 'Dari mana Anda mengisi tenaga?',
      poles: {
        E: { name: 'Ekstraversi', en: 'Extraversion', text: 'Bersemangat oleh interaksi, aktivitas, dan dunia di luar diri. Cenderung berpikir sambil berbicara.' },
        I: { name: 'Introversi', en: 'Introversion', text: 'Mengisi tenaga dalam ketenangan dan refleksi. Cenderung berbicara setelah selesai berpikir.' }
      }
    },
    {
      id: 'SN', numeral: 'II', title: 'Persepsi', question: 'Bagaimana Anda menangkap informasi?',
      poles: {
        S: { name: 'Sensing', en: 'Sensing', text: 'Berpijak pada fakta, detail, dan pengalaman nyata yang sedang terjadi.' },
        N: { name: 'Intuisi', en: 'Intuition', text: 'Tertarik pada pola, makna tersirat, dan kemungkinan yang belum terjadi.' }
      }
    },
    {
      id: 'TF', numeral: 'III', title: 'Penilaian', question: 'Bagaimana Anda mengambil keputusan?',
      poles: {
        T: { name: 'Thinking', en: 'Thinking', text: 'Mengutamakan logika, konsistensi, dan pertimbangan yang objektif.' },
        F: { name: 'Feeling', en: 'Feeling', text: 'Mengutamakan nilai, empati, dan dampak keputusan pada manusia.' }
      }
    },
    {
      id: 'JP', numeral: 'IV', title: 'Gaya Hidup', question: 'Bagaimana Anda menata dunia luar?',
      poles: {
        J: { name: 'Judging', en: 'Judging', text: 'Menyukai rencana, struktur, dan keputusan yang tuntas.' },
        P: { name: 'Perceiving', en: 'Perceiving', text: 'Menyukai keluwesan, spontanitas, dan pilihan yang tetap terbuka.' }
      }
    },
    {
      id: 'AT', numeral: 'V', title: 'Identity', question: 'Bagaimana Anda menanggapi tekanan dan penilaian?', extra: true,
      poles: {
        A: { name: 'Assertive', en: 'Assertive', text: 'Relatif tenang menghadapi tekanan dan kritik, cukup yakin pada keputusan, dan cepat bangkit setelah gagal.' },
        T: { name: 'Turbulent', en: 'Turbulent', text: 'Lebih peka terhadap tekanan dan penilaian, sering meninjau ulang diri, dan terdorong untuk terus memperbaiki.' }
      }
    },
    {
      id: 'CS', numeral: 'VI', title: 'Social Orientation', question: 'Bagaimana Anda bergerak bersama orang lain?', extra: true,
      poles: {
        C: { name: 'Cooperative', en: 'Cooperative', text: 'Cenderung berorientasi pada kerja sama: mencari masukan, berbagi peran, dan mau menyesuaikan diri demi kelompok.' },
        S: { name: 'Independent', en: 'Independent', text: 'Cenderung mandiri dan mengutamakan pendirian sendiri: nyaman memutuskan dan mengerjakan hal penting sendiri.' }
      }
    }
  ];

  /* Dua huruf tambahan: label pendek berbahasa Indonesia */
  TPA.VARIANT_KEYS = ['AC', 'AS', 'TC', 'TS'];
  TPA.VARIANT_LABEL = {
    A: 'Assertive', T: 'Turbulent', C: 'Cooperative', S: 'Independent'
  };

  TPA.GROUPS = {
    NT: { name: 'Analis', cabinet: 'Kabinet Rasional', text: 'Para pemikir yang digerakkan oleh rasa ingin tahu, logika, dan keinginan memahami cara kerja segala sesuatu.' },
    NF: { name: 'Diplomat', cabinet: 'Kabinet Idealis', text: 'Para pencari makna yang peka terhadap nilai, potensi manusia, dan hubungan yang autentik.' },
    SJ: { name: 'Penjaga', cabinet: 'Kabinet Tradisi', text: 'Para penjaga keteraturan yang setia, cermat, dan dapat diandalkan dalam merawat apa yang sudah ada.' },
    SP: { name: 'Penjelajah', cabinet: 'Kabinet Pengalaman', text: 'Para pelaku yang hidup di saat ini: luwes, praktis, dan peka terhadap dunia yang dapat disentuh.' }
  };

  var T = [
    {
      code: 'INTJ', name: 'Sang Perancang', en: 'The Strategist', group: 'NT',
      plant: { kind: 'conifer', name: 'Pinus', latin: 'Pinus sylvestris' }, emblem: 'compass',
      motto: 'Melihat bangunan utuh sebelum batu pertama diletakkan.',
      quote: 'Rencana yang baik adalah masa depan yang sudah dipikirkan dengan tenang.',
      summary: 'Pemikir strategis yang mandiri, melihat sistem secara utuh dan menyusun jalan panjang menuju tujuannya.',
      intro: [
        'Ada orang yang berjalan sambil melihat langkah berikutnya, dan ada pula yang berjalan sambil memandang peta seluruh perjalanan. INTJ termasuk golongan kedua. Pikiran mereka bekerja seperti meja gambar seorang arsitek: setiap gagasan diuji, diukur, lalu ditempatkan dalam rancangan yang lebih besar. Mereka jarang puas dengan jawaban "memang begitu caranya"; bagi mereka, setiap sistem bisa dibongkar, dipahami, dan disusun ulang menjadi lebih baik.',
        'Di balik sikap yang tampak tenang dan berjarak, INTJ menyimpan standar yang tinggi, terutama untuk dirinya sendiri. Mereka menghargai kompetensi, kejujuran intelektual, dan waktu yang tidak terbuang percuma. Bukan berarti mereka dingin; mereka hanya lebih memilih menunjukkan kepedulian melalui tindakan yang tepat sasaran daripada kata-kata yang berlimpah.'
      ],
      strengths: [
        ['Visi jangka panjang', 'Mampu melihat ke mana sebuah keputusan akan bermuara bertahun-tahun kemudian.'],
        ['Mandiri dalam berpikir', 'Tidak mudah terbawa arus opini; kesimpulan dibangun dari pertimbangannya sendiri.'],
        ['Tekun pada tujuan', 'Sekali yakin pada sebuah rencana, mereka menjalankannya dengan disiplin yang jarang goyah.'],
        ['Pembaca sistem', 'Cepat menemukan titik lemah dalam proses yang rumit dan merancang perbaikannya.']
      ],
      challenges: [
        ['Terkesan angkuh', 'Keyakinan pada analisisnya bisa terbaca sebagai sikap meremehkan pandangan orang lain.'],
        ['Tak sabar pada inefisiensi', 'Rapat bertele-tele dan aturan tanpa alasan cepat menguras kesabaran mereka.'],
        ['Luput membaca emosi', 'Dalam mengejar solusi terbaik, perasaan orang yang terlibat kadang tidak ikut terhitung.'],
        ['Perfeksionisme diam-diam', 'Rancangan yang "belum sempurna" bisa tertahan terlalu lama di dalam kepala.']
      ],
      thinking: 'INTJ berpikir dari ujung ke pangkal. Mereka menentukan tujuan akhir terlebih dahulu, lalu menelusuri mundur langkah-langkah yang diperlukan untuk mencapainya. Keputusan diambil setelah menimbang berbagai skenario, tetapi begitu kesimpulan tercapai, mereka memegangnya dengan teguh, kecuali muncul bukti baru yang benar-benar meyakinkan. Intuisi mereka sering tiba lebih dulu sebagai firasat yang terstruktur, lalu logika datang untuk mengujinya.',
      social: 'Lingkaran pergaulan INTJ biasanya kecil, tetapi dalam. Mereka tidak tertarik pada basa-basi, namun bisa berbicara berjam-jam tentang gagasan yang memikat. Dalam berkomunikasi mereka lugas dan hemat kata; pujian dari seorang INTJ jarang diberikan, dan karena itu sangat berarti. Mereka membutuhkan orang-orang yang menghargai ruang pribadi dan tidak tersinggung oleh kejujuran.',
      work: 'Mereka berkembang di lingkungan yang memberi otonomi, tantangan intelektual, dan ruang untuk merancang dari nol. Cara belajar yang paling efektif bagi INTJ adalah memahami prinsip dasarnya, bukan sekadar menghafal. Peran yang menuntut perencanaan strategis, riset, arsitektur sistem, atau analisis kebijakan sering terasa seperti rumah.',
      problem: 'Saat menghadapi masalah, INTJ menarik diri sejenak untuk memetakan persoalan secara menyeluruh. Mereka mencari akar penyebab, bukan sekadar menambal gejala. Kelemahannya, mereka bisa terlalu lama menyendiri bersama masalah tanpa meminta masukan, padahal sudut pandang orang lain kadang memuat data yang tidak terlihat dari meja gambar mereka.',
      advice: 'Tidak semua orang membutuhkan rancangan; sebagian hanya ingin didengar.'
    },
    {
      code: 'INTP', name: 'Sang Penimbang', en: 'The Theorist', group: 'NT',
      plant: { kind: 'fern', name: 'Pakis', latin: 'Polypodium vulgare' }, emblem: 'orbit',
      motto: 'Setiap jawaban adalah pintu menuju pertanyaan yang lebih baik.',
      quote: 'Saya tidak mencari kepastian; saya mencari pemahaman.',
      summary: 'Penjelajah gagasan yang tenang dan analitis, terpikat pada cara kerja segala sesuatu.',
      intro: [
        'Bagi INTP, dunia adalah teka-teki raksasa yang belum selesai disusun. Mereka bisa menghabiskan satu sore memikirkan mengapa bahasa berubah, bagaimana sebuah algoritma bekerja, atau apakah sebuah definisi benar-benar konsisten. Rasa ingin tahu mereka tidak didorong oleh keinginan untuk terlihat pintar, tetapi oleh kenikmatan murni ketika sebuah konsep akhirnya terasa "klik".',
        'Mereka adalah pemikir yang jujur: lebih suka mengakui "saya belum tahu" daripada berpura-pura yakin. Dari luar, INTP mungkin tampak pendiam atau melamun, tetapi di dalam kepalanya berlangsung perdebatan yang ramai. Model-model diuji, asumsi dibongkar, dan teori disusun ulang berkali-kali sebelum satu kalimat pun diucapkan.'
      ],
      strengths: [
        ['Analisis yang presisi', 'Mampu menemukan inkonsistensi kecil yang luput dari perhatian orang lain.'],
        ['Pikiran terbuka', 'Bersedia mengubah pendapat begitu menemukan argumen yang lebih kuat.'],
        ['Orisinal', 'Sering menghasilkan pendekatan yang tak terduga karena tidak terikat cara konvensional.'],
        ['Objektif', 'Dapat menilai sebuah gagasan terlepas dari siapa yang mengajukannya.']
      ],
      challenges: [
        ['Tenggelam dalam teori', 'Gagasan yang menarik bisa terus dipoles tanpa pernah diwujudkan.'],
        ['Menunda eksekusi', 'Tugas rutin dan administratif mudah tersingkir oleh hal yang lebih menggugah pikiran.'],
        ['Kurang peka secara emosional', 'Koreksi yang dimaksudkan untuk membantu bisa terdengar seperti kritik tajam.'],
        ['Ragu memutuskan', 'Selalu ada satu variabel lagi yang terasa perlu dipertimbangkan.']
      ],
      thinking: 'INTP menimbang setiap gagasan dengan mencari prinsip yang mendasarinya. Mereka bertanya "mengapa" sampai lapisan terdalam, lalu membangun kerangka pemahaman yang rapi secara internal. Keputusan diambil ketika sebuah pilihan terasa paling konsisten secara logis, bukan yang paling populer. Mereka menyukai kebebasan berpikir tanpa tekanan waktu, karena gagasan terbaik mereka sering muncul di saat yang tidak terduga.',
      social: 'Dalam pertemanan, INTP setia dan tidak banyak menuntut. Mereka menikmati percakapan yang bebas dan penuh rasa ingin tahu, tempat ide boleh diuji tanpa ada yang tersinggung. Mereka mungkin lupa membalas pesan berhari-hari, tetapi akan muncul dengan antusias ketika seseorang membawa topik yang menarik. Kasih sayang mereka sering terlihat dari kesediaan meluangkan waktu untuk benar-benar memahami masalah orang lain.',
      work: 'Lingkungan ideal bagi INTP adalah yang fleksibel, minim birokrasi, dan menghargai kedalaman berpikir. Mereka belajar paling baik secara mandiri, mengikuti rasa ingin tahu dari satu topik ke topik lain. Bidang riset, pemrograman, matematika, filsafat, desain sistem, atau penulisan analitis memberi ruang bagi pikiran mereka untuk bergerak bebas.',
      problem: 'INTP mendekati masalah seperti memecahkan persamaan: mendefinisikan variabel, menguji hipotesis, dan mencari solusi yang paling elegan. Mereka cenderung tenang dalam krisis teknis, tetapi bisa kewalahan ketika masalahnya bersifat emosional dan tidak punya "jawaban benar". Menerima bahwa sebagian persoalan cukup dihadapi, bukan dipecahkan, adalah pelajaran berharga bagi mereka.',
      advice: 'Gagasan yang belum sempurna tetap lebih berguna di dunia daripada gagasan sempurna yang tinggal di kepala.'
    },
    {
      code: 'ENTJ', name: 'Sang Pengarah', en: 'The Commander', group: 'NT',
      plant: { kind: 'oak', name: 'Ek', latin: 'Quercus robur' }, emblem: 'crown',
      motto: 'Arah yang jelas adalah separuh dari perjalanan.',
      quote: 'Visi tanpa keberanian hanyalah mimpi yang sopan.',
      summary: 'Pemimpin alami yang tegas dan efisien, mengubah visi menjadi rencana dan rencana menjadi hasil.',
      intro: [
        'ENTJ memasuki sebuah ruangan dan, entah bagaimana, ruangan itu mulai bergerak ke satu arah. Mereka memiliki kemampuan langka untuk melihat tujuan, menyusun strategi, dan menggerakkan orang lain untuk mencapainya, sering kali dalam satu tarikan napas. Bagi mereka, masalah adalah tantangan yang menunggu ditaklukkan, dan kekacauan adalah undangan untuk menata.',
        'Di balik ketegasannya, ENTJ sangat menghargai pertumbuhan, baik pertumbuhan dirinya maupun orang-orang yang dipimpinnya. Mereka menyukai orang yang berani beradu argumen dengan mereka, asalkan argumen itu didukung alasan yang kuat. Kepemimpinan mereka bukan soal kekuasaan, melainkan keyakinan bahwa segala sesuatu bisa dan seharusnya berjalan lebih baik.'
      ],
      strengths: [
        ['Tegas', 'Mampu mengambil keputusan sulit dengan cepat ketika orang lain masih ragu.'],
        ['Strategis', 'Menghubungkan tujuan besar dengan langkah-langkah konkret yang terukur.'],
        ['Percaya diri', 'Kehadirannya memberi rasa arah dan kepastian bagi tim.'],
        ['Efisien', 'Pandai mengatur sumber daya, waktu, dan orang demi hasil terbaik.']
      ],
      challenges: [
        ['Mendominasi', 'Dorongan untuk memimpin bisa menenggelamkan suara orang lain yang lebih pelan.'],
        ['Tidak sabar', 'Mudah kesal ketika orang lain bergerak lebih lambat dari ritme mereka.'],
        ['Menyisihkan perasaan', 'Dalam mengejar target, kebutuhan emosional tim bisa terabaikan.'],
        ['Sulit beristirahat', 'Produktivitas yang menjadi identitas membuat jeda terasa seperti kegagalan.']
      ],
      thinking: 'ENTJ berpikir dalam kerangka tujuan dan hasil. Mereka mengumpulkan informasi dengan cepat, mengenali pola, lalu memutuskan dengan tegas. Mereka lebih memilih keputusan yang baik sekarang daripada keputusan sempurna yang terlambat. Logika menjadi kompas utama, sementara intuisi tentang arah jangka panjang membuat keputusan-keputusan itu terasa visioner.',
      social: 'ENTJ berkomunikasi dengan lugas, terstruktur, dan langsung ke pokok persoalan. Mereka menghargai orang yang kompeten dan jujur, serta senang menantang teman-temannya untuk berkembang. Dalam hubungan dekat, mereka sangat protektif dan berkomitmen, walau kadang perlu belajar bahwa orang terkasih tidak selalu membutuhkan rencana perbaikan; terkadang cukup kehadiran.',
      work: 'Mereka berkembang di lingkungan yang dinamis, berorientasi pada hasil, dan memberi kesempatan untuk memimpin. ENTJ belajar paling efektif melalui tantangan nyata dengan tanggung jawab yang jelas. Peran di bidang manajemen, kewirausahaan, hukum, konsultasi, atau perencanaan strategis memberi panggung bagi bakat mereka.',
      problem: 'Menghadapi masalah, ENTJ langsung beralih ke mode komando: memetakan situasi, membagi tugas, dan bergerak. Mereka tidak takut pada konflik bila konflik itu diperlukan untuk menyelesaikan persoalan. Namun, mereka perlu waspada agar kecepatan tidak mengorbankan pemahaman; terkadang akar masalah justru ada pada hal-hal manusiawi yang tidak tercatat di laporan mana pun.',
      advice: 'Kekuatan seorang pemimpin kadang terletak pada kesediaannya untuk berhenti sejenak dan bertanya.'
    },
    {
      code: 'ENTP', name: 'Sang Penggugat', en: 'The Provocateur', group: 'NT',
      plant: { kind: 'thistle', name: 'Thistle', latin: 'Cirsium vulgare' }, emblem: 'spark',
      motto: 'Setiap aturan pantas dipertanyakan, setidaknya sekali.',
      quote: 'Gagasan terbaik sering lahir dari pertanyaan yang tidak sopan.',
      summary: 'Pemikir lincah yang gemar menantang asumsi, melihat kemungkinan di tempat orang lain melihat batas.',
      intro: [
        'ENTP adalah orang yang bertanya "bagaimana kalau sebaliknya?" tepat ketika semua orang sudah setuju. Bukan karena ingin merepotkan, tetapi karena pikiran mereka secara alami menguji setiap gagasan dari berbagai sisi. Mereka menikmati perdebatan seperti orang lain menikmati permainan catur: sebagai latihan kecerdasan yang menyenangkan.',
        'Dengan energi yang meluap dan imajinasi yang tak kenal lelah, ENTP sering menjadi sumber ide segar dalam kelompok. Mereka cepat bosan dengan rutinitas, tetapi bisa sangat fokus ketika menemukan masalah yang cukup rumit untuk ditaklukkan. Humor mereka cerdas, kadang tajam, dan hampir selalu menyelipkan gagasan yang layak dipikirkan lebih jauh.'
      ],
      strengths: [
        ['Inovatif', 'Menghubungkan gagasan dari bidang yang berbeda menjadi solusi yang segar.'],
        ['Cepat berpikir', 'Mampu beradaptasi dan menanggapi argumen secara spontan.'],
        ['Karismatik', 'Antusiasme mereka menular dan mampu memikat pendengar.'],
        ['Berani menantang', 'Tidak segan mempertanyakan kebiasaan yang sudah usang.']
      ],
      challenges: [
        ['Gemar berdebat', 'Perdebatan yang menyenangkan bagi mereka bisa melelahkan bagi orang lain.'],
        ['Kurang tuntas', 'Semangat besar di awal proyek mudah memudar ketika tahap detail dimulai.'],
        ['Abai pada rutinitas', 'Tugas-tugas kecil sehari-hari sering tertunda atau terlupakan.'],
        ['Enggan berkomitmen', 'Terlalu banyak kemungkinan membuat mereka berat menutup pilihan.']
      ],
      thinking: 'ENTP berpikir secara eksploratif: satu gagasan memicu sepuluh kemungkinan baru. Mereka menimbang pilihan dengan mencari celah dan peluang, lalu memutuskan berdasarkan apa yang paling menarik sekaligus paling masuk akal. Mereka nyaman dengan ketidakpastian dan sering mengambil keputusan terbaik justru ketika situasinya masih cair.',
      social: 'Dalam pergaulan, ENTP adalah lawan bicara yang memikat, penuh cerita, pertanyaan tak terduga, dan sudut pandang yang mengejutkan. Mereka menghargai teman yang bisa diajak bertukar argumen tanpa mengambil hati. Namun, mereka perlu ingat bahwa tidak semua orang menganggap perdebatan sebagai bentuk keakraban; kadang yang dibutuhkan hanyalah persetujuan yang hangat.',
      work: 'ENTP berkembang di lingkungan yang menghargai kreativitas, kebebasan bereksperimen, dan variasi. Mereka belajar paling baik melalui diskusi, pertanyaan, dan proyek yang menantang. Bidang seperti kewirausahaan, pengembangan produk, hukum, jurnalisme, pemasaran, atau penelitian lintas disiplin memberi ruang bagi pikiran mereka yang gelisah.',
      problem: 'Saat menghadapi masalah, ENTP melihatnya sebagai teka-teki yang menunggu pendekatan baru. Mereka melontarkan banyak opsi, menguji batas-batasnya, dan sering menemukan jalan keluar yang kreatif. Tantangannya adalah memilih satu solusi dan menjalankannya sampai selesai, alih-alih terus mencari solusi lain yang lebih menarik.',
      advice: 'Kemungkinan baru memang memikat, tetapi yang mengubah dunia adalah kemungkinan yang dituntaskan.'
    },
    {
      code: 'INFJ', name: 'Sang Penafsir', en: 'The Seer', group: 'NF',
      plant: { kind: 'foxglove', name: 'Digitalis', latin: 'Digitalis purpurea' }, emblem: 'moon',
      motto: 'Memahami apa yang tidak diucapkan.',
      quote: 'Ada makna yang hanya bisa dibaca dengan hati yang tenang.',
      summary: 'Pengamat yang tenang dan visioner, peka terhadap makna tersembunyi dan digerakkan oleh nilai yang dalam.',
      intro: [
        'INFJ sering merasa seperti membaca halaman yang belum disadari orang lain sedang terbuka. Mereka menangkap perubahan nada suara, jeda dalam percakapan, atau ketegangan yang belum diucapkan siapa pun. Kepekaan ini berpadu dengan intuisi tentang arah: bukan hanya apa yang sedang terjadi, tetapi juga ke mana semua ini akan bermuara.',
        'Mereka adalah idealis yang kakinya tetap menapak. INFJ ingin dunia menjadi lebih baik, dan mereka bersedia bekerja dengan sabar, sering kali di balik layar, untuk mewujudkannya. Meskipun hangat dan mudah didekati, mereka menyimpan bagian diri yang sangat pribadi, yang hanya dibuka bagi segelintir orang yang benar-benar mereka percayai.'
      ],
      strengths: [
        ['Wawasan mendalam', 'Mampu memahami motivasi dan kebutuhan orang lain dengan tajam.'],
        ['Berprinsip', 'Tindakan mereka berakar pada nilai yang konsisten dan dipegang teguh.'],
        ['Visioner', 'Melihat potensi perubahan jangka panjang dan arah yang bermakna.'],
        ['Pendengar yang tulus', 'Memberi ruang aman bagi orang lain untuk menjadi dirinya sendiri.']
      ],
      challenges: [
        ['Mudah lelah secara emosional', 'Menyerap perasaan orang lain bisa menguras tenaga mereka.'],
        ['Keras pada diri sendiri', 'Standar moral yang tinggi membuat mereka mudah menghakimi diri.'],
        ['Sulit terbuka', 'Kebutuhan orang lain sering didahulukan, sementara kebutuhan sendiri disimpan.'],
        ['Menutup pintu tiba-tiba', 'Ketika batas dilanggar terlalu sering, mereka bisa menarik diri sepenuhnya.']
      ],
      thinking: 'INFJ berpikir dengan menyatukan potongan-potongan kecil menjadi gambaran utuh. Gagasan sering muncul sebagai pemahaman yang datang tiba-tiba, lalu diuji dengan pertimbangan nilai: apakah ini benar, apakah ini bermakna, dan siapa yang akan terdampak. Keputusan mereka cenderung matang dan berwawasan ke depan, meski kadang sulit dijelaskan secara rinci kepada orang lain.',
      social: 'INFJ menyukai hubungan yang dalam dan autentik. Mereka lebih memilih satu percakapan jujur hingga larut malam daripada pesta yang ramai. Dalam berkomunikasi, mereka hangat, berhati-hati memilih kata, dan sering menjadi penengah. Namun, mereka juga membutuhkan teman yang mau bertanya balik, karena INFJ jarang menceritakan bebannya tanpa diminta.',
      work: 'Mereka berkembang di lingkungan yang tenang, bermakna, dan selaras dengan nilai pribadi. INFJ belajar paling baik ketika memahami tujuan di balik sebuah materi, serta melalui refleksi dan menulis. Bidang konseling, pendidikan, psikologi, penulisan, desain yang berpusat pada manusia, atau pekerjaan sosial sering terasa seperti panggilan bagi mereka.',
      problem: 'INFJ menghadapi masalah dengan merenungkannya dalam-dalam, mencari makna dan akar persoalannya. Mereka cenderung mendahulukan solusi yang menjaga keutuhan hubungan dan nilai. Namun ketika tertekan, mereka bisa terjebak dalam pikiran yang berputar-putar atau mendadak terpaku pada detail kecil. Berbicara dengan seseorang yang dipercaya membantu mereka keluar dari lingkaran itu.',
      advice: 'Kepekaan Anda adalah anugerah, asalkan sebagian juga Anda sisakan untuk diri sendiri.'
    },
    {
      code: 'INFP', name: 'Sang Penyair', en: 'The Idealist', group: 'NF',
      plant: { kind: 'rose', name: 'Mawar Liar', latin: 'Rosa canina' }, emblem: 'quill',
      motto: 'Setia pada suara paling pelan di dalam diri.',
      quote: 'Dunia batin yang luas adalah taman yang tidak pernah selesai ditanami.',
      summary: 'Jiwa idealis yang lembut namun teguh, mencari keaslian dan makna dalam setiap hal yang dijalaninya.',
      intro: [
        'INFP hidup dengan kompas batin yang sangat peka. Mereka mungkin tampak tenang dan sederhana, tetapi di dalamnya bergolak dunia yang kaya: cerita, kenangan, cita-cita, dan pertanyaan tentang siapa diri mereka sebenarnya. Bagi INFP, hidup yang baik bukan sekadar hidup yang berhasil, melainkan hidup yang jujur pada nilai-nilai pribadinya.',
        'Kelembutan mereka sering disalahpahami sebagai kelemahan. Padahal, ketika sebuah nilai yang mereka pegang diinjak, INFP bisa menjadi sangat teguh. Mereka mampu melihat kebaikan dalam diri orang lain, bahkan ketika orang itu sendiri tidak melihatnya, dan sering menjadi tempat aman bagi mereka yang merasa tidak dipahami.'
      ],
      strengths: [
        ['Empati yang tulus', 'Mampu memahami perasaan orang lain tanpa menghakimi.'],
        ['Kreatif', 'Mengungkapkan diri dengan indah melalui tulisan, seni, atau cara pandang yang khas.'],
        ['Berintegritas', 'Hidup sesuai nilai, meskipun itu berarti berjalan sendirian.'],
        ['Lapang menerima', 'Menyambut perbedaan dan keunikan orang lain dengan tangan terbuka.']
      ],
      challenges: [
        ['Terlalu idealis', 'Kenyataan yang tidak seindah bayangan bisa terasa sangat mengecewakan.'],
        ['Menghindari konflik', 'Perasaan yang tidak diungkapkan dapat menumpuk menjadi luka diam-diam.'],
        ['Mudah menyalahkan diri', 'Kritik kecil bisa terasa seperti penilaian atas seluruh diri mereka.'],
        ['Canggung dengan hal praktis', 'Administrasi dan detail teknis sering terasa menjemukan.']
      ],
      thinking: 'INFP berpikir melalui perasaan dan nilai. Mereka bertanya "apakah ini sesuai dengan siapa saya?" sebelum bertanya "apakah ini efisien?". Intuisi mereka menjelajahi kemungkinan dan makna, sementara keputusan diambil berdasarkan keselarasan batin. Mereka membutuhkan waktu untuk merenung, dan keputusan yang terburu-buru sering terasa keliru bagi mereka.',
      social: 'Dalam hubungan, INFP setia, hangat, dan penuh perhatian. Mereka mengingat hal-hal kecil yang berarti bagi orang yang mereka sayangi. Cara mereka berkomunikasi lembut dan diplomatis, meski mereka mungkin lebih lancar mengungkapkan perasaan lewat tulisan daripada lisan. Mereka membutuhkan hubungan yang memberi ruang untuk menjadi diri sendiri sepenuhnya.',
      work: 'INFP berkembang di lingkungan yang menghargai kreativitas, otonomi, dan tujuan yang bermakna. Mereka belajar paling baik ketika materi terasa relevan secara pribadi dan disampaikan lewat cerita. Bidang penulisan, seni, konseling, pendidikan, kerja kemanusiaan, atau desain memberi ruang untuk menyalurkan dunia batin mereka.',
      problem: 'Saat menghadapi masalah, INFP cenderung memprosesnya ke dalam terlebih dahulu, merasakan dan merenungkan maknanya. Mereka mencari solusi yang adil dan manusiawi. Ketika terlalu tertekan, mereka bisa menarik diri atau menjadi sangat kritis terhadap diri sendiri. Menuliskan pikiran atau membicarakannya dengan orang tepercaya membantu mereka menemukan kejernihan.',
      advice: 'Dunia membutuhkan kelembutan Anda; jangan menunggu dunia sempurna untuk membagikannya.'
    },
    {
      code: 'ENFJ', name: 'Sang Pembimbing', en: 'The Mentor', group: 'NF',
      plant: { kind: 'sunflower', name: 'Bunga Matahari', latin: 'Helianthus annuus' }, emblem: 'sun',
      motto: 'Melihat yang terbaik dalam diri orang lain, lalu membantunya tumbuh.',
      quote: 'Kita tumbuh paling tinggi ketika ada yang percaya kita bisa.',
      summary: 'Pemimpin yang hangat dan inspiratif, peka terhadap potensi orang lain dan pandai menyatukan kelompok.',
      intro: [
        'ENFJ memiliki bakat untuk membuat orang merasa dilihat. Dalam percakapan singkat, mereka bisa menangkap apa yang dibutuhkan seseorang dan menemukan kata-kata yang tepat untuk menyemangatinya. Mereka adalah perekat dalam kelompok: orang yang mengingat hari ulang tahun, menengahi perselisihan, dan memastikan tidak ada yang tertinggal.',
        'Lebih dari sekadar ramah, ENFJ digerakkan oleh visi tentang bagaimana orang-orang bisa hidup dan bekerja bersama dengan lebih baik. Mereka senang membimbing, mengajar, dan menggerakkan. Namun, kepedulian yang besar ini juga membuat mereka rentan mengabaikan diri sendiri demi memenuhi harapan orang lain.'
      ],
      strengths: [
        ['Inspiratif', 'Mampu membangkitkan semangat dan keyakinan dalam diri orang lain.'],
        ['Peka sosial', 'Membaca dinamika kelompok dan kebutuhan setiap orang dengan cermat.'],
        ['Komunikator ulung', 'Menyampaikan gagasan dengan hangat, jelas, dan meyakinkan.'],
        ['Dapat diandalkan', 'Berkomitmen penuh pada orang dan tujuan yang mereka pedulikan.']
      ],
      challenges: [
        ['Terlalu berkorban', 'Kebutuhan pribadi sering dinomorduakan demi orang lain.'],
        ['Peka terhadap kritik', 'Penolakan atau ketidaksetujuan bisa terasa sangat personal.'],
        ['Terlalu ikut campur', 'Keinginan membantu kadang melampaui batas yang diinginkan orang lain.'],
        ['Kecewa pada potensi', 'Mudah kecewa ketika orang lain tidak mencapai potensi yang mereka lihat.']
      ],
      thinking: 'ENFJ berpikir dengan menimbang dampaknya pada manusia. Mereka melihat kemungkinan masa depan, lalu menilainya berdasarkan nilai dan keharmonisan kelompok. Keputusan diambil relatif cepat dan tertata, sering setelah mendengarkan pendapat orang-orang yang terlibat. Mereka percaya keputusan terbaik adalah keputusan yang bisa dijalankan bersama dengan sepenuh hati.',
      social: 'ENFJ adalah sahabat yang setia, penuh perhatian, dan ekspresif. Mereka senang berbagi cerita, merayakan pencapaian orang lain, dan menghadirkan suasana hangat. Dalam berkomunikasi, mereka diplomatis tetapi juga berani menyampaikan kebenaran demi kebaikan bersama. Mereka membutuhkan hubungan yang timbal balik, tempat kepedulian mereka juga dibalas.',
      work: 'Mereka berkembang di lingkungan kolaboratif yang memiliki misi jelas dan berdampak pada orang lain. ENFJ belajar paling baik melalui diskusi, kerja kelompok, dan mengajarkan kembali apa yang mereka pelajari. Bidang pendidikan, kepemimpinan organisasi, sumber daya manusia, komunikasi, konseling, atau kegiatan sosial sangat sesuai dengan bakat mereka.',
      problem: 'Menghadapi masalah, ENFJ segera mengumpulkan orang dan mencari jalan keluar bersama. Mereka pandai meredakan ketegangan dan menemukan titik temu. Namun, ketika masalahnya menyangkut konflik pribadi, mereka bisa terlalu lama berusaha menyenangkan semua pihak. Menerima bahwa tidak semua orang bisa dipuaskan adalah langkah penting bagi mereka.',
      advice: 'Anda juga layak menerima kepedulian yang begitu mudah Anda berikan kepada orang lain.'
    },
    {
      code: 'ENFP', name: 'Sang Pemantik', en: 'The Inspirer', group: 'NF',
      plant: { kind: 'dandelion', name: 'Randa Tapak', latin: 'Taraxacum officinale' }, emblem: 'comet',
      motto: 'Setiap orang adalah cerita yang menunggu ditemukan.',
      quote: 'Hidup terlalu luas untuk dijalani dengan satu kemungkinan saja.',
      summary: 'Penjelajah yang antusias dan imajinatif, menyalakan semangat di sekitarnya dengan gagasan dan kehangatan.',
      intro: [
        'ENFP seperti benih randa tapak yang terbang ke mana pun angin membawanya, lalu tumbuh di tempat-tempat yang tak terduga. Mereka penuh rasa ingin tahu tentang orang, gagasan, tempat, dan kemungkinan. Sebuah percakapan biasa bisa berubah menjadi rencana perjalanan, proyek baru, atau diskusi tentang makna hidup hanya dalam lima menit.',
        'Di balik keceriaan dan spontanitasnya, ENFP memiliki nilai-nilai yang dalam dan serius. Mereka sangat peduli pada keaslian, baik dalam diri sendiri maupun orang lain. Mereka bisa melihat potensi dalam diri seseorang dan dengan tulus mendorongnya untuk berkembang. Kehadiran mereka sering membuat orang merasa lebih hidup.'
      ],
      strengths: [
        ['Antusias', 'Energi dan semangat mereka mampu menghidupkan suasana dan proyek.'],
        ['Imajinatif', 'Melihat kemungkinan dan keterkaitan yang tidak terlihat oleh orang lain.'],
        ['Hangat dan mudah didekati', 'Membuat orang dari berbagai latar belakang merasa diterima.'],
        ['Luwes', 'Mudah beradaptasi dan terbuka pada pengalaman baru.']
      ],
      challenges: [
        ['Mudah teralihkan', 'Ide baru yang menarik bisa menggeser proyek yang belum selesai.'],
        ['Bosan pada rutinitas', 'Tugas berulang dan administratif cepat terasa menjemukan.'],
        ['Terlalu banyak menebak', 'Kecemasan tentang apa kata orang bisa diam-diam mengganggu.'],
        ['Emosi naik-turun', 'Semangat tinggi bisa disusul kelelahan yang datang tiba-tiba.']
      ],
      thinking: 'ENFP berpikir secara asosiatif dan meluas. Satu gagasan memunculkan banyak gagasan lain, dan mereka menikmati proses membayangkan berbagai kemungkinan. Keputusan diambil dengan mempertimbangkan nilai pribadi dan dampaknya pada orang lain. Mereka lebih suka menjaga pilihan tetap terbuka, sehingga keputusan akhir kadang baru datang di saat-saat terakhir.',
      social: 'ENFP mudah berteman dan senang menjalin hubungan yang autentik. Mereka ekspresif, penuh humor, dan tulus dalam menunjukkan rasa sayang. Mereka menghargai teman yang bisa diajak bermimpi sekaligus berbicara jujur. Ketika bercerita, mereka antusias dan hidup, meskipun kadang melompat-lompat dari satu topik ke topik lain.',
      work: 'ENFP berkembang di lingkungan yang kreatif, fleksibel, dan memberi ruang untuk berinteraksi dengan banyak orang. Mereka belajar paling baik melalui eksplorasi, diskusi, dan proyek yang terasa bermakna. Bidang komunikasi, penulisan, seni, pendidikan, konseling, kewirausahaan sosial, atau industri kreatif sering memberi mereka energi.',
      problem: 'ENFP menghadapi masalah dengan optimisme dan kreativitas, mencari sudut pandang baru dan mengajak orang lain bertukar ide. Mereka pandai menemukan peluang di balik kesulitan. Namun, mereka bisa menunda menghadapi masalah yang membosankan atau tidak nyaman. Memecah masalah besar menjadi langkah kecil yang konkret membantu mereka tetap bergerak.',
      advice: 'Tidak semua benih harus ditanam hari ini; pilih satu, lalu rawatlah sampai berbunga.'
    },
    {
      code: 'ISTJ', name: 'Sang Penjaga Arsip', en: 'The Archivist', group: 'SJ',
      plant: { kind: 'laurel', name: 'Salam Laurel', latin: 'Laurus nobilis' }, emblem: 'key',
      motto: 'Yang dapat dipercaya adalah yang dikerjakan dengan cermat.',
      quote: 'Kesetiaan pada hal-hal kecil adalah fondasi bagi hal-hal besar.',
      summary: 'Pribadi yang cermat, bertanggung jawab, dan dapat diandalkan, menjaga keteraturan dengan ketekunan yang tenang.',
      intro: [
        'Seandainya dunia adalah sebuah perpustakaan tua, ISTJ adalah penjaga arsipnya: orang yang tahu di mana setiap dokumen disimpan, mengapa disimpan di sana, dan apa akibatnya bila sistem itu diabaikan. Mereka menghargai fakta, pengalaman, dan janji yang ditepati. Kata-kata mereka mungkin sedikit, tetapi setiap katanya dapat dipegang.',
        'ISTJ jarang mencari sorotan. Mereka lebih memilih bekerja dengan tekun, memastikan segala sesuatu berjalan sebagaimana mestinya. Tradisi dan struktur bagi mereka bukan beban, melainkan warisan kebijaksanaan yang sudah teruji. Di balik sikapnya yang serius, tersimpan humor kering yang muncul saat mereka merasa nyaman, serta kesetiaan yang dalam kepada orang-orang terdekat.'
      ],
      strengths: [
        ['Bertanggung jawab', 'Menyelesaikan apa yang telah dijanjikan, tepat waktu dan tuntas.'],
        ['Teliti', 'Memperhatikan detail dan ketepatan dengan konsistensi yang tinggi.'],
        ['Jujur dan lugas', 'Mengatakan apa adanya, tanpa permainan atau basa-basi.'],
        ['Stabil', 'Menjadi jangkar yang tenang ketika keadaan di sekitar sedang kacau.']
      ],
      challenges: [
        ['Kaku terhadap perubahan', 'Cara baru yang belum terbukti cenderung ditanggapi dengan curiga.'],
        ['Sulit mengungkapkan perasaan', 'Kasih sayang lebih sering ditunjukkan lewat tindakan daripada kata.'],
        ['Terlalu menilai', 'Standar pribadi yang tinggi bisa diterapkan terlalu keras pada orang lain.'],
        ['Memikul beban sendirian', 'Enggan meminta bantuan karena merasa itu sudah tanggung jawabnya.']
      ],
      thinking: 'ISTJ berpikir berdasarkan fakta, data, dan pengalaman yang sudah teruji. Mereka membandingkan situasi baru dengan apa yang pernah berhasil sebelumnya, lalu memutuskan secara logis dan sistematis. Keputusan mereka hati-hati, terencana, dan jarang impulsif. Begitu sebuah keputusan diambil, mereka menjalankannya dengan disiplin.',
      social: 'ISTJ menunjukkan kepedulian melalui keandalan: datang tepat waktu, membantu memperbaiki sesuatu, atau mengingat kewajiban yang dilupakan orang lain. Mereka berkomunikasi dengan jelas dan faktual, dan menghargai hal yang sama dari orang lain. Lingkaran sosial mereka mungkin tidak besar, tetapi hubungan yang terjalin bertahan lama dan kokoh.',
      work: 'Mereka berkembang di lingkungan yang terstruktur, dengan harapan yang jelas dan prosedur yang masuk akal. ISTJ belajar paling baik melalui materi yang sistematis, contoh konkret, dan latihan berulang. Bidang akuntansi, hukum, administrasi, teknik, kearsipan, logistik, atau manajemen operasional sering sejalan dengan cara kerja mereka.',
      problem: 'Saat menghadapi masalah, ISTJ menelusuri fakta, membandingkannya dengan pengalaman, lalu menerapkan prosedur yang terbukti efektif. Mereka tenang, metodis, dan tidak mudah panik. Tantangan muncul ketika masalahnya benar-benar baru dan tidak ada preseden; di situlah mereka perlu memberi ruang bagi percobaan dan masukan dari sudut pandang yang berbeda.',
      advice: 'Tradisi adalah akar yang baik, dan akar pun memberi ruang bagi tunas baru.'
    },
    {
      code: 'ISFJ', name: 'Sang Pelindung', en: 'The Guardian', group: 'SJ',
      plant: { kind: 'lavender', name: 'Lavender', latin: 'Lavandula angustifolia' }, emblem: 'candle',
      motto: 'Merawat dalam diam, menjaga dengan setia.',
      quote: 'Kebaikan yang paling bertahan lama sering dilakukan tanpa suara.',
      summary: 'Penjaga yang hangat dan setia, memperhatikan kebutuhan orang lain dengan ketelitian dan ketulusan.',
      intro: [
        'ISFJ adalah orang yang ingat bahwa Anda tidak suka kopi yang terlalu manis, lalu diam-diam menyiapkannya dengan takaran yang pas. Mereka memperhatikan detail-detail kecil tentang orang lain dan menggunakannya untuk membuat hidup orang di sekitarnya lebih nyaman. Kepedulian mereka tidak berisik, tetapi terasa di mana-mana.',
        'Mereka menghargai stabilitas, tradisi, dan hubungan yang sudah lama terjalin. ISFJ memiliki ingatan yang kuat untuk pengalaman dan perasaan: mereka mengingat kebaikan yang pernah diterima dan berusaha membalasnya. Meskipun rendah hati, mereka menyimpan kekuatan batin yang besar ketika harus melindungi orang-orang yang mereka sayangi.'
      ],
      strengths: [
        ['Penuh perhatian', 'Menyadari kebutuhan orang lain bahkan sebelum diungkapkan.'],
        ['Setia', 'Berkomitmen pada orang, tugas, dan janji dalam jangka panjang.'],
        ['Teliti dan sabar', 'Mengerjakan sesuatu dengan cermat sampai tuntas.'],
        ['Membumi', 'Menghadirkan rasa aman dan kestabilan bagi orang di sekitarnya.']
      ],
      challenges: [
        ['Sulit berkata tidak', 'Permintaan orang lain sering diterima meski mereka sudah kelelahan.'],
        ['Memendam perasaan', 'Rasa tidak nyaman disimpan demi menjaga suasana tetap damai.'],
        ['Enggan berubah', 'Perubahan mendadak dapat terasa mengancam rasa aman.'],
        ['Kurang menghargai diri', 'Kontribusi mereka sering diremehkan, termasuk oleh diri sendiri.']
      ],
      thinking: 'ISFJ berpikir dengan mengandalkan pengalaman nyata dan ingatan yang rinci. Mereka menimbang keputusan berdasarkan apa yang terbukti berhasil serta dampaknya terhadap orang-orang yang terlibat. Mereka lebih nyaman memutuskan setelah informasinya lengkap dan ada waktu untuk mempertimbangkan. Keputusan yang mereka ambil cenderung praktis dan penuh kepedulian.',
      social: 'Dalam hubungan, ISFJ adalah sahabat yang hangat, setia, dan selalu siap membantu. Mereka lebih suka mendengarkan daripada berbicara, dan sangat menghargai ketulusan. Cara mereka berkomunikasi sopan dan lembut; mereka cenderung menghindari konfrontasi. Mereka membutuhkan orang-orang yang menyadari dan menghargai usaha mereka, walau mereka jarang memintanya.',
      work: 'ISFJ berkembang di lingkungan yang stabil, harmonis, dan memberi kesempatan untuk membantu orang secara nyata. Mereka belajar paling baik melalui instruksi yang jelas, contoh praktis, dan suasana yang mendukung. Bidang kesehatan, pendidikan dasar, administrasi, layanan sosial, perpustakaan, atau peran pendukung dalam organisasi sangat sesuai bagi mereka.',
      problem: 'ISFJ menghadapi masalah dengan tenang dan sistematis, menjadikan pengalaman masa lalu sebagai panduan. Mereka berusaha menyelesaikan persoalan tanpa merusak hubungan. Namun ketika masalahnya melibatkan konflik langsung, mereka bisa menghindar terlalu lama. Mengungkapkan kebutuhan dengan jujur, sedikit demi sedikit, membantu mereka menghadapi persoalan sebelum membesar.',
      advice: 'Merawat diri sendiri bukan keegoisan; itulah cara agar Anda bisa terus merawat orang lain.'
    },
    {
      code: 'ESTJ', name: 'Sang Pengelola', en: 'The Steward', group: 'SJ',
      plant: { kind: 'wheat', name: 'Gandum', latin: 'Triticum aestivum' }, emblem: 'column',
      motto: 'Ketertiban adalah salah satu bentuk kepedulian.',
      quote: 'Sesuatu yang dibangun dengan teratur akan berdiri lebih lama.',
      summary: 'Organisator yang tegas dan praktis, menegakkan keteraturan dan memastikan segala sesuatu terselesaikan.',
      intro: [
        'ESTJ adalah orang yang memastikan rencana tidak berhenti di atas kertas. Mereka tahu siapa yang harus mengerjakan apa, kapan, dan bagaimana caranya. Dalam keluarga, komunitas, maupun tempat kerja, mereka sering menjadi tiang yang membuat bangunan tetap berdiri: menyusun jadwal, menegakkan aturan, dan menuntaskan pekerjaan.',
        'Mereka percaya pada kerja keras, kejujuran, dan tanggung jawab. Bagi ESTJ, aturan yang baik adalah alat untuk melindungi semua orang, dan janji adalah sesuatu yang wajib ditepati. Ketegasan mereka kadang terlihat keras, tetapi di baliknya ada keinginan tulus agar orang-orang di sekitarnya hidup dalam keadaan yang aman dan teratur.'
      ],
      strengths: [
        ['Tertata', 'Mampu menyusun sistem dan jadwal yang membuat pekerjaan berjalan lancar.'],
        ['Tegas', 'Mengambil keputusan dengan jelas dan memikul tanggung jawabnya.'],
        ['Pekerja keras', 'Memberi teladan melalui dedikasi dan konsistensi.'],
        ['Lugas', 'Menyampaikan harapan dan pendapat secara terbuka dan jelas.']
      ],
      challenges: [
        ['Kaku', 'Sulit menerima cara yang berbeda dari standar yang mereka yakini.'],
        ['Kurang sabar terhadap emosi', 'Perasaan orang lain bisa dianggap menghambat penyelesaian tugas.'],
        ['Terlalu mengendalikan', 'Kecenderungan mengatur segala hal bisa membuat orang lain merasa dibatasi.'],
        ['Cepat menyimpulkan', 'Kesimpulan diambil sebelum semua sudut pandang sempat terdengar.']
      ],
      thinking: 'ESTJ berpikir secara praktis dan logis, berpijak pada fakta dan pengalaman. Mereka menilai pilihan berdasarkan efektivitas dan kesesuaiannya dengan aturan yang berlaku. Keputusan diambil dengan cepat dan jelas, karena bagi mereka keraguan yang berlarut-larut adalah pemborosan waktu. Mereka lebih menyukai rencana yang konkret daripada gagasan yang abstrak.',
      social: 'ESTJ adalah sosok yang aktif dalam komunitas dan senang mengorganisasi kegiatan bersama. Mereka berkomunikasi dengan lugas dan jujur; Anda selalu tahu di mana posisi Anda di mata mereka. Dalam hubungan dekat, mereka protektif dan bertanggung jawab. Mereka menghargai orang yang dapat diandalkan dan menepati janji, sebagaimana diri mereka sendiri.',
      work: 'Mereka berkembang di lingkungan yang memiliki struktur, pembagian peran yang jelas, dan target yang terukur. ESTJ belajar paling baik melalui materi yang tertata, penerapan praktis, dan tujuan yang konkret. Bidang manajemen, administrasi publik, keuangan, hukum, militer, atau operasional bisnis sering memberi tempat bagi kepemimpinan mereka.',
      problem: 'Menghadapi masalah, ESTJ segera mengambil alih: mengenali persoalan, menetapkan langkah, dan mengawasi pelaksanaannya. Mereka efisien dan tidak gentar pada keputusan sulit. Namun, mereka bisa terlalu cepat menerapkan solusi standar pada masalah yang memerlukan pendekatan baru. Mendengarkan sudut pandang yang berbeda justru memperkuat keputusan mereka.',
      advice: 'Struktur terbaik cukup kokoh untuk menopang, dan cukup lentur untuk menampung.'
    },
    {
      code: 'ESFJ', name: 'Sang Tuan Rumah', en: 'The Host', group: 'SJ',
      plant: { kind: 'chamomile', name: 'Kamomil', latin: 'Matricaria chamomilla' }, emblem: 'teacup',
      motto: 'Selalu ada kursi kosong untuk satu orang lagi.',
      quote: 'Rumah bukanlah tempat, melainkan cara kita menyambut satu sama lain.',
      summary: 'Pribadi yang hangat, sosial, dan penuh perhatian, menciptakan rasa kebersamaan di mana pun berada.',
      intro: [
        'ESFJ tahu cara membuat orang merasa diterima. Mereka menyambut tamu dengan hangat, memperkenalkan orang-orang yang belum saling kenal, dan memastikan setiap orang mendapat bagiannya. Bagi mereka, kebersamaan adalah sesuatu yang perlu dirawat, melalui perhatian kecil, tradisi bersama, dan kehadiran yang konsisten.',
        'Mereka sangat peka terhadap suasana sosial dan kebutuhan praktis orang-orang di sekitarnya. ESFJ suka membantu dengan cara yang nyata: memasak, mengatur acara, atau menjadi orang pertama yang datang saat ada yang kesulitan. Penghargaan dan ucapan terima kasih sangat berarti bagi mereka, karena itulah tanda bahwa kepedulian mereka sampai.'
      ],
      strengths: [
        ['Hangat dan ramah', 'Membuat orang merasa nyaman dan menjadi bagian dari kelompok.'],
        ['Praktis dalam membantu', 'Menawarkan bantuan nyata yang benar-benar dibutuhkan.'],
        ['Tertata', 'Pandai mengatur acara, jadwal, dan kegiatan bersama.'],
        ['Setia', 'Menjaga hubungan dan tradisi dengan penuh komitmen.']
      ],
      challenges: [
        ['Butuh pengakuan', 'Mudah terluka ketika usaha mereka tidak dihargai.'],
        ['Peka terhadap konflik', 'Ketegangan dalam kelompok bisa sangat mengusik ketenangan mereka.'],
        ['Terlalu memikirkan citra', 'Kekhawatiran tentang pendapat orang lain bisa memengaruhi keputusan.'],
        ['Kurang luwes', 'Cara yang tidak lazim bisa terasa kurang pantas bagi mereka.']
      ],
      thinking: 'ESFJ berpikir dengan mempertimbangkan kebutuhan orang lain dan norma sosial yang berlaku. Mereka mengandalkan pengalaman nyata dan informasi konkret, lalu menimbang dampak keputusan terhadap keharmonisan kelompok. Keputusan diambil cukup cepat dan tertata, sering setelah berkonsultasi dengan orang-orang yang mereka percayai.',
      social: 'ESFJ adalah pusat kehangatan dalam lingkaran sosialnya. Mereka senang bercakap-cakap, berbagi kabar, dan merayakan momen penting bersama. Dalam berkomunikasi, mereka ekspresif, ramah, dan penuh perhatian terhadap perasaan lawan bicara. Mereka membutuhkan hubungan yang saling memberi, dengan ungkapan penghargaan yang jelas.',
      work: 'Mereka berkembang di lingkungan yang kooperatif, ramah, dan memiliki peran yang jelas. ESFJ belajar paling baik dalam suasana kelompok yang suportif, dengan contoh nyata dan umpan balik positif. Bidang kesehatan, pendidikan, perhotelan, layanan pelanggan, sumber daya manusia, atau pengelolaan acara sangat cocok dengan kekuatan mereka.',
      problem: 'Saat menghadapi masalah, ESFJ bergerak cepat untuk membantu dan menyusun solusi praktis. Mereka melibatkan orang lain dan berusaha menjaga semua pihak tetap nyaman. Namun, ketika masalahnya berupa kritik terhadap diri mereka, mereka bisa merasa sangat terpukul. Memisahkan kritik atas tindakan dari penilaian atas diri adalah keterampilan berharga bagi mereka.',
      advice: 'Kebaikan Anda tetap bernilai, bahkan ketika tidak ada yang mengucapkan terima kasih.'
    },
    {
      code: 'ISTP', name: 'Sang Pengrajin', en: 'The Craftsman', group: 'SP',
      plant: { kind: 'cattail', name: 'Ekor Kucing', latin: 'Typha latifolia' }, emblem: 'gear',
      motto: 'Pahami dengan tangan, bukan hanya dengan kepala.',
      quote: 'Cara terbaik memahami sesuatu adalah membongkarnya dengan hati-hati.',
      summary: 'Pemecah masalah yang tenang dan praktis, memahami dunia dengan mengamati, mencoba, dan memperbaiki.',
      intro: [
        'ISTP adalah orang yang, ketika sesuatu rusak, tidak membaca buku petunjuk terlebih dahulu. Mereka membukanya, mengamati, dan entah bagaimana berhasil memperbaikinya. Mereka memahami dunia melalui tangan dan pengamatan langsung. Mesin, alat, sistem, bahkan situasi darurat: semuanya adalah teka-teki praktis yang menarik untuk dipecahkan.',
        'Mereka tenang, mandiri, dan sering tampak santai, sampai sebuah situasi menuntut tindakan cepat. Di saat itulah ISTP bersinar: berpikir jernih di bawah tekanan dan bertindak efisien. Mereka menghargai kebebasan dan tidak suka diatur berlebihan. Di balik sikap yang hemat kata, mereka menyimpan rasa ingin tahu yang besar dan humor yang tajam.'
      ],
      strengths: [
        ['Praktis', 'Menemukan solusi nyata yang langsung bisa diterapkan.'],
        ['Tenang di bawah tekanan', 'Tetap jernih berpikir ketika orang lain mulai panik.'],
        ['Terampil', 'Cepat menguasai alat, teknik, dan keterampilan baru.'],
        ['Mudah menyesuaikan diri', 'Gesit beradaptasi dengan situasi yang berubah.']
      ],
      challenges: [
        ['Tertutup', 'Perasaan dan pikiran pribadi jarang dibagikan.'],
        ['Mudah bosan', 'Rutinitas yang monoton membuat mereka kehilangan minat.'],
        ['Gemar mengambil risiko', 'Dorongan untuk mencoba bisa berujung pada keputusan yang tergesa-gesa.'],
        ['Enggan merencanakan jauh', 'Lebih nyaman merespons saat ini daripada menyusun rencana masa depan.']
      ],
      thinking: 'ISTP berpikir secara analitis dan konkret. Mereka mengamati bagaimana sesuatu bekerja, mengenali prinsip mekanisnya, lalu mencari cara paling efisien untuk mencapai hasil. Keputusan diambil berdasarkan logika dan bukti yang ada di depan mata. Mereka lebih percaya pada apa yang bisa diuji langsung daripada pada teori yang berbelit.',
      social: 'Dalam pergaulan, ISTP santai dan tidak banyak menuntut. Mereka menunjukkan kepedulian melalui tindakan: memperbaiki sesuatu, menemani beraktivitas, atau membantu ketika dibutuhkan. Cara mereka berkomunikasi singkat dan langsung. Mereka menghargai teman yang menghormati ruang pribadi dan tidak memaksa mereka terus-menerus membicarakan perasaan.',
      work: 'ISTP berkembang di lingkungan yang memberi kebebasan, tantangan praktis, dan hasil yang nyata. Mereka belajar paling baik dengan mencoba langsung: praktik, eksperimen, dan pengalaman lapangan. Bidang teknik, mekanika, pemrograman, forensik, penerbangan, olahraga, atau penanganan darurat sering sejalan dengan cara mereka bekerja.',
      problem: 'Menghadapi masalah, ISTP langsung turun tangan untuk memahami situasinya. Mereka memisahkan variabel, mencoba solusi, dan menyesuaikan diri dengan cepat. Mereka sangat efektif dalam krisis teknis. Namun untuk masalah emosional atau hubungan, mereka cenderung menjaga jarak. Belajar membicarakan perasaan secara sederhana dapat memperkuat hubungan mereka.',
      advice: 'Tidak semua hal perlu diperbaiki; sebagian cukup ditemani.'
    },
    {
      code: 'ISFP', name: 'Sang Seniman', en: 'The Artisan', group: 'SP',
      plant: { kind: 'tulip', name: 'Tulip Liar', latin: 'Tulipa sylvestris' }, emblem: 'palette',
      motto: 'Keindahan ada di saat ini, bagi yang mau memperhatikan.',
      quote: 'Saya tidak menjelaskan diri saya; saya menunjukkannya.',
      summary: 'Jiwa yang lembut dan estetis, mengungkapkan nilai pribadinya lewat tindakan, karya, dan kepekaan pada keindahan.',
      intro: [
        'ISFP memandang dunia dengan mata seorang pelukis: warna senja, tekstur kain, nada lagu yang menyentuh, semuanya tertangkap dan disimpan dengan cermat. Mereka hidup di saat ini, menikmati pengalaman indrawi, dan sering mengungkapkan diri melalui karya, gaya, atau cara mereka menata ruang di sekitarnya.',
        'Meskipun pendiam dan rendah hati, ISFP memiliki nilai-nilai yang sangat kuat. Mereka tidak suka memaksakan pandangan kepada orang lain, tetapi juga tidak mau dipaksa menjadi seseorang yang bukan dirinya. Kebaikan mereka tulus dan tidak mencari perhatian; mereka lebih suka membantu diam-diam daripada mengumumkannya.'
      ],
      strengths: [
        ['Peka estetika', 'Memiliki selera dan kepekaan yang tajam terhadap keindahan.'],
        ['Hangat dan tulus', 'Menerima orang lain apa adanya tanpa menghakimi.'],
        ['Spontan', 'Menikmati momen dan terbuka pada pengalaman baru.'],
        ['Setia pada nilai', 'Bertindak sesuai keyakinan, bukan karena tekanan sosial.']
      ],
      challenges: [
        ['Menghindari konflik', 'Lebih memilih diam daripada menghadapi ketegangan secara langsung.'],
        ['Sulit merencanakan jauh', 'Masa depan yang jauh terasa abstrak dan kurang menarik.'],
        ['Mudah tersinggung', 'Kritik terhadap karya bisa terasa sebagai kritik terhadap diri.'],
        ['Enggan menonjolkan diri', 'Bakat mereka sering tak terlihat karena segan mempromosikan diri.']
      ],
      thinking: 'ISFP berpikir melalui pengalaman dan perasaan. Mereka mengamati detail nyata di sekitarnya, lalu menilainya berdasarkan nilai pribadi. Keputusan diambil ketika sesuatu terasa benar, sering kali secara spontan. Mereka lebih suka menjaga keluwesan dan menyesuaikan diri seiring keadaan berkembang daripada terikat pada rencana yang kaku.',
      social: 'ISFP adalah teman yang lembut, setia, dan menyenangkan. Mereka menunjukkan kasih sayang lewat perbuatan dan perhatian kecil: hadiah buatan tangan, waktu bersama, atau kehadiran yang menenangkan. Mereka pendengar yang baik, tetapi mungkin kesulitan mengungkapkan perasaan dengan kata-kata. Mereka membutuhkan hubungan yang menghormati keaslian mereka.',
      work: 'Mereka berkembang di lingkungan yang fleksibel, harmonis, dan memberi kebebasan berekspresi. ISFP belajar paling baik melalui praktik langsung, pengalaman indrawi, dan materi yang terasa dekat dengan dirinya. Bidang seni, desain, musik, kuliner, fotografi, perawatan hewan, kesehatan, atau kerajinan tangan sering terasa alami bagi mereka.',
      problem: 'ISFP menghadapi masalah dengan mencernanya secara pribadi terlebih dahulu, lalu bertindak secara praktis. Mereka mencari solusi yang adil dan selaras dengan nilai-nilainya. Namun, mereka cenderung menghindari masalah yang menuntut konfrontasi. Mengungkapkan kebutuhan dengan jujur, meski tidak nyaman, membantu mereka mencegah masalah menumpuk.',
      advice: 'Karya Anda layak dilihat; biarkan dunia menyaksikan apa yang selama ini Anda perhatikan.'
    },
    {
      code: 'ESTP', name: 'Sang Penantang', en: 'The Dynamo', group: 'SP',
      plant: { kind: 'rowan', name: 'Rowan', latin: 'Sorbus aucuparia' }, emblem: 'arrow',
      motto: 'Bergerak dulu, belajar sambil berjalan.',
      quote: 'Hidup tidak menunggu kita siap; ia menunggu kita bergerak.',
      summary: 'Pribadi yang energik dan berani, membaca situasi dengan cepat dan bertindak tepat pada saatnya.',
      intro: [
        'ESTP hidup di pusat aksi. Mereka orang pertama yang mencoba, pertama yang bertindak, dan pertama yang menyadari peluang yang lewat begitu saja di depan mata orang lain. Dengan kepekaan tajam terhadap keadaan saat ini, mereka bisa membaca suasana ruangan, bahasa tubuh, dan arah angin dengan kecepatan yang mengagumkan.',
        'Mereka praktis, blak-blakan, dan penuh energi. ESTP menyukai tantangan nyata: negosiasi, kompetisi, masalah yang harus dipecahkan sekarang juga. Mereka lebih percaya pada pengalaman daripada teori, dan humor mereka sering mencairkan suasana yang tegang. Kehadiran mereka membuat hidup terasa sedikit lebih berani.'
      ],
      strengths: [
        ['Berani', 'Tidak takut mengambil langkah pertama dalam situasi yang tidak pasti.'],
        ['Peka situasi', 'Membaca orang dan keadaan dengan cepat dan akurat.'],
        ['Praktis', 'Fokus pada solusi yang bisa langsung dijalankan.'],
        ['Persuasif', 'Pandai bernegosiasi dan meyakinkan orang dengan cara yang santai.']
      ],
      challenges: [
        ['Impulsif', 'Keputusan cepat kadang diambil tanpa menimbang akibat jangka panjang.'],
        ['Tidak sabar', 'Diskusi panjang dan teori abstrak cepat membuat mereka gelisah.'],
        ['Kurang peka perasaan', 'Kelugasan mereka bisa melukai orang yang lebih sensitif.'],
        ['Menghindari komitmen panjang', 'Rencana yang terlalu jauh terasa membatasi kebebasan.']
      ],
      thinking: 'ESTP berpikir dengan cepat, konkret, dan logis. Mereka mengandalkan pengamatan langsung dan menilai apa yang berfungsi saat ini. Keputusan diambil dengan sigap, sering di tengah situasi yang masih bergerak. Mereka nyaman mengoreksi arah sambil berjalan daripada merencanakan segalanya di awal.',
      social: 'ESTP adalah pribadi yang menyenangkan dan mudah bergaul. Mereka senang beraktivitas bersama, bercanda, dan mencoba hal-hal baru. Dalam berkomunikasi, mereka lugas, spontan, dan penuh humor. Mereka menghargai teman yang bisa diajak bertualang dan tidak terlalu serius menghadapi hidup.',
      work: 'Mereka berkembang di lingkungan yang dinamis, penuh tantangan, dan cepat memperlihatkan hasil. ESTP belajar paling baik melalui pengalaman langsung, simulasi, dan situasi nyata. Bidang penjualan, kewirausahaan, olahraga, penanganan darurat, negosiasi, atau pekerjaan lapangan sering memberi mereka energi.',
      problem: 'Menghadapi masalah, ESTP langsung bertindak, mencoba berbagai solusi praktis hingga menemukan yang berhasil. Mereka sangat efektif dalam krisis yang menuntut respons cepat. Namun, mereka bisa melewatkan akar masalah karena terlalu fokus pada penyelesaian segera. Mengambil jeda sejenak untuk memikirkan dampak jangka panjang membuat solusi mereka lebih kokoh.',
      advice: 'Keberanian bertindak adalah kekuatan; keberanian untuk berhenti sejenak adalah kebijaksanaan.'
    },
    {
      code: 'ESFP', name: 'Sang Penghibur', en: 'The Performer', group: 'SP',
      plant: { kind: 'poppy', name: 'Popi Merah', latin: 'Papaver rhoeas' }, emblem: 'mask',
      motto: 'Setiap hari adalah pertunjukan perdana.',
      quote: 'Kegembiraan yang dibagikan tidak pernah berkurang.',
      summary: 'Pribadi yang spontan, ceria, dan hangat, menghadirkan semangat dan kegembiraan dalam setiap momen.',
      intro: [
        'ESFP membawa warna ke dalam ruangan. Mereka menikmati hidup dengan sepenuh hati: musik, makanan, percakapan, dan petualangan kecil di akhir pekan. Kepekaan mereka terhadap momen saat ini membuat mereka pandai menciptakan suasana yang menyenangkan dan mengajak orang lain ikut tertawa.',
        'Di balik keceriaan itu, ESFP sangat peka terhadap perasaan orang lain. Mereka cepat menyadari ketika seseorang sedang sedih dan secara alami berusaha menghiburnya. Mereka murah hati, praktis dalam membantu, dan percaya bahwa hidup terlalu singkat untuk dijalani dengan muram.'
      ],
      strengths: [
        ['Ceria dan hangat', 'Menghadirkan energi positif yang menular.'],
        ['Peka terhadap orang lain', 'Menyadari kebutuhan emosional orang-orang di sekitarnya.'],
        ['Spontan', 'Mudah beradaptasi dan menikmati kejutan.'],
        ['Praktis', 'Membantu dengan cara yang nyata dan langsung terasa.']
      ],
      challenges: [
        ['Menghindari hal berat', 'Masalah serius cenderung ditunda atau dialihkan.'],
        ['Kurang perencanaan', 'Kesenangan saat ini bisa mengalahkan pertimbangan masa depan.'],
        ['Mudah bosan', 'Rutinitas dan teori abstrak cepat membuat mereka gelisah.'],
        ['Peka terhadap kritik', 'Penilaian negatif bisa sangat memengaruhi suasana hati mereka.']
      ],
      thinking: 'ESFP berpikir melalui pengalaman langsung dan perasaan. Mereka mengamati apa yang terjadi saat ini, lalu menimbang bagaimana sebuah keputusan akan memengaruhi orang-orang di sekitarnya. Keputusan sering diambil secara spontan, mengikuti naluri terhadap situasi. Mereka belajar dari pengalaman nyata, bukan dari spekulasi.',
      social: 'ESFP adalah sahabat yang menyenangkan, murah hati, dan setia. Mereka senang berada di tengah orang banyak, berbagi cerita, dan merayakan kebersamaan. Cara mereka berkomunikasi ekspresif, hangat, dan penuh humor. Mereka membutuhkan hubungan yang menyenangkan sekaligus tulus, tempat mereka bisa menjadi diri sendiri tanpa harus selalu tampil ceria.',
      work: 'Mereka berkembang di lingkungan yang hidup, sosial, dan penuh variasi. ESFP belajar paling baik melalui praktik langsung, kerja kelompok, dan suasana yang menyenangkan. Bidang seni pertunjukan, perhotelan, pariwisata, penjualan, penyelenggaraan acara, pendidikan anak, atau layanan kesehatan sering sesuai dengan energi mereka.',
      problem: 'Saat menghadapi masalah, ESFP bergerak cepat mencari solusi praktis dan melibatkan orang lain. Mereka pandai menjaga suasana tetap positif di tengah kesulitan. Namun, mereka cenderung menghindari masalah yang rumit atau tidak menyenangkan. Menghadapi persoalan lebih awal, sebelum membesar, membuat hidup mereka tetap ringan dalam jangka panjang.',
      advice: 'Kegembiraan Anda adalah hadiah, dan keberanian menghadapi hal sulit akan membuatnya semakin dalam.'
    }
  ];

  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI'];
  TPA.TYPES = {};
  TPA.TYPE_ORDER = [];
  T.forEach(function (t, i) {
    t.no = ROMAN[i];
    t.index = i + 1;
    TPA.TYPES[t.code] = t;
    TPA.TYPE_ORDER.push(t.code);
  });

  TPA.getType = function (code) {
    if (!code) return null;
    code = String(code).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
    return TPA.TYPES[code] || null;
  };

  /* Membaca kode 4 huruf (INFJ) atau 6 huruf (INFJ-AC / INFJAC).
     Mengembalikan { code, base, t, v, id, soc } atau null bila tidak valid. */
  TPA.resolve = function (raw) {
    if (!raw) return null;
    var m = String(raw).toUpperCase().replace(/\s+/g, '').match(/^([EI][SN][TF][JP])(?:-?([AT])([CS]))?$/);
    if (!m || !TPA.TYPES[m[1]]) return null;
    var t = TPA.TYPES[m[1]];
    if (!m[2]) return { code: m[1], base: m[1], t: t, v: null, id: null, soc: null };
    var code = m[1] + '-' + m[2] + m[3];
    var v = TPA.VARIANTS && TPA.VARIANTS[code];
    if (!v) return { code: m[1], base: m[1], t: t, v: null, id: null, soc: null };
    return { code: code, base: m[1], t: t, v: v, id: m[2], soc: m[3] };
  };
  TPA.ALL_CODES = [];
  TPA.TYPE_ORDER.forEach(function (c) { TPA.VARIANT_KEYS.forEach(function (k) { TPA.ALL_CODES.push(c + '-' + k); }); });
})();
