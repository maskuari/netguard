@extends('admin-layout')
@section('title', 'Progres Belajar')
@section('content')
<div class="admin-page-heading"><div><p class="admin-eyebrow">RUANG ADMINISTRASI</p><h1>Progres belajar</h1><p class="admin-page-description">Lihat penyelesaian Adventure, status sertifikasi, dan catatan nilai siswa.</p></div></div>
    <section class="admin-stats" aria-label="Ringkasan akun siswa">
        <article class="admin-stat"><span class="admin-stat__icon"><svg class="admin-icon"><use href="#admin-users"/></svg></span><span class="admin-stat__label">Total siswa</span><strong class="admin-stat__value">{{ number_format($stats['total']) }}</strong><span class="admin-stat__note">Akun terdaftar</span></article>
        <article class="admin-stat"><span class="admin-stat__icon"><svg class="admin-icon"><use href="#admin-shield"/></svg></span><span class="admin-stat__label">Akun aktif</span><strong class="admin-stat__value">{{ number_format($stats['active']) }}</strong><span class="admin-stat__note">Dapat mengakses pembelajaran</span></article>
        <article class="admin-stat"><span class="admin-stat__icon"><svg class="admin-icon"><use href="#admin-lock"/></svg></span><span class="admin-stat__label">Akun nonaktif</span><strong class="admin-stat__value">{{ number_format($stats['inactive']) }}</strong><span class="admin-stat__note">Akses dinonaktifkan</span></article>
        <article class="admin-stat"><span class="admin-stat__icon"><svg class="admin-icon"><use href="#admin-check"/></svg></span><span class="admin-stat__label">Adventure selesai</span><strong class="admin-stat__value">{{ number_format($stats['completed']) }}</strong><span class="admin-stat__note">Seluruh 5 chapter tuntas</span></article>
        <article class="admin-stat"><span class="admin-stat__label">Certification selesai</span><strong class="admin-stat__value">{{ number_format($stats['certified']) }}</strong><span class="admin-stat__note">Tes akhir telah diselesaikan</span></article>
        <article class="admin-stat"><span class="admin-stat__label">Akun guru</span><strong class="admin-stat__value">{{ number_format($stats['teachers']) }}</strong><span class="admin-stat__note">Memantau siswa per sekolah</span></article>
    </section>
        <section class="admin-card" id="progress" aria-labelledby="progress-title">
            <div class="admin-card__heading"><div><h2 id="progress-title">Perjalanan Adventure</h2><p>Jumlah siswa berdasarkan chapter yang selesai.</p></div><svg class="admin-icon"><use href="#admin-chart"/></svg></div>
            @php($largestGroup = max(1, max($chartProgress)))
            <div class="admin-chart" role="img" aria-label="Distribusi progres siswa: {{ collect($chartProgress)->map(fn ($count, $chapter) => $chapter.' chapter selesai: '.$count.' siswa')->implode(', ') }}">
                @foreach ($chartProgress as $chapter => $count)<div class="admin-chart__column"><span class="admin-chart__count">{{ $count }}</span><span class="admin-chart__bar" style="height: {{ round($count / $largestGroup * 100) }}%"></span><span class="admin-chart__label">{{ $chapter === 0 ? 'Belum mulai' : 'Ch. '.$chapter }}</span></div>@endforeach
            </div>
            <div class="admin-stats"><div><span class="admin-stat__label">Rata-rata Practice</span><strong class="admin-stat__value">{{ $stats['average_practice_score'] !== null ? number_format($stats['average_practice_score'], 1).' / 100' : 'Belum dinilai' }}</strong></div><div><span class="admin-stat__label">Rata-rata sertifikasi</span><strong class="admin-stat__value">{{ $stats['average_certification_score'] !== null ? number_format($stats['average_certification_score'], 1).' / 100' : 'Belum dinilai' }}</strong></div></div>
            <p class="admin-help">Nilai di atas berasal dari catatan manual admin. Penilaian otomatis game belum tersedia.</p>
        </section><p class="admin-section-note">Untuk memeriksa progres per siswa, <a href="{{ route('admin.users.index') }}">buka daftar siswa &rarr;</a></p>
@endsection
