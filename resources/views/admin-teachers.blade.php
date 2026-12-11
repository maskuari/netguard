@extends('admin-layout')
@section('title', 'Guru')
@section('content')
    <div class="admin-page-heading">
        <div><p class="admin-eyebrow">GURU & PENDAMPING BELAJAR</p><h1>Kelola guru</h1><p class="admin-page-description">Kelola akun pendamping dan sekolahnya. Guru masuk menggunakan email yang tercantum di tabel.</p></div>
        @if ($schoolGroups->isNotEmpty())<button class="admin-button admin-button--primary" type="button" data-open-dialog="admin-teacher-dialog" aria-haspopup="dialog"><svg class="admin-icon"><use href="#admin-plus"/></svg>Tambah guru</button>@else<a class="admin-button admin-button--primary" href="{{ route('admin.schools.index') }}">Buat sekolah dulu</a>@endif
    </div>
    @if (session('new_teacher_credentials'))
        <div class="admin-notice admin-notice--success" role="status">Akun guru {{ session('new_teacher_credentials.email') }} berhasil dibuat. Gunakan tombol Lihat password lalu verifikasi password admin.</div>
    @endif
    <div class="admin-context-banner"><span class="admin-context-banner__icon"><svg class="admin-icon"><use href="#admin-lock"/></svg></span><div><strong>Password dilindungi verifikasi admin</strong><p>Klik Lihat password pada akun guru, lalu ketik password admin untuk menampilkannya. Verifikasi diperlukan setiap kali membuka password.</p></div></div>
    <section class="admin-card admin-directory" aria-labelledby="teacher-list-title">
        <div class="admin-card__heading"><div><h2 id="teacher-list-title">Daftar akun guru</h2><p>Setiap baris menunjukkan satu akun guru dan sekolah yang dipantau.</p></div><span class="admin-count-badge">{{ $teachers->count() }} guru</span></div>
        <p class="admin-table-hint">Geser tabel ke samping untuk melihat seluruh kolom di HP.</p>
        <div class="admin-table-wrap" tabindex="0" role="region" aria-label="Tabel akun guru">
            <table class="admin-table admin-directory-table"><thead><tr><th scope="col">Nama guru</th><th scope="col">Email / username login</th><th scope="col">Password</th><th scope="col">Sekolah</th><th scope="col">Status akun</th></tr></thead><tbody>
                @forelse ($teachers as $teacher)
                    <tr><td><div class="admin-directory-name"><span class="admin-avatar"><img src="{{ asset($teacher->profileAvatarPath()) }}" alt="" loading="lazy"></span><strong>{{ $teacher->name }}</strong></div></td><td><div class="admin-copy-cell"><span>{{ $teacher->email }}</span><button type="button" class="admin-button admin-button--secondary admin-button--small" data-copy-value="{{ $teacher->email }}" aria-label="Salin email {{ $teacher->name }}">Salin</button></div></td><td><button type="button" class="admin-button admin-button--secondary admin-button--small" data-open-dialog="admin-reveal-password-dialog" data-teacher-password-url="{{ route('admin.teachers.password.show', $teacher) }}" data-teacher-email="{{ $teacher->email }}" aria-label="Lihat password {{ $teacher->name }}"><svg class="admin-icon"><use href="#admin-lock"/></svg>Lihat password</button></td><td>{{ $teacher->schoolGroup?->name ?? 'Tanpa sekolah' }}</td><td><span class="admin-status {{ $teacher->is_active ? 'is-active' : 'is-inactive' }}">{{ $teacher->is_active ? 'Aktif' : 'Nonaktif' }}</span></td></tr>
                @empty
                    <tr><td colspan="5"><div class="admin-empty"><svg class="admin-icon"><use href="#admin-users"/></svg><strong>Belum ada akun guru.</strong><span>{{ $schoolGroups->isEmpty() ? 'Buat sekolah terlebih dahulu, lalu tambahkan guru.' : 'Klik Tambah guru untuk membuat akun pendamping pertama.' }}</span></div></td></tr>
                @endforelse
            </tbody></table>
        </div>
    </section>
    <p class="admin-copy-feedback" data-copy-feedback role="status" aria-live="polite"></p>
