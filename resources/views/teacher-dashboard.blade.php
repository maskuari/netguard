<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>Progres siswa — NetGuard Academy</title>
    <link rel="stylesheet" href="{{ asset('css/admin.css') }}?v={{ filemtime(public_path('css/admin.css')) }}">
</head>
<body class="admin-body">
    <main class="admin-main teacher-dashboard">
        <header class="admin-page-heading">
            <div><p class="admin-eyebrow">NETGUARD ACADEMY · GURU</p><h1>{{ $teacher->schoolGroup->name }}</h1><p class="admin-page-description">Pantau siswa yang mendaftar dengan token sekolah ini.</p></div>
            <nav class="admin-actions" aria-label="Navigasi guru"><a class="admin-button admin-button--primary" href="{{ route('homepage') }}">Buka website game</a><form action="{{ route('logout') }}" method="post">@csrf<button class="admin-button admin-button--secondary" type="submit">Keluar</button></form></nav>
        </header>
        <section class="admin-stats" aria-label="Ringkasan siswa">
            <article class="admin-stat"><span class="admin-stat__label">Akun siswa</span><strong class="admin-stat__value">{{ $totalStudents }}</strong></article>
            <article class="admin-stat"><span class="admin-stat__label">Adventure selesai</span><strong class="admin-stat__value">{{ $completedStudents }}</strong><span class="admin-stat__note">5 dari 5 chapter</span></article>
            <article class="admin-stat"><span class="admin-stat__label">Certification selesai</span><strong class="admin-stat__value">{{ $certifiedStudents }}</strong></article>
        </section>
        <section class="admin-card" aria-labelledby="teacher-students-title">
            <div class="admin-card__heading"><div><h2 id="teacher-students-title">Progres siswa</h2><p>Hanya akun yang memakai token {{ $teacher->schoolGroup->token }}.</p></div></div>
            <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Nama</th><th>Email</th><th>Adventure</th><th>Certification</th></tr></thead><tbody>
                @forelse ($students as $student)
                    <tr><td>{{ $student->name }}</td><td>{{ $student->email }}</td><td><div class="admin-progress"><progress value="{{ $student->completedAdventureChapters() }}" max="5" aria-label="{{ $student->name }}: {{ $student->completedAdventureChapters() }} dari 5 chapter"></progress><span>{{ $student->completedAdventureChapters() }}/5 chapter</span></div></td><td><span class="admin-status {{ $student->isCertificationCompleted() ? 'is-active' : 'is-inactive' }}">{{ $student->isCertificationCompleted() ? 'Sudah' : 'Belum' }}</span></td></tr>
                @empty
                    <tr><td colspan="4">Belum ada siswa yang mendaftar dengan token sekolah ini.</td></tr>
                @endforelse
            </tbody></table></div>
            <div class="admin-pagination">{{ $students->links() }}</div>
        </section>
    </main>
</body>
</html>
