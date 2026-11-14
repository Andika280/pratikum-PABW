<?php

use Illuminate\Support\Facades\Route;
use Modules\Komoditas\Http\Controllers\KomoditasController;

Route::middleware(['auth', 'role:admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::resource('komoditas', KomoditasController::class)->except('show');
    });