@endsection
@section('dialogs')
    <dialog class="admin-dialog" id="admin-reveal-password-dialog" aria-labelledby="admin-reveal-title">
        <div class="admin-card__heading"><div><p class="admin-eyebrow">VERIFIKASI ADMINISTRATOR</p><h2 id="admin-reveal-title">Lihat password guru</h2></div><button class="admin-button admin-button--ghost" type="button" data-close-dialog aria-label="Tutup"><svg class="admin-icon"><use href="#admin-close"/></svg></button></div>
        <p class="admin-help">Akun guru: <strong data-reveal-email></strong></p>
        <form data-reveal-password-form method="post">
            @csrf
            <label class="admin-field">Password admin<input type="password" name="current_password" required autocomplete="current-password" placeholder="Ketik password akun admin yang sedang masuk"></label>
            <p class="admin-help" data-reveal-error role="alert" hidden></p>
            <div class="admin-teacher-credentials" data-reveal-result role="status" hidden><strong>Password akun guru</strong><code data-reveal-value></code><small>Password disembunyikan kembali saat dialog ditutup.</small></div>
            <div class="admin-actions"><button class="admin-button admin-button--secondary" type="button" data-close-dialog>Tutup</button><button class="admin-button admin-button--primary" type="submit">Verifikasi & tampilkan</button></div>
        </form>
    </dialog>

    @if ($schoolGroups->isNotEmpty())
        <dialog class="admin-dialog" id="admin-teacher-dialog" aria-labelledby="admin-teacher-title" @if ($errors->any() && old('_form') === 'teacher') data-open-on-load @endif>
            <div class="admin-card__heading"><div><p class="admin-eyebrow">AKUN PENDAMPING BARU</p><h2 id="admin-teacher-title">Tambah akun guru</h2></div><button class="admin-button admin-button--ghost" type="button" data-close-dialog aria-label="Tutup"><svg class="admin-icon"><use href="#admin-close"/></svg></button></div>
            <form data-admin-action action="{{ route('admin.teachers.store') }}" method="post">
                @csrf<input type="hidden" name="_form" value="teacher">
                <div class="admin-form-grid">
                    <label class="admin-field">Nama guru<input name="name" value="{{ old('name') }}" required maxlength="255" autocomplete="name" placeholder="Nama lengkap guru"></label>
                    <label class="admin-field">Email untuk login<input name="email" value="{{ old('email') }}" type="email" required maxlength="255" autocomplete="email" placeholder="guru@sekolah.sch.id"></label>
                    <label class="admin-field">Sekolah<select name="school_group_id" required><option value="">Pilih sekolah</option>@foreach ($schoolGroups as $group)<option value="{{ $group->id }}" @selected(old('school_group_id') == $group->id)>{{ $group->name }}</option>@endforeach</select></label>
                    <label class="admin-field">Jenis kelamin<select name="gender" required><option value="pria" @selected(old('gender', 'pria') === 'pria')>Pria</option><option value="wanita" @selected(old('gender') === 'wanita')>Wanita</option></select></label>
                    <label class="admin-field">Password<input name="password" type="text" autocomplete="off" spellcheck="false" required minlength="8" placeholder="Minimal 8 karakter"></label>
                    <label class="admin-field">Ulangi password<input name="password_confirmation" type="text" autocomplete="off" spellcheck="false" required minlength="8" placeholder="Ketik password yang sama"></label>
                </div>
                <p class="admin-help">Password dapat dilihat ulang melalui tabel setelah verifikasi password admin.</p>
                <div class="admin-actions"><button class="admin-button admin-button--secondary" type="button" data-close-dialog>Batal</button><button class="admin-button admin-button--primary" type="submit">Buat akun guru</button></div>
            </form>
        </dialog>
    @endif
@endsection
