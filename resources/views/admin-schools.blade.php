@extends('admin-layout')
@section('title', 'Sekolah & Token')
@section('content')
    <div class="admin-page-heading">
        <div><p class="admin-eyebrow">SEKOLAH & AKSES SISWA</p><h1>Sekolah & token pendaftaran</h1><p class="admin-page-description">Satu token menghubungkan siswa dengan sekolahnya. Bagikan token sesuai sekolah saat siswa mendaftar.</p></div>
        <button class="admin-button admin-button--primary" type="button" data-open-dialog="admin-school-dialog" aria-haspopup="dialog"><svg class="admin-icon"><use href="#admin-plus"/></svg>Tambah sekolah</button>
    </div>
    <div class="admin-context-banner"><span class="admin-context-banner__icon"><svg class="admin-icon"><use href="#admin-shield"/></svg></span><div><strong>Mulai dari sekolah, lanjutkan ke guru</strong><p>Buat sekolah dan token, tambahkan akun guru, lalu bagikan token kepada siswa. Token boleh dikosongkan saat pendaftaran siswa.</p></div><a class="admin-button admin-button--secondary" href="{{ route('admin.teachers.index') }}">Kelola guru &rarr;</a></div>
    <section class="admin-card admin-directory" aria-labelledby="school-list-title">
        <div class="admin-card__heading"><div><h2 id="school-list-title">Daftar sekolah</h2><p>Nama sekolah dan tokennya ditampilkan dalam kolom terpisah.</p></div><span class="admin-count-badge">{{ $schoolGroups->count() }} sekolah</span></div>
        <p class="admin-table-hint">Geser tabel ke samping untuk melihat seluruh kolom di HP.</p>
        <div class="admin-table-wrap" tabindex="0" role="region" aria-label="Tabel sekolah dan token pendaftaran">
            <table class="admin-table admin-directory-table"><thead><tr><th scope="col">Nama sekolah</th><th scope="col">Token pendaftaran</th><th scope="col">Jumlah siswa</th></tr></thead><tbody>
                @forelse ($schoolGroups as $group)
                    <tr><td><div class="admin-directory-name"><span class="admin-directory-mark"><svg class="admin-icon"><use href="#admin-shield"/></svg></span><strong>{{ $group->name }}</strong></div></td><td><div class="admin-copy-cell"><code class="admin-token-value">{{ $group->token }}</code><button type="button" class="admin-button admin-button--secondary admin-button--small" data-copy-value="{{ $group->token }}" aria-label="Salin token {{ $group->name }}">Salin</button></div></td><td><span class="admin-status">{{ number_format($group->student_count) }} siswa</span></td></tr>
                @empty
                    <tr><td colspan="3"><div class="admin-empty"><svg class="admin-icon"><use href="#admin-shield"/></svg><strong>Belum ada sekolah.</strong><span>Klik Tambah sekolah untuk membuat token pendaftaran pertama.</span></div></td></tr>
                @endforelse
            </tbody></table>
        </div>
    </section>
    <p class="admin-copy-feedback" data-copy-feedback role="status" aria-live="polite"></p>
@endsection
@section('dialogs')
    <dialog class="admin-dialog" id="admin-school-dialog" aria-labelledby="admin-school-title" @if ($errors->any() && old('_form') === 'school') data-open-on-load @endif>
        <div class="admin-card__heading"><div><p class="admin-eyebrow">SEKOLAH BARU</p><h2 id="admin-school-title">Tambah sekolah & token</h2></div><button class="admin-button admin-button--ghost" type="button" data-close-dialog aria-label="Tutup"><svg class="admin-icon"><use href="#admin-close"/></svg></button></div>
        <form data-admin-action action="{{ route('admin.schools.store') }}" method="post">
            @csrf<input type="hidden" name="_form" value="school">
            <div class="admin-form-grid">
                <label class="admin-field admin-field--wide">Nama sekolah<input name="name" value="{{ old('name') }}" required maxlength="255" placeholder="SMKN 1 Amuntai"></label>
                <label class="admin-field admin-field--wide">Token pendaftaran<input name="token" value="{{ old('token') }}" required maxlength="64" pattern="[A-Za-z0-9_-]+" placeholder="SMKN1-AMUNTAI"><small>Gunakan huruf, angka, tanda hubung, atau garis bawah. Setiap sekolah harus punya token yang berbeda.</small></label>
            </div>
            <div class="admin-actions"><button class="admin-button admin-button--secondary" type="button" data-close-dialog>Batal</button><button class="admin-button admin-button--primary" type="submit">Buat sekolah & token</button></div>
        </form>
    </dialog>
@endsection
