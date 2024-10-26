<?php

use App\Domain\IAM\Constants\PermissionConstant;
use App\Http\Controllers\PUMK\DashboardController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth'])->group(function () {

    Route::get("/", [DashboardController::class, 'index'])->name("index");
});
