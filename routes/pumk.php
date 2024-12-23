<?php

use App\Http\Controllers\PUMK\DashboardController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PUMK\MasterData\MemoPenyaluran\IndexController as MemoPenyaluranController;
use App\Http\Controllers\PUMK\MasterData\Assessment\IndexController as AssessmentController;
use App\Http\Controllers\PUMK\MasterData\Verifikasi\IndexController as VerifikasiController;
use App\Http\Controllers\PUMK\MasterData\FPKK\IndexController as FPKKController;
use App\Http\Controllers\PUMK\MasterData\SPM_PUM\IndexController as SPM_PUMController;
use App\Http\Controllers\PUMK\MasterData\BAST\IndexController as BASTController;
use App\Http\Controllers\PUMK\MasterData\PKS\IndexController as PKSController;
use App\Http\Controllers\PUMK\LembagaPenyalur\IndexController as LembagaPenyalurController;
use App\Http\Controllers\PUMK\Kalkulator\IndexController as KalkulatorController;
use App\Http\Controllers\PUMK\MasterData\MitraBinaan\IndexController as MitraBinaanController;
use App\Http\Controllers\PUMK\AuditTrail\IndexController as AuditTrailController;
use App\Http\Controllers\PUMK\ExcelController\IndexController as ExcelController;
use App\Http\Controllers\PUMK\MasterData\SektorPenyalur\IndexController as SektorPenyalurController;
use App\Http\Controllers\PUMK\SektorPenyalur\IndexController as SektorPenyaluranController;
use App\Http\Controllers\PUMK\MasterData\KartuAngsuran\IndexController as KartuAngsuranController;
use App\Http\Controllers\PUMK\RekapPenyaluran\IndexController as RekapController;
use App\Http\Controllers\PUMK\MainController;

