<?php

use App\Domain\IAM\Constants\PermissionConstant;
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
use App\Http\Controllers\PUMK\MasterData\Covenant\IndexController as CovenantController;
use App\Http\Controllers\PUMK\RekapPenyaluran\IndexController as RekapController;
use App\Http\Controllers\PUMK\MasterData\Notifikasi\IndexController as NotifikasiController;
use App\Http\Controllers\PUMK\MainController;
use Webklex\PHPIMAP\Client;
use Webklex\PHPIMAP\ClientManager;
use Webklex\PHPIMAP\Config;
use Webklex\PHPIMAP\IMAP;

Route::middleware(['auth', 'reminderpumk'])->group(function () {

    Route::get("/", [DashboardController::class, 'index'])->name("index");
    Route::post("/locations", [MainController::class, 'getLocation']);
    Route::get("/getuser", [MainController::class, 'getUser']);
    Route::get("/topoindonesia.json", [DashboardController::class, 'getTopoJsonIndonesia']);

    Route::prefix('dashboard')->group(function () {
        Route::get("/datas/{names}", [DashboardController::class, 'getDatasTooltip']);
    });

    Route::prefix('memo-penyalur')->group(function () {

        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MEMO_PENYALUR_VIEW)->get("/", [MemoPenyaluranController::class, 'index'])->name("memo-penyalur.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MEMO_PENYALUR_CREATE)->get("/create", [MemoPenyaluranController::class, 'create'])->name("memo-penyalur.create");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MEMO_PENYALUR_VIEW)->get("/detail/{id}", [MemoPenyaluranController::class, 'detail'])->name("memo-penyalur.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MEMO_PENYALUR_EDIT)->get("/edit/{id}", [MemoPenyaluranController::class, 'edit'])->name("memo-penyalur.edit");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MEMO_PENYALUR_DELETE)->post("/delete/{id}", [MemoPenyaluranController::class, 'delete']);

        Route::get("/list", [MemoPenyaluranController::class, 'list'])->name("memo-penyalur.list");

        Route::post("/create", [MemoPenyaluranController::class, 'store']);
        Route::post("/edit", [MemoPenyaluranController::class, 'update']);
        Route::get("/download/{id}", [MemoPenyaluranController::class, 'download']);
        Route::get("/historylog/{id}", [MemoPenyaluranController::class, 'getHistoryLogs']);
    });

    Route::prefix("assessment")->group(function () {

        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_ASSESSMENT_VIEW)->get("/", [AssessmentController::class, 'index'])->name("assessment.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_ASSESSMENT_CREATE)->get("/create", [AssessmentController::class, 'create'])->name("assessment.create");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_ASSESSMENT_VIEW)->get("/detail/{id}", [AssessmentController::class, 'detail'])->name("assessment.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_ASSESSMENT_EDIT)->get("/edit/{id}", [AssessmentController::class, 'edit'])->name("assessment.edit");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_ASSESSMENT_DELETE)->post("/delete/{id}", [AssessmentController::class, 'delete']);

        Route::get("/list", [AssessmentController::class, 'list'])->name("assessment.list");

        Route::post("/create", [AssessmentController::class, 'store']);
        Route::post("/edit", [AssessmentController::class, 'update']);
        Route::get("/detail-assessment", [AssessmentController::class, 'detailAssessment']);
        Route::get("/download/{id}", [AssessmentController::class, 'download']);
        Route::get("/historylog/{id}", [AssessmentController::class, 'getHistoryLogs']);
        Route::get("/details-lembaga-penyalur-as-assessment/{id}", [AssessmentController::class, 'getDetailsJsonByAssessment']);
        Route::get("/list-assessment-by-year/{year}", [AssessmentController::class, 'getListAssessmentByYear']);
        Route::get("/list-assessment-by-year-pks/{year}", [AssessmentController::class, 'getListAssessmentByYearPks']);
        Route::get("/list-assessment-by-year-verifikasi/{year}", [AssessmentController::class, 'getListAssessmentByYearVerifikasi']);
        Route::get("/list-assessment-by-year-fpkk/{year}", [AssessmentController::class, 'getListAssessmentByYearFpkk']);
        Route::get("/list-assessment-by-year-spmpum/{year}", [AssessmentController::class, 'getListAssessmentByYearSpmPum']);
    });

    Route::prefix("verifikasi")->group(function () {
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_VERIFIKASI_VIEW)->get("/", [VerifikasiController::class, 'index'])->name("verifikasi.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_VERIFIKASI_CREATE)->get("/create", [VerifikasiController::class, 'create'])->name("verifikasi.create");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_VERIFIKASI_VIEW)->get("/detail/{id}", [VerifikasiController::class, 'detail'])->name("verifikasi.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_VERIFIKASI_EDIT)->get("/edit/{id}", [VerifikasiController::class, 'edit'])->name("verifikasi.edit");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_VERIFIKASI_DELETE)->post("/delete/{id}", [VerifikasiController::class, 'delete']);

        Route::get("/list", [VerifikasiController::class, 'list'])->name("verifikasi.list");

        Route::get("/getAssessment", [VerifikasiController::class, 'getAssessment']);
        Route::post("/create", [VerifikasiController::class, 'store']);
        Route::post("/edit", [VerifikasiController::class, 'update']);
        Route::get('/historyLogs/{id}', [VerifikasiController::class, 'getHistoryLogs']);
        Route::get("/download/{id}", [VerifikasiController::class, 'download']);
    });

    Route::prefix("fpkk")->group(function () {
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_FPKK_VIEW)->get("/", [FPKKController::class, 'index'])->name("fpkk.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_FPKK_CREATE)->get("/create", [FPKKController::class, 'create'])->name("fpkk.create");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_FPKK_VIEW)->get("/detail/{id}", [FPKKController::class, 'detail'])->name("fpkk.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_FPKK_EDIT)->get("/edit/{id}", [FPKKController::class, 'edit'])->name("fpkk.edit");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_FPKK_DELETE)->post("/delete/{id}", [FPKKController::class, 'delete']);

        Route::get("/list", [FPKKController::class, 'list'])->name("fpkk.list");

        Route::get("/getAssessment", [FPKKController::class, 'getAssessment']);
        Route::post("/create", [FPKKController::class, 'store']);
        Route::post("/edit", [FPKKController::class, 'update']);
        Route::get("/detailAssessment", [FPKKController::class, 'detailAssessment']);
        Route::get('/historyLogs/{id}', [FPKKController::class, 'getHistoryLogs']);
        Route::get("/download/{id}", [FPKKController::class, 'download']);
    });

    Route::prefix("spm-pum")->group(function () {
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_SPM_PUM_VIEW)->get("/", [SPM_PUMController::class, 'index'])->name("spm-pum.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_SPM_PUM_CREATE)->get("/create", [SPM_PUMController::class, 'create'])->name("spm-pum.create");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_SPM_PUM_VIEW)->get("/detail/{id}", [SPM_PUMController::class, 'detail'])->name("spm-pum.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_SPM_PUM_EDIT)->get("/edit/{id}", [SPM_PUMController::class, 'edit'])->name("spm-pum.edit");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_SPM_PUM_DELETE)->post("/delete/{id}", [SPM_PUMController::class, 'delete']);

        Route::get("/list", [SPM_PUMController::class, 'list'])->name("spm-pum.list");

        Route::get("/getAssessment", [SPM_PUMController::class, 'getAssessment']);
        Route::post("/create", [SPM_PUMController::class, 'store']);
        Route::post("/edit", [SPM_PUMController::class, 'update']);
        Route::get('/historyLogs/{id}', [SPM_PUMController::class, 'getHistoryLogs']);
        Route::get("/download/{id}", [SPM_PUMController::class, 'download']);
    });

    Route::prefix("bast")->group(function () {
        Route::get("/", [BASTController::class, 'index'])->name("bast.index");
        Route::get("/create", [BASTController::class, 'create'])->name("bast.create");
        Route::get("/detail/{id}", [BASTController::class, 'detail'])->name("bast.detail");
        Route::get("/edit/{id}", [BASTController::class, 'edit'])->name("bast.edit");
        Route::post("/delete/{id}", [BASTController::class, 'delete']);

        Route::get("/list", [BASTController::class, 'list'])->name("bast.list");

        Route::get("/getAssessment", [BASTController::class, 'getAssessment']);
        Route::post("/create", [BASTController::class, 'store']);
        Route::post("/edit", [BASTController::class, 'update']);
        Route::get('/historyLogs/{id}', [BASTController::class, 'getHistoryLogs']);
        Route::get("/download/{id}", [BASTController::class, 'download']);
    });

    Route::prefix('pks')->group(function () {

        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_PERJANJIAN_KERJASAMA_VIEW)->get("/", [PKSController::class, 'index'])->name("pks.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_PERJANJIAN_KERJASAMA_CREATE)->get("/create", [PKSController::class, 'create'])->name("pks.create");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_PERJANJIAN_KERJASAMA_VIEW)->get("/detail/{id}", [PKSController::class, 'detail'])->name("pks.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_PERJANJIAN_KERJASAMA_EDIT)->get("/edit/{id}", [PKSController::class, 'edit'])->name("pks.edit");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_PERJANJIAN_KERJASAMA_DELETE)->post("/delete/{id}", [PKSController::class, 'delete']);

        Route::get("/list", [PKSController::class, 'list'])->name("pks.list");

        Route::post("/create", [PKSController::class, 'store']);
        Route::post("/edit", [PKSController::class, 'update']);
        Route::get("/historylog/{id}", [PKSController::class, 'getHistoryLogs']);
        Route::get("/download/{id}", [PKSController::class, 'download']);
        Route::get("/details-pks-by-assessment-id/{id}", [PKSController::class, 'getPksDetailsByAssessmentId']);
    });

    Route::prefix("lembaga-penyalur")->group(function () {

        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_LEMBAGA_PENYALURAN_VIEW_ONLY)->get("/", [LembagaPenyalurController::class, 'index'])->name("lembaga-penyalur.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_LEMBAGA_PENYALURAN_EDIT)->get("/edit/{id}", [LembagaPenyalurController::class, 'edit'])->name("lembaga-penyalur.edit");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_LEMBAGA_PENYALURAN_CREATE)->get("/create", [LembagaPenyalurController::class, 'create'])->name("lembaga-penyalur.create");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_LEMBAGA_PENYALURAN_DELETE)->post("/delete/{id}", [LembagaPenyalurController::class, 'delete']);
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_LEMBAGA_PENYALURAN_VIEW_ONLY)->get("/detail/{id}", [LembagaPenyalurController::class, 'detail'])->name("lembaga-penyalur.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_LEMBAGA_PENYALURAN_VIEW)->get("/masterdata", [LembagaPenyalurController::class, 'masterdata'])->name("lembaga-penyalur.masterdata");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_LEMBAGA_PENYALURAN_VIEW)->get("/masterdata/detail/{id}", [LembagaPenyalurController::class, 'masterdata_detail'])->name("lembaga-penyalur.masterdata.detail");

        Route::get("/list", [LembagaPenyalurController::class, 'list'])->name("lembaga-penyalur.list");

        Route::get("/list-table/{id}", [LembagaPenyalurController::class, 'list_detail']);
        Route::post("/create", [LembagaPenyalurController::class, 'store']);
        Route::post("/edit", [LembagaPenyalurController::class, 'update']);
        Route::get("/historylog/{id}", [LembagaPenyalurController::class, 'getHistoryLogs']);
        Route::post("/unique", [LembagaPenyalurController::class, 'checkunique']);
        Route::get("/details-lembaga", [LembagaPenyalurController::class, 'getListDetails']);
        Route::get("/details-lembaga-covenant", [LembagaPenyalurController::class, 'getListDetailsCovenant']);
        Route::get("/list-details-lembaga", [LembagaPenyalurController::class, 'getListDetailsLembaga']);
        Route::get("/list-details-lembaga-mitra", [LembagaPenyalurController::class, 'getListDetailsLembagaMitra']);
        Route::get("/list-lembaga-penyalur", [LembagaPenyalurController::class, 'getListLembagaPenyalur']);
    });

    Route::prefix("kalkulator")->group(function () {
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KALKULATOR_EKONOMI_VIEW)->get("/", [KalkulatorController::class, 'index'])->name("kalkulator.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KALKULATOR_EKONOMI_CREATE)->get("/create", [KalkulatorController::class, 'create'])->name("kalkulator.create");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KALKULATOR_EKONOMI_EDIT)->get("/edit/{id}", [KalkulatorController::class, 'edit'])->name("kalkulator.edit");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KALKULATOR_EKONOMI_VIEW)->get("/detail/{id}", [KalkulatorController::class, 'detail'])->name("kalkulator.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KALKULATOR_EKONOMI_DELETE)->post("/delete/{id}", [KalkulatorController::class, 'delete']);

        Route::get("/list", [KalkulatorController::class, 'list']);
        Route::post("/create", [KalkulatorController::class, 'store']);
        Route::post("/edit", [KalkulatorController::class, 'update']);
        Route::get("/lembaga-penyalur-list", [KalkulatorController::class, 'lembaga_penyalur_list']);
        Route::get("/historylog/{id}", [KalkulatorController::class, 'getHistoryLogs']);
        Route::get("/simulasi", [KalkulatorController::class, 'simulasi']);
        Route::get("/simulasi/get-simulasi-data", [KalkulatorController::class, 'getSimulasiData']);
        Route::get("/simulasi/get-year-filter", [KalkulatorController::class, 'getFilterYearList']);
        Route::get("/simulasi/lembaga-penyalur/{id}", [KalkulatorController::class, 'simulasi']);
        Route::get("/simulasi/check-export-data", [KalkulatorController::class, 'checkExportData']);
        Route::post("/simulasi/export-simulasi-data", [KalkulatorController::class, 'exportSimulasiData']);
    });

    Route::prefix("mitra-binaan")->group(function () {

        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MITRA_BINAAN_VIEW)->get("/", [MitraBinaanController::class, 'index'])->name("mitra-binaan.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MITRA_BINAAN_CREATE)->get("/create", [MitraBinaanController::class, 'create'])->name("mitra-binaan.create");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MITRA_BINAAN_VIEW)->get("/detail/{id}", [MitraBinaanController::class, 'detail'])->name("mitra-binaan.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MITRA_BINAAN_EDIT)->get("/edit/{id}", [MitraBinaanController::class, 'edit'])->name("mitra-binaan.edit");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MITRA_BINAAN_VIEW)->get("/masterdata", [MitraBinaanController::class, 'masterdata'])->name("mitra-binaan.masterdata");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MITRA_BINAAN_VIEW)->get("/masterdata/detail/{id}", [MitraBinaanController::class, 'masterdata_detail'])->name("mitra-binaan.masterdata.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_MITRA_BINAAN_DELETE)->post("/delete/{id}", [MitraBinaanController::class, 'delete']);

        Route::get("/list", [MitraBinaanController::class, 'list'])->name("mitra-binaan.list");

        Route::get("/list-detail-mitra", [MitraBinaanController::class, 'list_detail_mitra']);
        Route::get("/list-table/{id}", [MitraBinaanController::class, 'list_detail']);
        Route::get("/list-mitra/{id}", [MitraBinaanController::class, 'list_mitra']);
        Route::post("/create", [MitraBinaanController::class, 'store']);
        Route::post("/edit", [MitraBinaanController::class, 'update']);
        Route::get("/historyLogs/{id}", [MitraBinaanController::class, 'getHistoryLogs']);
        Route::post("/unique", [MitraBinaanController::class, 'checkunique']);
        Route::get("/details-lembaga", [MitraBinaanController::class, 'getListDetails']);
        Route::post("/import-mitra-binaan-detail", [MitraBinaanController::class, 'importMitraBinaanDetail']);
        Route::get("/download-template", [MitraBinaanController::class, 'exportMitraBinaanTemplate']);
    });

    Route::prefix("kartu-angsuran")->group(function () {

        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KARTU_ANGSURAN_VIEW)->get("/", [KartuAngsuranController::class, 'index'])->name("kartu-angsuran.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KARTU_ANGSURAN_CREATE)->get("/create", [KartuAngsuranController::class, 'create'])->name("kartu-angsuran.create");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KARTU_ANGSURAN_EDIT)->get("/edit/{id}", [KartuAngsuranController::class, 'edit'])->name("kartu-angsuran.edit");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KARTU_ANGSURAN_VIEW)->get("/detail/{id}", [KartuAngsuranController::class, 'detail'])->name("kartu-angsuran.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KARTU_ANGSURAN_VIEW)->get("/masterdata/detail/{id}", [KartuAngsuranController::class, 'masterdata_detail'])->name("kartu-angsuran.masterdata.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KARTU_ANGSURAN_VIEW)->get("/masterdata", [KartuAngsuranController::class, 'masterdata'])->name("kartu-angsuran.masterdata");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KARTU_ANGSURAN_DELETE)->post("/delete/{id}", [KartuAngsuranController::class, 'delete']);
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KARTU_ANGSURAN_VIEW_ONLY)->get("/kartu-angsuran-view", [KartuAngsuranController::class, 'view_only'])->name('kartu-angsuran-view.index');
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KARTU_ANGSURAN_VIEW_ONLY)->get("/kartu-angsuran-view/detail/{id}", [KartuAngsuranController::class, 'detail_only'])->name('kartu-angsuran-view.detail');

        Route::get("/list", [KartuAngsuranController::class, 'list'])->name("kartu-angsuran.list");

        Route::get("/list-table/{id}", [KartuAngsuranController::class, 'list_detail']);
        Route::get("/list-mitra/{id}", [KartuAngsuranController::class, 'list_mitra']);
        Route::post("/create", [KartuAngsuranController::class, 'store']);
        Route::post("/edit", [KartuAngsuranController::class, 'update']);
        Route::get("/historyLogs/{id}", [KartuAngsuranController::class, 'getHistoryLogs']);
        Route::post("/unique", [KartuAngsuranController::class, 'checkunique']);
        Route::get("/details-lembaga", [KartuAngsuranController::class, 'getListDetails']);
        Route::get("/details-angsuran/{id}", [KartuAngsuranController::class, 'detailAngsuran']);
        Route::get("/jadwal-angsuran/{id}", [KartuAngsuranController::class, 'jadwalAngsuran']);
        Route::post("/upload-bayar", [KartuAngsuranController::class, 'uploadPayment']);
        Route::post("/generate-table-detail-angsuran", [KartuAngsuranController::class, 'generateTabelDetailAngsuran']);
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_KARTU_ANGSURAN_VIEW_ONLY)->get("/pdf-preview/{id}", [KartuAngsuranController::class, 'pdf_preview'])->name("kartu-angsuran.pdf_preview");
    });

    Route::prefix("covenant")->group(function () {

        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_COVENANT_VIEW . '|' . PermissionConstant::PUMK_COVENANT_VIEW_ONLY)->get("/", [CovenantController::class, 'index'])->name("covenant.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_COVENANT_CREATE)->get("/create", [CovenantController::class, 'create'])->name("covenant.create");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_COVENANT_VIEW . '|' . PermissionConstant::PUMK_COVENANT_VIEW_ONLY)->get("/detail/{id}", [CovenantController::class, 'detail'])->name("covenant.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_COVENANT_EDIT)->get("/edit/{id}", [CovenantController::class, 'edit'])->name("covenant.edit");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_COVENANT_DELETE)->post("/delete/{id}", [CovenantController::class, 'delete']);

        Route::get("/list", [CovenantController::class, 'list'])->name("covenant.list");
        Route::post("/create", [CovenantController::class, 'store']);
        Route::post("/edit", [CovenantController::class, 'update']);
        Route::get("/detail-assessment", [CovenantController::class, 'detailAssessment']);
        Route::post("/upload_file", [CovenantController::class, 'uploadFileCovenant']);

        Route::get("/pks-lembaga-penyaluran-detail/{lembagaPenyaluranDetailId}", [CovenantController::class, 'getPksByLembagaPenyaluranDetail']);
        Route::get("/historylog/{id}", [CovenantController::class, 'getHistoryLogs']);
        Route::get("/reminders/{covenantId}", [CovenantController::class, 'reminders']);
        Route::post("/reminders/delete/{covenantDetailId}", [CovenantController::class, 'deleteReminderCovenant']);
        Route::post("/reminders-approval/{covenantDetailId}", [CovenantController::class, 'remindersApproval']);
    });

    Route::prefix("audit-trail")->group(function () {
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_AUDIT_TRAIL_VIEW)->get("/", [AuditTrailController::class, 'index']);
        Route::get("/list", [AuditTrailController::class, 'list']);
        Route::post("/export-audit-trail", [AuditTrailController::class, 'exportAuditTrail']);
    });

    Route::prefix("sektor-penyalur")->group(function () {

        Route::get("/", [SektorPenyalurController::class, 'index'])->name("sektor-penyalur.index");
        Route::get("/list", [SektoRPenyalurController::class, 'list'])->name("sektor-penyalur.list");
        Route::get("/list2", [SektoRPenyalurController::class, 'listNew']);
    });

    Route::prefix("sektor-penyaluran")->group(function () {

        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_SEKTOR_PENYALURAN_VIEW_ONLY)->get("/", [SektorPenyaluranController::class, 'index'])->name("sektor-penyaluran.index");
        Route::get('/sektor-penyaluran', [SektorPenyaluranController::class, 'getSektorPenyaluran']);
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

        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_REKAP_PENYALURAN_VIEW_ONLY)->get("/", [RekapController::class, 'index'])->name("rekap.index");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_REKAP_PENYALURAN_VIEW_ONLY)->get("/detail/{id}", [RekapController::class, 'detail'])->name("rekap.detail");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_REKAP_PENYALURAN_VIEW_ONLY)->get("/list", [RekapController::class, 'list'])->name("rekap.list");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_REKAP_PENYALURAN_VIEW_ONLY)->post("/getDetailDokumenPenyaluran", [RekapController::class, 'getDetailDokumenPenyaluran'])->name("rekap.getDetailDokumenPenyaluran");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_REKAP_PENYALURAN_VIEW_ONLY)->post("/downloadPDF", [RekapController::class, 'downloadPDF'])->name("rekap.downloadPDF");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_REKAP_PENYALURAN_VIEW_ONLY)->get("/pdf-preview/{id}", [RekapController::class, 'pdf_preview'])->name("rekap.pdf_preview");
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_REKAP_PENYALURAN_VIEW_ONLY)->post("/generate-chart-image", [RekapController::class, 'generateChartImage'])->name("rekap.generateChartImage");
    });

    Route::prefix('notifikasi')->group(function () {
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_NOTIFIKASI_VIEW)->get('/', [NotifikasiController::class, 'index'])->name('notifikasi.index');
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_NOTIFIKASI_CREATE)->get('/create', [NotifikasiController::class, 'create'])->name('notifikasi.create');
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_NOTIFIKASI_VIEW)->get('/detail/{id}', [NotifikasiController::class, 'detail'])->name('notifikasi.detail');
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_NOTIFIKASI_EDIT)->get('/edit/{id}', [NotifikasiController::class, 'edit'])->name('notifikasi.edit');
        Route::middleware('permissionpumk:' . PermissionConstant::PUMK_NOTIFIKASI_DELETE)->post('/delete/{id}', [NotifikasiController::class, 'delete']);

        Route::get('/list', [NotifikasiController::class, 'list'])->name('notifikasi.list');
        Route::post('/activate/{id}', [NotifikasiController::class, 'activate']);
        Route::post("/create", [NotifikasiController::class, 'store']);
        Route::get("/historylog/{id}", [NotifikasiController::class, 'getHistoryLogs']);
        Route::post("/edit", [NotifikasiController::class, 'update']);
    });

    Route::get('/fetch-emails', function () {
        // try {
            // Create a configuration object
            // Initialize ClientManager
            $clientManager = new ClientManager();

            // Create client instance from config
            $client = $clientManager->make([
                'host'          => env('IMAP_HOST', 'outlook.office365.com'),
                'port'          => env('IMAP_PORT', 993),
                'encryption'    => env('IMAP_ENCRYPTION', 'ssl'),
                'validate_cert' => env('IMAP_VALIDATE_CERT', true),
                'username'      => env('IMAP_USERNAME'),
                'password'      => env('IMAP_PASSWORD'),
                'protocol'      => 'imap'
            ]);
            // dd($client);
            $client->connect();

            $folder = $client->getFolder('INBOX');
            // Fetch unseen emails with a valid mask
            $messages = $folder->query()
                ->unseen()
                ->setFetchOptions(IMAP::ST_MSGN) // ✅ Set the correct message mask
                ->limit(5)
                ->get();

            foreach ($messages as $message) {
                echo "Subject: " . $message->getSubject() . "<br>";
            }

            $client->disconnect();
        // } catch (\Exception $e) {
        //     return "IMAP error: " . $e->getMessage();
        // }
    });
});
