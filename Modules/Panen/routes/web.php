<?php

use Illuminate\Support\Facades\Route;
use Modules\Panen\Http\Controllers\PanenController;

Route::middleware(['auth', 'role:admin,user'])->group(function () {
    Route::get('panen', [PanenController::class, 'index'])->name('panen.index');
    Route::get('panen/data', [PanenController::class, 'getData'])->name('panen.data');
    Route::post('panen', [PanenController::class, 'store'])->name('panen.store');
    Route::get('panen/{panen}/edit', [PanenController::class, 'edit'])->name('panen.edit');
    Route::put('panen/{panen}', [PanenController::class, 'update'])->name('panen.update');
    Route::delete('panen/{panen}', [PanenController::class, 'destroy'])->name('panen.destroy');
});