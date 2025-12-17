<?php

use App\Models\Post;
use App\Models\Program;
use App\Models\Trainer;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('Home', [
        'programs' => Program::active()->get(),
        'trainers' => Trainer::active()->limit(2)->get(),
    ]);
})->name('home');

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/services', function () {
    return Inertia::render('Services');
})->name('services');

Route::get('/program', function () {
    return Inertia::render('Program', [
        'programs' => Program::active()->get(),
    ]);
})->name('program');

Route::get('/trainer', function () {
    return Inertia::render('Trainer', [
        'trainers' => Trainer::active()->get(),
    ]);
})->name('trainer');

Route::get('/blog', function () {
    return Inertia::render('Blog', [
        'posts' => Post::published()->latest('published_at')->get(),
    ]);
})->name('blog');

Route::get('/contacts', function () {
    return Inertia::render('Contacts');
})->name('contacts');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // Admin Routes
    Route::prefix('admin')->name('admin.')->group(function () {
        Route::resource('programs', \App\Http\Controllers\Admin\ProgramController::class);
    });
});

require __DIR__.'/settings.php';
