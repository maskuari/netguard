@if (auth()->user()?->canManageOwnProgress())
    <section class="game-staff-progress" aria-label="Pengaturan progres akun pengelola">
        <div><span class="game-staff-progress__badge">{{ auth()->user()->isAdmin() ? 'ADMIN' : 'GURU' }}</span><h3>Progres akun saya</h3><p>Adventure: {{ auth()->user()->completedAdventureChapters() }}/5 chapter. Certification: {{ auth()->user()->isCertificationCompleted() ? '100% / selesai' : 'belum selesai' }}.</p></div>
        <form action="{{ route('profile.staff-progress') }}" method="post" data-staff-progress>
            @csrf<input type="hidden" name="mode" value="complete">
            <p>Langsung selesaikan seluruh chapter, Practice, dan Certification. Sertifikat juga langsung tersedia.</p>
            <button type="submit">Jadikan semua 100%</button>
            <p class="game-staff-progress__error" data-staff-progress-error role="alert" hidden></p>
        </form>
        @if (auth()->user()->isAdmin())
            <form action="{{ route('profile.staff-progress') }}" method="post" data-staff-progress>
                @csrf<input type="hidden" name="mode" value="chapters">
                <label>Buka sampai chapter<select name="open_chapters" required>@for ($chapter = 1; $chapter <= 5; $chapter++)<option value="{{ $chapter }}" @selected(min(auth()->user()->completedAdventureChapters() + 1, 5) === $chapter)>{{ $chapter === 1 ? 'Chapter 1 saja' : 'Chapter 1 sampai '.$chapter }}</option>@endfor</select></label>
                <p>Chapter sebelumnya ditandai selesai. Hasil Practice dan Certification akun ini dikosongkan agar alur bisa diuji ulang.</p>
                <button type="submit">Terapkan akses chapter</button>
                <p class="game-staff-progress__error" data-staff-progress-error role="alert" hidden></p>
            </form>
        @endif
        <nav class="game-staff-progress__links" aria-label="Akses simulasi pengelola">
            <a href="{{ route('adventure') }}">Buka chapter</a>
            @if (auth()->user()->isPracticeUnlocked())<a href="{{ route('practice') }}">Buka Practice</a>@endif
            @if (auth()->user()->isCertificationUnlocked())<a href="{{ route('certification') }}">Buka simulasi Certification</a>@endif
            @if (auth()->user()->isCertificationCompleted())<a href="{{ route('certification.certificate') }}">Lihat sertifikat</a>@endif
        </nav>
    </section>
@endif
