@extends('admin-layout')
@section('title', 'Riwayat Aktivitas')
@section('content')
<div class="admin-page-heading"><div><p class="admin-eyebrow">RUANG ADMINISTRASI</p><h1>Riwayat aktivitas</h1><p class="admin-page-description">Menampilkan maksimal 50 aktivitas terbaru. Riwayat lebih dari satu bulan dibersihkan otomatis.</p></div></div>
        <section class="admin-card" id="activity" aria-labelledby="activity-title">
            <div class="admin-card__heading"><div><h2 id="activity-title">Aktivitas terbaru</h2><p>Riwayat perubahan yang dilakukan pengelola.</p></div><svg class="admin-icon"><use href="#admin-clock"/></svg></div>
            @php($activityLabels = ['account_created' => 'Akun ditambahkan', 'account_updated' => 'Akun diperbarui', 'account_deleted' => 'Akun dihapus', 'password_changed' => 'Password admin diperbarui'])
            <div class="admin-activity">
                @forelse ($activityLogs as $activity)<div class="admin-activity__item"><span class="admin-activity__icon"><svg class="admin-icon"><use href="#admin-clock"/></svg></span><div><strong>{{ $activityLabels[$activity->action] ?? 'Akun diperbarui' }}</strong><p>{{ $activity->subject_name }} <span>· {{ $activity->admin_name ?? 'Admin' }}</span></p>@include('admin-activity-details')<span class="admin-activity__time">{{ \Illuminate\Support\Carbon::parse($activity->created_at)->locale('id')->diffForHumans() }}</span></div></div>@empty<div class="admin-empty"><span>Belum ada perubahan akun yang tercatat.</span></div>@endforelse
            </div>
        </section>
@endsection
