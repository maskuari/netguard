@php
    $missionCounts = [1 => 5, 2 => 4, 3 => 4, 4 => 7, 5 => 8];
    $progressKeys = [
        1 => 'netguard.chapter-one.v1.'.$student->id,
        2 => 'netguard.chapter-two.v2.'.$student->id,
        3 => 'netguard.chapter-three.v1.'.$student->id,
        4 => 'netguard.chapter-four.v1.'.$student->id,
        5 => 'netguard.chapter-five.v1.'.$student->id,
    ];
@endphp
<!DOCTYPE html>
<html lang="id" data-page="profile">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="#102b4c">
    <title>Profil Peserta — NetGuard Academy</title>
    <link rel="icon" type="image/png" href="{{ asset('images/logo/logo.png') }}">
    <link rel="stylesheet" href="{{ asset('css/game-music.css') }}?v={{ filemtime(public_path('css/game-music.css')) }}">
    <link rel="stylesheet" href="{{ asset('css/profile.css') }}?v={{ filemtime(public_path('css/profile.css')) }}">
    <script src="{{ asset('js/profile.js') }}?v={{ filemtime(public_path('js/profile.js')) }}" defer></script>
    @include('device-layout')
</head>
<body>
<div class="profile-page" data-profile-root data-user-id="{{ $student->id }}" data-completed-chapters="{{ $completedChapters }}">
    <header class="profile-topbar">
        <a class="profile-brand" href="{{ route('homepage') }}" aria-label="Kembali ke Beranda">
            <img src="{{ asset('images/logo/logo.png') }}" alt="" width="48" height="48">
            <span><strong>NetGuard <em>Academy</em></strong><small>MikroTik Mission</small></span>
        </a>
        <nav aria-label="Navigasi profil">
            <a href="{{ route('homepage') }}">Beranda</a>
            <a href="{{ route('adventure') }}">Chapter</a>
            <button class="profile-settings-trigger" type="button" data-open-settings aria-haspopup="dialog" aria-controls="game-settings-dialog">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1a1.8 1.8 0 1 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 1 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 1 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 1 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 1 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z"/></svg>
                <span>Pengaturan</span>
            </button>
        </nav>
    </header>

    <main class="profile-main">
        @if (session('status'))
            <p class="profile-flash" role="status">{{ session('status') }}</p>
        @endif

        @if ($student->canManageOwnProgress())
            <section class="profile-section profile-staff-controls"><div class="profile-section-heading"><div><span class="profile-eyebrow">{{ $student->isAdmin() ? 'KONTROL ADMIN' : 'KONTROL GURU' }}</span><h2>Atur progres akun saya</h2><p>Pilih progres penuh atau reset untuk mencoba pembelajaran dari awal.{{ $student->isAdmin() ? ' Admin juga dapat menentukan chapter yang dibuka.' : '' }}</p></div><button class="profile-button profile-button--primary" type="button" data-open-settings>Atur progres</button></div></section>
        @endif
        <section class="profile-hero" aria-labelledby="profile-title">
            <div class="profile-identity-summary">
                <img src="{{ asset($student->profileAvatarPath()) }}" alt="Avatar {{ $student->name }}" width="80" height="80">
                <div><span class="profile-eyebrow">PROFIL PETUALANG</span><h1 id="profile-title">{{ $student->name }}</h1><p>{{ $student->email }}</p><a class="profile-identity-edit" href="#profile-edit-title">Edit profil <span aria-hidden="true">&nearr;</span></a></div>
            </div>
            <div class="profile-hero-stat"><span>Adventure</span><strong>{{ $completedChapters }}<small> / 5 CP</small></strong><span>{{ $student->adventureProgressPercentage() }}% selesai</span></div>
            <div class="profile-hero-stat"><span>{{ $student->canManageOwnProgress() ? 'Nilai Practice' : 'Rata-rata Practice' }}</span><strong>{{ $practiceAverage !== null ? number_format($practiceAverage, 0) : '—' }}<small>{{ $practiceAverage !== null ? ' / 100' : '' }}</small></strong><span>{{ $practiceAttemptCount }} percobaan</span></div>
        </section>

        <section class="profile-section profile-chapters" aria-labelledby="profile-progress-title">
            <div class="profile-section-heading"><div><span class="profile-eyebrow">PERJALANAN BELAJAR</span><h2 id="profile-progress-title">Progres tiap Chapter</h2></div><a class="profile-text-link" href="{{ route('adventure') }}">Lihat Chapter <span aria-hidden="true">&rarr;</span></a></div>
            <div class="profile-chapter-grid">
                @foreach ($missionCounts as $chapter => $missionCount)
                    @php($isCompleted = $completedChapters >= $chapter)
                    <article class="profile-chapter-card{{ $isCompleted ? ' is-complete' : '' }}" data-profile-chapter="{{ $chapter }}" data-progress-key="{{ $progressKeys[$chapter] }}" data-history-key="netguard.chapter-missions.v1.{{ $progressKeys[$chapter] }}" data-mission-count="{{ $missionCount }}" data-completed="{{ $isCompleted ? 'true' : 'false' }}">
                        <img class="profile-chapter-art" src="{{ asset('images/asset/chapter-island-0'.$chapter.'.webp') }}" alt="" width="400" height="240" decoding="async">
                        <div class="profile-chapter-card__top"><span>CHAPTER 0{{ $chapter }}</span><strong data-progress-percent>{{ $isCompleted ? '100' : '0' }}%</strong></div>
                        <h3>{{ ['Perangkat & router', 'VLAN, IP & DHCP', 'Akses internet', 'Wi-Fi & HotSpot', 'VLAN Switch'][$chapter - 1] }}</h3>
                        <progress max="100" value="{{ $isCompleted ? 100 : 0 }}" data-progress-bar aria-label="Progres Chapter {{ $chapter }}">{{ $isCompleted ? 100 : 0 }}%</progress>
                        <p data-progress-status>{{ $isCompleted ? 'Selesai' : 'Belum dimulai' }}</p>
                    </article>
                @endforeach
            </div>
        </section>

        <div class="profile-content-grid">
            <section class="profile-section profile-practice" aria-labelledby="profile-practice-title">
                <img class="profile-mode-art" src="{{ asset('images/asset/Practice.webp') }}" alt="" width="140" height="140" loading="lazy">
                <div class="profile-section-heading"><div><span class="profile-eyebrow">LATIHAN MANDIRI</span><h2 id="profile-practice-title">Statistik Practice</h2></div></div>
                <div class="profile-practice-summary"><strong>{{ $practiceAverage !== null ? number_format($practiceAverage, 0) : '—' }}<small>{{ $practiceAverage !== null ? ' / 100' : '' }}</small></strong><span>Nilai rata-rata dari {{ $practiceAttemptCount }} percobaan</span></div>
                @if ($recentPracticeAttempts->isNotEmpty())
                    <ul class="profile-attempt-list" aria-label="Lima percobaan Practice terbaru">
                        @foreach ($recentPracticeAttempts as $attempt)
                            <li><span>{{ ucfirst(str_replace('-', ' ', $attempt->scenario_type)) }}<small>{{ $attempt->created_at->locale('id')->translatedFormat('d M Y, H:i') }}</small></span><strong class="{{ $attempt->passed ? 'is-pass' : 'is-fail' }}">{{ $attempt->score }}<small> / 100</small></strong></li>
                        @endforeach
                    </ul>
                @else
                    <p class="profile-empty-state">Belum ada percobaan Practice yang tersimpan.</p>
                @endif
            </section>

            <section class="profile-section profile-certification" aria-labelledby="profile-certification-title">
                <img class="profile-mode-art" src="{{ asset('images/asset/Sertifikat.webp') }}" alt="" width="140" height="140" loading="lazy">
                <div class="profile-section-heading"><div><span class="profile-eyebrow">CERTIFICATION MODE</span><h2 id="profile-certification-title">Sertifikat</h2></div></div>
                @if ($student->isCertificationCompleted())
                    <div class="profile-certification-status is-complete"><span class="profile-status-mark" aria-hidden="true">✓</span><div><strong>Certification selesai</strong><p>Sertifikat atas nama {{ $student->name }} siap dicetak ulang.</p></div></div>
                    <a class="profile-button profile-button--primary" href="{{ route('certification.certificate') }}" target="_blank" rel="noopener">Cetak ulang sertifikat <span aria-hidden="true">→</span></a>
                @elseif ($student->isCertificationUnlocked())
                    <div class="profile-certification-status"><span class="profile-status-mark" aria-hidden="true">…</span><div><strong>Belum selesai</strong><p>Selesaikan Certification Mode untuk membuka sertifikat.</p></div></div>
                    <a class="profile-button" href="{{ route('certification') }}">Lanjutkan Certification <span aria-hidden="true">→</span></a>
                @else
                    <div class="profile-certification-status"><span class="profile-status-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg></span><div><strong>Belum terbuka</strong><p>Selesaikan kelima Chapter Adventure terlebih dahulu.</p></div></div>
                @endif
            </section>
        </div>

        <section class="profile-section profile-edit-section" aria-labelledby="profile-edit-title">
            <div class="profile-section-heading"><div><span class="profile-eyebrow">AKUN</span><h2 id="profile-edit-title">Edit identitas</h2></div></div>
            <form class="profile-form" action="{{ route('profile.update') }}" method="post">
                @csrf
                @method('put')
                <label>Nama akun<input name="name" value="{{ old('name', $student->name) }}" autocomplete="name" required maxlength="255">@error('name')<small>{{ $message }}</small>@enderror</label>
                <label>Email<input name="email" type="email" value="{{ old('email', $student->email) }}" autocomplete="email" required maxlength="255">@error('email')<small>{{ $message }}</small>@enderror</label>
                <label>Avatar<select name="gender" required><option value="pria" @selected(old('gender', $student->gender) === 'pria')>Pria</option><option value="wanita" @selected(old('gender', $student->gender) === 'wanita')>Wanita</option></select>@error('gender')<small>{{ $message }}</small>@enderror</label>
                <button class="profile-button profile-button--primary" type="submit">Simpan identitas</button>
            </form>
        </section>
    </main>
    <footer class="profile-footer">NetGuard Academy · MikroTik Mission · © {{ date('Y') }}</footer>
</div>
@include('game-settings-dialog')
@include('game-music-player')
</body>
</html>
