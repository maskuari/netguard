<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CertificationController;
use App\Http\Controllers\ChapterFiveController;
use App\Http\Controllers\ChapterFourController;
use App\Http\Controllers\ChapterOneController;
use App\Http\Controllers\ChapterThreeController;
use App\Http\Controllers\ChapterTwoController;
use App\Http\Controllers\PracticeController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TeacherController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
})->name('home');

Route::view('/uji-hap', 'hap-preview')->name('hap.preview');

Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:10,1')->name('login.attempt');
Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:5,1')->name('register.store');
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth')->name('logout');
Route::view('/homepage', 'homepage')->middleware(['auth', 'active'])->name('homepage');
Route::get('/profile', [ProfileController::class, 'show'])->middleware(['auth', 'active'])->name('profile');
Route::put('/profile', [ProfileController::class, 'update'])->middleware(['auth', 'active'])->name('profile.update');
Route::post('/profile/reset-progress', [ProfileController::class, 'resetProgress'])->middleware(['auth', 'active'])->name('profile.reset-progress');
Route::post('/profile/staff-progress', [ProfileController::class, 'updateStaffProgress'])->middleware(['auth', 'active', 'throttle:20,1'])->name('profile.staff-progress');
Route::view('/adventure', 'adventure')->middleware(['auth', 'active'])->name('adventure');
Route::get('/certification', [CertificationController::class, 'show'])->middleware(['auth', 'active'])->name('certification');
Route::get('/certification/sertifikat', [CertificationController::class, 'certificate'])->middleware(['auth', 'active'])->name('certification.certificate');
Route::post('/certification/{attempt}/check', [CertificationController::class, 'check'])->middleware(['auth', 'active', 'throttle:120,1'])->name('certification.check');
Route::post('/certification/{attempt}/save', [CertificationController::class, 'save'])->middleware(['auth', 'active', 'throttle:600,1'])->name('certification.save');
Route::get('/practice', [PracticeController::class, 'show'])->middleware(['auth', 'active'])->name('practice');
Route::post('/practice/{attempt}/check', [PracticeController::class, 'check'])->middleware(['auth', 'active', 'throttle:20,1'])->name('practice.check');
Route::get('/adventure/chapter-1', [ChapterOneController::class, 'show'])->middleware(['auth', 'active'])->name('chapter.one');
Route::post('/adventure/chapter-1/complete', [ChapterOneController::class, 'complete'])->middleware(['auth', 'active', 'throttle:10,1'])->name('chapter.one.complete');
Route::post('/adventure/chapter-1/reset', [ChapterOneController::class, 'resetProgress'])->middleware(['auth', 'active', 'throttle:5,1'])->name('chapter.one.reset');
Route::get('/adventure/chapter-2', [ChapterTwoController::class, 'show'])->middleware(['auth', 'active'])->name('chapter.two');
Route::post('/adventure/chapter-2/complete', [ChapterTwoController::class, 'complete'])->middleware(['auth', 'active', 'throttle:10,1'])->name('chapter.two.complete');

Route::get('/adventure/chapter-3', [ChapterThreeController::class, 'show'])->middleware(['auth', 'active'])->name('chapter.three');
Route::post('/adventure/chapter-3/complete', [ChapterThreeController::class, 'complete'])->middleware(['auth', 'active', 'throttle:10,1'])->name('chapter.three.complete');

Route::get('/adventure/chapter-4', [ChapterFourController::class, 'show'])->middleware(['auth', 'active'])->name('chapter.four');
Route::post('/adventure/chapter-4/complete', [ChapterFourController::class, 'complete'])->middleware(['auth', 'active', 'throttle:10,1'])->name('chapter.four.complete');

Route::get('/adventure/chapter-5', [ChapterFiveController::class, 'show'])->middleware(['auth', 'active'])->name('chapter.five');
Route::post('/adventure/chapter-5/complete', [ChapterFiveController::class, 'complete'])->middleware(['auth', 'active', 'throttle:10,1'])->name('chapter.five.complete');

Route::get('/admin/login', [AuthController::class, 'showAdminLogin'])->name('admin.login');
Route::post('/admin/login', [AuthController::class, 'adminLogin'])->middleware('throttle:10,1')->name('admin.login.attempt');

Route::get('/guru', [TeacherController::class, 'index'])->middleware(['auth', 'active'])->name('teacher.dashboard');
Route::get('/guru/siswa', [TeacherController::class, 'students'])->middleware(['auth', 'active'])->name('teacher.students.index');
Route::get('/guru/siswa/ekspor', [TeacherController::class, 'export'])->middleware(['auth', 'active'])->name('teacher.students.export');
Route::get('/guru/siswa/{student}', [TeacherController::class, 'show'])->middleware(['auth', 'active'])->name('teacher.students.show');

Route::prefix('admin')->name('admin.')->middleware(['auth', 'active', 'admin'])->group(function (): void {
    Route::get('/', [AdminController::class, 'index'])->name('dashboard');
    Route::get('/users', [AdminController::class, 'index'])->name('users.index');
    Route::get('/schools', [AdminController::class, 'index'])->name('schools.index');
    Route::get('/teachers', [AdminController::class, 'index'])->name('teachers.index');
    Route::get('/progress', [AdminController::class, 'index'])->name('progress.index');
    Route::get('/activity', [AdminController::class, 'index'])->name('activity.index');
    Route::get('/users/export', [AdminController::class, 'export'])->name('users.export');
    Route::post('/users', [AdminController::class, 'store'])->name('users.store');
    Route::post('/schools', [AdminController::class, 'storeSchoolGroup'])->name('schools.store');
    Route::post('/teachers', [AdminController::class, 'storeTeacher'])->name('teachers.store');
    Route::post('/teachers/{teacher}/password', [AdminController::class, 'revealTeacherPassword'])
        ->middleware('throttle:5,1')->name('teachers.password.show');
    Route::get('/users/{user}', [AdminController::class, 'show'])->name('users.show');
    Route::patch('/users/{user}', [AdminController::class, 'update'])->name('users.update');
    Route::delete('/users/{user}', [AdminController::class, 'destroy'])->name('users.destroy');
    Route::put('/password', [AdminController::class, 'changePassword'])->name('password.update');
});
