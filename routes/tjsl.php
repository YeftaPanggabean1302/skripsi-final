<?php

use Illuminate\Support\Facades\Route;
use App\Domain\IAM\Constants\PermissionConstant;
use App\Http\Controllers\TJSL\DashboardController;
use App\Http\Controllers\TJSL\MemoPayung\IndexController as MemoPayungController;

Route::middleware('auth')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::prefix("memo-payung")->group(function () {

        Route::get("/", [MemoPayungController::class, 'index'])->name("memo-payung.index");
        Route::get("/create", [MemoPayungController::class, 'create'])->name("memo-payung.create");
        Route::get("/detail/{id}", [MemoPayungController::class, 'detail'])->name("memo-payung.detail");
        Route::get("/edit/{id}", [MemoPayungController::class, 'edit'])->name("memo-payung.edit");
        Route::post("/delete/{id}", [MemoPayungController::class, 'delete']);

        Route::get("/list", [MemoPayungController::class, 'list'])->name("memo-payung.list");
        Route::post("/create", [MemoPayungController::class, 'store'])->name("memo-payung.store");
        Route::post("/edit", [MemoPayungController::class, 'update'])->name("memo-payung.update");
        Route::get("/historylog/{id}", [MemoPayungController::class, 'getHistoryLogs']);

    });
});
