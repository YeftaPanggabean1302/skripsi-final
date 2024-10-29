<?php

use App\Domain\IAM\Constants\PermissionConstant;
use App\Http\Controllers\PUMK\DashboardController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PUMK\MasterData\MemoPenyaluran\IndexController as MemoPenyaluranController;
use App\Http\Controllers\PUMK\MasterData\Assessment\IndexController as AssessmentController;

Route::middleware(['auth'])->group(function () {

    Route::get("/", [DashboardController::class, 'index'])->name("index");

    Route::prefix('memo-penyalur')->group(function () {

        Route::get("/", [MemoPenyaluranController::class, 'index'])->name("index");
        Route::get("/create", [MemoPenyaluranController::class, 'create'])->name("create");
        Route::get("/detail", [MemoPenyaluranController::class, 'detail'])->name("detail");
        Route::get("/edit/{id}", [MemoPenyaluranController::class, 'edit'])->name("edit");

    });

    Route::prefix("assessment")->group(function () {
        Route::get("/", [AssessmentController::class, 'index'])->name("index");
        Route::get("/create", [AssessmentController::class, 'create'])->name("create");
        Route::get("/detail", [AssessmentController::class, 'detail'])->name("detail");
        Route::get("/edit/{id}", [AssessmentController::class, 'edit'])->name("edit");
    });

});
