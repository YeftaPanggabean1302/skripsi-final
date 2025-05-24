<?php

use Illuminate\Support\Facades\Route;
use App\Domain\IAM\Constants\PermissionConstant;
use App\Http\Controllers\TJSL\DashboardController;
use App\Http\Controllers\TJSL\MemoPayung\IndexController as MemoPayungController;
use App\Http\Controllers\TJSL\Proposal\IndexController as Proposal;
use App\Http\Controllers\TJSL\LembagaPenyalurBantuan\IndexController as LembagaPenyalurBantuanController;
use App\Http\Controllers\TJSL\Stakeholder\IndexController as Stakeholder;
use App\Domain\PUMK\LembagaPenyalur\Models\LembagaPenyalurModels;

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
        Route::post("/check-nomor-memo", [MemoPayungController::class, 'checkNomorMemoUnique'])->name("memo-payung.check-nomor-memo");
    });

    Route::prefix('proposal')->group(function () {
        Route::get('/', [Proposal::class, 'index'])->name('proposal.index');
        Route::get('/create', [Proposal::class, 'create'])->name('proposal.create');
        Route::get('/edit/{id}', [Proposal::class, 'edit'])->name('proposal.edit');
        Route::get('/detail/{id}', [Proposal::class, 'detail'])->name('proposal.detail');

        Route::post('/store', [Proposal::class, 'store']);
        Route::post('/update', [Proposal::class, 'update']);
        Route::post('/stakeholderList', [Proposal::class, 'getStakeHolderList']);
        Route::post('/lembaga-penyalur-list', [Proposal::class, 'getLembagaPenyalurBantuan']);
        Route::post('/lembaga-penerima-list', [Proposal::class, 'getLembagaPenerimaBantuan']);
        Route::post('/delete/{id}', [Proposal::class, 'delete']);
        Route::get("/historylog/{id}", [Proposal::class, 'getHistoryLogs']);
        Route::get('/get-ldap-user', [Proposal::class, 'getLdapUser']);
        Route::get('/list-all-task', [Proposal::class, 'list_allTask']);
        Route::get('/list-my-task', [Proposal::class, 'list_myTask']);
        Route::get('/download/{id}', [Proposal::class, 'download']);
        Route::post('/take-over/{id}', [Proposal::class, 'takeover']);
        Route::get('/changestatus/{id}/{status}', [Proposal::class, 'changeStatusProposal']);
    });

    Route::prefix('lembaga-penyalur-bantuan')->group(function () {
        Route::get("/create", [LembagaPenyalurBantuanController::class, 'create'])->name("lembaga-penyalur-bantuan.create");
        Route::get('/', [LembagaPenyalurBantuanController::class, 'index'])->name('lembaga-penyalur-bantuan.index');
        Route::get('/list', [LembagaPenyalurBantuanController::class, 'list'])->name('lembaga-penyalur-bantuan.list');
        Route::get('/detail/{id}', [LembagaPenyalurBantuanController::class, 'detail'])->name('lembaga-penyalur-bantuan.detail');
        Route::post("/create", [LembagaPenyalurBantuanController::class, 'store'])->name("lembaga-penyalur-bantuan.store");
        Route::post("/get-data-proposal", [LembagaPenyalurBantuanController::class, 'getDataProposal'])->name("lembaga-penyalur-bantuan.get-data-proposal");
    });

    Route::prefix('stakeholder')->group(function () {
        Route::get('/', [Stakeholder::class, 'index'])->name('stakeholder.index');
        Route::get('/create', [Stakeholder::class, 'create'])->name('stakeholder.create');
        Route::get('/edit/{id}', [Stakeholder::class, 'edit'])->name('stakeholder.edit');
        Route::get('/detail/{id}', [Stakeholder::class, 'detail'])->name('stakeholder.detail');

        Route::get('/list', [Stakeholder::class, 'list']);
        Route::post('/store', [Stakeholder::class, 'store']);
        Route::post('/update', [Stakeholder::class, 'update']);
        Route::post('/delete/{id}', [Stakeholder::class, 'delete']);
        Route::get("/historylog/{id}", [Stakeholder::class, 'getHistoryLogs']);
        Route::post('/suggestion', [Stakeholder::class, 'getSuggestion']);
    });
});
