(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? 'Tutup' : 'Menu';
    mobileDrawer.hidden = !isOpen;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isCurrentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isCurrentlyOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
     2. Quick Safety Modal (Escape-closable)
     ------------------------------------------------------------------------ */
  const openSafetyBtn = document.getElementById('openQuickSafety');
  const safetyModal = document.getElementById('safetyModal');
  const closeSafetyBtn = document.getElementById('closeSafetyModal');
  const modalGoCheckBtn = document.getElementById('modalGoCheckBtn');
  let lastFocusedEl = null;

  function openModal() {
    if (!safetyModal) return;
    lastFocusedEl = document.activeElement;
    safetyModal.hidden = false;
    if (closeSafetyBtn) closeSafetyBtn.focus();
  }

  function closeModal() {
    if (!safetyModal || safetyModal.hidden) return;
    safetyModal.hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (openSafetyBtn) openSafetyBtn.addEventListener('click', openModal);
  if (closeSafetyBtn) closeSafetyBtn.addEventListener('click', closeModal);
  if (modalGoCheckBtn) modalGoCheckBtn.addEventListener('click', closeModal);
  if (safetyModal) {
    safetyModal.addEventListener('click', (event) => {
      if (event.target === safetyModal) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (safetyModal && !safetyModal.hidden) closeModal();
      if (mobileDrawer && !mobileDrawer.hidden) {
        setDrawerOpen(false);
        if (menuToggle) menuToggle.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     3. #kenali: Interactive Specimen SVG Scenes & 3-Level Scale Meter
     ------------------------------------------------------------------------ */
  function buildSceneSvg(type) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 220 140');
    svg.setAttribute('width', '220');
    svg.setAttribute('height', '140');

    const el = (tag, attrs) => {
      const node = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      return node;
    };

    if (type === 'verbal') {
      svg.appendChild(el('rect', { x: 20, y: 22, width: 112, height: 48, rx: 12, fill: '#FFFFFF', stroke: '#D5DDD8', 'stroke-width': 1.5 }));
      svg.appendChild(el('line', { x1: 38, y1: 42, x2: 108, y2: 42, stroke: '#2D6A5B', 'stroke-width': 4, 'stroke-linecap': 'round' }));
      svg.appendChild(el('line', { x1: 38, y1: 54, x2: 88, y2: 54, stroke: '#899891', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      svg.appendChild(el('rect', { x: 84, y: 74, width: 116, height: 46, rx: 12, fill: '#F7ECE8', stroke: '#E4C6BA', 'stroke-width': 1.5 }));
      svg.appendChild(el('line', { x1: 102, y1: 93, x2: 176, y2: 93, stroke: '#A8543B', 'stroke-width': 4, 'stroke-linecap': 'round' }));
      svg.appendChild(el('line', { x1: 102, y1: 105, x2: 150, y2: 105, stroke: '#A8543B', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: '0.55' }));
    } else if (type === 'sosial') {
      svg.appendChild(el('circle', { cx: 64, cy: 58, r: 18, fill: '#DDE8E3' }));
      svg.appendChild(el('circle', { cx: 92, cy: 52, r: 18, fill: '#2D6A5B', opacity: '0.85' }));
      svg.appendChild(el('circle', { cx: 118, cy: 62, r: 18, fill: '#DDE8E3' }));
      svg.appendChild(el('line', { x1: 146, y1: 32, x2: 146, y2: 110, stroke: '#C5CEC9', 'stroke-width': 2, 'stroke-dasharray': '5 5' }));
      svg.appendChild(el('circle', { cx: 178, cy: 76, r: 16, fill: '#F7ECE8', stroke: '#A8543B', 'stroke-width': 2 }));
    } else if (type === 'fisik') {
      svg.appendChild(el('rect', { x: 42, y: 34, width: 64, height: 74, rx: 10, fill: '#FFFFFF', stroke: '#D5DDD8', 'stroke-width': 1.5 }));
      svg.appendChild(el('path', { d: 'M58 34 V26 C58 21 90 21 90 26 V34', fill: 'none', stroke: '#2D6A5B', 'stroke-width': 3 }));
      svg.appendChild(el('path', { d: 'M126 70 H176 M162 56 L176 70 L162 84', fill: 'none', stroke: '#A8543B', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    } else {
      svg.appendChild(el('rect', { x: 64, y: 14, width: 92, height: 112, rx: 14, fill: '#FFFFFF', stroke: '#2D6A5B', 'stroke-width': 2 }));
      svg.appendChild(el('rect', { x: 76, y: 32, width: 68, height: 22, rx: 6, fill: '#F7ECE8' }));
      svg.appendChild(el('rect', { x: 76, y: 62, width: 54, height: 18, rx: 6, fill: '#E6EFE9' }));
      svg.appendChild(el('rect', { x: 76, y: 88, width: 68, height: 22, rx: 6, fill: '#F7ECE8' }));
    }
    return svg;
  }

  const specimenData = {
    verbal: {
      title: 'Verbal & Julukan',
      summary: 'Ucapan yang menyerang fisik, keluarga, atau cara bicara teman secara berulang.',
      levels: {
        sehat: 'Sehat: Saling bercanda tanpa menyasar fisik/keluarga, dan langsung berhenti saat teman terlihat tidak nyaman.',
        waspada: 'Mulai mengganggu: Melempar julukan sekali-dua kali sampai membuat teman terdiam, meski pelakunya mengaku iseng.',
        bully: 'Perundungan: Julukan tetap diteriakkan di depan kelas walau temanmu sudah diam, menunduk, atau meminta berhenti.'
      }
    },
    sosial: {
      title: 'Sosial & Pengucilan',
      summary: 'Mengajak orang lain menjauhi, mendiamkan, atau menyebarkan gosip tentang satu siswa.',
      levels: {
        sehat: 'Sehat: Memilih kelompok tugas yang berbeda secara wajar sambil tetap saling menyapa dengan ramah.',
        waspada: 'Mulai mengganggu: Berbisik-bisik sambil melirik saat satu teman mendekat ke meja kantin.',
        bully: 'Perundungan: Sengaja menghasut satu kelas agar tidak ada yang mau duduk atau sekelompok dengan satu orang.'
      }
    },
    fisik: {
      title: 'Fisik & Barang',
      summary: 'Menyentuh tubuh dengan kasar, menghalangi jalan, atau menyembunyikan barang milik teman.',
      levels: {
        sehat: 'Sehat: Permainan fisik yang disepakati bersama saat olahraga dan langsung berhenti jika ada yang minta stop.',
        waspada: 'Mulai mengganggu: Menyembunyikan kotak pensil teman untuk bercanda namun enggan mengembalikan saat ia panik.',
        bully: 'Perundungan: Menjegal di lorong, merusak buku, atau memaksa minta uang jajan dengan ancaman.'
      }
    },
    siber: {
      title: 'Siber & Grup Chat',
      summary: 'Membuat stiker foto tanpa izin, komentar kejam, atau menyebar rumor lewat media sosial.',
      levels: {
        sehat: 'Sehat: Mengirim foto kegiatan kelas yang sudah disetujui semua teman yang ada di foto tersebut.',
        waspada: 'Mulai mengganggu: Mengirim foto candid lucu seseorang ke grup tanpa izin, lalu menertawakannya.',
        bully: 'Perundungan: Mengedit foto teman menjadi stiker aib, menyerbu kolom komentarnya, dan terus menyebarkannya.'
      }
    }
  };

  let currentSpecimen = 'verbal';
  let currentScaleLevel = 'bully';

  const specimenTabs = document.querySelectorAll('.specimen-tab');
  const specimenPanel = document.getElementById('specimenPanel');
  const specimenScene = document.getElementById('specimenScene');
  const specimenTitle = document.getElementById('specimenTitle');
  const specimenSummary = document.getElementById('specimenSummary');
  const scaleBtns = document.querySelectorAll('.scale-btn');
  const scaleFill = document.getElementById('scaleFill');
  const scaleExample = document.getElementById('scaleExample');

  function updateScaleUI() {
    const data = specimenData[currentSpecimen];
    if (!data) return;

    scaleBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-level') === currentScaleLevel));
    });

    if (scaleFill) {
      if (currentScaleLevel === 'sehat') {
        scaleFill.style.width = '33%';
        scaleFill.style.backgroundColor = '#2d6a5b';
      } else if (currentScaleLevel === 'waspada') {
        scaleFill.style.width = '66%';
        scaleFill.style.backgroundColor = '#749c8e';
      } else {
        scaleFill.style.width = '100%';
        scaleFill.style.backgroundColor = '#a8543b';
      }
    }

    if (scaleExample) {
      scaleExample.textContent = data.levels[currentScaleLevel];
    }
  }

  function selectSpecimen(key) {
    const data = specimenData[key];
    if (!data) return;
    currentSpecimen = key;

    specimenTabs.forEach((tab) => {
      const active = tab.getAttribute('data-specimen') === key;
      tab.setAttribute('aria-selected', String(active));
      if (active && specimenPanel) specimenPanel.setAttribute('aria-labelledby', tab.id);
    });

    if (specimenScene) {
      specimenScene.replaceChildren(buildSceneSvg(key));
    }
    if (specimenTitle) specimenTitle.textContent = data.title;
    if (specimenSummary) specimenSummary.textContent = data.summary;
    updateScaleUI();
  }

  specimenTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectSpecimen(tab.getAttribute('data-specimen')));
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % specimenTabs.length;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + specimenTabs.length) % specimenTabs.length;
      if (next >= 0) {
        e.preventDefault();
        specimenTabs[next].focus();
        selectSpecimen(specimenTabs[next].getAttribute('data-specimen'));
      }
    });
  });

  scaleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentScaleLevel = btn.getAttribute('data-level');
      updateScaleUI();
    });
  });

  selectSpecimen('verbal');

  /* ------------------------------------------------------------------------
     4. #mitos: Interactive 1-Card Quiz Deck (Fakta atau Mitos)
     ------------------------------------------------------------------------ */
  const quizItems = [
    {
      category: 'Di Sekolah',
      statement: '"Cuma bercanda biar akrab, kalau marah berarti terlalu sensitif."',
      correct: 'mitos',
      explanation: 'Ini mitos. Candaan sehat berhenti ketika temanmu merasa tidak nyaman. Jika hanya pelaku dan penonton yang tertawa, itu bukan keakraban.'
    },
    {
      category: 'Di Media Sosial',
      statement: '"Stiker WhatsApp dari foto teman yang tertidur tetap berisiko menyebar ke luar kelas."',
      correct: 'fakta',
      explanation: 'Ini fakta. Begitu masuk grup chat, foto mudah diteruskan tanpa persetujuan dan meninggalkan jejak digital jangka panjang.'
    },
    {
      category: 'Peran Saksi',
      statement: '"Diam menonton tanpa ikut mengejek berarti aku sama sekali tidak berpengaruh."',
      correct: 'mitos',
      explanation: 'Ini mitos. Kerumunan yang diam atau tersenyum sering dibaca pelaku sebagai dukungan. Satu teman yang mengalihkan topik sudah mengubah situasi.'
    },
    {
      category: 'Dampak Psikologis',
      statement: '"Perundungan lewat akun anonim tetap bisa mengganggu tidur dan fokus belajar di sekolah."',
      correct: 'fakta',
      explanation: 'Ini fakta. Notifikasi pesan jahat bisa mengikuti korban sampai kamar tidur selama 24 jam penuh.'
    },
    {
      category: 'Pelaporan',
      statement: '"Menyimpan bukti tangkapan layar membantu guru BK bertindak lebih cepat dan aman."',
      correct: 'fakta',
      explanation: 'Ini fakta. Bukti tanggal, lokasi, dan cuplikan pesan membuat penanganan sekolah jauh lebih objektif tanpa mengandalkan gosip.'
    }
  ];

  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;

  const quizScoreEl = document.getElementById('quizScore');
  const quizProgressFill = document.getElementById('quizProgressFill');
  const quizQuestionView = document.getElementById('quizQuestionView');
  const quizSummaryView = document.getElementById('quizSummaryView');
  const quizMeta = document.getElementById('quizMeta');
  const quizStatement = document.getElementById('quizStatement');
  const btnChooseMitos = document.getElementById('btnChooseMitos');
  const btnChooseFakta = document.getElementById('btnChooseFakta');
  const quizFeedback = document.getElementById('quizFeedback');
  const quizFeedbackTitle = document.getElementById('quizFeedbackTitle');
  const quizFeedbackText = document.getElementById('quizFeedbackText');
  const quizNextBtn = document.getElementById('quizNextBtn');
  const quizSummaryTitle = document.getElementById('quizSummaryTitle');
  const quizSummaryBody = document.getElementById('quizSummaryBody');
  const quizRestartBtn = document.getElementById('quizRestartBtn');

  function renderQuizCard() {
    const item = quizItems[quizIndex];
    if (!item) return;
    quizAnswered = false;

    if (quizQuestionView) quizQuestionView.hidden = false;
    if (quizSummaryView) quizSummaryView.hidden = true;
    if (quizFeedback) quizFeedback.hidden = true;

    if (quizMeta) quizMeta.textContent = `Kartu ${quizIndex + 1} dari ${quizItems.length} · ${item.category}`;
    if (quizStatement) quizStatement.textContent = item.statement;
    if (quizProgressFill) quizProgressFill.style.width = `${((quizIndex + 1) / quizItems.length) * 100}%`;
    if (quizScoreEl) quizScoreEl.textContent = `Benar: ${quizScore} dari ${quizItems.length}`;

    [btnChooseMitos, btnChooseFakta].forEach((btn) => {
      if (!btn) return;
      btn.disabled = false;
      btn.classList.remove('is-correct', 'is-wrong');
    });
  }

  function handleQuizAnswer(choice) {
    if (quizAnswered) return;
    quizAnswered = true;
    const item = quizItems[quizIndex];
    const isCorrect = choice === item.correct;
    if (isCorrect) quizScore += 1;

    if (quizScoreEl) quizScoreEl.textContent = `Benar: ${quizScore} dari ${quizItems.length}`;

    const chosenBtn = choice === 'mitos' ? btnChooseMitos : btnChooseFakta;
    const otherBtn = choice === 'mitos' ? btnChooseFakta : btnChooseMitos;
    if (chosenBtn) chosenBtn.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    if (btnChooseMitos) btnChooseMitos.disabled = true;
    if (btnChooseFakta) btnChooseFakta.disabled = true;
    if (!isCorrect && otherBtn) otherBtn.classList.add('is-correct');

    if (quizFeedbackTitle) quizFeedbackTitle.textContent = isCorrect ? 'Tepat sekali' : 'Belum tepat';
    if (quizFeedbackText) quizFeedbackText.textContent = item.explanation;
    if (quizNextBtn) {
      quizNextBtn.textContent = quizIndex === quizItems.length - 1 ? 'Lihat Hasil Kuis' : 'Kartu Berikutnya';
    }
    if (quizFeedback) quizFeedback.hidden = false;
  }

  if (btnChooseMitos) btnChooseMitos.addEventListener('click', () => handleQuizAnswer('mitos'));
  if (btnChooseFakta) btnChooseFakta.addEventListener('click', () => handleQuizAnswer('fakta'));

  if (quizNextBtn) {
    quizNextBtn.addEventListener('click', () => {
      if (quizIndex < quizItems.length - 1) {
        quizIndex += 1;
        renderQuizCard();
      } else {
        if (quizQuestionView) quizQuestionView.hidden = true;
        if (quizSummaryView) quizSummaryView.hidden = false;
        if (quizSummaryTitle) quizSummaryTitle.textContent = `Kamu menjawab benar ${quizScore} dari ${quizItems.length} kartu`;
        if (quizSummaryBody) {
          quizSummaryBody.textContent =
            quizScore >= 4
              ? 'Pemahamanmu sudah sangat baik untuk mengenali pemakluman yang sering muncul di sekolah maupun media sosial.'
              : 'Tidak masalah, kuis ini memang dibuat untuk melatih kepekaan. Kamu bisa mengulanginya kapan saja.';
        }
      }
    });
  }

  if (quizRestartBtn) {
    quizRestartBtn.addEventListener('click', () => {
      quizIndex = 0;
      quizScore = 0;
      renderQuizCard();
    });
  }

  renderQuizCard();

  /* ------------------------------------------------------------------------
     5. #simulator: Interactive Chat/Scene Mockup + 5D Copyable Scripts
     ------------------------------------------------------------------------ */
  const scenarios = [
    {
      label: 'Grup WhatsApp Kelas',
      bubbles: [
        { author: 'Anggota Grup A', text: '[Mengirim foto candid teman sedang tertidur] "Wkwk muka apaan tuh"', alert: true },
        { author: 'Anggota Grup B', text: '"Bikin stiker dong buruan!"', alert: true }
      ],
      choices: [
        {
          label: 'Ikut kirim emoji tawa biar tidak dianggap kaku',
          replyPreview: 'Kamu: "Wkwkwk"',
          title: 'Hati-hati: Tawa ikut memperkuat ejekan',
          body: 'Balasan tawa membuat korban melihat seakan seluruh kelas menyetujui candaan yang menyakitinya.',
          method: 'distract'
        },
        {
          label: 'Alihkan obrolan ke jadwal tugas, lalu chat pribadi korban',
          replyPreview: 'Kamu: "Eh tugas kelompok halaman 12 dikumpulin besok ya?"',
          title: 'Tepat: Distract (Alihkan) + Delay (Dampingi)',
          body: 'Topik baru memutus rentetan ejekan tanpa memancing keributan, dan chat pribadi membuat temanmu tidak merasa sendirian.',
          method: 'distract'
        },
        {
          label: 'Simpan tangkapan layar dan kabari admin grup atau wali kelas jika berlanjut',
          replyPreview: 'Kamu: [Menyimpan screenshot & menghubungi admin grup]',
          title: 'Kuat: Document (Simpan Bukti) + Delegate (Libatkan)',
          body: 'Jika foto tidak kunjung dihapus, bukti tangkapan layar membantu admin dan wali kelas bertindak cepat.',
          method: 'document'
        }
      ]
    },
    {
      label: 'Kantin Sekolah',
      bubbles: [
        { author: 'Situasi di Kantin', text: 'Tiga siswa menumpahkan minuman adik kelas sambil menertawakan sepatunya.', alert: true },
        { author: 'Adik Kelas', text: '(Terlihat terdiam, menunduk, dan kesulitan mengambil tasnya.)', alert: false }
      ],
      choices: [
        {
          label: 'Berteriak memaki ketiga siswa itu sendirian',
          replyPreview: 'Kamu: [Berdebat keras sendirian di tengah kantin]',
          title: 'Berisiko tinggi: Memicu perkelahian',
          body: 'Konfrontasi emosional saat kalah jumlah bisa membahayakan keselamatanmu sendiri.',
          method: 'direct'
        },
        {
          label: 'Hampiri adik kelas, ajak pergi dengan alasan memanggilnya ke kelas atau guru piket',
          replyPreview: 'Kamu: "Eh ayo dipanggil Ibu wali kelas sebentar, bawa tasmu ya."',
          title: 'Cerdas: Distract (Alihkan) yang aman',
          body: 'Kamu memberi jalan keluar langsung agar adik kelas menjauh dari kerumunan tanpa bentrokan.',
          method: 'distract'
        },
        {
          label: 'Rekam diam-diam untuk diunggah ke media sosial',
          replyPreview: 'Kamu: [Merekam untuk diposting]',
          title: 'Kurang tepat: Mempermalukan korban dua kali',
          body: 'Bukti rekaman hanya boleh diserahkan secara tertutup ke guru BK, bukan dijadikan tontonan publik.',
          method: 'document'
        }
      ]
    },
    {
      label: 'Kolom Komentar Media Sosial',
      bubbles: [
        { author: 'Komentar Publik', text: '"Karya bagus sih, tapi badannya kurang pas tuh buat tampil wkwk"', alert: true },
        { author: 'Akun Lain', text: '@temankelas lihat nih komennya', alert: true }
      ],
      choices: [
        {
          label: 'Tulis komentar dukungan singkat & laporkan komentar body-shaming',
          replyPreview: 'Kamu: "Presentasinya jelas banget kok, keren! Yuk fokus ke karyanya."',
          title: 'Efektif: Direct (Tegur Tenang) + Dukungan Nyata',
          body: 'Komentar positif memutus kesan bahwa semua orang setuju mengejek, sambil membatasi penyebaran komentar toksik.',
          method: 'direct'
        },
        {
          label: 'Biarkan saja karena itu akun media sosial pribadinya',
          replyPreview: 'Kamu: [Melewati unggahan tanpa tindakan]',
          title: 'Terlewat: Korban tetap membaca komentar jahat sendirian',
          body: 'Mengirim pesan dukungan singkat secara pribadi (Delay) sudah sangat membantu meredakan rasa terasingnya.',
          method: 'delay'
        },
        {
          label: 'Ajak temanmu menyimpan bukti dan cerita ke guru BK bila pelakunya satu sekolah',
          replyPreview: 'Kamu: [Chat pribadi temanmu untuk bantu dokumentasi]',
          title: 'Lengkap: Document + Delay + Delegate',
          body: 'Mengamankan bukti digital sekaligus melibatkan pihak sekolah bila pelakunya berada di lingkungan sekolah yang sama.',
          method: 'delegate'
        }
      ]
    }
  ];

  const fiveDData = {
    distract: {
      desc: 'Pecah perhatian pelaku tanpa memicu perdebatan langsung.',
      quote: '"Eh, tugas kelompok yang halaman 12 jadi dikumpulin jam berapa ya?"'
    },
    delegate: {
      desc: 'Libatkan admin grup, wali kelas, atau guru BK agar tidak menghadapi sendirian.',
      quote: '"Bu/Pak, di grup kelas ada foto teman yang disebar tanpa izin dan dia tidak nyaman."'
    },
    document: {
      desc: 'Catat jam, lokasi, atau simpan tangkapan layar secara tertutup sebagai bukti.',
      quote: '[Simpan tangkapan layar lengkap dengan tanggal & nama akun, jangan disebar ulang]'
    },
    delay: {
      desc: 'Temani atau chat korban setelah situasi mereda agar ia tahu tidak sendirian.',
      quote: '"Tadi aku lihat kejadiannya. Kamu tidak salah kok, mau aku temani ke ruang BK?"'
    },
    direct: {
      desc: 'Sampaikan batas dengan tenang dan singkat hanya jika situasi aman.',
      quote: '"Sudah ya, candaan soal fisik tidak lucu. Kita bahas hal lain saja."'
    }
  };

  let currentSimIdx = 0;

  const simCounter = document.getElementById('simCounter');
  const simVisualMock = document.getElementById('simVisualMock');
  const simChoices = document.getElementById('simChoices');
  const simFeedback = document.getElementById('simFeedback');
  const simFeedbackTitle = document.getElementById('simFeedbackTitle');
  const simFeedbackBody = document.getElementById('simFeedbackBody');
  const simNextBtn = document.getElementById('simNextBtn');
  const simResetBtn = document.getElementById('simResetBtn');
  const simJumpBtns = document.querySelectorAll('.sim-jump-btn');

  const fiveDBtns = document.querySelectorAll('.five-d-btn');
  const fiveDDesc = document.getElementById('fiveDDesc');
  const fiveDQuote = document.getElementById('fiveDQuote');
  const copyFiveDBtn = document.getElementById('copyFiveDBtn');
  const copyFiveDStatus = document.getElementById('copyFiveDStatus');

  function selectFiveD(key) {
    const info = fiveDData[key];
    if (!info) return;
    fiveDBtns.forEach((btn) => {
      const match = btn.getAttribute('data-5d') === key;
      btn.setAttribute('aria-expanded', String(match));
      btn.classList.toggle('is-active', match);
      const icon = btn.querySelector('span[aria-hidden="true"]');
      if (icon) icon.textContent = match ? '-' : '+';
    });
    if (fiveDDesc) fiveDDesc.textContent = info.desc;
    if (fiveDQuote) fiveDQuote.textContent = info.quote;
    if (copyFiveDStatus) copyFiveDStatus.textContent = '';
  }

  fiveDBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectFiveD(btn.getAttribute('data-5d')));
  });

  async function copyTextSafe(text, statusEl) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      if (statusEl) statusEl.textContent = 'Tersalin.';
    } catch {
      if (statusEl) statusEl.textContent = 'Salin manual teks di atas.';
    }
  }

  if (copyFiveDBtn && fiveDQuote) {
    copyFiveDBtn.addEventListener('click', () => {
      copyTextSafe(fiveDQuote.textContent.trim(), copyFiveDStatus);
    });
  }

  function renderBubbles(bubbles, extraReply = '') {
    if (!simVisualMock) return;
    simVisualMock.replaceChildren();

    bubbles.forEach((b) => {
      const div = document.createElement('div');
      div.className = `chat-bubble${b.alert ? ' is-alert' : ''}`;
      const author = document.createElement('span');
      author.className = 'chat-bubble-author';
      author.textContent = b.author;
      const body = document.createElement('span');
      body.textContent = b.text;
      div.append(author, body);
      simVisualMock.appendChild(div);
    });

    if (extraReply) {
      const replyDiv = document.createElement('div');
      replyDiv.className = 'chat-bubble is-you';
      const author = document.createElement('span');
      author.className = 'chat-bubble-author';
      author.textContent = 'Respons Pilihanmu';
      const body = document.createElement('span');
      body.textContent = extraReply;
      replyDiv.append(author, body);
      simVisualMock.appendChild(replyDiv);
    }
  }

  function renderScenario(idx) {
    currentSimIdx = idx;
    const sc = scenarios[idx];
    if (!sc) return;

    if (simCounter) simCounter.textContent = `Skenario ${idx + 1} dari ${scenarios.length} · ${sc.label}`;
    if (simFeedback) simFeedback.hidden = true;
    renderBubbles(sc.bubbles);

    simJumpBtns.forEach((btn, i) => {
      if (i === idx) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
    });

    if (simChoices) {
      simChoices.replaceChildren();
      sc.choices.forEach((choice) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sim-choice-btn';
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = choice.label;

        btn.addEventListener('click', () => {
          simChoices.querySelectorAll('.sim-choice-btn').forEach((b) => {
            b.setAttribute('aria-pressed', String(b === btn));
          });
          renderBubbles(sc.bubbles, choice.replyPreview);
          if (simFeedbackTitle) simFeedbackTitle.textContent = choice.title;
          if (simFeedbackBody) simFeedbackBody.textContent = choice.body;
          if (simFeedback) simFeedback.hidden = false;
          if (simNextBtn) {
            simNextBtn.textContent =
              idx === scenarios.length - 1 ? 'Ulangi dari Skenario 1' : 'Lanjut Skenario Berikutnya';
          }
          if (choice.method) selectFiveD(choice.method);
        });

        simChoices.appendChild(btn);
      });
    }
  }

  simJumpBtns.forEach((btn, idx) => btn.addEventListener('click', () => renderScenario(idx)));
  if (simNextBtn) {
    simNextBtn.addEventListener('click', () => renderScenario((currentSimIdx + 1) % scenarios.length));
  }
  if (simResetBtn) {
    simResetBtn.addEventListener('click', () => renderScenario(currentSimIdx));
  }

  selectFiveD('distract');
  renderScenario(0);

  /* ------------------------------------------------------------------------
     6. #cek: 3-Switch Interactive Situation Checker
     ------------------------------------------------------------------------ */
  const swIntent = document.getElementById('swIntent');
  const swRepeat = document.getElementById('swRepeat');
  const swPower = document.getElementById('swPower');

  const cekBadge = document.getElementById('cekBadge');
  const cekTitle = document.getElementById('cekTitle');
  const cekDesc = document.getElementById('cekDesc');
  const cekOpenerBox = document.getElementById('cekOpenerBox');
  const cekOpenerText = document.getElementById('cekOpenerText');
  const copyOpenerBtn = document.getElementById('copyOpenerBtn');
  const copyOpenerStatus = document.getElementById('copyOpenerStatus');

  function updateCekResult() {
    const a = swIntent && swIntent.getAttribute('aria-checked') === 'true';
    const b = swRepeat && swRepeat.getAttribute('aria-checked') === 'true';
    const c = swPower && swPower.getAttribute('aria-checked') === 'true';
    const count = Number(a) + Number(b) + Number(c);

    if (copyOpenerStatus) copyOpenerStatus.textContent = '';

    if (count === 0) {
      if (cekBadge) {
        cekBadge.textContent = 'Belum ada sakelar aktif';
        cekBadge.classList.remove('is-alert');
      }
      if (cekTitle) cekTitle.textContent = 'Nyalakan sakelar di samping untuk melihat pembacaan situasinya.';
      if (cekDesc) {
        cekDesc.textContent = 'Penilaian singkat ini membantumu membedakan gesekan pertemanan biasa dengan pola perundungan yang perlu dukungan.';
      }
      if (cekOpenerBox) cekOpenerBox.hidden = true;
    } else if (count === 1) {
      if (cekBadge) {
        cekBadge.textContent = 'Tanda Awal Perlu Batas';
        cekBadge.classList.remove('is-alert');
      }
      if (cekTitle) cekTitle.textContent = 'Situasi ini sudah mulai terasa tidak nyaman.';
      if (cekDesc) {
        cekDesc.textContent = 'Walau baru satu tanda muncul, kamu tetap berhak menyampaikan batas dengan tenang dan menyimpan bukti jika mulai terulang.';
      }
      if (cekOpenerText) {
        cekOpenerText.textContent = '"Aku kurang nyaman kalau bercandanya seperti tadi. Tolong berhenti ya."';
      }
      if (cekOpenerBox) cekOpenerBox.hidden = false;
    } else {
      if (cekBadge) {
        cekBadge.textContent = 'Pola Perundungan Terdeteksi';
        cekBadge.classList.add('is-alert');
      }
      if (cekTitle) cekTitle.textContent = 'Ini bukan salahmu, dan kamu tidak perlu menanggungnya sendirian.';
      if (cekDesc) {
        cekDesc.textContent = 'Kombinasi niat menyakiti, pengulangan, atau rasa terpojok menandakan kamu perlu melibatkan guru BK, wali kelas, atau orang tua.';
      }
      if (cekOpenerText) {
        cekOpenerText.textContent = '"Bu/Pak, ada kejadian yang terus berulang dan membuat saya tidak aman di sekolah. Boleh saya cerita sebentar secara pribadi?"';
      }
      if (cekOpenerBox) cekOpenerBox.hidden = false;
    }
  }

  [swIntent, swRepeat, swPower].forEach((sw) => {
    if (!sw) return;
    sw.addEventListener('click', () => {
      const next = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(next));
      sw.textContent = next ? 'Ya' : 'Tidak';
      updateCekResult();
    });
  });

  if (copyOpenerBtn && cekOpenerText) {
    copyOpenerBtn.addEventListener('click', () => {
      copyTextSafe(cekOpenerText.textContent.trim(), copyOpenerStatus);
    });
  }

  updateCekResult();

  /* ------------------------------------------------------------------------
     7. #tanya: FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('aria-controls');
      const answer = targetId ? document.getElementById(targetId) : null;
      const icon = trigger.querySelector('.faq-icon');
      const nextExpanded = trigger.getAttribute('aria-expanded') !== 'true';

      trigger.setAttribute('aria-expanded', String(nextExpanded));
      if (answer) answer.hidden = !nextExpanded;
      if (icon) icon.textContent = nextExpanded ? '-' : '+';
    });
  });
})();
