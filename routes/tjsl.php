<?php

use Illuminate\Support\Facades\Route;
use App\Domain\IAM\Constants\PermissionConstant;
use App\Http\Controllers\TJSL\DashboardController;

Route::middleware('auth')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');
});
