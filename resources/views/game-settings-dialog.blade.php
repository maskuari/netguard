<dialog class="game-settings-dialog" id="game-settings-dialog" data-settings-dialog aria-labelledby="game-settings-title">
    <header class="game-settings-dialog__header">
        <div><span>PREFERENSI AKUN</span><h2 id="game-settings-title">Pengaturan</h2></div>
        <button type="button" data-close-settings aria-label="Tutup pengaturan">&times;</button>
    </header>
    <div class="game-settings-dialog__body">
        @include('game-music-settings')
        @include('staff-progress-controls')
        <form class="game-settings-reset" action="{{ route('profile.reset-progress') }}" method="post" data-reset-progress>
            @csrf
            <div><strong>Reset progres belajar</strong><p>Menghapus progres semua CP, hasil Practice, dan status Certification.</p></div>
            <button type="submit">Reset semua progres</button>
        </form>
    </div>
</dialog>
<dialog class="game-reset-confirm" data-reset-confirm aria-labelledby="game-reset-confirm-title" aria-describedby="game-reset-confirm-description">
    <span class="game-reset-confirm__eyebrow">KONFIRMASI RESET</span>
    <h2 id="game-reset-confirm-title">Reset semua progres?</h2>
    <p id="game-reset-confirm-description">Progres Chapter 1–5, hasil Practice, dan status Certification akan dihapus. Tindakan ini tidak dapat dibatalkan.</p>
    <p class="game-reset-confirm__error" data-reset-error role="alert" hidden></p>
    <div class="game-reset-confirm__actions">
        <button type="button" data-reset-cancel>Batal</button>
        <button type="button" data-reset-accept>Ya, reset progres</button>
    </div>
</dialog>
