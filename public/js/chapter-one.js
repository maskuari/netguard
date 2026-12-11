(() => {
    'use strict';

    const scene = document.querySelector('.chapter-one-scene');
    if (!scene) return;
    const navbar = window.NetGuardChapterNavbar;

    const stageInfo = {
        story: { mission: 0, label: 'MISI 01 / 05', title: 'Jaringan sekolah menunggu bantuanmu', subtitle: 'Dengarkan tugas dari Pak Amat sebelum masuk ke lab.', teacher: 'Sekolah kita membutuhkan jaringan yang rapi. Hari ini kamu jadi Junior Network Engineer!', pose: 'menugaskan', section: 'Pengantar jaringan sekolah', guide: ['Dengarkan cerita sekolah.', 'Kenali masalah jaringan di lab.', 'Terima tugas dari Pak Amat.'] },
        devices: { mission: 0, label: 'MISI 01 / 05', title: 'Kenali perangkat dan alat', subtitle: 'Ketuk setiap alat, lalu pahami fungsi dan kegunaannya.', teacher: 'Nama alat dan fungsinya harus kamu pahami sebelum merakit jaringan. Klik satu per satu, ya!', pose: 'ngasih_arahan', section: 'Mengenal perangkat dan alat jaringan', guide: ['Ketuk kartu alat untuk melihat detailnya.', 'Baca fungsi dan kegunaan alat.', 'Kenali ketujuh alat sampai semua bertanda centang.'] },
        topologyLesson: { mission: 0, label: 'MATERI 01 / 05', title: 'Topologi yang digunakan', subtitle: 'Kenali jalur Internet, hEX, dan PC sebelum merakit kabel.', teacher: 'Router hAP ada di tengah. Internet masuk ke ether1, hEX ke ether2, dan PC konfigurasi ke ether3. Ingat jalur ini untuk praktik nanti.', pose: 'ngasih_arahan', section: 'Topologi dan fungsi port router', guide: ['Baca materi “Pahami tiga jalur jaringan” di sebelah kiri sampai selesai.', 'Amati diagram, lalu cocokkan setiap port hAP dengan perangkat tujuan dan fungsinya. Pahami juga arti trunk.', 'Setelah memahami materinya, klik Lanjut ke kabel straight di bawah.'] },
        lesson: { mission: 1, label: 'MATERI 02 / 05', title: 'Pahami kabel straight dan T568B', subtitle: 'Pelajari konsep dan urutan warna sebelum mulai merakit.', teacher: 'Kabel straight memakai susunan pin yang sama pada kedua ujung. Pelajari urutan T568B sebelum menyiapkan kabel.', pose: 'ngasih_arahan', section: 'Kabel straight dan urutan warna T568B', guide: ['Pahami arti kabel straight.', 'Hafalkan urutan warna T568B.', 'Gunakan susunan yang sama di kedua ujung.'] },
        prep: { mission: 1, label: 'MISI 02 / 05', title: 'Mulai merakit kabel straight', subtitle: 'Siapkan kabel sebelum menyusun delapan inti.', teacher: 'Pertama potong kabel, kupas jaket memakai bilah pada tang crimping, lalu luruskan delapan inti. Jangan sampai inti rusak.', pose: 'memberitahu', section: 'Persiapan merakit kabel straight', guide: ['Potong kabel sesuai kebutuhan.', 'Kupas jaket dengan bilah tang crimping.', 'Urai dan luruskan inti tanpa mengurutkannya.'] },
        wiring: { mission: 1, label: 'MISI 02 / 05', title: 'Susun delapan warna T568B', subtitle: 'Urutan warna Ujung A dan Ujung B harus sama.', teacher: 'Susun delapan inti dari pin 1 sampai 8. Pada kabel straight, kedua ujung memakai urutan T568B yang sama.', pose: 'ngasih_arahan', section: 'Menyusun warna kabel T568B', guide: ['Susun sendiri delapan warna dari pin 1 sampai 8.', 'Ketuk satu warna untuk mengisi pin kosong berikutnya, atau seret ke pin tujuan.', 'Salah? Ketuk pin yang terisi untuk melepas, atau tekan Batalkan terakhir.', 'Tekan Periksa urutan. Susunan yang benar digunakan pada kedua ujung kabel.'] },
        terminate: { mission: 1, label: 'MISI 02 / 05', title: 'Pasang RJ45 dan crimp kedua ujung', subtitle: 'Potong rata, masukkan semua inti, lalu tekan tang crimping.', teacher: 'Ratakan inti memakai bilah bagian dalam tang. Masukkan inti dan jaket kabel ke RJ45. Setelah itu, masukkan konektor ke lubang 8P di kepala tang lalu tekan kedua gagangnya.', pose: 'memberitahu', section: 'Memasang RJ45 dan crimping', guide: ['Ratakan delapan inti dengan pemotong pada tang. Pertahankan urutan T568B dari pin 1–8: putih-oranye, oranye, putih-hijau, biru, putih-biru, hijau, putih-cokelat, cokelat.', 'Masukkan inti ke jalur RJ45 seperti pada gambar. Pastikan tiap inti masuk ke jalurnya sendiri, tidak bersilang, dan mencapai ujung konektor.', 'Dorong jaket luar kabel ikut masuk ke RJ45 agar terjepit pengunci. Periksa kembali urutan warna sebelum crimping.', 'Masukkan RJ45 penuh ke lubang 8P pada tang, lalu tekan gagang sampai pin menjepit inti. Cara pemasangan pada Ujung A dan Ujung B sama, dengan urutan T568B yang tetap sama.', 'Setelah kedua ujung selesai, uji dengan LAN tester. Lampu MAIN dan REMOTE harus menyala berurutan 1–8 dengan urutan yang sama.'] },
        tester: { mission: 1, label: 'MISI 02 / 05', title: 'Uji hasil dengan LAN tester', subtitle: 'MAIN dan REMOTE harus menyala 1–8 dengan urutan sama.', teacher: 'Jangan gunakan kabel sebelum lulus uji. Jika ada lampu mati, periksa atau crimp ulang konektornya.', pose: 'ngasih_arahan', section: 'Menguji kabel dengan LAN tester', guide: ['Hubungkan kedua ujung ke tester.', 'Nyalakan tester.', 'Bandingkan urutan lampu 1–8.'] },
        topology: { mission: 2, label: 'MISI 03 / 05', title: 'Pasang topologi awal sekolah', subtitle: 'Tentukan jalur internet, hEX, dan PC pada port hAP.', teacher: 'Modul menetapkan Internet di port 1, hEX di port 2 sebagai jalur trunk, dan PC konfigurasi di port 3.', pose: 'ngasih_arahan', section: 'Menghubungkan perangkat ke port router', guide: ['Misi: sambungkan tiga jalur ke port hAP yang tepat.', 'Seret kabel Internet / ISP ke ether1, Port 1 hEX ke ether2, dan PC konfigurasi ke ether3.', 'Bisa juga klik nama kabel, lalu klik port tujuannya. Klik port yang terisi untuk melepas kabel jika salah.', 'Setelah ketiganya terpasang, klik Periksa sambungan.'] },
        pcLan: { mission: 2, label: 'MISI 03 / 05', title: 'Sambungkan kabel ke port LAN komputer', subtitle: 'Pasang ujung kabel dari ether3 router ke soket LAN PC.', teacher: 'Satu ujung kabel sudah terpasang di ether3 router. Pasang ujung satunya ke port LAN komputer sebelum komputer dinyalakan.', pose: 'memberitahu', section: 'Menyambungkan kabel ke port LAN PC', guide: ['Pilih konektor RJ45 dari ether3 router.', 'Seret ke port LAN komputer, atau klik konektor lalu klik port LAN.'] },
        pc: { mission: 3, label: 'MISI 04 / 05', title: 'Masuk ke PC lab', subtitle: 'Nyalakan komputer, tunggu desktop, lalu buka WinBox.', teacher: 'Koneksi fisik sudah siap. Sekarang nyalakan PC dan buka WinBox seperti saat praktik di lab.', pose: 'bicara_santai', section: 'Menyalakan PC dan membuka WinBox', guide: ['Misi: buka WinBox melalui PC lab.', 'Tekan tombol power di bawah langkah-langkah. Tunggu sampai desktop muncul.', 'Klik ikon WinBox pada layar PC untuk mulai mencari router.'] },
        winbox: { mission: 3, label: 'MISI 04 / 05', title: 'Temukan router di WinBox', subtitle: 'Refresh Neighbors, pilih MAC Address, lalu Connect.', teacher: 'Pilih MAC Address router yang muncul. Pada perangkat latihan ini login admin dan password kosong, sesuai modul.', pose: 'ngasih_arahan', section: 'Menghubungkan WinBox ke router', guide: ['Misi: temukan router hAP dan masuk ke WinBox.', 'Klik Refresh pada tab Neighbors, lalu tunggu router muncul.', 'Klik satu kali baris MAC Address router. Alamatnya akan terisi pada kotak koneksi.', 'Pastikan User berisi admin dan Password kosong untuk latihan ini, lalu klik Connect.'] },
        config: { mission: 4, label: 'MISI 05 / 05', title: 'Atur Identity dan Interfaces', subtitle: 'Nama router dan tiga interface harus sesuai perannya.', teacher: 'Ubah identity menjadi Router. Lalu beri nama ether1-internet, ether2-vlan, dan ether3-local.', pose: 'ngasih_arahan', section: 'Menamai router dan interface', guide: ['Misi: beri nama router dan tiga port sesuai fungsinya.', 'Di menu kiri klik System, lalu Identity. Isi Name dengan Router dan klik OK.', 'Klik Interfaces, lalu klik dua kali baris ether1 (layar sentuh: ketuk sekali). Isi Name dengan ether1-internet dan klik OK.', 'Ulangi untuk ether2 menjadi ether2-vlan dan ether3 menjadi ether3-local.', 'Pastikan empat tugas bertanda selesai, lalu lanjut ke evaluasi.'] },
        quiz: { mission: 4, label: 'MISI 05 / 05', title: 'Evaluasi Chapter 1', subtitle: 'Tunjukkan bahwa kamu memahami hasil konfigurasi.', teacher: 'Pahami alasan setiap langkah. Jawab lima soal, lalu sistem akan menyimpan progres chaptermu.', pose: 'mikir', section: 'Evaluasi pemahaman', guide: ['Jawab lima soal pemahaman.', 'Periksa kembali jika ada yang keliru.', 'Selesaikan chapter untuk menyimpan progres.'] },
        finish: { mission: 5, label: 'CHAPTER SELESAI', title: 'Misi pertama berhasil!', subtitle: 'Jaringan fisik dan konfigurasi awal sudah siap.', teacher: 'Kerja bagus! Kabel, port, WinBox, identity, dan interface sudah siap untuk misi berikutnya.', pose: 'mantap', section: 'Ringkasan hasil praktik', guide: ['Kabel straight lulus LAN tester.', 'Topologi awal sesuai modul.', 'Router siap dikonfigurasi lebih lanjut.'] },
    };

    const openingDialogue = [
        { speaker: 'teacher', text: 'Sekolah ingin membangun jaringan untuk lab TKJ. Komputernya sudah siap, tetapi belum saling terhubung. Bapak perlu bantuanmu.' },
        { speaker: 'student', text: 'Siap, Pak Amat. Saya mulai dari mana?' },
        { speaker: 'teacher', text: 'Sebelum merakit jaringan, kita kenali dulu alat dan perangkatnya: router MikroTik, PC, kabel UTP, konektor RJ45, tang crimping, dan LAN tester.' },
        { speaker: 'student', text: 'Baik, Pak. Saya akan pelajari alatnya dulu sebelum mulai menyambungkan perangkat.' },
        { speaker: 'teacher', text: 'Bagus. Setelah semua alat dikenal, kita susun kabel straight T568B, crimp kedua ujungnya, lalu uji dengan LAN tester.' },
        { speaker: 'student', text: 'Siap, Pak Amat. Saya akan periksa setiap langkah dengan teliti.' },
    ];
    const synopsisScenes = [
        { kicker: 'PROLOG · 01', title: 'Pagi yang tidak biasa di lab TKJ', text: 'Pagi itu, ruang praktik sudah ramai. Deretan komputer menyala, tetapi belum satu pun dapat berkomunikasi dengan komputer lain. Murid-murid menunggu sebelum praktik jaringan dimulai.', pose: 'menugaskan' },
        { kicker: 'MASALAH · 02', title: 'Satu lab, banyak komputer, tanpa jaringan', text: 'Pak Amat menjelaskan bahwa sekolah ingin menyiapkan lab agar semua perangkat bisa dipakai belajar bersama. Tanpa sambungan yang benar, latihan MikroTik hari ini tidak akan berjalan.', pose: 'ngasih_arahan' },
        { kicker: 'PERLENGKAPAN · 03', title: 'Perangkatnya sudah siap. Kabelnya belum.', text: 'Router MikroTik hAP dan hEX sudah berada di meja. Ada kabel UTP, konektor RJ45, tang crimping, dan LAN tester. Sekarang kamu perlu mengenali alat-alat itu dan merakit sambungan pertamanya.', pose: 'memberitahu' },
        { kicker: 'TANTANGAN · 04', title: 'Bangun jalur jaringan dari awal', text: 'Mulai dengan kabel straight: susun warna T568B pada kedua ujung, pasang konektor, crimp dengan rapi, lalu pastikan urutan pin 1 sampai 8 lulus di LAN tester. Satu susunan yang keliru bisa memutus seluruh jalur.', pose: 'ngasih_arahan' },
        { kicker: 'MISI · 05', title: 'Jadilah Junior Network Engineer', text: 'Setelah kabel siap, hubungkan Internet ke ether1, hEX ke ether2, dan PC konfigurasi ke ether3. Nyalakan PC, buka WinBox, temukan router, lalu atur Identity serta nama interface sesuai fungsinya. Pak Amat menunggu laporanmu.', pose: 'menugaskan' },
    ];
    const missionDialogue = {
        prep: [
            { speaker: 'teacher', text: 'Sekarang kita rakit kabel straight. Potong dan kupas jaket luar, luruskan inti, lalu susun warna T568B pada kedua ujung.' },
            { speaker: 'student', text: 'Saya akan samakan urutan delapan warna pada Ujung A dan B, lalu periksa dengan LAN tester.' },
        ],
        topology: [
            { speaker: 'teacher', text: 'Kabel sudah lulus uji. Hubungkan Internet ke port 1 hAP, hEX ke port 2, dan PC konfigurasi ke port 3.' },
            { speaker: 'student', text: 'Saya pilih tujuan setiap port sesuai topologi di modul, Pak.' },
        ],
        pc: [
            { speaker: 'teacher', text: 'Sambungan fisik siap. Nyalakan PC lab, tunggu desktop muncul, lalu buka WinBox.' },
            { speaker: 'student', text: 'Siap. Saya tunggu PC selesai boot sebelum mencari router.' },
        ],
        config: [
            { speaker: 'teacher', text: 'Kita sudah masuk WinBox. Klik System lalu Identity, isi Router. Setelah itu buka Interfaces dan ubah nama ether1 sampai ether3.' },
            { speaker: 'student', text: 'Identity Router, ether1-internet, ether2-vlan, dan ether3-local. Saya kerjakan satu per satu.' },
        ],
    };
    const cableBriefingDialogue = [
        { speaker: 'teacher', text: 'Semua alat sudah kamu kenali. Tugas berikutnya adalah membuat kabel straight agar perangkat di lab dapat terhubung. Kita siapkan kabel, susun warna T568B pada kedua ujung, pasang konektor RJ45, crimp, lalu uji dengan LAN tester. Sebelum praktik, pelajari dulu arti kabel straight dan urutan warnanya.' },
        { speaker: 'student', text: 'Baik, Pak Amat. Saya pahami fungsi kabel dan urutan T568B dulu, lalu mulai merakitnya.' },
    ];
    const deviceInfo = {
        hap: 'MikroTik hAP adalah router utama. Di misi ini ia menghubungkan jalur internet, hEX, dan PC konfigurasi.',
        hex: 'MikroTik hEX adalah perangkat Ethernet. Pada skenario modul, ia dipakai di sisi switch/managed Ethernet—bukan hub.',
        pc: 'PC menjalankan WinBox untuk menemukan router lewat Neighbors dan melakukan konfigurasi.',
        cable: 'Kabel UTP mempunyai empat pasang inti berpilin. Keduanya akan dibuat straight dengan T568B.',
        rj45: 'Konektor RJ45 (8P8C) menempatkan delapan inti pada delapan posisi pin.',
        crimper: 'Tang crimping menekan pin RJ45 ke inti kabel dan mengunci jaket kabel.',
        tester: 'LAN tester mengecek kontinuitas dan urutan pin 1–8 pada MAIN dan REMOTE.',
    };
    const colors = [
        { id: 'white-orange', label: 'Putih-Oranye' },
        { id: 'orange', label: 'Oranye' },
        { id: 'white-green', label: 'Putih-Hijau' },
        { id: 'blue', label: 'Biru' },
        { id: 'white-blue', label: 'Putih-Biru' },
        { id: 'green', label: 'Hijau' },
        { id: 'white-brown', label: 'Putih-Cokelat' },
        { id: 'brown', label: 'Cokelat' },
    ];
    const bankOrder = [3, 0, 6, 1, 5, 2, 7, 4];
    const expectedPorts = { 1: 'internet', 2: 'switch', 3: 'pc' };
    const expectedNames = { ether1: 'ether1-internet', ether2: 'ether2-vlan', ether3: 'ether3-local' };


    const stageNodes = [...document.querySelectorAll('[data-stage]')];
    const continueButton = document.querySelector('[data-continue]');
    const feedback = document.querySelector('[data-feedback]');
    const teacherText = document.querySelector('[data-teacher-text]');
    const teacherImage = document.querySelector('[data-teacher-image]');
    const guideList = document.querySelector('[data-guide-list]');
    const progress = document.querySelector('[data-progress]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const quizDialog = document.querySelector('[data-quiz-dialog]');
    const finishDialog = document.querySelector('[data-finish-dialog]');
    const evaluation = window.NetGuardEvaluation;
    let evaluationResult = null;
    let stage = 'story';
    let progressiveGuide = null;
    let pcDesktop = null;
    const wireVerified = [false, false];
    let topologyChecked = false;
    let loginAccepted = false;
    let dialogueLines = [];
    let dialogueIndex = 0;
    let dialogueComplete = null;
    const shownMissionDialogue = new Set();
    let prepStep = 0;
    let wireEnd = 0;
    const wirePlacements = [Array(8).fill(null), Array(8).fill(null)];
    const wireHistory = [[], []];
    let terminateEnd = 0;
    let terminateStep = 0;
    let testerMain = false;
    let testerRemote = false;
    let testerPassed = false;
    let pcPowered = false;
    let pcLanConnected = false;
    let pcLanSelected = false;
    let pcBooting = false;
    let stageRevision = 0;
    let testerInterval = null;
    let configCelebrated = false;
    let neighborsLoaded = false;
    let macSelected = false;
    let identitySaved = false;
    const interfaceSaved = { ether1: false, ether2: false, ether3: false };
    let editingInterface = null;
    const progressStorageKey = 'netguard.chapter-one.v1.' + scene.dataset.userId;
    let savedProgress = null;
    try {
        const storedProgress = JSON.parse(window.localStorage.getItem(progressStorageKey) || 'null');
        if (storedProgress && storedProgress.version === 1 && Object.prototype.hasOwnProperty.call(stageInfo, storedProgress.stage)) {
            savedProgress = storedProgress;
        }
    } catch {
        savedProgress = null;
    }

    const explainedConfiguration = new Set(savedProgress?.explainedConfiguration || []);

    const setFeedback = (message, kind = '') => {
        feedback.textContent = message;
        feedback.dataset.kind = kind;
        if (kind === 'error' || kind === 'success') window.NetGuardAudio?.play(kind === 'error' ? 'error' : 'correct');

        saveProgress();
    };

    const showContinue = (nextStage, label = 'Lanjut →') => {
        continueButton.hidden = false;
        continueButton.disabled = false;
        continueButton.textContent = label;
        continueButton.dataset.next = nextStage;
        saveProgress();
    };

    const hideContinue = () => {
        continueButton.hidden = true;
        continueButton.dataset.next = '';
    };

    const updateBackAvailability = () => navbar.setBackEnabled(stage !== 'story' || !dialogue.hidden || synopsisIndex > 0);
    const renderDeviceChecklist = () => { progressiveGuide?.refresh(); };

    const renderPreparationChecklist = () => { progressiveGuide?.refresh(); };
    const renderPreparationActions = () => {
        const prompts = ['Klik untuk memotong →', 'Klik untuk mengupas →', 'Klik untuk meluruskan →'];
        const waiting = ['', 'Setelah kabel dipotong', 'Setelah jaket dikupas'];
        const finished = ['✓ Kabel sudah dipotong', '✓ Jaket sudah dikupas', '✓ Inti sudah diluruskan'];
        document.querySelectorAll('[data-prep-action]').forEach((button, index) => {
            const done = index < prepStep;
            const current = index === prepStep;
            button.classList.toggle('is-done', done);
            button.classList.toggle('is-current', current);
            button.disabled = !current;
            if (current) button.setAttribute('aria-current', 'step');
            else button.removeAttribute('aria-current');
            const hint = button.querySelector('[data-prep-action-hint]');
            if (hint) hint.textContent = done ? finished[index] : current ? prompts[index] : waiting[index];
        });
    };

    const renderConfigurationChecklist = () => { progressiveGuide?.refresh(); };

    const resetFromStage = (destination) => {
        const order = ['story', 'devices', 'topologyLesson', 'lesson', 'prep', 'wiring', 'terminate', 'tester', 'topology', 'pcLan', 'pc', 'winbox', 'config', 'quiz', 'finish'];
        const index = order.indexOf(destination);
        const resets = (name) => order.indexOf(name) >= index;
        if (resets('devices')) {
            visitedDevices.clear();
            document.querySelectorAll('[data-device]').forEach((node) => node.classList.remove('is-visited', 'is-selected'));
        }
        if (resets('prep')) prepStep = 0;
        if (resets('wiring')) wireVerified.fill(false);
        if (resets('topology')) topologyChecked = false;
        if (resets('winbox')) loginAccepted = false;
        if (resets('wiring')) {
            wireEnd = 0;
            wirePlacements.forEach((row) => row.fill(null)); wireHistory.forEach((row) => { row.length = 0; });
        }
        if (resets('terminate')) { terminateEnd = 0; terminateStep = 0; }
        if (resets('tester')) { testerMain = false; testerRemote = false; testerPassed = false; selectedTesterEnd = null; }
        if (resets('topology')) {
            selectedTopologyCable = null;
            document.querySelectorAll('[data-port]').forEach((node) => { node.value = ''; });
        }
        if (resets('pc')) { pcPowered = false; pcBooting = false; }
        if (resets('pcLan')) { pcLanConnected = false; pcLanSelected = false; }
        if (resets('winbox')) {
            neighborsLoaded = false; macSelected = false;
            document.querySelector('[data-connect-to]').value = '';
            document.querySelector('[data-connect-dialog]').hidden = true;
            document.querySelectorAll('[data-neighbor-row]').forEach((row) => { row.hidden = true; row.classList.remove('is-selected'); });
        }
        if (resets('config')) {
            identitySaved = false; configCelebrated = false; editingInterface = null;
            explainedConfiguration.clear();
            document.querySelector('[data-identity-input]').value = 'MikroTik';
            document.querySelector('[data-router-identity]').textContent = 'MikroTik';
            Object.keys(interfaceSaved).forEach((name) => {
                interfaceSaved[name] = false;
                document.querySelector('[data-interface-name="' + name + '"]').textContent = name;
                const check = document.querySelector('[data-config-check="' + name + '"]');
                check.classList.remove('is-done'); check.textContent = '○ ' + name;
            });
            const check = document.querySelector('[data-config-check="identity"]');
            check.classList.remove('is-done'); check.textContent = '○ Identity: Router';
        }
        evaluationResult = null; evaluation.clear();
        document.querySelectorAll('[data-quiz-form] input').forEach((node) => { node.checked = false; });
        order.slice(index).forEach((name) => shownMissionDialogue.delete(name));
    };

    const setStage = (nextStage) => {
        if (nextStage === 'pc' && !pcLanConnected) nextStage = 'pcLan';
        stageRevision++;
        window.clearInterval(testerInterval);
        testerInterval = null;
        pcBooting = false;
        stage = nextStage;
        pcDesktop?.hideDesktop();
        pcDesktop?.setAvailable(pcPowered && ['pc', 'winbox', 'config'].includes(stage));
        updateBackAvailability();
        renderDeviceChecklist();
        const info = stageInfo[stage];
        document.querySelector('.lab-board').dataset.currentStage = stage;
        const isSimulatorStage = ['pc', 'winbox', 'config'].includes(stage);
        scene.classList.toggle('is-simulator-stage', isSimulatorStage);
        scene.classList.toggle('is-wiring-stage', stage === 'wiring');
        scene.classList.toggle('is-terminate-stage', stage === 'terminate');
        scene.classList.toggle('is-topology-lesson-stage', stage === 'topologyLesson');
        const isMaterialStage = ['topologyLesson', 'lesson'].includes(stage);
        scene.classList.toggle('is-material-stage', isMaterialStage);
        const guidePanel = document.querySelector('.lab-guide');
        document.querySelector('[data-power-pc]').hidden = stage !== 'pc';
        guidePanel.hidden = isMaterialStage;
        const continueAction = document.querySelector('[data-continue]');
        const lessonAction = document.querySelector('[data-lesson-next]');
        if (isMaterialStage) {
            const material = stageNodes.find((node) => node.dataset.stage === stage);
            const board = document.querySelector('.lab-board');
            let actions = board.querySelector('.lab-material-actions');
            if (!actions) { actions = document.createElement('div'); actions.className = 'lab-material-actions'; board.append(actions); }
            actions.hidden = false;
            actions.append(stage === 'lesson' ? lessonAction : continueAction);
            guidePanel.append(stage === 'lesson' ? continueAction : lessonAction);
        } else {
            const guideActionHost = window.matchMedia('(max-width: 700px) and (orientation: portrait)').matches ? scene : guidePanel;
            guideActionHost.append(lessonAction, continueAction);
            const actions = document.querySelector('.lab-material-actions'); if (actions) actions.hidden = true;
        }
        const labLayout = document.querySelector('.lab-layout');
        labLayout.classList.toggle('is-simulator', isSimulatorStage);
        labLayout.classList.toggle('is-device-stage', stage === 'devices');
        document.querySelector('[data-lesson-next]').hidden = stage !== 'lesson';
        stageNodes.forEach((node) => { node.hidden = node.dataset.stage !== stage; });
        document.querySelector('[data-stage-label]').textContent = info.label;
        document.querySelector('[data-stage-title]').textContent = info.title;
        document.querySelector('[data-stage-subtitle]').textContent = info.subtitle;
        document.querySelector('[data-module-section]').textContent = 'Bab 1 · ' + info.section;
        teacherText.textContent = info.teacher;
        teacherImage.src = scene.dataset.teacherBase + '/' + info.pose + '.webp';
        progressiveGuide?.refresh();
        guideList.scrollTop = 0;
        renderPreparationChecklist();
        document.querySelectorAll('[data-mission-step]').forEach((step) => {
            const index = Number(step.dataset.missionStep);
            step.classList.toggle('is-complete', index < info.mission);
            step.classList.toggle('is-current', index === info.mission);
        });
        progress.value = info.mission;
        document.querySelector('[data-mission-count]').textContent = info.mission + ' / 5';
        hideContinue();
        setFeedback('Ikuti petunjuk di papan misi.');
        if (stage === 'prep') {
            renderPreparationActions();
            const prepWorkbench = document.querySelector('[data-prep-workbench]');
            const prepPhase = ['coil', 'cut', 'stripped', 'straight'][prepStep];
            prepWorkbench.dataset.phase = prepPhase;
            const prepTitles = ['Kabel masih tergulung', 'Kabel dipotong sesuai kebutuhan', 'Empat pasang inti masih terpilin rapi', 'Delapan inti lurus, belum berurutan'];
            const prepNotes = ['Potong kabel sesuai panjang yang dibutuhkan.', 'Berikutnya kupas jaket luar memakai bilah pada tang crimping.', 'Jaket terbuka tanpa melukai inti. Berikutnya urai dan luruskan.', 'Sekarang susun urutan warnanya pada puzzle T568B.'];
            prepWorkbench.querySelector('[data-prep-visual-title]').textContent = prepTitles[prepStep];
            prepWorkbench.querySelector('[data-prep-visual-note]').textContent = prepNotes[prepStep];
            if (prepStep === 3) showContinue('wiring', 'Lanjut ke susun warna →');
        }
        if (stage === 'devices' && visitedDevices.size === 7) showContinue('topologyLesson', 'Lihat topologi jaringan →');
        if (stage === 'topologyLesson') showContinue('lesson-briefing', 'Lanjut ke kabel straight →');
        if (stage === 'wiring') renderWiring();
        if (stage === 'terminate') renderTerminate();
        if (stage === 'tester') renderTesterState();
        if (stage === 'topology') renderTopology();
        if (stage === 'pcLan') {
            renderPcLan();
            startPcLanZoom();
            if (pcLanConnected) showContinue('pc', 'Nyalakan komputer →');
        }
        if (stage === 'pc') renderPcState();
        if (stage === 'config') {
            showConfigPanel('home');
            updateConfigCompletion();
        }
        if (stage === 'quiz' && !quizDialog.open) quizDialog.showModal();
        if (stage === 'finish') {
            setFeedback('Progres Chapter 1 tersimpan. Hebat!', 'success');
            evaluation.showFinish();
        }
        if (stage !== 'story') {
            document.querySelector('.lab-main').scrollTo({ top: 0, behavior: 'instant' });
            if (window.matchMedia('(max-width: 700px) and (orientation: portrait)').matches) {
                document.querySelector('.lab-scroll').scrollTop = 0;
                document.querySelector('.lab-board__body').scrollTop = 0;
                guidePanel.querySelector('.lab-guide__steps').scrollTop = 0;
            }
        }
        if (missionDialogue[stage] && !shownMissionDialogue.has(stage)) {
            shownMissionDialogue.add(stage);
            openDialogue(missionDialogue[stage], stage === 'config' ? () => {
                if (!identitySaved && !explainedConfiguration.has('material-identity')) showConfigurationLearning('identity');
            } : null);
        }
        saveProgress();
    };

    const previousStage = { topologyLesson: 'devices', lesson: 'topologyLesson', prep: 'lesson', wiring: 'prep', terminate: 'wiring', tester: 'terminate', topology: 'tester', pcLan: 'topology', pc: 'pcLan', winbox: 'pc', config: 'winbox', quiz: 'config', finish: 'quiz' };
    const goToPreviousStep = () => {
        if (configurationLearning.open) { configurationLearning.close(); return; }
        if (quizDialog.open) quizDialog.close();
        if (finishDialog.open) finishDialog.close();
        if (!dialogue.hidden && dialogueIndex > 0) {
            dialogueIndex--; renderDialogue(); saveProgress(); return;
        }
        if (stage === 'story' || stage === 'devices') {
            const wasDialogue = !dialogue.hidden;
            const wasDevices = stage === 'devices';
            finishDialogueTyping();
            dialogue.hidden = true; dialogueComplete = null;
            scene.classList.remove('is-dialogue-open');
            if (stage === 'devices') { resetFromStage('story'); setStage('story'); }
            synopsisIndex = wasDevices || wasDialogue || synopsisIndex >= synopsisScenes.length ? synopsisScenes.length - 1 : Math.max(0, synopsisIndex - 1);
            prologue.hidden = false; synopsis.hidden = false; scene.classList.add('is-prologue');
            renderSynopsisScene(); saveProgress(); return;
        }
        if (!dialogue.hidden) {
            finishDialogueTyping(); dialogue.hidden = true; prologue.hidden = true; dialogueComplete = null;
            scene.classList.remove('is-dialogue-open'); updateBackAvailability(); return;
        }
        const destination = previousStage[stage];
        if (!destination) return;
        resetFromStage(destination);
        setStage(destination);
    };
    navbar.bindPrevious(goToPreviousStep);

    continueButton.addEventListener('click', () => {
        if (continueButton.dataset.next === 'lesson-briefing') {
            openDialogue(cableBriefingDialogue, () => setStage('lesson'));
            return;
        }
        if (continueButton.dataset.next === 'quiz' && !configCelebrated) {
            celebrateConfiguration();
            return;
        }
        if (continueButton.dataset.next) setStage(continueButton.dataset.next);
    });
    document.querySelector('[data-lesson-next]').addEventListener('click', () => {
        openDialogue([
            { speaker: 'teacher', text: 'Sebelum praktik, Bapak ingin memastikan kamu paham kabel straight. Jawab dua pertanyaan singkat ini, ya.' },
            {
                speaker: 'teacher',
                text: 'Apa ciri utama susunan kabel straight?',
                options: [
                    { label: 'Urutan warna di kedua ujung sama', correct: true },
                    { label: 'Urutan warna di kedua ujung berbeda' },
                    { label: 'Warna kabel boleh dipasang acak' },
                ],
                correctFeedback: 'Benar! Setiap pin terhubung ke nomor pin yang sama.',
                incorrectFeedback: 'Coba ingat: kabel straight memakai susunan warna yang sama di Ujung A dan B.',
            },
            { speaker: 'teacher', text: 'Bagus, kamu sudah memahami konsepnya. Sekarang perhatikan urutan T568B.' },
            {
                speaker: 'teacher',
                text: 'Pada susunan T568B, inti warna apa yang berada di pin 1?',
                options: [
                    { label: 'Putih-Oranye', correct: true },
                    { label: 'Oranye' },
                    { label: 'Putih-Hijau' },
                ],
                correctFeedback: 'Tepat! Pin 1 adalah Putih-Oranye pada kedua ujung.',
                incorrectFeedback: 'Lihat lagi urutan dari atas ke bawah: pin 1 adalah Putih-Oranye.',
            },
            { speaker: 'teacher', text: 'Hebat! Kamu sudah siap merakit kabel dengan urutan T568B yang sama pada kedua ujung.' },
            { speaker: 'teacher', text: 'Sekarang potong kabel, kupas jaket luar secukupnya, lalu uraikan dan luruskan delapan inti sebelum menyusun warnanya.' },
        ], () => setStage('prep'));
    });

    const prologue = document.querySelector('[data-prologue]');
    const synopsis = document.querySelector('[data-synopsis]');
    const dialogue = document.querySelector('[data-dialogue]');
    let dialogueTypingTimer = null;
    let isDialogueTyping = false;
    let dialogueQuizAnswered = true;
    const dialogueText = dialogue.querySelector('[data-dialogue-text]');
    let dialogueEquipment = null;
    const finishDialogueTyping = () => {
        if (dialogueTypingTimer !== null) window.clearInterval(dialogueTypingTimer);
        dialogueTypingTimer = null;
        isDialogueTyping = false;
        dialogueText.textContent = dialogueText.dataset.fullText || '';
    };
    const typeDialogueLine = (text) => {
        if (dialogueTypingTimer !== null) window.clearInterval(dialogueTypingTimer);
        dialogueText.dataset.fullText = text;
        dialogueText.textContent = '';
        isDialogueTyping = true;
        let position = 0;
        dialogueTypingTimer = window.setInterval(() => {
            position++;
            dialogueText.textContent = text.slice(0, position);
            if (position >= text.length) finishDialogueTyping();
        }, 34);
    };
    const renderDialogue = () => {
        updateBackAvailability();
        const line = dialogueLines[dialogueIndex];
        const isTeacher = line.speaker === 'teacher';
        dialogue.classList.toggle('is-student', !isTeacher);
        dialogue.querySelector('[data-dialogue-speaker]').textContent = isTeacher ? 'PAK AMAT · GURU TKJ' : scene.dataset.studentName;
        const teacherPortrait = dialogue.querySelector('[data-dialogue-teacher]');
        const studentPortrait = dialogue.querySelector('[data-dialogue-student]');
        teacherPortrait.hidden = !isTeacher;
        studentPortrait.hidden = isTeacher;
        teacherPortrait.classList.toggle('is-speaking', isTeacher);
        studentPortrait.classList.toggle('is-speaking', !isTeacher);
        const equipment = line.equipment || dialogueEquipment;
        const equipmentPanel = dialogue.querySelector('[data-dialogue-equipment]');
        equipmentPanel.hidden = !equipment;
        dialogue.classList.toggle('has-equipment', Boolean(equipment));
        if (equipment) {
            const equipmentImage = dialogue.querySelector('[data-dialogue-equipment-image]');
            equipmentImage.src = equipment.image;
            equipmentImage.alt = equipment.name;
        } else {
            const equipmentImage = dialogue.querySelector('[data-dialogue-equipment-image]');
            equipmentImage.removeAttribute('src');
            equipmentImage.alt = '';
        }
        const answerOptions = dialogue.querySelector('[data-dialogue-options]');
        const answerFeedback = dialogue.querySelector('[data-dialogue-answer-feedback]');
        const quizNext = dialogue.querySelector('[data-dialogue-quiz-next]');
        const dialogueCount = dialogue.querySelector('[data-dialogue-count]');
        answerOptions.replaceChildren();
        answerOptions.hidden = !line.options;
        answerFeedback.hidden = true;
        answerFeedback.textContent = '';
        quizNext.hidden = true;
        dialogueQuizAnswered = !line.options;
        dialogue.classList.toggle('is-quiz', Boolean(line.options));
        dialogueCount.textContent = (dialogueIndex + 1) + ' / ' + dialogueLines.length + (line.options ? ' · PILIH JAWABAN' : ' · KLIK DI MANA SAJA UNTUK LANJUT');
        line.options?.forEach((option, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'chapter-dialogue__option';
            button.textContent = String.fromCharCode(65 + index) + '. ' + option.label;
            button.addEventListener('click', (event) => {
                event.stopPropagation();
                if (dialogueQuizAnswered) return;
                if (isDialogueTyping) finishDialogueTyping();
                answerOptions.querySelectorAll('button').forEach((answer) => answer.classList.remove('is-wrong'));
                answerFeedback.hidden = false;
                if (!option.correct) {
                    window.NetGuardAudio?.play('error');
                    button.classList.add('is-wrong');
                    answerFeedback.dataset.kind = 'error';
                    answerFeedback.textContent = line.incorrectFeedback;
                    dialogueCount.textContent = (dialogueIndex + 1) + ' / ' + dialogueLines.length + ' · COBA LAGI';
                    return;
                }
                window.NetGuardAudio?.play('correct');
                dialogueQuizAnswered = true;
                button.classList.add('is-correct');
                answerOptions.querySelectorAll('button').forEach((answer) => { answer.disabled = true; });
                answerFeedback.dataset.kind = 'success';
                answerFeedback.textContent = line.correctFeedback;
                quizNext.hidden = false;
                dialogueCount.textContent = (dialogueIndex + 1) + ' / ' + dialogueLines.length + ' · KLIK DI MANA SAJA UNTUK LANJUT';
            });
            answerOptions.append(button);
        });
        typeDialogueLine(line.text);
    };
    const openDialogue = (lines, onComplete = null, equipment = null) => {
        dialogueLines = lines;
        dialogueIndex = 0;
        dialogueComplete = onComplete;
        dialogueEquipment = equipment;
        synopsis.hidden = true;
        prologue.hidden = false;
        dialogue.hidden = false;
        scene.classList.add('is-dialogue-open');
        renderDialogue();
        if (!reducedMotion.matches) {
            dialogue.animate(
                [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'translateY(0)' }],
                { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' },
            );
        }
    };
    const advanceDialogue = () => {
        if (isDialogueTyping) {
            finishDialogueTyping();
            return;
        }
        if (!dialogueQuizAnswered) return;
        if (++dialogueIndex < dialogueLines.length) {
            renderDialogue();
            return;
        }
        dialogue.hidden = true;
        prologue.hidden = true;
        scene.classList.remove('is-dialogue-open');
        const completed = dialogueComplete;
        dialogueComplete = null;
        if (completed) completed();
        updateBackAvailability();
    };
    let synopsisIndex = 0;
    let synopsisTypingTimer = null;
    let isSynopsisTyping = false;
    const synopsisTitle = document.querySelector('[data-synopsis-title]');
    const synopsisText = document.querySelector('[data-synopsis-text]');
    const finishSynopsisTyping = () => {
        if (synopsisTypingTimer !== null) window.clearInterval(synopsisTypingTimer);
        synopsisTypingTimer = null;
        isSynopsisTyping = false;
        synopsisTitle.textContent = synopsisTitle.dataset.fullText || '';
        synopsisText.textContent = synopsisText.dataset.fullText || '';
        synopsisTitle.classList.remove('is-typing');
        synopsisText.classList.remove('is-typing');
    };
    const typeSynopsisContent = (title, text) => {
        if (synopsisTypingTimer !== null) window.clearInterval(synopsisTypingTimer);
        synopsisTitle.dataset.fullText = title;
        synopsisText.dataset.fullText = text;
        synopsisTitle.textContent = '';
        synopsisText.textContent = '';
        synopsisTitle.classList.add('is-typing');
        synopsisText.classList.remove('is-typing');
        isSynopsisTyping = true;
        let activeText = title;
        let position = 0;
        synopsisTypingTimer = window.setInterval(() => {
            position++;
            if (activeText === title) {
                synopsisTitle.textContent = title.slice(0, position);
            } else {
                synopsisText.textContent = text.slice(0, position);
            }
            if (position >= activeText.length) {
                if (activeText === title) {
                    activeText = text;
                    position = 0;
                    synopsisTitle.classList.remove('is-typing');
                    synopsisText.classList.add('is-typing');
                    return;
                }
                finishSynopsisTyping();
            }
        }, 36);
    };
    const renderSynopsisScene = () => {
        updateBackAvailability();
        const story = synopsisScenes[synopsisIndex];
        document.querySelector('[data-synopsis-kicker]').textContent = story.kicker;
        document.querySelector('[data-synopsis-count]').textContent = 'ADEGAN ' + String(synopsisIndex + 1).padStart(2, '0') + ' / ' + String(synopsisScenes.length).padStart(2, '0');
        document.querySelector('[data-synopsis-progress]').style.width = ((synopsisIndex + 1) / synopsisScenes.length * 100) + '%';
        document.querySelector('[data-synopsis-avatar]').src = scene.dataset.teacherBase + '/' + story.pose + '.webp';
        const character = document.querySelector('.chapter-prologue__character');
        character.classList.remove('is-changing');
        void character.offsetWidth;
        character.classList.add('is-changing');
        document.querySelector('[data-synopsis-dot]').classList.remove('is-pulsing');
        void synopsisTitle.offsetWidth;
        document.querySelector('[data-synopsis-dot]').classList.add('is-pulsing');
        const panel = document.querySelector('[data-synopsis-scene]');
        panel.classList.remove('is-entering');
        void panel.offsetWidth;
        panel.classList.add('is-entering');
        typeSynopsisContent(story.title, story.text);
    };
    const advanceSynopsis = () => {
        if (isSynopsisTyping) {
            finishSynopsisTyping();
            return;
        }
        synopsisIndex++;
        if (synopsisIndex >= synopsisScenes.length) {
            synopsis.hidden = true;
            openDialogue(openingDialogue, () => {
                scene.classList.remove('is-prologue');
                shownMissionDialogue.add('devices');
                setStage('devices');
            });
            saveProgress();
            return;
        }
        saveProgress();
        renderSynopsisScene();
    };
    synopsis.addEventListener('click', advanceSynopsis);
    document.addEventListener('keydown', (event) => {
        if (scene.classList.contains('is-prologue') && !dialogue.hidden && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            advanceDialogue();
        } else if (scene.classList.contains('is-prologue') && !synopsis.hidden && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            advanceSynopsis();
        }
    });
    dialogue.addEventListener('click', advanceDialogue);
    dialogue.querySelector('[data-dialogue-quiz-next]').addEventListener('click', (event) => {
        event.stopPropagation();
        advanceDialogue();
    });

    const visitedDevices = new Set();
    const saveProgress = () => {
        const quizForm = document.querySelector('[data-quiz-form]');
        const quizAnswers = quizForm ? Array.from({ length: 5 }, (_, index) => quizForm.querySelector('input[name="answer-' + (index + 1) + '"]:checked')?.value ?? null) : [];
        const configPanel = activeConfigPanel;
        const progressSnapshot = {
            version: 1,
            explainedConfiguration: [...explainedConfiguration],
            stage,
            continueNext: continueButton.dataset.next || null,
            synopsisIndex,
            openingDialogue: stage === 'story' && synopsisIndex >= synopsisScenes.length && !dialogue.hidden,
            visitedDevices: [...visitedDevices],
            selectedDevice: document.querySelector('.device-card.is-selected')?.dataset.device ?? null,
            prepStep,
            wireEnd,
            wirePlacements,
            wireVerified,
            wireHistory,
            terminateEnd,
            terminateStep,
            testerMain,
            testerRemote,
            testerPassed,
            portSelections: Object.fromEntries([...document.querySelectorAll('[data-port]')].map((port) => [port.dataset.port, port.value])),
            pcPowered,
            pcLanConnected,
            configCelebrated,
            neighborsLoaded,
            macSelected,
            identitySaved,
            identityInput: document.querySelector('[data-identity-input]')?.value ?? '',
            interfaceSaved,
            interfaceNames: Object.fromEntries(['ether1', 'ether2', 'ether3'].map((name) => [name, document.querySelector('[data-interface-name="' + name + '"]')?.textContent ?? name])),
            editingInterface,
            interfaceInput: document.querySelector('[data-interface-input]')?.value ?? '',
            configPanel,
            quizAnswers,
            evaluationResult,
        };

        try {
            window.localStorage.setItem(progressStorageKey, JSON.stringify(progressSnapshot));
            return true;
        } catch {
            return false;
        }
    };
    document.querySelectorAll('[data-device]').forEach((button) => {
        button.addEventListener('click', () => {
            visitedDevices.add(button.dataset.device);
            renderDeviceChecklist();
            document.querySelectorAll('[data-device]').forEach((device) => {
                device.classList.toggle('is-visited', visitedDevices.has(device.dataset.device));
                device.classList.toggle('is-selected', device === button);
            });
            const explanation = deviceInfo[button.dataset.device];
            teacherText.textContent = explanation;
            openDialogue([{ speaker: 'teacher', text: explanation }], null, {
                image: button.querySelector('img').src,
                name: button.querySelector('b').textContent,
                device: button.dataset.device,
            });
            setFeedback(visitedDevices.size + ' dari 7 alat sudah dikenali.', 'success');
            if (visitedDevices.size === 7) showContinue('topologyLesson', 'Lihat topologi jaringan →');
        });
    });

    const prepActions = ['cut', 'strip', 'straighten'];
    document.querySelectorAll('[data-prep-action]').forEach((button) => {
        button.addEventListener('click', async () => {
            if (button.dataset.prepAction !== prepActions[prepStep]) {
                setFeedback('Kita kerjakan satu per satu, ya. Mulai dari tombol biru yang sedang aktif.', 'error');
                return;
            }
            const workbench = document.querySelector('[data-prep-workbench]');
            const revision = stageRevision;
            const duration = reducedMotion.matches ? 160 : 1050;
            const phaseByAction = { cut: 'cutting', strip: 'stripping', straighten: 'straightening' };
            const titleByAction = { cut: ['Kabel dipotong sesuai kebutuhan', 'Berikutnya kupas jaket luar memakai bilah pada tang crimping.'], strip: ['Empat pasang inti masih terpilin rapi', 'Jaket terbuka tanpa melukai inti. Berikutnya urai dan luruskan.'], straighten: ['Delapan inti lurus, belum berurutan', 'Sekarang susun urutan warnanya pada puzzle T568B.'] };
            button.disabled = true;
            button.classList.remove('is-current');
            button.querySelector('[data-prep-action-hint]').textContent = 'Sedang dikerjakan…';
            workbench.dataset.phase = phaseByAction[button.dataset.prepAction];
            setFeedback(button.dataset.prepAction === 'cut' ? 'Gunting memotong kabel sesuai panjang yang dibutuhkan...' : button.dataset.prepAction === 'strip' ? 'Bilah pada tang crimping mengupas jaket luar kabel...' : 'Inti kabel diurai dan diluruskan, tetapi belum disusun warnanya...');
            await new Promise((resolve) => window.setTimeout(resolve, duration));
            if (revision !== stageRevision || stage !== 'prep') return;
            if (button.dataset.prepAction === 'cut') workbench.dataset.phase = 'cut';
            if (button.dataset.prepAction === 'strip') workbench.dataset.phase = 'stripped';
            if (button.dataset.prepAction === 'straighten') workbench.dataset.phase = 'straight';
            workbench.querySelector('[data-prep-visual-title]').textContent = titleByAction[button.dataset.prepAction][0];
            workbench.querySelector('[data-prep-visual-note]').textContent = titleByAction[button.dataset.prepAction][1];
            button.classList.add('is-done');
            prepStep++;
            renderPreparationActions();
            renderPreparationChecklist();
            setFeedback(['', 'Kabelnya sudah dipotong. Sekarang klik Kupas jaket kabel.', 'Jaketnya sudah terbuka. Yuk, klik Luruskan inti.', 'Siap! Klik Lanjut ke susun warna untuk merakit kedua ujung kabel.'][prepStep], 'success');
            if (prepStep === 3) showContinue('wiring', 'Lanjut ke susun warna →');
        });
    });

    const makeSwatch = (colorId) => {
        const swatch = document.createElement('img');
        swatch.className = 'wire-swatch';
        swatch.src = document.querySelector('[data-stage="wiring"]').dataset.wireAssets + '/t568b-' + colorId + '.svg';
        swatch.alt = '';
        swatch.draggable = false;
        return swatch;
    };

    const makePinWire = (colorId) => {
        const wire = document.createElement('img');
        wire.className = 'wire-swatch wire-swatch--pin';
        wire.src = document.querySelector('[data-stage="wiring"]').dataset.wireAssets + '/t568b-pin-' + colorId + '.svg';
        wire.alt = '';
        wire.draggable = false;
        return wire;
    };

    const addWire = (colorId, targetIndex = -1) => {
        const current = wirePlacements[wireEnd];
        if (!colors.some((color) => color.id === colorId) || current.includes(colorId)) return;
        const index = targetIndex >= 0 ? targetIndex : current.indexOf(null);
        if (index < 0 || index > 7) return;
        const replacedColor = current[index];
        current[index] = colorId;
        wireVerified[wireEnd] = false;
        wireHistory[wireEnd] = wireHistory[wireEnd].filter((position) => position !== index);
        wireHistory[wireEnd].push(index);
        renderWiring();
        saveProgress();
        setFeedback('Pin ' + (index + 1) + (replacedColor ? ' diganti.' : ' terisi.') + ' Ketuk pin untuk melepasnya.');
    };

    const removeWire = (index) => {
        const current = wirePlacements[wireEnd];
        if (!current[index]) return;
        current[index] = null;
        wireVerified[wireEnd] = false;
        wireHistory[wireEnd] = wireHistory[wireEnd].filter((position) => position !== index);
        renderWiring();
        saveProgress();
        setFeedback('Warna di pin ' + (index + 1) + ' dilepas. Pilih warna lain.');
    };

    const renderWiring = () => {
        const current = wirePlacements[wireEnd];
        const slots = document.querySelector('[data-wire-slots]');
        const bank = document.querySelector('[data-wire-bank]');
        document.querySelector('[data-wire-end]').textContent = 'Ujung A & B';
        document.querySelector('[data-wire-count]').textContent = current.filter(Boolean).length + ' / 8';
        const nextEmptyPin = current.indexOf(null);
        document.querySelector('[data-wire-next]').textContent = nextEmptyPin < 0 ? 'Semua pin terisi. Periksa urutannya.' : 'Ketuk warna untuk pin ' + (nextEmptyPin + 1) + '.';
        document.querySelector('[data-undo-wire]').disabled = !current.some(Boolean);
        slots.replaceChildren();
        bank.replaceChildren();

        colors.forEach((color, index) => {
            const slot = document.createElement('button');
            slot.type = 'button';
            slot.className = 'wire-slot' + (current[index] ? ' is-filled' : '');
            slot.setAttribute('aria-label', 'Pin ' + (index + 1) + ': ' + (current[index] ? colors.find((entry) => entry.id === current[index]).label + '. Ketuk untuk melepas.' : 'kosong. Seret warna ke sini.'));
            slot.title = current[index] ? 'Ketuk untuk melepas warna dari pin ' + (index + 1) : 'Pin ' + (index + 1) + ' kosong';
            const number = document.createElement('b');
            number.textContent = String(index + 1);
            slot.append(number);
            if (current[index]) {
                slot.append(makePinWire(current[index]));
                slot.addEventListener('click', () => removeWire(index));
            }
            slot.addEventListener('dragover', (event) => event.preventDefault());
            slot.addEventListener('drop', (event) => {
                event.preventDefault();
                addWire(event.dataTransfer.getData('text/plain'), index);
            });
            slots.append(slot);
        });

        bankOrder.forEach((colorIndex) => {
            const color = colors[colorIndex];
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'wire-chip';
            chip.disabled = current.includes(color.id);
            chip.draggable = !chip.disabled;
            chip.append(makeSwatch(color.id), document.createTextNode(color.label));
            chip.addEventListener('click', () => addWire(color.id));
            chip.addEventListener('dragstart', (event) => event.dataTransfer.setData('text/plain', color.id));
            bank.append(chip);
        });
    };

    document.querySelector('[data-undo-wire]').addEventListener('click', () => {
        const current = wirePlacements[wireEnd];
        const lastPosition = wireHistory[wireEnd].at(-1) ?? current.findLastIndex(Boolean);
        if (lastPosition >= 0) removeWire(lastPosition);
    });

    document.querySelector('[data-check-wire]').addEventListener('click', () => {
        const current = wirePlacements[wireEnd];
        if (current.some((color) => color === null)) {
            setFeedback('Isi dulu semua delapan pin sebelum diperiksa.', 'error');
            return;
        }
        const firstWrong = current.findIndex((color, index) => color !== colors[index].id);
        if (firstWrong >= 0) {
            document.querySelectorAll('.wire-slot')[firstWrong].classList.add('is-wrong');
            setFeedback('Urutan belum tepat. Perhatikan koreksi Pak Amat.', 'error');
            const actualColor = colors.find((color) => color.id === current[firstWrong]);
            teacherResponse('Warna pada pin ' + (firstWrong + 1) + ' di Ujung ' + (wireEnd === 0 ? 'A' : 'B') + ' masih tertukar. Kamu memasang ' + actualColor.label + ', sedangkan pin ini seharusnya ' + colors[firstWrong].label + '. Klik pin tersebut untuk melepas warnanya, pasang warna yang tepat, lalu klik Periksa urutan lagi.');
            return;
        }
        wirePlacements[0] = [...current];
        wirePlacements[1] = [...current];
        wireHistory[0] = [...wireHistory[wireEnd]];
        wireHistory[1] = [...wireHistory[0]];
        wireVerified.fill(true);
        wireEnd = 0;
        saveProgress();
        renderPreparationChecklist();
        setFeedback('Benar! Ujung A dan Ujung B sekarang memakai urutan T568B yang sama.', 'success');
        const revision = stageRevision;
        openDialogue([{ speaker: 'teacher', text: 'Bagus! Inilah kabel straight: pin 1 sampai 8 pada Ujung A dan Ujung B memiliki urutan warna yang sama, sama-sama T568B. Berikutnya, kita pasang dan crimp konektor RJ45 pada masing-masing ujung.' }], () => { if (revision === stageRevision && stage === 'wiring') setStage('terminate'); });
    });

    const terminateSteps = [
        { title: 'Potong rata ujung kabel', description: 'Pegang delapan inti yang sudah tersusun. Letakkan ujungnya pada bilah bagian dalam tang, dekat gagang, lalu potong agar panjangnya sama.', action: 'Potong rata delapan inti', alt: 'Delapan inti kabel dipotong rata dengan bilah bagian dalam tang crimping hijau' },
        { title: 'Masukkan semua inti ke RJ45', description: 'Dorong delapan inti sampai ke ujung konektor. Jaket kabel juga harus masuk agar dapat dijepit oleh pengunci RJ45.', action: 'Masukkan ke konektor RJ45', alt: 'Delapan inti mencapai ujung RJ45 dan jaket kabel masuk ke bagian belakang konektor' },
        { title: 'Crimp RJ45 di lubang 8P', description: 'Masukkan RJ45 yang sudah terpasang pada kabel ke lubang 8P di kepala tang. Tekan kedua gagang ke dalam, buka tang, lalu keluarkan kabel.', action: 'Crimp konektor RJ45', alt: 'Konektor masuk dari samping ke lubang 8P pada kepala tang, kedua gagang hijau ditekan ke dalam' },
    ];
    const renderTerminate = () => {
        const step = terminateSteps[Math.min(terminateStep, terminateSteps.length - 1)];
        const visual = document.querySelector('[data-terminate-visual]');
        visual.dataset.phase = ['trim', 'insert', 'crimp'][terminateStep] || 'finished';
        visual.dataset.end = 'A';
        document.querySelector('[data-terminate-action]').disabled = false;
        setTerminateFrame(Math.min(terminateStep, 2) * 4);
        document.querySelector('[data-frame-caption]').textContent = step.title;
        [0, 1, 2].forEach((index) => visual.classList.toggle('is-step-complete-' + index, index < terminateStep));
        document.querySelector('[data-terminate-end]').textContent = 'UJUNG A & B · CARA PEMASANGAN SAMA';
        document.querySelector('[data-terminate-title]').textContent = step.title;
        document.querySelector('[data-terminate-description]').textContent = step.description;
        document.querySelector('[data-terminate-action]').textContent = step.action;
        document.querySelectorAll('[data-terminate-dot]').forEach((dot) => {
            dot.classList.toggle('is-done', Number(dot.dataset.terminateDot) < terminateStep);
            dot.classList.toggle('is-current', Number(dot.dataset.terminateDot) === terminateStep);
        });
    };

    const setTerminateFrame = (index) => {
        const frame = document.querySelector('[data-terminate-frames]');
        const stepIndex = Math.min(Math.floor(index / 4), terminateSteps.length - 1);
        const phase = ['trim', 'insert', 'crimp'][stepIndex];
        frame.style.backgroundImage = 'url("' + frame.getAttribute('data-frames-' + phase) + '")';
        frame.style.backgroundPosition = ((index % 4) / 3 * 100) + '% center';
        frame.dataset.phase = phase;
        frame.dataset.frame = String(index);
        frame.setAttribute('aria-label', 'Animasi 3D: ' + terminateSteps[stepIndex].alt);
    };
    document.querySelector('[data-terminate-action]').addEventListener('click', async (event) => {
        const actionButton = event.currentTarget;
        if (actionButton.disabled) return;
        const revision = stageRevision;
        const step = Math.min(terminateStep, 2);
        actionButton.disabled = true;
        const captions = [
            ['Pegang delapan inti yang sudah tersusun', 'Letakkan ujung inti pada bilah bagian dalam tang', 'Tekan gagang untuk memotong rata', 'Semua inti sudah sama panjang'],
            ['Arahkan inti ke belakang konektor', 'Dorong inti ke jalur RJ45', 'Pastikan inti mencapai ujung', 'Jaket kabel masuk ke pengunci'],
            ['RJ45 sudah terpasang pada kabel', 'Masukkan konektor penuh ke lubang 8P di kepala tang', 'Tekan kedua gagang untuk mengunci pin dan jaket kabel', 'Buka tang, lalu keluarkan kabel'],
        ];
        for (let frame = 0; frame < 4; frame++) {
            if (revision !== stageRevision) return;
            setTerminateFrame(step * 4 + frame);
            const frameCaption = document.querySelector('[data-frame-caption]');
            frameCaption.textContent = captions[step][frame];
            const frameDuration = step === 2 && frame === 2 ? 700 : 420;
            await new Promise((resolve) => window.setTimeout(resolve, reducedMotion.matches ? 180 : frameDuration));
        }
        if (revision !== stageRevision) return;
        terminateStep++;
        if (terminateStep < 3) {
            renderTerminate();
            setFeedback(terminateStep === 1 ? 'Intinya sudah rata. Sekarang masukkan ke konektor RJ45.' : 'Inti dan jaket sudah masuk. Sekarang crimp konektornya.', 'success');
        } else {
            terminateEnd = 1;
            setFeedback('Kedua konektor selesai dicrimp.', 'success');
            openDialogue([{ speaker: 'teacher', text: 'Rapi! Ujung A dan Ujung B dipasangi RJ45 dan dicrimp dengan cara yang sama. Pastikan urutan T568B tetap sama di kedua ujung. Sekarang kita uji kabel: hubungkan Ujung A ke MAIN dan Ujung B ke REMOTE pada LAN tester.' }], () => { if (revision === stageRevision && stage === 'terminate') setStage('tester'); });
        }
        saveProgress();
    });

    const renderTesterLeds = () => {
        document.querySelectorAll('[data-tester-leds]').forEach((container) => {
            container.replaceChildren(...Array.from({ length: 8 }, (_, index) => {
                const led = document.createElement('span');
                led.textContent = String(index + 1);
                return led;
            }));
        });
        document.querySelectorAll('[data-tester-hardware]').forEach((container) => {
            container.replaceChildren(...Array.from({ length: 8 }, (_, index) => {
                const led = document.createElement('i');
                led.dataset.testerHardwareLed = String(index + 1);
                led.setAttribute('aria-label', 'Indikator ' + (index + 1));
                return led;
            }));
        });
    };
    let selectedTesterEnd = null;
    let testerDragActive = false;
    const connectTesterEnd = (end, port) => {
        if (end !== port) {
            setFeedback('Ujung kabel tidak sesuai. Cocokkan Ujung A ke MAIN dan Ujung B ke REMOTE.', 'error');
            return;
        }
        if (end === 'main') testerMain = true;
        if (end === 'remote') testerRemote = true;
        selectedTesterEnd = null;
        document.querySelector('[data-tester-port="' + port + '"]').classList.add('is-connected');
        document.querySelector('[data-tester-port-state="' + port + '"]').textContent = 'UJUNG ' + (port === 'main' ? 'A' : 'B') + ' TERPASANG';
        document.querySelector('[data-tester-inserted="' + port + '"]').classList.add('is-visible');
        document.querySelector('[data-tester-path="' + port + '"]').classList.remove('is-hint');
        document.querySelector('[data-tester-path="' + port + '"]').classList.add('is-visible');
        const cableEnd = document.querySelector('[data-tester-end="' + end + '"]');
        cableEnd.classList.add('is-connected');
        cableEnd.setAttribute('aria-pressed', 'true');
        document.querySelector('[data-tester-power]').disabled = !(testerMain && testerRemote);
        saveProgress();
        setFeedback(testerMain && testerRemote ? 'Kedua konektor masuk ke port tester. Tekan Tes kabel.' : 'Konektor masuk ke port tester. Sekarang sambungkan ujung satunya.', 'success');
    };
    document.querySelectorAll('[data-tester-end]').forEach((endButton) => {
        endButton.addEventListener('dragstart', (event) => {
            testerDragActive = true;
            selectedTesterEnd = endButton.dataset.testerEnd;
            event.dataTransfer.setData('text/plain', selectedTesterEnd);
            event.dataTransfer.effectAllowed = 'move';
            endButton.classList.add('is-dragging');
        });
        endButton.addEventListener('dragend', () => {
            endButton.classList.remove('is-dragging');
            window.setTimeout(() => { testerDragActive = false; }, 0);
        });
        endButton.addEventListener('click', () => {
            if (testerDragActive || endButton.classList.contains('is-connected')) return;
            selectedTesterEnd = endButton.dataset.testerEnd;
            document.querySelectorAll('[data-tester-end]').forEach((button) => button.classList.toggle('is-selected', button === endButton));
            setFeedback('Ujung ' + (selectedTesterEnd === 'main' ? 'A' : 'B') + ' dipilih. Ketuk port ' + (selectedTesterEnd === 'main' ? 'MAIN' : 'REMOTE') + ' untuk memasangnya.');
        });
    });
    document.querySelectorAll('[data-tester-port]').forEach((portButton) => {
        portButton.addEventListener('dragover', (event) => { event.preventDefault(); portButton.classList.add('is-drop-target'); });
        portButton.addEventListener('dragleave', () => portButton.classList.remove('is-drop-target'));
        portButton.addEventListener('drop', (event) => {
            event.preventDefault();
            portButton.classList.remove('is-drop-target');
            connectTesterEnd(event.dataTransfer.getData('text/plain') || selectedTesterEnd, portButton.dataset.testerPort);
        });
        portButton.addEventListener('click', () => {
            if (selectedTesterEnd) connectTesterEnd(selectedTesterEnd, portButton.dataset.testerPort);
        });
    });
    const renderTesterState = () => {
        renderTesterLeds();
        document.querySelectorAll('[data-tester-end]').forEach((button) => {
            const end = button.dataset.testerEnd;
            const connected = end === 'main' ? testerMain : testerRemote;
            button.classList.toggle('is-connected', connected);
            button.setAttribute('aria-pressed', String(connected));
            document.querySelector('[data-tester-port-state="' + end + '"]').textContent = connected ? 'UJUNG ' + (end === 'main' ? 'A' : 'B') + ' TERPASANG' : 'LETAKKAN UJUNG ' + (end === 'main' ? 'A' : 'B');
            document.querySelector('[data-tester-port="' + end + '"]').classList.toggle('is-connected', connected);
            document.querySelector('[data-tester-inserted="' + end + '"]').classList.toggle('is-visible', connected);
            const cablePath = document.querySelector('[data-tester-path="' + end + '"]');
            cablePath.classList.toggle('is-visible', connected);
            cablePath.classList.toggle('is-hint', !connected);
        });
        const button = document.querySelector('[data-tester-power]');
        button.disabled = !(testerMain && testerRemote);
        button.textContent = testerPassed ? '↻ Tes ulang kabel' : '▶ Tes kabel';
        document.querySelector('[data-tester-result]').textContent = testerPassed ? 'LULUS · MAIN dan REMOTE menunjukkan urutan 1–8 yang sama.' : 'Hubungkan kedua ujung kabel, lalu tekan Tes kabel untuk memeriksa pin 1–8.';
        document.querySelector('.tester-layout').classList.toggle('is-testing', testerPassed);
        document.querySelectorAll('[data-tester-leds] span, [data-tester-hardware-led]').forEach((led) => led.classList.toggle('is-passed', testerPassed));
        if (testerPassed) showContinue('topology', 'Susun topologi →');
    };
    document.querySelector('[data-tester-power]').addEventListener('click', () => {
        if (testerInterval !== null || !testerMain || !testerRemote) return;
        const powerButton = document.querySelector('[data-tester-power]');
        const revision = stageRevision;
        const firstPass = !testerPassed;
        powerButton.disabled = true;
        powerButton.textContent = 'Menguji pin 1–8…';
        hideContinue();
        renderTesterLeds();
        document.querySelector('.tester-layout').classList.add('is-testing');
        const groups = ['[data-tester-leds="main"]', '[data-tester-leds="remote"]', '[data-tester-hardware="main"]', '[data-tester-hardware="remote"]'].map((selector) => [...document.querySelector(selector).children]);
        let pin = 0;
        const tick = () => {
            if (revision !== stageRevision) { window.clearInterval(testerInterval); testerInterval = null; return; }
            groups.forEach((leds) => leds.forEach((led) => led.classList.remove('is-on')));
            if (pin === 8) {
                window.clearInterval(testerInterval);
                testerInterval = null;
                testerPassed = true;
                groups.forEach((leds) => leds.forEach((led) => led.classList.add('is-passed')));
                powerButton.disabled = false;
                powerButton.textContent = '↻ Tes ulang kabel';
                document.querySelector('[data-tester-result]').textContent = 'LULUS · MAIN dan REMOTE menunjukkan urutan 1–8 yang sama.';
                setFeedback('Kabel straight lulus uji LAN tester!', 'success');
                showContinue('topology', 'Susun topologi →');
                if (firstPass) openDialogue([{ speaker: 'teacher', text: 'Kerja bagus! Lampu MAIN dan REMOTE menyala berurutan dari 1 sampai 8. Itu berarti sambungan setiap pin tersambung sesuai urutannya. Kabel straight siap kita gunakan untuk menghubungkan perangkat.' }]);
                return;
            }
            groups.forEach((leds) => leds[pin].classList.add('is-on'));
            document.querySelector('[data-tester-result]').textContent = 'Memeriksa pin ' + (pin + 1) + ' dari 8 · MAIN ↔ REMOTE';
            pin++;
        };
        tick();
        testerInterval = window.setInterval(tick, 420);
    });

    const cableLabels = { internet: 'Internet / ISP', switch: 'Port 1 hEX', pc: 'PC konfigurasi' };
    let selectedTopologyCable = null;
    const topologyWorkbench = document.querySelector('.topology-workbench');
    const topologyDragCue = document.querySelector('[data-topology-drag-cue]');
    let topologyDragging = false;
    let topologyDragFrame = null;
    const updateTopologyDragCue = () => {
        topologyDragFrame = null;
        const source = topologyWorkbench.querySelector('.is-hint-source');
        const target = topologyWorkbench.querySelector('.is-hint-target');
        const visible = stage === 'topology' && !topologyDragging && source && target && !document.querySelector('dialog[open]');
        topologyDragCue.hidden = !visible;
        if (!visible) return;
        const bounds = topologyWorkbench.getBoundingClientRect();
        const sourceBounds = source.getBoundingClientRect();
        const targetBounds = target.getBoundingClientRect();
        const scaleX = bounds.width / topologyWorkbench.offsetWidth;
        const scaleY = bounds.height / topologyWorkbench.offsetHeight;
        if (!scaleX || !scaleY) { topologyDragCue.hidden = true; return; }
        const startX = (sourceBounds.left + sourceBounds.width * .22 - bounds.left) / scaleX;
        const startY = (sourceBounds.top + sourceBounds.height * .48 - bounds.top) / scaleY;
        const endX = (targetBounds.left + targetBounds.width / 2 - bounds.left) / scaleX;
        const endY = (targetBounds.top + targetBounds.height / 2 - bounds.top) / scaleY;
        const midX = (startX + endX) / 2;
        topologyDragCue.querySelector('[data-topology-drag-path]').setAttribute('viewBox', '0 0 ' + topologyWorkbench.offsetWidth + ' ' + topologyWorkbench.offsetHeight);
        topologyDragCue.querySelector('[data-topology-drag-route]').setAttribute('d', `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`);
        const end = topologyDragCue.querySelector('[data-topology-drag-end]');
        end.setAttribute('cx', endX); end.setAttribute('cy', endY);
        const hand = topologyDragCue.querySelector('[data-topology-drag-hand]');
        hand.style.left = startX + 'px'; hand.style.top = startY + 'px';
        hand.style.setProperty('--topology-drag-x', (endX - startX) + 'px');
        hand.style.setProperty('--topology-drag-y', (endY - startY) + 'px');
        const label = topologyDragCue.querySelector('[data-topology-drag-label]');
        label.style.left = endX + 'px'; label.style.top = (endY + 38) + 'px';
        label.textContent = 'Masukkan ke ether' + target.dataset.topologySocket;
    };
    const scheduleTopologyDragCue = () => { if (topologyDragFrame === null) topologyDragFrame = window.requestAnimationFrame(updateTopologyDragCue); };
    new ResizeObserver(scheduleTopologyDragCue).observe(topologyWorkbench);
    const renderTopologyChecklist = () => { progressiveGuide?.refresh(); };

    const renderTopology = () => {
        renderTopologyChecklist();
        const nextPort = Object.keys(expectedPorts).find((port) => document.querySelector('[data-port="' + port + '"]').value !== expectedPorts[port]);
        const targetPort = selectedTopologyCable ? Object.keys(expectedPorts).find((port) => expectedPorts[port] === selectedTopologyCable) : nextPort;
        const targetCable = selectedTopologyCable || expectedPorts[nextPort];
        const hint = document.querySelector('[data-topology-hint]');
        hint.textContent = targetPort ? 'Seret RJ45 ' + cableLabels[targetCable] + ' ke ether' + targetPort + ' yang menyala.' : 'Semua kabel terpasang. Klik Periksa sambungan.';
        document.querySelectorAll('[data-port]').forEach((input) => {
            const socket = document.querySelector('[data-topology-socket="' + input.dataset.port + '"]');
            socket.classList.toggle('is-connected', Boolean(input.value));
            socket.classList.toggle('is-correct', input.value === expectedPorts[input.dataset.port]);
            socket.classList.toggle('is-hint-target', input.dataset.port === targetPort);
            socket.classList.remove('is-wrong');
            socket.setAttribute('aria-label', 'ether' + input.dataset.port + ': ' + (cableLabels[input.value] || 'Kosong'));
            document.querySelector('[data-port-label="' + input.dataset.port + '"]').textContent = cableLabels[input.value] || 'Kosong';
        });
        document.querySelectorAll('[data-topology-cable]').forEach((button) => {
            const port = [...document.querySelectorAll('[data-port]')].find((input) => input.value === button.dataset.topologyCable);
            button.classList.toggle('is-connected', Boolean(port));
            button.classList.toggle('is-selected', selectedTopologyCable === button.dataset.topologyCable);
            button.classList.toggle('is-hint-source', button.dataset.topologyCable === targetCable && !port);
            button.setAttribute('aria-pressed', String(selectedTopologyCable === button.dataset.topologyCable));
            button.querySelector('[data-cable-status]').textContent = port ? 'Terpasang di ether' + port.dataset.port : 'Seret RJ45 ke ether' + Object.keys(expectedPorts).find((number) => expectedPorts[number] === button.dataset.topologyCable);
        });
        scheduleTopologyDragCue();
    };
    const attachTopologyCable = (cable, port) => {
        if (!cableLabels[cable]) return;
        document.querySelectorAll('[data-port]').forEach((input) => { if (input.value === cable) input.value = ''; });
        document.querySelector('[data-port="' + port + '"]').value = cable;
        selectedTopologyCable = null;
        renderTopology();
        setFeedback(cableLabels[cable] + ' terpasang di ether' + port + '. Periksa sambungan setelah semua kabel terpasang.');
    };
    document.querySelectorAll('[data-topology-cable]').forEach((button) => {
        button.addEventListener('dragstart', (event) => { topologyDragging = true; topologyDragCue.hidden = true; selectedTopologyCable = button.dataset.topologyCable; event.dataTransfer.setData('text/plain', selectedTopologyCable); event.dataTransfer.effectAllowed = 'move'; });
        button.addEventListener('dragend', () => { topologyDragging = false; renderTopology(); });
        button.addEventListener('click', () => { selectedTopologyCable = button.dataset.topologyCable; renderTopology(); });
    });
    document.querySelectorAll('[data-topology-socket]').forEach((socket) => {
        socket.addEventListener('dragover', (event) => { event.preventDefault(); socket.classList.add('is-drop-target'); });
        socket.addEventListener('dragleave', () => socket.classList.remove('is-drop-target'));
        socket.addEventListener('drop', (event) => { event.preventDefault(); topologyDragging = false; socket.classList.remove('is-drop-target'); attachTopologyCable(event.dataTransfer.getData('text/plain'), socket.dataset.topologySocket); });
        socket.addEventListener('click', () => {
            if (selectedTopologyCable) attachTopologyCable(selectedTopologyCable, socket.dataset.topologySocket);
            else { document.querySelector('[data-port="' + socket.dataset.topologySocket + '"]').value = ''; renderTopology(); saveProgress(); }
        });
    });
    document.querySelector('[data-check-topology]').addEventListener('click', () => {
        const incorrect = [...document.querySelectorAll('[data-port]')].filter((input) => input.value !== expectedPorts[input.dataset.port]);
        incorrect.forEach((input) => document.querySelector('[data-topology-socket="' + input.dataset.port + '"]').classList.add('is-wrong'));
        if (incorrect.length) {
            window.NetGuardAudio?.play('error');
            openDialogue([{ speaker: 'teacher', text: 'Mari periksa lagi. Kabel Internet masuk ke ether1, port 1 hEX dihubungkan ke ether2, dan PC konfigurasi ke ether3. Pilih kabel lalu pindahkan ke port yang sesuai. Pembagian ini memudahkan konfigurasi berikutnya.' }]);
            return;
        }
        topologyChecked = true;
        openDialogue([{ speaker: 'teacher', text: 'Bagus! Ketiga kabel sudah terpasang pada port router yang sesuai. Ujung kabel dari ether3 masih perlu dipasang ke port LAN komputer. Kita sambungkan ujung itu sebelum menyalakan PC.' }], () => setStage('pcLan'));
    });

    const pcLanWorkbench = document.querySelector('[data-pc-lan-workbench]');
    const pcLanDragCue = document.querySelector('[data-pc-lan-drag-cue]');
    let pcLanDragging = false;
    let pcLanDragFrame = null;
    const updatePcLanDragCue = () => {
        pcLanDragFrame = null;
        const visible = stage === 'pcLan' && pcLanWorkbench.classList.contains('is-zoom-complete') && !pcLanConnected && !pcLanDragging && !document.querySelector('dialog[open]');
        pcLanDragCue.hidden = !visible;
        if (!visible) return;
        const bounds = pcLanWorkbench.getBoundingClientRect();
        const cableBounds = pcLanWorkbench.querySelector('[data-pc-lan-cable]').getBoundingClientRect();
        const socketBounds = pcLanWorkbench.querySelector('[data-pc-lan-socket]').getBoundingClientRect();
        const scaleX = bounds.width / pcLanWorkbench.offsetWidth;
        const scaleY = bounds.height / pcLanWorkbench.offsetHeight;
        if (!scaleX || !scaleY) { pcLanDragCue.hidden = true; return; }
        const startX = (cableBounds.left + cableBounds.width * .14 - bounds.left) / scaleX;
        const startY = (cableBounds.top + cableBounds.height * .5 - bounds.top) / scaleY;
        const endX = (socketBounds.left + socketBounds.width / 2 - bounds.left) / scaleX;
        const endY = (socketBounds.top + socketBounds.height / 2 - bounds.top) / scaleY;
        const midX = (startX + endX) / 2;
        pcLanDragCue.querySelector('[data-pc-lan-drag-path]').setAttribute('viewBox', '0 0 ' + pcLanWorkbench.offsetWidth + ' ' + pcLanWorkbench.offsetHeight);
        pcLanDragCue.querySelector('[data-pc-lan-drag-route]').setAttribute('d', `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`);
        const end = pcLanDragCue.querySelector('[data-pc-lan-drag-end]');
        end.setAttribute('cx', endX); end.setAttribute('cy', endY);
        const hand = pcLanDragCue.querySelector('[data-pc-lan-drag-hand]');
        hand.style.left = startX + 'px'; hand.style.top = startY + 'px';
        hand.style.setProperty('--topology-drag-x', (endX - startX) + 'px');
        hand.style.setProperty('--topology-drag-y', (endY - startY) + 'px');
        const label = pcLanDragCue.querySelector('[data-pc-lan-drag-label]');
        label.style.left = endX + 'px'; label.style.top = (endY + 46) + 'px';
    };
    const schedulePcLanDragCue = () => { if (pcLanDragFrame === null) pcLanDragFrame = window.requestAnimationFrame(updatePcLanDragCue); };
    const startPcLanZoom = () => {
        pcLanDragCue.hidden = true;
        pcLanWorkbench.classList.remove('is-zoomed', 'is-zoom-complete');
        const revision = stageRevision;
        window.setTimeout(() => {
            if (stage !== 'pcLan' || revision !== stageRevision) return;
            pcLanWorkbench.classList.add('is-zoomed');
            window.setTimeout(() => { if (stage === 'pcLan' && revision === stageRevision) { pcLanWorkbench.classList.add('is-zoom-complete'); schedulePcLanDragCue(); } }, reducedMotion.matches ? 0 : 1300);
        }, 1000);
    };
    new ResizeObserver(schedulePcLanDragCue).observe(pcLanWorkbench);
    window.addEventListener('resize', schedulePcLanDragCue);
    pcLanWorkbench.addEventListener('scroll', schedulePcLanDragCue, true);
    const renderPcLan = () => {
        const workbench = pcLanWorkbench;
        workbench.classList.toggle('is-connected', pcLanConnected);
        workbench.classList.toggle('is-cable-selected', pcLanSelected);
        const cable = document.querySelector('[data-pc-lan-cable]');
        cable.disabled = pcLanConnected;
        cable.draggable = !pcLanConnected;
        cable.setAttribute('aria-pressed', String(pcLanSelected || pcLanConnected));
        document.querySelector('[data-pc-lan-cable-status]').textContent = pcLanConnected ? 'Kedua ujung kabel sudah terpasang' : pcLanSelected ? 'Konektor dipilih. Klik port LAN pada komputer' : 'Seret ke port LAN, atau klik untuk memilih';
        document.querySelector('[data-pc-lan-status]').textContent = pcLanConnected ? '✓ ether3 router terhubung ke port LAN PC' : 'Belum terhubung ke PC';
        schedulePcLanDragCue();
    };
    const connectPcLan = () => {
        if (stage !== 'pcLan' || pcLanConnected) return;
        if (!pcLanSelected) {
            teacherResponse('Pilih dulu ujung kabel dari ether3 di sebelah kanan. Setelah itu klik port LAN komputer, atau seret konektornya langsung ke port LAN.');
            return;
        }
        pcLanConnected = true;
        pcLanSelected = false;
        renderPcLan();
        setFeedback('Konektor RJ45 terpasang. Kedua ujung kabel sekarang menghubungkan router dan PC.', 'success');
        progressiveGuide?.refresh();
        const revision = stageRevision;
        window.setTimeout(() => {
            if (revision !== stageRevision) return;
            teacherResponse('Konektor sudah masuk ke port LAN komputer. Sekarang kabel menghubungkan ether3 router dengan PC lab. Berikutnya nyalakan komputer, tunggu desktop muncul, lalu buka WinBox.', () => {
                if (revision === stageRevision) setStage('pc');
            });
        }, reducedMotion.matches ? 100 : 700);
    };
    const pcLanCable = document.querySelector('[data-pc-lan-cable]');
    const pcLanSocket = document.querySelector('[data-pc-lan-socket]');
    pcLanCable.addEventListener('click', () => {
        if (pcLanConnected) return;
        pcLanSelected = true;
        renderPcLan();
        saveProgress();
        progressiveGuide?.refresh();
    });
    pcLanCable.addEventListener('dragstart', (event) => {
        pcLanDragging = true;
        pcLanDragCue.hidden = true;
        pcLanSelected = true;
        event.dataTransfer.setData('application/x-netguard-pc-lan', 'ether3');
        event.dataTransfer.effectAllowed = 'move';
        renderPcLan();
        progressiveGuide?.refresh();
    });
    pcLanCable.addEventListener('dragend', () => { pcLanDragging = false; pcLanSocket.classList.remove('is-drop-target'); schedulePcLanDragCue(); });
    pcLanSocket.addEventListener('click', connectPcLan);
    pcLanSocket.addEventListener('dragover', (event) => {
        if (!pcLanSelected || pcLanConnected) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        pcLanSocket.classList.add('is-drop-target');
    });
    pcLanSocket.addEventListener('dragleave', () => pcLanSocket.classList.remove('is-drop-target'));
    pcLanSocket.addEventListener('drop', (event) => {
        event.preventDefault();
        pcLanDragging = false;
        pcLanSocket.classList.remove('is-drop-target');
        if (event.dataTransfer.getData('application/x-netguard-pc-lan') !== 'ether3') return;
        connectPcLan();
    });
    const rejectPcUsb = () => {
        if (stage !== 'pcLan' || pcLanConnected) return;
        teacherResponse('Itu port USB, bukan port jaringan. Konektor RJ45 dipasang pada soket LAN berbentuk kotak yang ada di sebelah kanan port USB. Pilih kabel lalu pasang pada soket bertanda LAN · RJ45.');
    };
    const pcLanUsb = document.querySelector('[data-pc-lan-wrong-port]');
    pcLanUsb.addEventListener('click', rejectPcUsb);
    pcLanUsb.addEventListener('dragover', (event) => { if (pcLanSelected) event.preventDefault(); });
    pcLanUsb.addEventListener('drop', (event) => { event.preventDefault(); if (pcLanSelected) rejectPcUsb(); });

    const renderPcState = () => {
        pcDesktop?.setAvailable(pcPowered && ['pc', 'winbox', 'config'].includes(stage));
        if (pcPowered && stage === 'pc') pcDesktop?.showDesktop();
        document.querySelector('.pc-screen__off').hidden = pcPowered || pcBooting;
        document.querySelector('.pc-screen__boot').hidden = !pcBooting;
        document.querySelector('.pc-screen__desktop').hidden = !pcPowered;
        const powerButton = document.querySelector('[data-power-pc]');
        powerButton.hidden = stage !== 'pc' || pcPowered;
        powerButton.disabled = pcBooting;
        powerButton.querySelector('[data-power-label]').textContent = pcBooting ? 'Menyalakan…' : pcPowered ? 'PC menyala' : 'Nyalakan PC';
    };
    document.querySelector('[data-power-pc]').addEventListener('click', async () => {
        if (!pcLanConnected) { setStage('pcLan'); return; }
        if (pcBooting) return;
        if (pcPowered) { renderPcState(); return; }
        const revision = stageRevision;
        pcBooting = true;
        renderPcState();
        setFeedback('PC sedang menyala. Tunggu desktop muncul…');
        await new Promise((resolve) => window.setTimeout(resolve, reducedMotion.matches ? 200 : 1800));
        if (revision !== stageRevision) return;
        pcBooting = false;
        pcPowered = true;
        renderPcState();
        setFeedback('PC siap. Klik ikon WinBox pada desktop.', 'success');
    });
    document.querySelector('[data-open-winbox]').addEventListener('click', () => { if (pcPowered) setStage('winbox'); });

    document.querySelector('[data-refresh-neighbors]').addEventListener('click', (event) => {
        const refreshButton = event.currentTarget;
        const revision = stageRevision;
        refreshButton.disabled = true;
        document.querySelector('[data-neighbor-status]').textContent = 'Discovering…';
        window.setTimeout(() => {
            refreshButton.disabled = false;
            if (revision !== stageRevision) return;
            neighborsLoaded = true;
            document.querySelector('[data-neighbor-row]').hidden = false;
            renderLoaderList();
            setFeedback('Router ditemukan. Klik MAC Address pada baris perangkat.', 'success');
        }, reducedMotion.matches ? 150 : 1000);
    });
    document.querySelector('[data-neighbor-row]').addEventListener('click', (event) => {
        if (!neighborsLoaded) return;
        macSelected = true;
        event.currentTarget.classList.add('is-selected');
        document.querySelector('[data-connect-to]').value = '48:A9:8A:1C:01:01';
        document.querySelector('[data-connect-dialog]').hidden = false;
        setFeedback('MAC Address terpilih. Periksa login lalu tekan Connect.', 'success');
    });
    document.querySelector('[data-close-connect]').addEventListener('click', () => {
        document.querySelector('[data-connect-dialog]').hidden = true;
    });
    document.querySelector('[data-connect-winbox]').addEventListener('click', () => {
        const address = document.querySelector('[data-connect-to]').value.trim();
        if (!['48:A9:8A:1C:01:01', '192.168.88.1'].includes(address)) {
            setFeedback('Refresh Neighbors lalu pilih MAC Address router terlebih dahulu.', 'error');
            return;
        }
        if (document.querySelector('[data-winbox-login]').value.trim().toLocaleLowerCase('id') !== 'admin' || document.querySelector('[data-winbox-password]').value !== '') {
            setFeedback('Sesuai perangkat latihan pada modul: login admin, password kosong.', 'error');
            return;
        }
        loginAccepted = true;
        setFeedback('WinBox terhubung ke router melalui ' + (address.includes(':') ? 'MAC Address.' : 'IP Address.'), 'success');
        const revision = stageRevision;
        window.setTimeout(() => { if (revision === stageRevision) setStage('config'); }, reducedMotion.matches ? 100 : 550);
    });

    let loaderTab = 'neighbors';
    let managedAddress = '';
    try { managedAddress = JSON.parse(localStorage.getItem(progressStorageKey + '.managed') || 'null')?.address || ''; } catch {}
    const renderLoaderList = () => {
        const query = document.querySelector('[data-loader-find]').value.trim().toLowerCase();
        document.querySelectorAll('[data-loader-tab]').forEach((button) => button.setAttribute('aria-selected', String(button.dataset.loaderTab === loaderTab)));
        const neighbor = document.querySelector('[data-neighbor-row]');
        const managed = document.querySelector('[data-managed-row]');
        document.querySelector('[data-managed-address]').textContent = managedAddress;
        neighbor.hidden = loaderTab !== 'neighbors' || !neighborsLoaded || !neighbor.textContent.toLowerCase().includes(query);
        managed.hidden = loaderTab !== 'managed' || !managedAddress || !managed.textContent.toLowerCase().includes(query);
        document.querySelector('[data-refresh-neighbors]').hidden = loaderTab !== 'neighbors';
        document.querySelector('[data-loader-remove]').hidden = loaderTab !== 'managed';
        document.querySelector('[data-loader-remove]').disabled = !managedAddress;
        document.querySelector('[data-neighbor-status]').textContent = !neighbor.hidden || !managed.hidden ? '1 item' : '0 items';
    };
    document.querySelectorAll('[data-loader-tab]').forEach((button) => button.addEventListener('click', () => { loaderTab = button.dataset.loaderTab; renderLoaderList(); }));
    document.querySelector('[data-loader-find]').addEventListener('input', renderLoaderList);
    document.querySelector('[data-loader-add]').addEventListener('click', () => {
        const address = document.querySelector('[data-connect-to]').value.trim();
        if (!['48:A9:8A:1C:01:01', '192.168.88.1'].includes(address)) { setFeedback('Pilih alamat router dari Neighbors sebelum menyimpan koneksi.', 'error'); return; }
        managedAddress = address;
        try { localStorage.setItem(progressStorageKey + '.managed', JSON.stringify({ address })); } catch {}
        loaderTab = 'managed'; renderLoaderList();
    });
    document.querySelector('[data-loader-remove]').addEventListener('click', () => {
        managedAddress = '';
        try { localStorage.removeItem(progressStorageKey + '.managed'); } catch {}
        renderLoaderList();
    });
    document.querySelector('[data-managed-row]').addEventListener('click', (event) => {
        document.querySelector('[data-connect-to]').value = managedAddress;
        document.querySelector('[data-winbox-login]').value = 'admin';
        macSelected = true; event.currentTarget.classList.add('is-selected');
    });
    document.querySelector('[data-neighbor-row]').addEventListener('click', (event) => {
        const column = event.target.closest('span');
        document.querySelector('[data-connect-to]').value = column === event.currentTarget.children[1] ? '192.168.88.1' : '48:A9:8A:1C:01:01';
    });

    let activeConfigPanel = 'home';
    let windowOrder = 5;
    const minimizedWindows = new Set();
    const windowTitles = { identity: 'Identity', interfaces: 'Interface List', edit: 'Interface' };
    const renderWindowTaskbar = () => {
        const taskbar = document.querySelector('[data-window-taskbar]');
        taskbar.replaceChildren(...[...minimizedWindows].map((name) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = windowTitles[name];
            button.setAttribute('aria-label', 'Pulihkan jendela ' + windowTitles[name]);
            button.addEventListener('click', () => showConfigPanel(name, true));
            return button;
        }));
    };
    const closeConfigWindow = (name, minimize = false) => {
        document.querySelector('[data-config-panel="' + name + '"]').hidden = true;
        if (!minimize && name === 'identity') document.querySelector('[data-identity-input]').value = identitySaved ? 'Router' : 'MikroTik';
        if (!minimize && name === 'edit' && editingInterface) document.querySelector('[data-interface-input]').value = document.querySelector('[data-interface-name="' + editingInterface + '"]').textContent;
        if (minimize) minimizedWindows.add(name);
        else minimizedWindows.delete(name);
        activeConfigPanel = 'home';
        renderWindowTaskbar();
        saveProgress();
    };
    document.querySelectorAll('.winbox-child[data-config-panel]').forEach((node) => {
        node.hidden = true; node.removeAttribute('data-user-open');
    });
    const configurationLearning = document.querySelector('[data-configuration-learning]');
    let pendingConfigurationPanel = null;
    const showConfigurationLearning = (panel) => {
        pendingConfigurationPanel = panel;
        const template = document.querySelector('[data-configuration-concept="' + panel + '"]');
        document.querySelector('[data-configuration-learning-body]').replaceChildren(template.content.cloneNode(true));
        document.querySelector('[data-start-configuration-practice]').textContent = panel === 'identity' ? 'Mulai mengatur Identity →' : 'Mulai menamai interface →';
        if (!configurationLearning.open) configurationLearning.showModal();
    };
    document.querySelector('[data-close-configuration-learning]').addEventListener('click', () => configurationLearning.close());
    document.querySelector('[data-start-configuration-practice]').addEventListener('click', () => {
        const panel = pendingConfigurationPanel;
        configurationLearning.close();
        if (!panel) return;
        explainedConfiguration.add('material-' + panel);
        if (panel === 'identity') showConfigPanel('home');
        setFeedback(panel === 'identity' ? 'Sekarang buka System → Identity sendiri, lalu ubah Name dari MikroTik menjadi Router.' : 'Sekarang klik Interfaces sendiri, lalu buka properti ether1, ether2, dan ether3 untuk mengganti namanya.');
    });

    const showConfigPanel = (panel, userInitiated = false) => {
        if (windowTitles[panel] && !userInitiated) return;
        if (userInitiated && ['identity', 'interfaces'].includes(panel) && !explainedConfiguration.has('material-' + panel)) {
            showConfigurationLearning(panel);
            return;
        }
        document.querySelector('[data-config-panel="home"]').hidden = false;
        if (panel === 'home') {
            document.querySelectorAll('.winbox-child[data-config-panel]').forEach((node) => {
                node.hidden = true; node.removeAttribute('data-user-open');
            });
            minimizedWindows.clear();
        }
        const ipMenu = document.querySelector('[data-ip-menu]');
        const ipButton = document.querySelector('[data-config-nav="ip"]');
        if (panel === 'ip') {
            const wasOpen = !ipMenu.hidden;
            document.querySelector('[data-system-menu]').hidden = true;
            document.querySelector('[data-config-nav="system"]').setAttribute('aria-expanded', 'false');
            ipMenu.hidden = wasOpen;
            ipButton.setAttribute('aria-expanded', String(!wasOpen));
            return;
        }
        ipMenu.hidden = true;
        ipButton.setAttribute('aria-expanded', 'false');
        const systemMenu = document.querySelector('[data-system-menu]');
        const systemButton = document.querySelector('[data-config-nav="system"]');
        if (panel === 'system') {
            systemMenu.hidden = !systemMenu.hidden;
            systemButton.setAttribute('aria-expanded', String(!systemMenu.hidden));
            return;
        }
        systemMenu.hidden = true;
        systemButton.setAttribute('aria-expanded', 'false');
        if (panel === 'identity') document.querySelector('[data-identity-input]').value = identitySaved ? 'Router' : 'MikroTik';
        if (windowTitles[panel]) {
            const target = document.querySelector('[data-config-panel="' + panel + '"]');
            target.setAttribute('data-user-open', 'true');
            target.hidden = false;
            target.style.zIndex = String(++windowOrder);
            minimizedWindows.delete(panel);
        }
        activeConfigPanel = panel;
        document.querySelectorAll('[data-config-nav]').forEach((button) => button.classList.toggle('is-active', button.dataset.configNav === panel));
        renderWindowTaskbar();
        saveProgress();
    };
    document.querySelector('[data-config-nav="system"]').setAttribute('aria-expanded', 'false');
    document.addEventListener('pointerdown', (event) => {
        if (event.target.closest('[data-system-menu], [data-config-nav="system"], [data-ip-menu], [data-config-nav="ip"]')) return;
        document.querySelector('[data-ip-menu]').hidden = true;
        document.querySelector('[data-config-nav="ip"]').setAttribute('aria-expanded', 'false');
        document.querySelector('[data-system-menu]').hidden = true;
        document.querySelector('[data-config-nav="system"]').setAttribute('aria-expanded', 'false');
    });
    document.querySelectorAll('.winbox-child[data-config-panel]').forEach((windowNode) => {
        const name = windowNode.dataset.configPanel;
        const titlebar = windowNode.querySelector('header');
        const controls = titlebar.lastElementChild?.tagName === 'SPAN' && !titlebar.lastElementChild.hasAttribute('data-edit-title') ? titlebar.lastElementChild : document.createElement('span');
        controls.className = 'winbox-window-controls';
        controls.replaceChildren();
        [['minimize', '−', 'Minimalkan'], ['maximize', '□', 'Maksimalkan / pulihkan'], ['close', '×', 'Tutup']].forEach(([action, icon, label]) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = icon;
            button.setAttribute('aria-label', label + ' ' + windowTitles[name]);
            button.addEventListener('click', (event) => {
                event.stopPropagation();
                if (action === 'maximize') windowNode.classList.toggle('is-maximized');
                else closeConfigWindow(name, action === 'minimize');
            });
            controls.append(button);
        });
        titlebar.append(controls);
        windowNode.addEventListener('pointerdown', () => { windowNode.style.zIndex = String(++windowOrder); activeConfigPanel = name; });
        let drag = null;
        titlebar.addEventListener('pointerdown', (event) => {
            if (event.target.closest('button') || windowNode.classList.contains('is-maximized')) return;
            const box = windowNode.getBoundingClientRect();
            const desktop = windowNode.parentElement.getBoundingClientRect();
            drag = { x: event.clientX, y: event.clientY, left: box.left - desktop.left, top: box.top - desktop.top };
            titlebar.setPointerCapture(event.pointerId);
            event.preventDefault();
        });
        titlebar.addEventListener('pointermove', (event) => {
            if (!drag) return;
            const desktop = windowNode.parentElement;
            const left = Math.max(0, Math.min(desktop.clientWidth - windowNode.offsetWidth, drag.left + event.clientX - drag.x));
            const top = Math.max(0, Math.min(desktop.clientHeight - windowNode.offsetHeight - 32, drag.top + event.clientY - drag.y));
            windowNode.style.left = left + 'px';
            windowNode.style.top = top + 'px';
        });
        titlebar.addEventListener('pointerup', () => { drag = null; });
        titlebar.addEventListener('pointercancel', () => { drag = null; });
        titlebar.addEventListener('lostpointercapture', () => { drag = null; });
        if (name !== 'interfaces') {
            const cancel = document.createElement('button');
            cancel.type = 'button';
            cancel.textContent = 'Cancel';
            cancel.addEventListener('click', () => closeConfigWindow(name));
            const actions = windowNode.querySelector('.winbox-child__actions');
            actions.insertBefore(cancel, actions.children[1] || null);
        }
    });
    pcDesktop = window.NetGuardPcDesktop.create({
        onOpenWinbox: () => {
            if (stage === 'pc' && pcPowered) setStage('winbox');
            else document.querySelectorAll('.routeros, .winbox-window').forEach((app) => { app.hidden = false; });
        },
        onError: (text) => teacherResponse(text),
    });
    document.querySelectorAll('.routeros, .winbox-window').forEach((app) => {
        const titlebar = app.querySelector(':scope > header');
        const controls = titlebar.lastElementChild;
        controls.className = 'winbox-window-controls';
        controls.replaceChildren();
        [['minimize', '−', 'Minimalkan WinBox'], ['maximize', '□', 'Pulihkan / maksimalkan WinBox'], ['close', '×', 'Tutup WinBox']].forEach(([action, symbol, label]) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = symbol;
            button.setAttribute('aria-label', label);
            button.addEventListener('click', () => {
                if (action === 'maximize') app.classList.toggle('is-app-restored');
                else { app.hidden = true; pcDesktop.showDesktop(); }
            });
            controls.append(button);
        });
    });
    document.querySelectorAll('[data-config-nav]').forEach((button) => {
        button.addEventListener('click', () => showConfigPanel(button.dataset.configNav, true));
    });
    const teacherResponse = (text, onComplete = null) => openDialogue([{ speaker: 'teacher', text }], onComplete);
    const saveIdentity = (event) => {
        if (document.querySelector('[data-identity-input]').value.trim().toLocaleLowerCase('id') !== 'router') {
            setFeedback('Gunakan nama Router; huruf besar atau kecil bebas.', 'error');
            teacherResponse('Nama perangkat utama harus Router. Kamu boleh menulis router, Router, atau ROUTER. Periksa ejaannya, lalu simpan lagi.');
            return;
        }
        identitySaved = true;
        document.querySelector('[data-router-identity]').textContent = 'Router';
        document.querySelector('[data-config-check="identity"]').classList.add('is-done');
        document.querySelector('[data-config-check="identity"]').textContent = '✓ Identity: Router';
        if (event.currentTarget.textContent === 'OK') closeConfigWindow('identity');
        setFeedback('Identity Router tersimpan. Buka Interfaces untuk menamai port.', 'success');
        updateConfigCompletion();
        if (Object.values(interfaceSaved).every(Boolean) && !configCelebrated) celebrateConfiguration();
        else teacherResponse('Bagus, Identity Router sudah tersimpan. Sebelum menamai port, baca materi berikutnya terlebih dahulu.', () => {
            if (!explainedConfiguration.has('material-interfaces')) showConfigurationLearning('interfaces');
        });
    };
    document.querySelectorAll('[data-save-identity]').forEach((button) => button.addEventListener('click', saveIdentity));
    document.querySelectorAll('[data-edit-interface]').forEach((button) => {
        const openInterface = () => {
            editingInterface = button.dataset.editInterface;
            document.querySelector('[data-edit-title]').textContent = 'Interface <' + editingInterface + '>';
            document.querySelector('[data-interface-input]').value = document.querySelector('[data-interface-name="' + editingInterface + '"]').textContent;
            document.querySelector('[data-interface-mac]').value = '48:A9:8A:1C:01:0' + editingInterface.slice(-1);
            showConfigPanel('edit', true);
            document.querySelector('[data-interface-input]').focus();
            saveProgress();
        };
        button.title = 'Klik dua kali untuk mengubah interface';
        button.addEventListener('click', (event) => {
            document.querySelectorAll('[data-edit-interface]').forEach((row) => row.classList.toggle('is-selected', row === button));
            if (event.detail === 0) openInterface();
        });
        button.addEventListener('dblclick', openInterface);
        button.addEventListener('pointerup', (event) => { if (event.pointerType === 'touch') openInterface(); });
    });
    document.querySelector('[data-interface-find]').addEventListener('input', (event) => {
        const query = event.currentTarget.value.trim().toLowerCase();
        let matches = 0;
        document.querySelectorAll('.interface-list__row, .interface-list__static').forEach((row) => {
            row.hidden = !row.textContent.toLowerCase().includes(query);
            if (!row.hidden) matches++;
        });
        document.querySelector('[data-interface-count]').textContent = matches + ' items';
    });
    const interfacePurposes = { ether1: 'jalur menuju Internet', ether2: 'jalur VLAN menuju hEX', ether3: 'jalur lokal menuju PC konfigurasi' };
    const saveInterface = (event) => {
        if (!editingInterface) return;
        const value = document.querySelector('[data-interface-input]').value.trim();
        const expected = expectedNames[editingInterface];
        if (value.toLocaleLowerCase('id') !== expected.toLocaleLowerCase('id')) {
            setFeedback('Saran nama: ' + expected, 'error');
            teacherResponse('Sebaiknya beri nama ' + expected + '. Port ' + editingInterface + ' kita gunakan sebagai ' + interfacePurposes[editingInterface] + '. Nama yang menjelaskan fungsi port akan memudahkan konfigurasi dan pemeriksaan jaringan nanti. Silakan sesuaikan kolom Name.');
            return;
        }
        interfaceSaved[editingInterface] = true;
        document.querySelector('[data-interface-name="' + editingInterface + '"]').textContent = expected;
        document.querySelector('[data-config-check="' + editingInterface + '"]').classList.add('is-done');
        document.querySelector('[data-config-check="' + editingInterface + '"]').textContent = '✓ ' + expected;
        if (event.currentTarget.textContent === 'OK') closeConfigWindow('edit');
        setFeedback(value + ' berhasil disimpan.', 'success');
        updateConfigCompletion();
        if (identitySaved && Object.values(interfaceSaved).every(Boolean) && !configCelebrated) celebrateConfiguration();
        else teacherResponse('Tepat! ' + value + ' sudah tersimpan. Sekarang fungsi port ini mudah dikenali. Periksa penamaan port yang lain sampai semua sesuai rancangan.');
    };
    document.querySelectorAll('[data-save-interface]').forEach((button) => button.addEventListener('click', saveInterface));
    document.querySelector('[data-quiz-form]').addEventListener('change', () => { evaluation.clear(); evaluationResult = null; saveProgress(); });
    document.querySelector('[data-open-quiz]').addEventListener('click', () => quizDialog.showModal());
    document.querySelector('[data-close-quiz]').addEventListener('click', () => quizDialog.close());
    document.querySelector('[data-open-finish]').addEventListener('click', () => evaluation.showFinish());
    document.querySelector('[data-close-finish]').addEventListener('click', () => quizDialog.close());
    document.querySelector('[data-identity-input]').addEventListener('input', saveProgress);
    document.querySelector('[data-interface-input]').addEventListener('input', saveProgress);
    function updateConfigCompletion() {
        renderConfigurationChecklist();
        if (identitySaved && Object.values(interfaceSaved).every(Boolean)) {
            teacherText.textContent = 'Semua konfigurasi awal selesai. Kerja bagus!';
            showContinue('quiz', 'Kerjakan evaluasi →');
        }
    }
    function celebrateConfiguration() {
        openDialogue([
            { speaker: 'teacher', text: 'Hebat! Kamu sudah menyelesaikan seluruh praktik Chapter 1. Kabel straight lulus uji, perangkat tersambung pada port yang benar, dan WinBox berhasil dipakai untuk mengatur nama router serta interface.' },
            { speaker: 'teacher', text: 'Bapak bangga dengan ketelitianmu. Fondasi jaringan sekolah sudah siap. Sekarang kita lanjut ke evaluasi untuk memastikan kamu memahami alasan di balik setiap langkah tadi. Klik Kerjakan evaluasi saat kamu siap.' },
        ], () => { configCelebrated = true; updateConfigCompletion(); saveProgress(); });
    }

    document.querySelector('[data-quiz-form]').addEventListener('submit', async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const answers = Array.from({ length: 5 }, (_, index) => form.querySelector('input[name="answer-' + (index + 1) + '"]:checked'));
        if (answers.some((answer) => !answer)) {
            evaluation.showError('Jawab semua lima soal sebelum menyimpan hasil.');
            return;
        }
        const submit = document.querySelector('[data-submit-quiz]');
        submit.disabled = true;
        submit.textContent = 'Menyimpan hasil...';
        evaluation.clear();
        const saveController = new AbortController();
        const saveTimeout = window.setTimeout(() => saveController.abort(), 15000);
        try {
            const response = await fetch(scene.dataset.completeUrl, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                },
                credentials: 'same-origin',
                signal: saveController.signal,
                body: JSON.stringify({ answers: answers.map((answer) => Number(answer.value)) }),
            });
            if (!response.headers.get('content-type')?.includes('application/json')) {
                throw new Error('Respons server bukan JSON.');
            }
            const result = await response.json();
            const summary = evaluation.showResult(result);
            if (summary) { evaluationResult = summary; saveProgress(); }
            if (!response.ok) {
                if (!summary) evaluation.showError(result.message || 'Hasil belum dapat disimpan. Coba lagi.');
                quizDialog.scrollTo({ top: 0, behavior: 'auto' });
                return;
            }
            setStage('finish');
        } catch (error) {
            if (error.name === 'AbortError') {
                evaluation.showError('Server belum merespons. Periksa koneksi lalu klik Selesai untuk mencoba lagi.');
            } else {
                evaluation.showError('Hasil belum dapat disimpan. Periksa koneksi lalu klik Selesai untuk mencoba lagi.');
            }
        } finally {
            window.clearTimeout(saveTimeout);
            submit.disabled = false;
            submit.textContent = 'Selesai';
        }
    });

    const restoreProgress = () => {
        if (!savedProgress) {
            synopsisIndex = 0;
            renderSynopsisScene();
            setStage('story');
            return;
        }

        synopsisIndex = Math.max(0, Math.min(synopsisScenes.length, Number(savedProgress.synopsisIndex) || 0));
        if (savedProgress.stage === 'story') {
            scene.classList.add('is-prologue');
            prologue.hidden = false;
            if (savedProgress.openingDialogue) {
                synopsis.hidden = true;
                openDialogue(openingDialogue, () => {
                    scene.classList.remove('is-prologue');
                    shownMissionDialogue.add('devices');
                    setStage('devices');
                });
            } else {
                synopsis.hidden = false;
                renderSynopsisScene();
            }
            return;
        }

        if (Array.isArray(savedProgress.visitedDevices)) {
            savedProgress.visitedDevices.forEach((device) => {
                if (deviceInfo[device]) visitedDevices.add(device);
            });
        }
        prepStep = Math.max(0, Math.min(3, Number(savedProgress.prepStep) || 0));
        wireEnd = 0;
        if (Array.isArray(savedProgress.wirePlacements)) {
            savedProgress.wirePlacements.slice(0, 2).forEach((placements, end) => {
                if (!Array.isArray(placements)) return;
                wirePlacements[end] = Array.from({ length: 8 }, (_, index) => {
                    const color = placements[index];
                    return colors.some((entry) => entry.id === color) ? color : null;
                });
            });
        }
        wirePlacements.forEach((placements, end) => {
            const savedHistory = Array.isArray(savedProgress.wireHistory?.[end]) ? savedProgress.wireHistory[end] : [];
            wireHistory[end] = [...new Set([...savedHistory, ...placements.map((color, index) => color ? index : -1)])]
                .filter((index) => Number.isInteger(index) && index >= 0 && index < 8 && placements[index]);
        });
        terminateEnd = savedProgress.terminateEnd === 1 ? 1 : 0;
        terminateStep = Math.max(0, Math.min(3, Number(savedProgress.terminateStep) || 0));
        wireVerified[0] = Boolean(savedProgress.wireVerified?.[0] || wireEnd === 1);
        wireVerified[1] = Boolean(savedProgress.wireVerified?.[1]);
        testerMain = Boolean(savedProgress.testerMain);
        testerRemote = Boolean(savedProgress.testerRemote);
        testerPassed = Boolean(savedProgress.testerPassed);
        pcPowered = Boolean(savedProgress.pcPowered);
        pcLanConnected = typeof savedProgress.pcLanConnected === 'boolean' ? savedProgress.pcLanConnected : ['pc', 'winbox', 'config', 'quiz', 'finish'].includes(savedProgress.stage);
        configCelebrated = Boolean(savedProgress.configCelebrated);
        neighborsLoaded = Boolean(savedProgress.neighborsLoaded);
        macSelected = Boolean(savedProgress.macSelected);
        identitySaved = Boolean(savedProgress.identitySaved);
        interfaceSaved.ether1 = Boolean(savedProgress.interfaceSaved?.ether1);
        interfaceSaved.ether2 = Boolean(savedProgress.interfaceSaved?.ether2);
        interfaceSaved.ether3 = Boolean(savedProgress.interfaceSaved?.ether3);
        editingInterface = ['ether1', 'ether2', 'ether3'].includes(savedProgress.editingInterface) ? savedProgress.editingInterface : null;

        if (savedProgress.stage === 'terminate' && (terminateEnd === 1 || terminateStep >= 3)) {
            savedProgress.stage = 'tester';
            terminateEnd = 1;
            terminateStep = 3;
        }

        document.querySelectorAll('[data-port]').forEach((port) => {
            port.value = savedProgress.portSelections?.[port.dataset.port] || '';
        });
        document.querySelector('[data-identity-input]').value = savedProgress.identityInput || '';
        document.querySelector('[data-interface-input]').value = savedProgress.interfaceInput || '';
        Object.entries(savedProgress.interfaceNames || {}).forEach(([name, value]) => {
            const nameNode = document.querySelector('[data-interface-name="' + name + '"]');
            if (nameNode && ['ether1', 'ether2', 'ether3'].includes(name)) nameNode.textContent = value;
        });
        (savedProgress.quizAnswers || []).forEach((answer, index) => {
            if (answer === null || answer === undefined) return;
            const option = document.querySelector('[data-quiz-form] input[name="answer-' + (index + 1) + '"][value="' + answer + '"]');
            if (option) option.checked = true;
        });

        scene.classList.remove('is-prologue');
        prologue.hidden = true;
        synopsis.hidden = true;
        dialogue.hidden = true;
        shownMissionDialogue.add(savedProgress.stage);
        setStage(savedProgress.stage);

        if (savedProgress.stage === 'devices') {
            document.querySelectorAll('[data-device]').forEach((button) => {
                button.classList.toggle('is-visited', visitedDevices.has(button.dataset.device));
                button.classList.toggle('is-selected', button.dataset.device === savedProgress.selectedDevice);
            });
            if (visitedDevices.size === 7) showContinue('topologyLesson', 'Lihat topologi jaringan →');
        }
        if (savedProgress.stage === 'prep') {
            renderPreparationActions();
            const prepWorkbench = document.querySelector('[data-prep-workbench]');
            const prepPhase = ['coil', 'cut', 'stripped', 'straight'][prepStep];
            prepWorkbench.dataset.phase = prepPhase;
            const prepTitles = ['Kabel masih tergulung', 'Kabel dipotong sesuai kebutuhan', 'Empat pasang inti masih terpilin rapi', 'Delapan inti lurus, belum berurutan'];
            const prepNotes = ['Potong kabel sesuai panjang yang dibutuhkan.', 'Berikutnya kupas jaket luar memakai bilah pada tang crimping.', 'Jaket terbuka tanpa melukai inti. Berikutnya urai dan luruskan.', 'Sekarang susun urutan warnanya pada puzzle T568B.'];
            prepWorkbench.querySelector('[data-prep-visual-title]').textContent = prepTitles[prepStep];
            prepWorkbench.querySelector('[data-prep-visual-note]').textContent = prepNotes[prepStep];

        }
        if (savedProgress.stage === 'tester') {
            document.querySelectorAll('[data-tester-end]').forEach((button) => {
                const end = button.dataset.testerEnd;
                const isConnected = end === 'main' ? testerMain : testerRemote;
                button.classList.toggle('is-connected', isConnected);
                button.setAttribute('aria-pressed', String(isConnected));
                if (isConnected) {
                    document.querySelector('[data-tester-port="' + end + '"]').classList.add('is-connected');
                    document.querySelector('[data-tester-port-state="' + end + '"]').textContent = 'UJUNG ' + (end === 'main' ? 'A' : 'B') + ' TERPASANG';
                    document.querySelector('[data-tester-inserted="' + end + '"]').classList.add('is-visible');
                    document.querySelector('[data-tester-path="' + end + '"]').classList.add('is-visible');
                }
            });
            const powerButton = document.querySelector('[data-tester-power]');
            powerButton.disabled = !(testerMain && testerRemote);
            if (testerPassed) {
                document.querySelector('.tester-layout').classList.add('is-testing');
                document.querySelectorAll('[data-tester-leds] span').forEach((led) => led.classList.add('is-passed'));
                document.querySelectorAll('[data-tester-hardware-led]').forEach((led) => led.classList.add('is-passed'));
                document.querySelector('[data-tester-result]').textContent = 'LULUS · MAIN dan REMOTE menunjukkan urutan 1–8 yang sama. Kabel straight siap digunakan.';
                showContinue('topology', 'Susun topologi →');
            }
        }
        if (savedProgress.stage === 'pc' && pcPowered) {
            document.querySelector('.pc-screen__off').hidden = true;
            document.querySelector('.pc-screen__boot').hidden = true;
            document.querySelector('.pc-screen__desktop').hidden = false;
            renderPcState();
        }
        if (savedProgress.stage === 'winbox') {
            const neighborRow = document.querySelector('[data-neighbor-row]');
            neighborRow.hidden = !neighborsLoaded;
            document.querySelector('[data-neighbor-status]').textContent = neighborsLoaded ? '1 item' : '0 items';
            if (macSelected) {
                neighborRow.classList.add('is-selected');
                document.querySelector('[data-connect-to]').value = '48:A9:8A:1C:01:01';
                document.querySelector('[data-connect-dialog]').hidden = false;
            }
        }
        if (savedProgress.stage === 'config') {
            document.querySelector('[data-router-identity]').textContent = identitySaved ? 'Router' : 'MikroTik';
            const identityCheck = document.querySelector('[data-config-check="identity"]');
            identityCheck.classList.toggle('is-done', identitySaved);
            identityCheck.textContent = identitySaved ? '✓ Identity: Router' : '○ Identity: Router';
            Object.entries(interfaceSaved).forEach(([name, isSaved]) => {
                const check = document.querySelector('[data-config-check="' + name + '"]');
                check.classList.toggle('is-done', isSaved);
                check.textContent = isSaved ? '✓ ' + expectedNames[name] : '○ ' + expectedNames[name];
            });
            if (editingInterface) {
                document.querySelector('[data-edit-title]').textContent = 'Interface <' + editingInterface + '>';
                document.querySelector('[data-interface-mac]').value = '48:A9:8A:1C:01:0' + editingInterface.slice(-1);
            }
            showConfigPanel('home');
            updateConfigCompletion();
        }

        saveProgress();
    };

    navbar.bindAutosave?.(saveProgress);

    evaluationResult = evaluation.showResult(savedProgress?.evaluationResult || (savedProgress?.stage === 'finish' ? { correctAnswers: 5, totalQuestions: 5 } : null));
    restoreProgress();
    renderLoaderList();
    const getChapterOneGuidePlan = () => {
        const visible = (selector) => Boolean(document.querySelector(selector) && !document.querySelector(selector).hidden);
        const field = (selector) => document.querySelector(selector)?.value.trim() || '';
        if (stage === 'devices') return [...document.querySelectorAll('[data-device]')].map((card) => [
            'Klik kartu ' + card.querySelector('b').textContent + ' di sebelah kiri. Perhatikan gambar dan dengarkan penjelasan Pak Amat.\n\nSetelah kartu dibuka, alat ditandai ✓ hijau.', visitedDevices.has(card.dataset.device),
        ]);
        if (stage === 'prep') return [
            ['Yuk, mulai dengan memotong kabel. Klik tombol biru 1. Potong kabel di bawah gambar.\n\nKita sesuaikan panjang kabelnya sebelum memasang konektor.', prepStep >= 1],
            ['Sekarang buka bagian luarnya. Klik 2. Kupas jaket kabel untuk memakai bilah tang crimping.\n\nKupas secukupnya agar empat pasang inti terlihat tanpa melukai tembaganya.', prepStep >= 2],
            ['Jaketnya sudah terbuka. Klik 3. Luruskan inti agar delapan kabel kecilnya siap disusun.\n\nKalau sudah, pilih Lanjut ke susun warna. Kita akan menyusun kedua ujung kabel dengan urutan T568B.', prepStep >= 3],
        ];
        if (stage === 'wiring') return [
            ['Susun delapan warna dari pin 1 sampai 8. Klik warna untuk mengisi pin kosong, atau seret ke pin tujuan.\n\nPada kabel straight, urutan warna Ujung A dan Ujung B harus sama-sama T568B.', wirePlacements[0].every((color, index) => color === colors[index].id)],
            ['Klik Periksa urutan untuk mengecek susunan warnanya.\n\nSetelah itu, kita pasang konektor RJ45 pada masing-masing ujung.', wireVerified.every(Boolean)],
        ];
        if (stage === 'terminate') return terminateSteps.map((step, index) => [
            step.description + '\n\nPerhatikan gambar, lalu klik ' + step.action + '. Cara pemasangan RJ45 pada Ujung A dan Ujung B sama; urutan warna keduanya tetap T568B.', terminateStep > index,
        ]);
        if (stage === 'tester') return [
            ['Klik konektor Ujung A, lalu klik port MAIN pada LAN tester. Kamu juga bisa menyeret konektor ke port.\n\nPastikan ujung masuk ke port MAIN sebelum menyambungkan ujung satunya.', testerMain],
            ['Klik konektor Ujung B, lalu klik port REMOTE pada LAN tester, atau seret ke port tersebut.\n\nTombol Tes kabel baru dapat digunakan setelah kedua konektor terpasang.', testerRemote],
            ['Klik Tes kabel. Tunggu lampu MAIN dan REMOTE menyala berurutan dari 1 sampai 8.\n\nHasil yang benar menampilkan LULUS dengan urutan yang sama di kedua sisi. Setelah lulus, klik Susun topologi untuk menyambungkan perangkat.', testerPassed],
        ];
        if (stage === 'topology') return [
            ...[['1', 'internet', 'Internet / ISP'], ['2', 'switch', 'Port 1 hEX'], ['3', 'pc', 'PC konfigurasi']].map(([port, cable, name]) => [
                'Klik kabel ' + name + ' di sebelah kanan gambar router, lalu klik lubang ether' + port + ' pada hAP. Kamu juga bisa menyeret kabel ke lubang tersebut.\n\nJika salah port, klik port yang terisi untuk mencabut, lalu pasang kembali. Nama kabel harus muncul pada ether' + port + '.', field('[data-port="' + port + '"]') === cable,
            ]),
            ['Klik Periksa sambungan setelah tiga kabel terpasang. Internet harus di ether1, hEX di ether2, dan PC di ether3.\n\nJika Pak Amat memberi koreksi, pindahkan kabel yang salah lalu periksa kembali.', topologyChecked],
        ];
        if (stage === 'pcLan') return [
            ['Klik ujung kabel dari ether3 di sebelah kanan untuk memilih konektor RJ45. Kamu juga bisa langsung menyeretnya ke komputer.', pcLanSelected || pcLanConnected],
            ['Cari soket LAN bertanda LAN · RJ45 pada bagian belakang komputer. Klik soket itu untuk memasang konektor yang dipilih, atau lepaskan kabel yang diseret di atasnya. Tunggu konektor terlihat terpasang.', pcLanConnected],
        ];
        if (stage === 'pc') return [
            ['Tekan tombol power di bawah langkah-langkah, lalu tunggu komputer menyala.\n\nLangkah selesai setelah desktop muncul. Jangan tekan berulang kali saat tombol masih bertuliskan Menyalakan.', pcPowered],
            ['Klik ikon WinBox pada desktop PC. Command Prompt juga tersedia untuk memeriksa komputer, tetapi tahap ini dimulai dari WinBox. Jendela koneksi router akan terbuka.\n\nSelanjutnya kita mencari router melalui tab Neighbors.', false],
        ];
        if (stage === 'winbox') return [
            ['Pada jendela WinBox, pilih tab Neighbors lalu klik Refresh. Tunggu sampai baris router muncul dalam tabel.\n\nJika tabel masih kosong, klik Refresh lagi dan tunggu proses pencarian selesai.', neighborsLoaded],
            ['Klik MAC Address 48:A9:8A:1C:01:01 pada baris router. Periksa kotak Connect To di bagian atas: alamat tersebut harus terisi.\n\nPilih alamat MAC agar koneksi dapat dilakukan sebelum pengaturan IP selesai.', macSelected, "[data-neighbor-row]"],
            ['Pastikan Login berisi admin dan Password kosong. Klik Connect di sebelah kotak Connect To.\n\nJika muncul koreksi, periksa alamat tujuan dan kedua kolom login, lalu klik Connect lagi.', loginAccepted, "[data-connect-winbox]"],
        ];
        if (stage === 'config') return [
            ['Klik System pada menu kiri WinBox, lalu pilih Identity. Jendela Identity akan terbuka.\n\nNama router diatur melalui menu ini.', identitySaved || visible('[data-config-panel="identity"]')],
            ['Pada jendela Identity, ubah kolom Name dari MikroTik menjadi Router. Huruf besar atau kecil bebas. Klik OK untuk menyimpan.', identitySaved, [{ selector: '[data-identity-input]', expected: 'Router', caseInsensitive: true },"[data-save-identity]"]],
            ...['ether1', 'ether2', 'ether3'].flatMap((name) => {
                const target = { ether1: 'ether1-internet', ether2: 'ether2-vlan', ether3: 'ether3-local' }[name];
                return [
                    [(visible('[data-config-panel="interfaces"]') ? 'Pada tab Interface, klik dua kali baris ' : 'Klik Interfaces di menu kiri, lalu klik dua kali baris ') + name + ' untuk membuka pengaturannya. Pada layar sentuh, ketuk baris sekali.\n\nPastikan jendela yang dibuka milik ' + name + ', agar nama tidak diberikan pada port yang salah.', interfaceSaved[name] || (editingInterface === name && visible('[data-config-panel="edit"]')), visible('[data-config-panel="interfaces"]') ? '[data-edit-interface="' + name + '"]' : '[data-config-nav="interfaces"]'],
                    ['Ubah kolom Name menjadi ' + target + ', lalu klik OK.\n\nJika Pak Amat memberi koreksi, perbaiki ejaan dan simpan kembali. Nomor port fisik tetap sama; nama ini menjelaskan fungsi jalurnya.', interfaceSaved[name], [{ selector: '[data-interface-input]', expected: target },"[data-save-interface]"]],
                ];
            }),
        ];
        const reading = {
            story: 'Ikuti percakapan Pak Amat. Klik sekali untuk menampilkan teks lengkap, lalu klik lagi untuk melanjutkan cerita jaringan sekolah.',
            topologyLesson: 'Amati diagram di sebelah kiri: ether1 hAP ke Internet, ether2 ke port 1 hEX, dan ether3 ke PC konfigurasi. Baca fungsi ketiga jalur.\n\nSetelah memahami pasangan portnya, klik Lanjut ke kabel straight di panel ini.',
            lesson: 'Perhatikan urutan T568B pada Ujung A dan Ujung B di sebelah kiri. Kabel straight memakai susunan yang sama pada kedua ujung.\n\nSetelah mengenali delapan warna, klik Mulai praktik kabel di panel ini.',
            quiz: 'Pilih satu jawaban untuk setiap soal, lalu klik Selesai. Jika ada yang salah, periksa hasilnya dan perbaiki jawaban.',
            finish: 'Chapter 1 selesai. Lihat hasil evaluasi, lalu kembali ke peta chapter untuk melanjutkan jaringan sekolah.',
        };
        return [[reading[stage] || stageInfo[stage].guide.join('\n\n'), stage === 'finish']];
    };
    progressiveGuide = window.NetGuardStepGuide.create({ list: guideList, getKey: () => stage + ':' + stageRevision, getPlan: getChapterOneGuidePlan, root: scene });
    const missionIndex = () => Math.min(4, stageInfo[stage].mission);
    navbar.bindMissions?.({
        storageKey: progressStorageKey, getCurrent: missionIndex,
        completed: stage === 'finish' || evaluationResult?.correctAnswers === 5,
        isComplete: () => stage === 'finish',
        missions: [
            { stage: 'devices', title: 'Perangkat dan topologi', description: 'Kenali alat jaringan, fungsi router, dan jalur koneksi sekolah.' },
            { stage: 'lesson', title: 'Merakit dan menguji kabel', description: 'Pelajari T568B, rakit kedua ujung RJ45, lalu gunakan LAN tester.' },
            { stage: 'topology', title: 'Menghubungkan perangkat', description: 'Pasang kabel ke port router dan port LAN komputer.' },
            { stage: 'pc', title: 'PC dan login WinBox', description: 'Nyalakan komputer, cari router di Neighbors, lalu hubungkan WinBox.' },
            { stage: 'config', title: 'Identity dan nama interface', description: 'Atur identitas router dan beri nama port sesuai fungsi jaringannya.' },
        ],
        replay(destination) {
            document.querySelectorAll('dialog[open]').forEach((node) => node.close());
            finishDialogueTyping(); dialogue.hidden = true; dialogueComplete = null;
            prologue.hidden = true; synopsis.hidden = true;
            scene.classList.remove('is-prologue', 'is-dialogue-open');
            resetFromStage(destination); setStage(destination); saveProgress();
        },
    });
})();
