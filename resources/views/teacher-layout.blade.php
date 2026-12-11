<!DOCTYPE html>
<html lang="id" data-page="teacher">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="theme-color" content="#24345b">
    <title>@yield('title', 'Ruang Guru') &mdash; NetGuard Academy</title>
    <link rel="icon" href="{{ asset('images/logo/logo.png') }}">
    <link rel="stylesheet" href="{{ asset('css/admin.css') }}?v={{ filemtime(public_path('css/admin.css')) }}">
    <link rel="stylesheet" href="{{ asset('css/teacher.css') }}?v={{ filemtime(public_path('css/teacher.css')) }}">
    <script src="{{ asset('js/admin.js') }}?v={{ filemtime(public_path('js/admin.js')) }}" defer></script>
</head>
<body class="admin-body teacher-workspace">
    <a class="admin-skip-link" href="#teacher-main">Langsung ke konten</a>
    @include('admin-icons')
    <aside class="admin-sidebar" id="admin-sidebar" aria-label="Menu ruang guru">
        <a class="admin-brand" href="{{ route('teacher.dashboard') }}"><span class="admin-brand__mascot"><img src="{{ asset('images/logo/logo.png') }}" alt=""></span><span class="admin-brand__copy"><strong class="admin-brand__name">NetGuard<span>Academy</span></strong><small class="admin-brand__tagline">Ruang Guru</small></span></a>
        <p class="admin-section-label">PENDAMPINGAN KELAS</p>
        <nav class="admin-nav" aria-label="Navigasi guru">
            <a class="admin-nav-link{{ request()->routeIs('teacher.dashboard') ? ' is-active' : '' }}" href="{{ route('teacher.dashboard') }}" @if(request()->routeIs('teacher.dashboard')) aria-current="page" @endif><svg class="admin-icon"><use href="#admin-grid"/></svg>Ringkasan kelas</a>
            <a class="admin-nav-link{{ request()->routeIs('teacher.students.*') ? ' is-active' : '' }}" href="{{ route('teacher.students.index') }}" @if(request()->routeIs('teacher.students.*')) aria-current="page" @endif><svg class="admin-icon"><use href="#admin-users"/></svg>Daftar siswa</a>
        </nav>
        <p class="admin-section-label">AKUN & PEMBELAJARAN</p>
        <nav class="admin-nav" aria-label="Akses pembelajaran guru">
            <a class="admin-nav-link" href="{{ route('homepage') }}"><svg class="admin-icon"><use href="#admin-external"/></svg>Buka website game</a>
            <a class="admin-nav-link" href="{{ route('profile') }}"><svg class="admin-icon"><use href="#admin-chart"/></svg>Atur progres saya</a>
        </nav>
        <div class="admin-sidebar__footer"><span class="teacher-sidebar-school">{{ $teacher->schoolGroup->name }}</span><p>Kamu mendampingi siswa yang terhubung dengan sekolah ini.</p></div>
    </aside>
    <div class="admin-shell">
        <header class="admin-topbar">
            <div class="admin-topbar__title"><button class="admin-button admin-button--ghost" type="button" data-sidebar-toggle aria-label="Buka menu guru" aria-expanded="false" aria-controls="admin-sidebar"><svg class="admin-icon"><use href="#admin-menu"/></svg></button><span>Ruang Guru <span aria-hidden="true">/</span> @yield('title', 'Ringkasan')</span></div>
            <div class="teacher-topbar-account"><img src="{{ asset($teacher->profileAvatarPath()) }}" alt="" width="36" height="36"><span><strong>{{ $teacher->name }}</strong><small>Guru pendamping</small></span><form action="{{ route('logout') }}" method="post">@csrf<button class="admin-button admin-button--ghost" type="submit" aria-label="Keluar dari akun guru"><svg class="admin-icon"><use href="#admin-logout"/></svg></button></form></div>
        </header>
        <main class="admin-main" id="teacher-main">
            @if($errors->any())<div class="admin-notice admin-notice--error" role="alert">@foreach($errors->all() as $error)<p>{{ $error }}</p>@endforeach</div>@endif
            @yield('content')
            <footer class="teacher-footer">NetGuard Academy <span aria-hidden="true">&middot;</span> Ruang pendampingan {{ $teacher->schoolGroup->name }}</footer>
        </main>
    </div>
</body>
</html>