Route::middleware(['auth'])->group(function () {

    Route::get("/", [DashboardController::class, 'index'])->name("index");
    Route::post("/locations", [MainController::class, 'getLocation']);
    Route::get("/topoindonesia.json", [DashboardController::class, 'getTopoJsonIndonesia']);

    Route::prefix('dashboard')->group(function() {
        Route::get("/datas/{names}", [DashboardController::class, 'getDatasTooltip']);
    });

    Route::prefix('memo-penyalur')->group(function () {

        Route::get("/", [MemoPenyaluranController::class, 'index'])->name("memo-penyalur.index");
        Route::get("/create", [MemoPenyaluranController::class, 'create'])->name("memo-penyalur.create");
        Route::get("/detail/{id}", [MemoPenyaluranController::class, 'detail'])->name("memo-penyalur.detail");
        Route::get("/edit/{id}", [MemoPenyaluranController::class, 'edit'])->name("memo-penyalur.edit");
        Route::get("/list", [MemoPenyaluranController::class, 'list'])->name("memo-penyalur.list");

        Route::post("/create", [MemoPenyaluranController::class, 'store']);
        Route::post("/edit", [MemoPenyaluranController::class, 'update']);
        Route::post("/delete/{id}", [MemoPenyaluranController::class, 'delete']);
        Route::get("/download/{id}", [MemoPenyaluranController::class, 'download']);
        Route::get("/historylog/{id}", [MemoPenyaluranController::class, 'getHistoryLogs']);
    });

    Route::prefix("assessment")->group(function () {
        Route::get("/", [AssessmentController::class, 'index'])->name("assessment.index");
        Route::get("/create", [AssessmentController::class, 'create'])->name("assessment.create");
        Route::get("/detail/{id}", [AssessmentController::class, 'detail'])->name("assessment.detail");
        Route::get("/edit/{id}", [AssessmentController::class, 'edit'])->name("assessment.edit");
        Route::get("/list", [AssessmentController::class, 'list'])->name("assessment.list");

        Route::post("/create", [AssessmentController::class, 'store']);
        Route::post("/edit", [AssessmentController::class, 'update']);
        Route::post("/delete/{id}", [AssessmentController::class, 'delete']);
        Route::get("/detail-assessment", [AssessmentController::class, 'detailAssessment']);
        Route::get("/download/{id}", [AssessmentController::class, 'download']);
        Route::get("/historylog/{id}", [AssessmentController::class, 'getHistoryLogs']);
        Route::get("/details-lembaga-penyalur-as-assessment/{id}", [AssessmentController::class, 'getDetailsJsonByAssessment']);
    });

    Route::prefix("verifikasi")->group(function () {
        Route::get("/", [VerifikasiController::class, 'index'])->name("verifikasi.index");
        Route::get("/create", [VerifikasiController::class, 'create'])->name("verifikasi.create");
        Route::get("/detail/{id}", [VerifikasiController::class, 'detail'])->name("verifikasi.detail");
        Route::get("/edit/{id}", [VerifikasiController::class, 'edit'])->name("verifikasi.edit");
        Route::get("/list", [VerifikasiController::class, 'list'])->name("verifikasi.list");

        Route::get("/getAssessment", [VerifikasiController::class, 'getAssessment']);
        Route::post("/create", [VerifikasiController::class, 'store']);
        Route::post("/edit", [VerifikasiController::class, 'update']);
        Route::post("/delete/{id}", [VerifikasiController::class, 'delete']);
        Route::get('/historyLogs/{id}', [VerifikasiController::class, 'getHistoryLogs']);
        Route::get("/download/{id}", [VerifikasiController::class, 'download']);
    });

    Route::prefix("fpkk")->group(function () {
        Route::get("/", [FPKKController::class, 'index'])->name("fpkk.index");
        Route::get("/create", [FPKKController::class, 'create'])->name("fpkk.create");
        Route::get("/detail/{id}", [FPKKController::class, 'detail'])->name("fpkk.detail");
        Route::get("/edit/{id}", [FPKKController::class, 'edit'])->name("fpkk.edit");
        Route::get("/list", [FPKKController::class, 'list'])->name("fpkk.list");

        Route::get("/getAssessment", [FPKKController::class, 'getAssessment']);
        Route::post("/create", [FPKKController::class, 'store']);
        Route::post("/edit", [FPKKController::class, 'update']);
        Route::post("/delete/{id}", [FPKKController::class, 'delete']);
        Route::get("/detailAssessment", [FPKKController::class, 'detailAssessment']);
        Route::get('/historyLogs/{id}', [FPKKController::class, 'getHistoryLogs']);
        Route::get("/download/{id}", [FPKKController::class, 'download']);
    });

    Route::prefix("spm-pum")->group(function () {
        Route::get("/", [SPM_PUMController::class, 'index'])->name("spm-pum.index");
        Route::get("/create", [SPM_PUMController::class, 'create'])->name("spm-pum.create");
        Route::get("/detail/{id}", [SPM_PUMController::class, 'detail'])->name("spm-pum.detail");
        Route::get("/edit/{id}", [SPM_PUMController::class, 'edit'])->name("spm-pum.edit");
        Route::get("/list", [SPM_PUMController::class, 'list'])->name("spm-pum.list");

        Route::get("/getAssessment", [SPM_PUMController::class, 'getAssessment']);
        Route::post("/create", [SPM_PUMController::class, 'store']);
        Route::post("/edit", [SPM_PUMController::class, 'update']);
        Route::post("/delete/{id}", [SPM_PUMController::class, 'delete']);
        Route::get('/historyLogs/{id}', [SPM_PUMController::class, 'getHistoryLogs']);
        Route::get("/download/{id}", [SPM_PUMController::class, 'download']);
    });

    Route::prefix("bast")->group(function () {
        Route::get("/", [BASTController::class, 'index'])->name("bast.index");
        Route::get("/create", [BASTController::class, 'create'])->name("bast.create");
        Route::get("/detail/{id}", [BASTController::class, 'detail'])->name("bast.detail");
        Route::get("/edit/{id}", [BASTController::class, 'edit'])->name("bast.edit");
        Route::get("/list", [BASTController::class, 'list'])->name("bast.list");

        Route::get("/getAssessment", [BASTController::class, 'getAssessment']);
        Route::post("/create", [BASTController::class, 'store']);
        Route::post("/edit", [BASTController::class, 'update']);
        Route::post("/delete/{id}", [BASTController::class, 'delete']);
        Route::get('/historyLogs/{id}', [BASTController::class, 'getHistoryLogs']);
        Route::get("/download/{id}", [BASTController::class, 'download']);
    });

    Route::prefix('pks')->group(function () {

        Route::get("/", [PKSController::class, 'index'])->name("pks.index");
        Route::get("/create", [PKSController::class, 'create'])->name("pks.create");
        Route::get("/detail/{id}", [PKSController::class, 'detail'])->name("pks.detail");
        Route::get("/edit/{id}", [PKSController::class, 'edit'])->name("pks.edit");
        Route::get("/list", [PKSController::class, 'list'])->name("pks.list");

        Route::post("/create", [PKSController::class, 'store']);
        Route::post("/edit", [PKSController::class, 'update']);
        Route::post("/delete/{id}", [PKSController::class, 'delete']);
        Route::get("/historylog/{id}", [PKSController::class, 'getHistoryLogs']);
        Route::get("/download/{id}", [PKSController::class, 'download']);
        Route::get("/details-pks-by-assessment-id/{id}", [PKSController::class, 'getPksDetailsByAssessmentId']);
    });

    Route::prefix("lembaga-penyalur")->group(function () {

        Route::get("/", [LembagaPenyalurController::class, 'index'])->name("lembaga-penyalur.index");
        Route::get("/masterdata", [LembagaPenyalurController::class, 'masterdata'])->name("lembaga-penyalur.masterdata");
        Route::get("/create", [LembagaPenyalurController::class, 'create'])->name("lembaga-penyalur.create");
        Route::get("/detail/{id}", [LembagaPenyalurController::class, 'detail'])->name("lembaga-penyalur.detail");
        Route::get("/masterdata/detail/{id}", [LembagaPenyalurController::class, 'masterdata_detail'])->name("lembaga-penyalur.masterdata.detail");
        Route::get("/edit/{id}", [LembagaPenyalurController::class, 'edit'])->name("lembaga-penyalur.edit");
        Route::get("/list", [LembagaPenyalurController::class, 'list'])->name("lembaga-penyalur.list");

        Route::get("/list-table/{id}", [LembagaPenyalurController::class, 'list_detail']);
        Route::post("/create", [LembagaPenyalurController::class, 'store']);
        Route::post("/edit", [LembagaPenyalurController::class, 'update']);
        Route::post("/delete/{id}", [LembagaPenyalurController::class, 'delete']);
        Route::get("/historylog/{id}", [LembagaPenyalurController::class, 'getHistoryLogs']);
        Route::post("/unique", [LembagaPenyalurController::class, 'checkunique']);
        Route::get("/details-lembaga", [LembagaPenyalurController::class, 'getListDetails']);
        Route::get("/list-details-lembaga", [LembagaPenyalurController::class, 'getListDetailsLembaga']);
        Route::get("/list-details-lembaga-mitra", [LembagaPenyalurController::class, 'getListDetailsLembagaMitra']);
    });

    Route::prefix("kalkulator")->group(function() {
        Route::get("/", [KalkulatorController::class, 'index'])->name("kalkulator.index");
        Route::get("/create", [KalkulatorController::class, 'create'])->name("kalkulator.create");
        Route::get("/edit/{id}", [KalkulatorController::class, 'edit'])->name("kalkulator.edit");
        Route::get("/detail/{id}", [KalkulatorController::class, 'detail'])->name("kalkulator.detail");

        Route::get("/list", [KalkulatorController::class, 'list']);
        Route::post("/create", [KalkulatorController::class, 'store']);
        Route::post("/edit", [KalkulatorController::class, 'update']);
        Route::get("/lembaga-penyalur-list", [KalkulatorController::class, 'lembaga_penyalur_list']);
        Route::get("/historylog/{id}", [KalkulatorController::class, 'getHistoryLogs']);
        Route::post("/delete/{id}", [KalkulatorController::class, 'delete']);
        Route::get("/simulasi/get-simulasi-data", [KalkulatorController::class, 'getSimulasiData']);
        Route::get("/simulasi/lembaga-penyalur/{id}", [KalkulatorController::class, 'simulasi']);
        Route::get("/simulasi/check-export-data", [KalkulatorController::class, 'checkExportData']);
        Route::post("/simulasi/export-simulasi-data", [KalkulatorController::class, 'exportSimulasiData']);
    });

    Route::prefix("mitra-binaan")->group(function () {

        Route::get("/", [MitraBinaanController::class, 'index'])->name("mitra-binaan.index");
        Route::get("/masterdata", [MitraBinaanController::class, 'masterdata'])->name("mitra-binaan.masterdata");
        Route::get("/create", [MitraBinaanController::class, 'create'])->name("mitra-binaan.create");
        Route::get("/detail/{id}", [MitraBinaanController::class, 'detail'])->name("mitra-binaan.detail");
        Route::get("/masterdata/detail/{id}", [MitraBinaanController::class, 'masterdata_detail'])->name("mitra-binaan.masterdata.detail");
        Route::get("/edit/{id}", [MitraBinaanController::class, 'edit'])->name("mitra-binaan.edit");
        Route::get("/list", [MitraBinaanController::class, 'list'])->name("mitra-binaan.list");

        Route::get("/list-table/{id}", [MitraBinaanController::class, 'list_detail']);
        Route::get("/list-mitra/{id}", [MitraBinaanController::class, 'list_mitra']);
        Route::post("/create", [MitraBinaanController::class, 'store']);
        Route::post("/edit", [MitraBinaanController::class, 'update']);
        Route::post("/delete/{id}", [MitraBinaanController::class, 'delete']);
        Route::get("/historyLogs/{id}", [MitraBinaanController::class, 'getHistoryLogs']);
        Route::post("/unique", [MitraBinaanController::class, 'checkunique']);
        Route::get("/details-lembaga", [MitraBinaanController::class, 'getListDetails']);
    });

    Route::prefix("kartu-angsuran")->group(function () {

        Route::get("/", [KartuAngsuranController::class, 'index'])->name("kartu-angsuran.index");
        Route::get("/masterdata", [KartuAngsuranController::class, 'masterdata'])->name("kartu-angsuran.masterdata");
        Route::get("/create", [KartuAngsuranController::class, 'create'])->name("kartu-angsuran.create");
        Route::get("/detail/{id}", [KartuAngsuranController::class, 'detail'])->name("kartu-angsuran.detail");
        Route::get("/masterdata/detail/{id}", [KartuAngsuranController::class, 'masterdata_detail'])->name("kartu-angsuran.masterdata.detail");
        Route::get("/edit/{id}", [KartuAngsuranController::class, 'edit'])->name("kartu-angsuran.edit");
        Route::get("/list", [KartuAngsuranController::class, 'list'])->name("kartu-angsuran.list");

        Route::get("/list-table/{id}", [KartuAngsuranController::class, 'list_detail']);
        Route::get("/list-mitra/{id}", [KartuAngsuranController::class, 'list_mitra']);
        Route::post("/create", [KartuAngsuranController::class, 'store']);
        Route::post("/edit", [KartuAngsuranController::class, 'update']);
        Route::post("/delete/{id}", [KartuAngsuranController::class, 'delete']);
        Route::get("/historyLogs/{id}", [KartuAngsuranController::class, 'getHistoryLogs']);
        Route::post("/unique", [KartuAngsuranController::class, 'checkunique']);
        Route::get("/details-lembaga", [KartuAngsuranController::class, 'getListDetails']);
        Route::get("/details-angsuran/{id}", [KartuAngsuranController::class, 'detailAngsuran']);
        Route::get("/jadwal-angsuran/{id}", [KartuAngsuranController::class, 'jadwalAngsuran']);
        Route::post("/upload-bayar", [KartuAngsuranController::class, 'uploadPayment']);
    });

    Route::prefix("audit-trail")->group(function() {
        Route::get("/", [AuditTrailController::class, 'index']);
        Route::get("/list", [AuditTrailController::class, 'list']);
    });

    Route::prefix("sektor-penyalur")->group(function () {

        Route::get("/", [SektorPenyalurController::class, 'index'])->name("sektor-penyalur.index");
        Route::get("/list", [SektoRPenyalurController::class, 'list'])->name("sektor-penyalur.list");
        Route::get("/list2", [SektoRPenyalurController::class, 'listNew']);

    });

    Route::prefix("sektor-penyaluran")->group(function () {

        Route::get("/", [SektorPenyaluranController::class, 'index'])->name("sektor-penyaluran.index");
        Route::get('/mitra-data', [SektorPenyaluranController::class, 'getMitraData']);
        Route::get('/pembiayaan-data', [SektorPenyaluranController::class, 'getPembiayaanData']);
        Route::get('/lembaga-penyalur/list', [SektorPenyaluranController::class, 'getLembagaPenyalurList']);

    });

    Route::prefix("excel")->group(function () {

        Route::get("/", [ExcelController::class, 'index'])->name("excel.index");
        Route::get('export', [ExcelController::class, 'export'])->name('excel.export');
        Route::post('import', [ExcelController::class, 'import'])->name('excel.import');

    });

    Route::prefix("rekap")->group(function () {

        Route::get("/", [RekapController::class, 'index'])->name("rekap.index");
        // Route::get("/masterdata", [RekapController::class, 'masterdata'])->name("rekap.masterdata");
        Route::get("/create", [RekapController::class, 'create'])->name("rekap.create");
        Route::get("/detail/{id}", [RekapController::class, 'detail'])->name("rekap.detail");
        // Route::get("/masterdata/detail/{id}", [RekapController::class, 'masterdata_detail'])->name("rekap.masterdata.detail");
        Route::get("/edit/{id}", [RekapController::class, 'edit'])->name("rekap.edit");
        Route::get("/list", [RekapController::class, 'list'])->name("rekap.list");

        // Route::get("/list-table/{id}", [RekapController::class, 'list_detail']);
        // Route::get("/list-mitra/{id}", [RekapController::class, 'list_mitra']);
        Route::post("/create", [RekapController::class, 'store']);
        Route::post("/edit", [RekapController::class, 'update']);
        Route::post("/delete/{id}", [RekapController::class, 'delete']);
        Route::get("/historyLogs/{id}", [RekapController::class, 'getHistoryLogs']);
    });

});
