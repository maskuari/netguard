@php
    $user = auth()->user();
    $completedChapters = $user->completedAdventureChapters();
    $adventureProgress = $user->adventureProgressPercentage();
    $practiceUnlocked = $user->isPracticeUnlocked();
    $certificationUnlocked = $user->isCertificationUnlocked();
    $certificationCompleted = $user->isCertificationCompleted();
@endphp
<!DOCTYPE html>
<html lang="id" data-page="homepage">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
        <meta name="theme-color" content="#0066ff">
        <meta name="description" content="Belajar jaringan jadi petualangan seru bersama NetGuard Academy. Jelajahi Adventure Mode, Practice Mode, dan Certification Mode.">
        <title>Beranda — NetGuard Academy</title>
        <link rel="icon" type="image/png" href="{{ asset('images/logo/logo.png') }}">
        <link rel="preload" as="image" href="{{ asset('images/background/homepage-lab-v3.webp') }}?v={{ filemtime(public_path('images/background/homepage-lab-v3.webp')) }}" fetchpriority="high">
        <link rel="preload" as="font" type="font/ttf" href="{{ asset('fonts/lilita-one-latin.ttf') }}" crossorigin>
        <link rel="preload" as="font" type="font/ttf" href="{{ asset('fonts/roboto-condensed-semibold.ttf') }}" crossorigin>
        <link rel="stylesheet" href="{{ asset('css/welcome.css') }}?v={{ filemtime(public_path('css/welcome.css')) }}">
        <link rel="stylesheet" href="{{ asset('css/academy-navbar.css') }}?v={{ filemtime(public_path('css/academy-navbar.css')) }}">
        <link rel="stylesheet" href="{{ asset('css/homepage.css') }}?v={{ filemtime(public_path('css/homepage.css')) }}">
        <link rel="stylesheet" href="{{ asset('css/game-music.css') }}?v={{ filemtime(public_path('css/game-music.css')) }}">
        <link rel="stylesheet" href="{{ asset('css/page-transitions.css') }}?v={{ filemtime(public_path('css/page-transitions.css')) }}">
        <script src="{{ asset('js/page-transitions.js') }}?v={{ filemtime(public_path('js/page-transitions.js')) }}"></script>
        <script src="{{ asset('js/homepage.js') }}?v={{ filemtime(public_path('js/homepage.js')) }}" defer></script>
        @include('device-layout')
