<?php

use App\Domain\IAM\Constants\PermissionConstant;
use App\Http\Controllers\PUMK\DashboardController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PUMK\MasterData\MemoPenyaluran\IndexController as MemoPenyaluranController;
use App\Http\Controllers\PUMK\MasterData\Assessment\IndexController as AssessmentController;

Route::middleware(['auth'])->group(function () {

    Route::get("/", [DashboardController::class, 'index'])->name("index");

    Route::prefix('memo-penyalur')->group(function () {

        Route::get("/", [MemoPenyaluranController::class, 'index'])->name("pumk.index");
        Route::get("/create", [MemoPenyaluranController::class, 'create'])->name("pumk.create");
        Route::get("/detail", [MemoPenyaluranController::class, 'detail'])->name("pumk.detail");
        Route::get("/edit/{id}", [MemoPenyaluranController::class, 'edit'])->name("pumk.edit");

    });

    Route::prefix("assessment")->group(function () {
        Route::get("/", [AssessmentController::class, 'index'])->name("assessment.index");
        Route::get("/create", [AssessmentController::class, 'create'])->name("assessment.create");
        Route::get("/detail", [AssessmentController::class, 'detail'])->name("assessment.detail");
        Route::get("/edit/{id}", [AssessmentController::class, 'edit'])->name("assessment.edit");
        Route::get("/list", [AssessmentController::class, 'list'])->name("assessment.list");

        Route::post("/create", [AssessmentController::class, 'store']);
    });

});
