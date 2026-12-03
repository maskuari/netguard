<header class="lab-header chapter-navbar">
    <a class="lab-back" href="{{ route('adventure') }}" data-home-back aria-label="Kembali ke beranda chapter" title="Beranda chapter"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6-6-6 6 6 6"/></svg></a>
    <img class="lab-logo" src="{{ asset('images/logo/logo.png') }}" alt="NetGuard Academy" width="55" height="55" decoding="async">
    <div class="lab-heading"><span>NETGUARD ACADEMY · ADVENTURE MODE</span><strong>Lab Chapter {{ str_pad((string) $chapterNumber, 2, '0', STR_PAD_LEFT) }}</strong><small>{{ $chapterSubtitle }}</small></div>
    <div class="lab-hud"><span>PROGRES MISI</span><strong data-mission-count data-progress-label>0 / 5</strong><progress data-progress value="0" max="5" aria-label="Progres misi chapter">0 dari 5 misi</progress></div>
    <button class="chapter-step-back" type="button" data-step-back aria-label="Kembali ke langkah sebelumnya" title="Langkah sebelumnya"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h9a7 7 0 0 1 7 7v4"/></svg><span class="chapter-step-back__label">Langkah sebelumnya</span></button>
    <button class="lab-settings-trigger" type="button" data-open-settings aria-label="Pengaturan" title="Pengaturan" aria-haspopup="dialog" aria-controls="game-settings-dialog"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a1.8 1.8 0 1 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 1 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3H3.7a1.8 1.8 0 1 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 1 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 1 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z"/></svg></button>
    <img class="lab-avatar" src="{{ asset($student->profileAvatarPath()) }}" alt="{{ $student->name }}" title="{{ $student->name }}" width="49" height="49" decoding="async">
</header>
@include('game-settings-dialog')
<div class="chapter-home-confirm" data-home-confirm hidden>
    <div class="chapter-home-confirm__backdrop" data-home-confirm-close></div>
    <section class="chapter-home-confirm__dialog" role="dialog" aria-modal="true" aria-labelledby="chapter-home-confirm-title" aria-describedby="chapter-home-confirm-text">
        <div class="chapter-home-confirm__icon" aria-hidden="true">↩</div>
        <span class="chapter-home-confirm__eyebrow">KELUAR DARI CHAPTER</span>
        <h2 id="chapter-home-confirm-title">Kembali ke beranda?</h2>
        <p id="chapter-home-confirm-text">Progres permainan tersimpan otomatis di browser ini. Kamu bisa melanjutkan dari progres terakhir saat kembali.</p>
        <div class="chapter-home-confirm__actions">
            <button type="button" class="chapter-home-confirm__cancel" data-home-confirm-close>Tetap di sini</button>
            <button type="button" class="chapter-home-confirm__leave" data-home-confirm-leave>Kembali ke beranda</button>
        </div>
    </section>
</div>