</head>
    <body>
        <svg class="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <symbol id="icon-home" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12 2 1.5 11h2.8v9.3c0 .9.7 1.7 1.7 1.7h4.2v-7h3.6v7H18c1 0 1.7-.8 1.7-1.7V11h2.8L12 2Z"/></symbol>
                <symbol id="icon-about" viewBox="0 0 24 24"><rect x="4" y="2.5" width="15" height="19" rx="2.5"/><path d="M8 7h7M8 11h7M8 15h4M19 6h2v12a2 2 0 0 1-2 2"/></symbol>
                <symbol id="icon-book" viewBox="0 0 24 24"><path d="M12 5c-3-3-7-3-10-1v17c3-2 7-2 10 0 3-2 7-2 10 0V4c-3-2-7-2-10 1Zm0 0v16"/></symbol>
                <symbol id="icon-help" viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><path d="M8.8 8a3.3 3.3 0 0 1 6.4 1c0 2.4-3.2 2.3-3.2 4.5M12 17h.01"/></symbol>
                <symbol id="home-gamepad" viewBox="0 0 32 24"><path d="M9 2h14c3 0 4.5 2 5.3 5L32 19c.9 4-3.5 6-6 3l-4-5H10l-4 5c-2.5 3-6.9 1-6-3L3.7 7C4.5 4 6 2 9 2Z" fill="currentColor" stroke="none"/><path d="M9 6v8M5 10h8" stroke="#fff" stroke-width="2.4"/><g fill="#fff" stroke="none"><circle cx="23" cy="6.5" r="1.5"/><circle cx="26.5" cy="10" r="1.5"/><circle cx="19.5" cy="10" r="1.5"/><circle cx="23" cy="13.5" r="1.5"/></g></symbol>
                <symbol id="home-progress" viewBox="0 0 24 24"><g fill="currentColor" stroke="none"><rect x="2" y="11" width="5" height="11" rx="2.5"/><rect x="9.5" y="2" width="5" height="20" rx="2.5"/><rect x="17" y="7" width="5" height="15" rx="2.5"/></g></symbol>
                <symbol id="home-team" viewBox="0 0 28 24"><g fill="currentColor" stroke="none"><circle cx="14" cy="6" r="4"/><circle cx="5" cy="8" r="3"/><circle cx="23" cy="8" r="3"/><path d="M7 22v-4a7 6 0 0 1 14 0v4ZM1 20v-4a4 4 0 0 1 6-3 9 9 0 0 0-2 7Zm26 0h-4a9 9 0 0 0-2-7 4 4 0 0 1 6 3Z"/></g></symbol>
                <symbol id="home-user" viewBox="0 0 24 24"><circle cx="12" cy="7" r="5" fill="currentColor" stroke="none"/><path d="M3 21v-2c0-4 4-6 9-6s9 2 9 6v2H3Z" fill="currentColor" stroke="none"/></symbol>
                <symbol id="home-logout" viewBox="0 0 24 24"><path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5M14 7l5 5-5 5M8 12h11"/></symbol>
                <symbol id="home-chevron" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" stroke-width="2.6"/></symbol>
                <symbol id="home-close" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></symbol>
                <symbol id="home-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></symbol>
                <symbol id="home-star" viewBox="0 0 24 24"><path d="m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8-6.1-3.2-6.1 3.2 1.2-6.8L2.2 9.2l6.8-1L12 2Z" fill="currentColor" stroke="none"/></symbol>
                <symbol id="home-lock" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 15v2"/></symbol>
                <symbol id="home-unlock" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0M12 15v2"/></symbol>
                <symbol id="home-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" stroke-width="3"/></symbol>
            </defs>
        </svg>

        <div class="academy-scene homepage-scene">
            <div class="homepage-scroll">
                <div class="homepage-canvas">
                    <a class="skip-link" href="#main-content">Lewati ke konten utama</a>
                    @include('game-navbar', ['page' => 'homepage'])

                    <main id="main-content" tabindex="-1">
                        <section class="homepage-hero" aria-labelledby="homepage-title">
                            <img class="homepage-illustration" src="{{ asset('images/background/homepage-lab-v3.webp') }}?v={{ filemtime(public_path('images/background/homepage-lab-v3.webp')) }}" alt="" width="2021" height="778" fetchpriority="high" decoding="async" draggable="false" aria-hidden="true">
                            <div class="homepage-copy">
                                <p class="hero-badge" data-home-reveal><svg class="icon" aria-hidden="true"><use href="#home-gamepad"/></svg><span>Belajar Jaringan Jadi Petualangan Seru!</span><span class="hero-badge__spark" aria-hidden="true"></span></p>
                                <h1 class="homepage-title" id="homepage-title" data-home-reveal>NetGuard Academy:<span class="homepage-title__accent">MikroTik Mission</span></h1>
                                <p class="homepage-description" data-home-reveal>Belajar konfigurasi MikroTik melalui simulasi interaktif<br class="homepage-line-break"> dan misi menantang yang seru dan mudah dipahami.</p>
                            </div>
                            <svg class="homepage-waves" viewBox="0 0 1600 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 28C130 0 194 100 340 46S532 13 690 66 1000 96 1600 12V100H0Z" fill="#b0eaff"/><path d="M0 64C124 21 164 0 280 48S416 0 548 18 740 96 1020 74 1410 18 1600 40V100H0Z" fill="#f0fbff"/></svg>
                        </section>

                        <section class="homepage-modes" id="fitur" aria-labelledby="modes-title" tabindex="-1">
                            <h2 class="visually-hidden" id="modes-title">Pilih mode belajarmu</h2>
                            <div class="mode-grid" role="group" aria-label="Pilihan mode belajar">
                                <a class="mode-card mode-card--adventure" href="{{ route('adventure') }}#chapter-{{ str_pad((string) min($completedChapters + 1, 5), 2, '0', STR_PAD_LEFT) }}" data-adventure-link aria-labelledby="adventure-title" aria-describedby="adventure-description adventure-status">
                                    <img class="mode-card__art" src="{{ asset('images/asset/Advanture.webp') }}?v={{ filemtime(public_path('images/asset/Advanture.webp')) }}" alt="" width="1254" height="1254" decoding="async" draggable="false">
                                    <span class="mode-card__copy">
                                        <span class="mode-card__title" id="adventure-title">Adventure Mode</span>
                                        <span class="mode-card__description" id="adventure-description">Jelajahi cerita dan taklukkan misi jaringan.</span>
                                    </span>
                                    <span class="mode-card__progress">
                                        <span class="mode-card__progress-label" id="adventure-status"><span>{{ $completedChapters }} / 5 chapter selesai</span><strong>{{ $adventureProgress }}%</strong></span>
                                        <progress value="{{ $adventureProgress }}" max="100" aria-label="Progres Adventure Mode">{{ $adventureProgress }}%</progress>
                                    </span>
                                    <span class="mode-card__action" aria-hidden="true"><svg class="icon"><use href="#home-chevron"/></svg></span>
                                </a>
                                <button class="mode-card mode-card--practice" type="button" data-home-panel="practice" data-practice-url="{{ route('practice') }}" data-mode-locked="{{ $practiceUnlocked ? 'false' : 'true' }}" aria-disabled="{{ $practiceUnlocked ? 'false' : 'true' }}" aria-haspopup="{{ $practiceUnlocked ? 'false' : 'dialog' }}" aria-controls="homepage-dialog" aria-labelledby="practice-title" aria-describedby="practice-description{{ $practiceUnlocked ? '' : ' practice-status' }}">
                                    <img class="mode-card__art" src="{{ asset('images/asset/practice-target-v2.webp') }}?v={{ filemtime(public_path('images/asset/practice-target-v2.webp')) }}" alt="" width="1254" height="1254" decoding="async" draggable="false">
                                    <span class="mode-card__copy">
                                        <span class="mode-card__title" id="practice-title">Practice Mode</span>
                                        <span class="mode-card__description" id="practice-description">Asah konfigurasi MikroTik melalui latihan mandiri.</span>
                                    </span>
                                    @unless ($practiceUnlocked)
                                        <span class="mode-card__availability" id="practice-status">
                                            <span class="mode-card__status"><svg class="icon" aria-hidden="true"><use href="#home-lock"/></svg>Terkunci</span>
                                            <span class="mode-card__hint">Selesaikan Chapter 3 Adventure</span>
                                        </span>
                                    @endunless
                                    <span class="mode-card__action" aria-hidden="true"><svg class="icon"><use href="{{ $practiceUnlocked ? '#home-chevron' : '#home-lock' }}"/></svg></span>
                                </button>
                                <button class="mode-card mode-card--certification" type="button" data-home-panel="certification" data-practice-url="{{ route('certification') }}" data-certificate-url="{{ route('certification.certificate') }}" data-certification-completed="{{ $certificationCompleted ? 'true' : 'false' }}" data-mode-locked="{{ $certificationUnlocked ? 'false' : 'true' }}" aria-disabled="{{ $certificationUnlocked ? 'false' : 'true' }}" aria-haspopup="{{ $certificationUnlocked ? 'false' : 'dialog' }}" aria-controls="homepage-dialog" aria-labelledby="certification-title" aria-describedby="certification-description{{ !$certificationUnlocked || $certificationCompleted ? ' certification-status' : '' }}">
                                    <img class="mode-card__art" src="{{ asset('images/asset/Sertifikat.webp') }}?v={{ filemtime(public_path('images/asset/Sertifikat.webp')) }}" alt="" width="1254" height="1254" decoding="async" draggable="false">
                                    <span class="mode-card__copy">
                                        <span class="mode-card__title" id="certification-title">Certification Mode</span>
                                        <span class="mode-card__description" id="certification-description">Buktikan kemampuanmu dan raih sertifikat.</span>
                                    </span>
                                    @if (!$certificationUnlocked)
                                        <span class="mode-card__availability" id="certification-status">
                                            <span class="mode-card__status"><svg class="icon" aria-hidden="true"><use href="#home-lock"/></svg>Terkunci</span>
                                            <span class="mode-card__hint">Selesaikan seluruh Adventure</span>
                                        </span>
                                    @elseif ($certificationCompleted)
                                        <span class="mode-card__availability" id="certification-status">
                                            <span class="mode-card__status"><svg class="icon" aria-hidden="true"><use href="#home-check"/></svg>Certification Mode selesai</span>
                                            <span class="mode-card__hint">Sertifikat siap dicetak</span>
                                        </span>
                                    @endif
                                    <span class="mode-card__action" aria-hidden="true"><svg class="icon"><use href="{{ !$certificationUnlocked ? '#home-lock' : ($certificationCompleted ? '#home-check' : '#home-chevron') }}"/></svg></span>
                                </button>
                            </div>
                            <div class="mode-carousel__controls" aria-label="Geser mode belajar">
                                <button type="button" data-mode-previous aria-label="Mode sebelumnya" disabled><svg class="icon" aria-hidden="true"><use href="#home-chevron"/></svg></button>
                                <button type="button" data-mode-next aria-label="Mode berikutnya"><svg class="icon" aria-hidden="true"><use href="#home-chevron"/></svg></button>
                            </div>
                        </section>
                    </main>
                </div>
            </div>
            <div class="homepage-loading" role="status" aria-live="polite" aria-atomic="true" hidden>
                <img src="{{ asset('images/asset/netguard_mikrotik_infinity_loader.svg') }}" alt="" width="320" height="320" decoding="async">
                <p class="homepage-loading__message">Menyiapkan mode belajar...</p>
            </div>
        </div>

        <dialog class="information-dialog homepage-dialog" id="homepage-dialog" aria-labelledby="home-panel-title" aria-describedby="home-panel-description">
            <button class="dialog-close" type="button" aria-label="Tutup panel"><svg class="icon" aria-hidden="true"><use href="#home-close"/></svg></button>
            <div class="dialog-heading">
                <span class="dialog-emblem"><svg class="icon" aria-hidden="true"><use href="#home-info"/></svg></span>
                <p class="eyebrow">NETGUARD ACADEMY</p>
                <h2 id="home-panel-title"></h2><p id="home-panel-description"></p>
            </div>
            <div id="home-panel-content"></div>
            <button class="button button--primary dialog-back" type="button">Kembali ke Beranda <svg class="icon" aria-hidden="true"><use href="#home-chevron"/></svg></button>
        </dialog>

        @include('game-materials', ['id' => 'home-panel-materials', 'isWelcome' => false, 'isAdventure' => false])
        <template id="home-panel-about"><div class="about-note"><span class="note-number">BELAJAR JARINGAN, SELANGKAH DEMI SELANGKAH</span><p>NetGuard Academy mengajakmu mengenal jaringan dan konfigurasi MikroTik melalui petualangan, latihan, dan tantangan.</p></div><div class="topic-tags"><span>Routing</span><span>Firewall</span><span>Hotspot</span><span>VLAN &amp; QoS</span></div></template>
        <template id="home-panel-resources"><ol class="resource-list"><li><span>01</span><div><h3>Dasar Jaringan</h3><p>Mengenal perangkat, alamat IP, dan topologi jaringan.</p></div></li><li><span>02</span><div><h3>Konfigurasi MikroTik</h3><p>Memahami antarmuka, DHCP, dan koneksi internet.</p></div></li><li><span>03</span><div><h3>Routing &amp; Firewall</h3><p>Mengenal pengaturan rute dan keamanan jaringan.</p></div></li><li><span>04</span><div><h3>Wireless &amp; Hotspot</h3><p>Mengenal jaringan nirkabel dan akses hotspot.</p></div></li></ol><button class="button button--outline homepage-resource-link" type="button" data-home-panel="leaderboard">Lihat Leaderboard</button></template>
        <template id="home-panel-leaderboard"><div class="about-note"><span class="note-number">PETUALANGAN AKAN SEGERA DIMULAI</span><p>Belum ada peringkat untuk ditampilkan. Leaderboard akan tersedia saat misi dan penilaian sudah dibuka.</p></div></template>
        <template id="home-panel-help"><div class="help-list"><details open><summary>Bagaimana cara memilih mode?</summary><p>Pilih Adventure Mode untuk melihat lima chapter. Pilih Practice untuk mengerjakan studi kasus acak setelah mode terbuka. Certification berisi ujian konfigurasi jaringan lengkap.</p></details><details><summary>Apakah misi sudah bisa dimainkan?</summary><p>Adventure berisi praktik per chapter. Practice terbuka setelah Chapter 3. Certification terbuka setelah seluruh Adventure selesai dan sertifikat dapat dicetak setelah konfigurasi dinyatakan benar.</p></details><details><summary>Bagaimana tampilan di HP?</summary><p>Tampilan menyesuaikan ke posisi landscape. Pilih kartu mode di bagian bawah untuk melihat rinciannya.</p></details></div></template>
        <template id="home-panel-practice"><div class="about-note"><span class="note-number">PRACTICE MODE · SATU KASUS ACAK</span><p>Kerjakan satu studi kasus acak dari Chapter 1–5. Susun konfigurasi, kumpulkan jawaban, lalu lihat hasil dan daftar koreksinya.</p></div><div class="topic-tags"><span>Konfigurasi IP</span><span>DHCP</span><span>Routing</span></div></template>
        <template id="home-panel-certification"><div class="about-note"><span class="note-number">CERTIFICATION MODE · UJIAN KONFIGURASI LENGKAP</span><p>Bangun jaringan kantor dari perakitan kabel, pengujian LAN, hingga konfigurasi hAP dan hEX. Jika seluruh kebutuhan studi kasus terpenuhi, sertifikat penyelesaian tersedia untuk dicetak.</p></div><div class="topic-tags"><span>Perakitan kabel</span><span>Konfigurasi MikroTik</span><span>Sertifikat</span></div></template>
        <template id="home-panel-practice-locked"><div class="about-note"><span class="note-number">SELESAIKAN CHAPTER 3</span><p>Practice Mode terbuka setelah kamu menyelesaikan tiga chapter pertama Adventure. Progres saat ini: {{ $completedChapters }} dari 5 chapter selesai.</p></div><a class="button button--outline homepage-resource-link" href="{{ route('adventure') }}" data-page-link="adventure">Lanjutkan Adventure</a></template>
        <template id="home-panel-certification-locked"><div class="about-note"><span class="note-number">SELESAIKAN ADVENTURE</span><p>Certification Mode terbuka setelah seluruh lima chapter Adventure selesai. Progres saat ini: {{ $completedChapters }} dari 5 chapter selesai.</p></div><a class="button button--outline homepage-resource-link" href="{{ route('adventure') }}" data-page-link="adventure">Lanjutkan Adventure</a></template>
        @include('game-music-player')
    </body>
</html>
