<?php

use Illuminate\Support\Facades\Route;
use App\Domain\IAM\Constants\PermissionConstant;
use App\Http\Controllers\TJSL\DashboardController;
use App\Http\Controllers\TJSL\MemoPayung\IndexController as MemoPayungController;
use App\Http\Controllers\TJSL\Proposal\IndexController as Proposal;
use App\Http\Controllers\TJSL\LembagaPenerimaBantuan\IndexController as LembagaPenerimaBantuanController;
use App\Http\Controllers\TJSL\FSA\IndexController as FSAController;
use App\Http\Controllers\TJSL\Assessment\IndexController as AssessmentController;
use App\Http\Controllers\TJSL\Stakeholder\IndexController as Stakeholder;
use App\Http\Controllers\TJSL\Survei\IndexController as SurveiController;
use App\Http\Controllers\TJSL\MemoPenyaluran\IndexController as MemoPenyaluranController;
use App\Http\Controllers\TJSL\MasterData\SeettingParameter\Partai\IndexController as PartaiController;
use App\Http\Controllers\TJSL\MasterData\SeettingParameter\StakeholderType\IndexController as StakeholderTypeController;
use App\Http\Controllers\TJSL\MasterData\SeettingParameter\Tema\IndexController as TemaController;
use App\Http\Controllers\TJSL\MasterData\SeettingParameter\Sdgs\IndexController as SdgsController;
use App\Http\Controllers\TJSL\MasterData\SeettingParameter\GeneralSetting\IndexController as GeneralSettingController;
use App\Http\Controllers\TJSL\FPKK\IndexController as FpkkController;
use App\Http\Controllers\TJSL\MasterData\SuratPernyataan\IndexController as SuratPernyataanController;
use App\Http\Controllers\TJSL\MasterData\Pks\IndexController as PksController;
use App\Http\Controllers\TJSL\SPM_PUM\IndexController as SPM_PUMIndexController;
use App\Http\Controllers\TJSL\MasterData\Bast\IndexController as BastController;
use App\Http\Controllers\TJSL\UserManagement\IndexController  as UserManagementController;
use App\Http\Controllers\TJSL\Anggaran\IndexController as AnggaranController;
use App\Http\Controllers\TJSL\RekapPenyaluran\LembagaPenerimaBantuan\IndexController as RekapPenyaluranLembagaPenerimaBantuanController;
use App\Http\Controllers\TJSL\Stakeholder\StakeholderViewOnlyController as StakeholderViewOnly;
use App\Http\Controllers\TJSL\SektorPenyaluran\StakeholderUmum\IndexController as StakeholderUmumController;
use App\Http\Controllers\TJSL\SektorPenyaluran\StakeholderRegulator\IndexController as StakeholderRegulatorController;
use App\Http\Controllers\TJSL\MasterData\Covenants\IndexController as CovenantController;
use App\Http\Controllers\Transaction\LegalReviewController;
use App\Http\Controllers\Transaction\LegalReviewSubmissionController;
use App\Http\Controllers\TJSL\LPBPortal\IndexController as LPBPortalController;


Route::middleware(['auth', 'remindertjsl'])->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');
    Route::prefix("dashboard")->group(function () {
        Route::get('/get-progress-bar', [DashboardController::class, 'getProgressBar'])->name('dashboard.get-progress-bar');
        Route::get('/get-donut-chart', [DashboardController::class, 'getDonutChartData'])->name('dashboard.get-donut-chart');
        Route::get('/get-bar-chart', [DashboardController::class, 'getBarChartData'])->name('dashboard.get-bar-chart');
        Route::get('/peta-detail', [DashboardController::class, 'getPetaDetail'])->name('dashboard.peta-detail');
        Route::get('/get-peta-provinsi', [DashboardController::class, 'getLocationProvinsi'])->name('dashboard.get-peta-provinsi');
        Route::get('/get-data-detail-wilayah', [DashboardController::class, 'getPetaDetailTable'])->name('dashboard.get-data-detail-wilayah');
    });

    Route::prefix("memo-payung")->group(function () {

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PAYUNG_VIEW)->get("/", [MemoPayungController::class, 'index'])->name("memo-payung.index");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PAYUNG_CREATE)->get("/create", [MemoPayungController::class, 'create'])->name("memo-payung.create");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PAYUNG_VIEW)->get("/detail/{id}", [MemoPayungController::class, 'detail'])->name("memo-payung.detail");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PAYUNG_EDIT)->get("/edit/{id}", [MemoPayungController::class, 'edit'])->name("memo-payung.edit");
        Route::post("/delete/{id}", [MemoPayungController::class, 'delete']);

        Route::get("/list", [MemoPayungController::class, 'list'])->name("memo-payung.list");
        Route::post("/create", [MemoPayungController::class, 'store'])->name("memo-payung.store");
        Route::post("/edit", [MemoPayungController::class, 'update'])->name("memo-payung.update");
        Route::get("/historylog/{id}", [MemoPayungController::class, 'getHistoryLogs']);
        Route::post("/check-nomor-memo", [MemoPayungController::class, 'checkNomorMemoUnique'])->name("memo-payung.check-nomor-memo");
        Route::get('/download/{id}', [MemoPayungController::class, 'downloadFile']);
    });

    Route::prefix('proposal')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_VIEW)->get('/', [Proposal::class, 'index'])->name('proposal.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_VIEW)->get('/view', [Proposal::class, 'index_view']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_CREATE)->get('/create', [Proposal::class, 'create'])->name('proposal.create');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_EDIT)->get('/edit/{id}', [Proposal::class, 'edit'])->name('proposal.edit');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_VIEW)->get('/detail/{id}', [Proposal::class, 'detail'])->name('proposal.detail');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_VIEW)->get('/detail/view/{id}', [Proposal::class, 'detail_view'])->name('proposal.detail.view');

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_CREATE)->post('/store', [Proposal::class, 'store']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_EDIT)->post('/update', [Proposal::class, 'update']);
        Route::post('/stakeholderList', [Proposal::class, 'getStakeHolderList']);
        Route::post('/lembaga-penyalur-list', [Proposal::class, 'getLembagaPenyalurBantuan']);
        Route::post('/lembaga-penerima-list', [Proposal::class, 'getLembagaPenerimaBantuan']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_DELETE)->post('/delete/{id}', [Proposal::class, 'delete']);
        Route::get("/historylog/{id}", [Proposal::class, 'getHistoryLogs']);
        Route::get('/get-max-flow-user', [Proposal::class, 'getMaxFlowUser']);
        Route::get('/list-all-task', [Proposal::class, 'list_allTask']);
        Route::get('/list-my-task', [Proposal::class, 'list_myTask']);
        Route::get('/list-view', [Proposal::class, 'list_view']);
        Route::get('/download/{id}', [Proposal::class, 'download']);
        Route::post('/take-over/{id}', [Proposal::class, 'takeover']);
        Route::post('/changestatus/{id}/{status}', [Proposal::class, 'changeStatusProposal']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_CHANGE_PIC)
            ->post('/change-financial-pic/{id}', [Proposal::class, 'changeFinancialPic'])->name('proposal.change-financial-pic');
        Route::get('/stakeholderDetail/{id}', [Proposal::class, 'stakeholderDetail']);
        Route::get('/lembaga-penerima-detail/{id}', [Proposal::class, 'getLembagaPenerimaDetail']);
        Route::get('/download-surat-penolakan/{id}', [Proposal::class, 'downloadSuratPenolakan']);
    });

    Route::prefix('lembaga-penerima-bantuan')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_LEMBAGA_PENERIMA_BANTUAN_VIEW)->get('/', [LembagaPenerimaBantuanController::class, 'index'])->name('lembaga-penerima-bantuan.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_LEMBAGA_PENERIMA_BANTUAN_VIEW_ONLY)->get('/view', [LembagaPenerimaBantuanController::class, 'indexView'])->name('lembaga-penerima-bantuan.index-view');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_LEMBAGA_PENERIMA_BANTUAN_CREATE)->get("/create", [LembagaPenerimaBantuanController::class, 'create'])->name("lembaga-penerima-bantuan.create");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_LEMBAGA_PENERIMA_BANTUAN_EDIT)->post("/edit", [LembagaPenerimaBantuanController::class, 'update'])->name("lembaga-penerima-bantuan.update");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_LEMBAGA_PENERIMA_BANTUAN_EDIT)->get("/edit/{id}", [LembagaPenerimaBantuanController::class, 'edit'])->name("lembaga-penerima-bantuan.edit");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_LEMBAGA_PENERIMA_BANTUAN_VIEW)->get('/list', [LembagaPenerimaBantuanController::class, 'list'])->name('lembaga-penerima-bantuan.list');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_LEMBAGA_PENERIMA_BANTUAN_VIEW)->get('/detail/{id}', [LembagaPenerimaBantuanController::class, 'detail'])->name('lembaga-penerima-bantuan.detail');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_LEMBAGA_PENERIMA_BANTUAN_VIEW_ONLY)->get('/detail/view/{id}', [LembagaPenerimaBantuanController::class, 'detailView'])->name('lembaga-penerima-bantuan.detail-view');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_LEMBAGA_PENERIMA_BANTUAN_VIEW)->get('/download/{id}', [LembagaPenerimaBantuanController::class, 'download'])->name('lembaga-penerima-bantuan.download');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_LEMBAGA_PENERIMA_BANTUAN_CREATE)->post("/create", [LembagaPenerimaBantuanController::class, 'store'])->name("lembaga-penerima-bantuan.store");
        Route::post("/get-data-proposal", [LembagaPenerimaBantuanController::class, 'getDataProposal'])->name("lembaga-penerima-bantuan.get-data-proposal");

        Route::post('/lookup-location', [LembagaPenerimaBantuanController::class, 'lookupLocationByPostalCode']);
        Route::get('/provinces', [LembagaPenerimaBantuanController::class, 'getProvinces']);
        Route::get('/cities', [LembagaPenerimaBantuanController::class, 'getCities']);
        Route::get("/historylog/{id}", [LembagaPenerimaBantuanController::class, 'getHistoryLogs']);
        Route::post("/upload-dokumen/{id}", [LembagaPenerimaBantuanController::class, 'uploadDokumen'])->name("lembaga-penerima-bantuan.upload-dokumen");
        Route::post('/check-npwp', [LembagaPenerimaBantuanController::class, 'checkNpwp'])->name('tjsl.lembaga-penerima-bantuan.check-npwp');
        Route::post('/check-nib', [LembagaPenerimaBantuanController::class, 'checkNib'])->name('tjsl.lembaga-penerima-bantuan.check-nib');
        Route::post('/update-status/{id}', [LembagaPenerimaBantuanController::class, 'updateStatus'])->name('tjsl.lembaga-penerima-bantuan.update-status');
        Route::post('/refresh-detail/{id}', [LembagaPenerimaBantuanController::class, 'refreshDetail'])->name('lembaga-penerima-bantuan.refresh-detail');
    });

    Route::prefix('stakeholder')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_STAKEHOLDER_VIEW)->get('/', [Stakeholder::class, 'index'])->name('stakeholder.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_STAKEHOLDER_CREATE)->get('/create', [Stakeholder::class, 'create'])->name('stakeholder.create');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_STAKEHOLDER_EDIT)->get('/edit/{id}', [Stakeholder::class, 'edit'])->name('stakeholder.edit');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_STAKEHOLDER_VIEW)->get('/detail/{id}', [Stakeholder::class, 'detail'])->name('stakeholder.detail');

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_STAKEHOLDER_VIEW)->get('/list', [Stakeholder::class, 'list']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_STAKEHOLDER_CREATE)->post('/store', [Stakeholder::class, 'store']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_STAKEHOLDER_EDIT)->post('/update', [Stakeholder::class, 'update']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_STAKEHOLDER_DELETE)->post('/delete/{id}', [Stakeholder::class, 'delete']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_STAKEHOLDER_VIEW)->get("/historylog/{id}", [Stakeholder::class, 'getHistoryLogs']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_STAKEHOLDER_VIEW)->post('/suggestion', [Stakeholder::class, 'getSuggestion']);
    });

    Route::prefix('fsa')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FSA_VIEW)->get('/', [FSAController::class, 'index'])->name('fsa.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FSA_CREATE)->get('/create', [FSAController::class, 'create'])->name('fsa.create');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FSA_VIEW)->get('/list', [FSAController::class, 'list'])->name('fsa.list');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FSA_VIEW)->get('/detail/{id}', [FSAController::class, 'detail'])->name('fsa.detail');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FSA_EDIT)->get("/edit/{id}", [FSAController::class, 'edit'])->name("fsa.edit");
        Route::get("historylog/{id}", [FSAController::class, 'getHistoryLogs']);
        Route::get('/download/{id}', [FSAController::class, 'download']);

        Route::post("/edit", [FSAController::class, 'update'])->name("fsa.update");
        Route::post('/delete/{id}', [FSAController::class, 'delete']);
        Route::post('/get-proposal', [FSAController::class, 'getDataProposal'])->name('fsa.get-proposal');
        Route::post('/create', [FSAController::class, 'store'])->name('fsa.store');
        Route::post('/edit-pic/{id}', [FSAController::class, 'editPic'])->name('tjsl.fsa.edit-pic');
        Route::get('/pic-names', [FSAController::class, 'getAllPicNames']);
        Route::post('/refresh-detail/{id}', [FSAController::class, 'refreshDetail'])->name('fsa.refresh-detail');
    });

    Route::prefix('survei')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURVEY_VIEW)->get('/', [SurveiController::class, 'index'])->name('survei.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURVEY_EDIT)->get("/edit/{id}", [SurveiController::class, 'edit'])->name("survei.edit");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURVEY_VIEW)->get('/list', [SurveiController::class, 'list'])->name('survei.list');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURVEY_VIEW)->get('/detail/{id}', [SurveiController::class, 'detail'])->name('survei.detail');
        Route::get("historylog/{id}", [SurveiController::class, 'getHistoryLogs']);
        Route::get('/download/{id}', [SurveiController::class, 'download']);

        Route::post('/get-proposal', [SurveiController::class, 'getDataProposal'])->name('survei.get-proposal');
        Route::post("/edit", [SurveiController::class, 'update'])->name("survei.update");
        Route::post('/set-tidak-survey/{id}', [SurveiController::class, 'setTidakSurvei']);
        Route::post('/refresh-detail/{id}', [SurveiController::class, 'refreshDetail'])->name('survei.refresh-detail');
        Route::post('/edit-pic/{id}', [SurveiController::class, 'editPic'])->name('tjsl.survei.edit-pic');
    });

    Route::prefix('assessment')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ASSESSMENT_VIEW)->get('/', [AssessmentController::class, 'index'])->name('assessment.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ASSESSMENT_VIEW)->get('/list', [AssessmentController::class, 'list'])->name('assessment.list');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ASSESSMENT_CREATE)->get('/create', [AssessmentController::class, 'create'])->name('assessment.create');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ASSESSMENT_VIEW)->get('/detail/{id}', [AssessmentController::class, 'detail'])->name('assessment.detail');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ASSESSMENT_EDIT)->get("/edit/{id}", [AssessmentController::class, 'edit'])->name("assessment.edit");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ASSESSMENT_VIEW)->get("historylog/{id}", [AssessmentController::class, 'getHistoryLogs']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ASSESSMENT_VIEW)->get('/download/{id}', [AssessmentController::class, 'download']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ASSESSMENT_CREATE)->post('/check-anggaran', [AssessmentController::class, 'checkAnggaran']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ASSESSMENT_EDIT)->post('/check-anggaran-edit', [AssessmentController::class, 'checkAnggaranEdit']);

        Route::post('/get-proposal', [AssessmentController::class, 'getDataProposal'])->name('assessment.get-proposal');
        Route::post('/create', [AssessmentController::class, 'store'])->name('assessment.store');
        Route::post('/get-proposal', [AssessmentController::class, 'getDataProposal']);
        Route::post('/edit', [AssessmentController::class, 'update'])->name('assessment.update');
        Route::post('/edit-pic/{id}', [AssessmentController::class, 'editPic'])->name('tjsl.assessment.edit-pic');
        Route::post('/delete/{id}', [AssessmentController::class, 'delete']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ASSESSMENT_CREATE)->post('/check-anggaran-exist', [AssessmentController::class, 'checkAnggaranExist']);
    });

    Route::prefix('memo-penyaluran')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PENYALURAN_VIEW)->get('/', [MemoPenyaluranController::class, 'index'])->name('memo-penyaluran.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PENYALURAN_VIEW)->get('/list', [MemoPenyaluranController::class, 'list'])->name('memo-penyaluran.list');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PENYALURAN_EDIT)->get("/edit/{id}", [MemoPenyaluranController::class, 'edit'])->name("memo-penyaluran.edit");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PENYALURAN_CREATE)->get('/create', [MemoPenyaluranController::class, 'create'])->name('memo-penyaluran.create');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PENYALURAN_VIEW)->get('/detail/{id}', [MemoPenyaluranController::class, 'detail'])->name('memo-penyaluran.detail');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PENYALURAN_DELETE)->post('/delete/{id}', [MemoPenyaluranController::class, 'delete']);
        Route::get('/sektor', [MemoPenyaluranController::class, 'sektorList'])->name('memo-penyaluran.sektor-list');
        Route::get('/sektors-names', [MemoPenyaluranController::class, 'getSektor']);
        Route::get("historylog/{id}", [MemoPenyaluranController::class, 'getHistoryLogs']);
        Route::get('/download/{id}', [MemoPenyaluranController::class, 'download']);

        Route::post('/edit', [MemoPenyaluranController::class, 'update'])->name('memo-penyaluran.update');
        Route::post('/get-memo-payung', [MemoPenyaluranController::class, 'getDataMemoPayung'])->name('memo-penyaluran.get-memoPayung');
        Route::post('/create', [MemoPenyaluranController::class, 'store'])->name('memo-penyaluran.store');
    });

    //Seetting Parameter Routes
    Route::prefix('setting-parameter')->group(function () {

        Route::prefix('partai')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_PARTAI_VIEW)
                ->get("/", [PartaiController::class, 'index'])->name("setting-parameter.partai.index");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_PARTAI_VIEW)
                ->get('/list', [PartaiController::class, 'list'])->name('setting-parameter.partai.list');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_PARTAI_CREATE)
                ->get("/create", [PartaiController::class, 'create'])->name("setting-parameter.partai.create");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_PARTAI_CREATE)
                ->post("/create", [PartaiController::class, 'store'])->name("setting-parameter.partai.store");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_PARTAI_EDIT)
                ->get('/detail/{id}', [PartaiController::class, 'detail'])->name('setting-parameter.partai.detail');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_PARTAI_EDIT)
                ->get('/edit/{id}', [PartaiController::class, 'edit'])->name('setting-parameter.partai.edit');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_PARTAI_EDIT)
                ->post('/update', [PartaiController::class, 'update'])->name('setting-parameter.partai.update');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_PARTAI_DELETE)
                ->post('/delete/{id}', [PartaiController::class, 'destroy'])->name('setting-parameter.partai.delete');
        });

        Route::prefix('stakeholder-type')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_JENIS_STAKEHOLDER_VIEW)
                ->get("/", [StakeholderTypeController::class, 'index'])->name("setting-parameter.stakeholder-type.index");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_JENIS_STAKEHOLDER_VIEW)
                ->get('/list', [StakeholderTypeController::class, 'list'])->name('setting-parameter.stakeholder-type.list');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_JENIS_STAKEHOLDER_CREATE)
                ->get("/create", [StakeholderTypeController::class, 'create'])->name("setting-parameter.stakeholder-type.create");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_JENIS_STAKEHOLDER_CREATE)
                ->post("/create", [StakeholderTypeController::class, 'store'])->name("setting-parameter.stakeholder-type.store");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_JENIS_STAKEHOLDER_EDIT)
                ->get('/detail/{id}', [StakeholderTypeController::class, 'detail'])->name('setting-parameter.stakeholder-type.detail');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_JENIS_STAKEHOLDER_EDIT)
                ->get('/edit/{id}', [StakeholderTypeController::class, 'edit'])->name('setting-parameter.stakeholder-type.edit');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_JENIS_STAKEHOLDER_EDIT)
                ->post('/update', [StakeholderTypeController::class, 'update'])->name('setting-parameter.stakeholder-type.update');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_JENIS_STAKEHOLDER_DELETE)
                ->post('/delete/{id}', [StakeholderTypeController::class, 'destroy'])->name('setting-parameter.stakeholder-type.delete');
        });

        Route::prefix('tema')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_TEMA_VIEW)
                ->get("/", [TemaController::class, 'index'])->name("setting-parameter.tema.index");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_TEMA_VIEW)
                ->get('/list', [TemaController::class, 'list'])->name('setting-parameter.tema.list');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_TEMA_CREATE)
                ->get("/create", [TemaController::class, 'create'])->name("setting-parameter.tema.create");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_TEMA_CREATE)
                ->post("/create", [TemaController::class, 'store'])->name("setting-parameter.tema.store");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_TEMA_EDIT)
                ->get('/detail/{id}', [TemaController::class, 'detail'])->name('setting-parameter.tema.detail');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_TEMA_EDIT)
                ->get('/edit/{id}', [TemaController::class, 'edit'])->name('setting-parameter.tema.edit');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_TEMA_EDIT)
                ->post('/update', [TemaController::class, 'update'])->name('setting-parameter.tema.update');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_TEMA_DELETE)
                ->post('/delete/{id}', [TemaController::class, 'destroy'])->name('setting-parameter.tema.delete');
        });

        Route::prefix('sdgs')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_SDG_VIEW)
                ->get("/", [SdgsController::class, 'index'])->name("setting-parameter.sdgs.index");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_SDG_VIEW)
                ->get('/list', [SdgsController::class, 'list'])->name('setting-parameter.sdgs.list');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_SDG_CREATE)
                ->get("/create", [SdgsController::class, 'create'])->name("setting-parameter.sdgs.create");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_SDG_CREATE)
                ->post("/create", [SdgsController::class, 'store'])->name("setting-parameter.sdgs.store");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_SDG_EDIT)
                ->get('/detail/{id}', [SdgsController::class, 'detail'])->name('setting-parameter.sdgs.detail');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_SDG_EDIT)
                ->get('/edit/{id}', [SdgsController::class, 'edit'])->name('setting-parameter.sdgs.edit');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_SDG_EDIT)
                ->post('/update', [SdgsController::class, 'update'])->name('setting-parameter.sdgs.update');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MASTER_SDG_DELETE)
                ->post('/delete/{id}', [SdgsController::class, 'destroy'])->name('setting-parameter.sdgs.delete');
        });

        Route::prefix('general-setting')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_GENERAL_SETTING_VIEW)
                ->get("/", [GeneralSettingController::class, 'index'])->name("setting-parameter.general-setting.index");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_GENERAL_SETTING_VIEW)
                ->get('/list', [GeneralSettingController::class, 'list'])->name('setting-parameter.general-setting.list');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_GENERAL_SETTING_CREATE)
                ->get("/create", [GeneralSettingController::class, 'create'])->name("setting-parameter.general-setting.create");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_GENERAL_SETTING_CREATE)
                ->post("/create", [GeneralSettingController::class, 'store'])->name("setting-parameter.general-setting.store");
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_GENERAL_SETTING_EDIT)
                ->get('/detail/{id}', [GeneralSettingController::class, 'detail'])->name('setting-parameter.general-setting.detail');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_GENERAL_SETTING_EDIT)
                ->get('/edit/{id}', [GeneralSettingController::class, 'edit'])->name('setting-parameter.general-setting.edit');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_GENERAL_SETTING_EDIT)
                ->post('/update', [GeneralSettingController::class, 'update'])->name('setting-parameter.general-setting.update');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_GENERAL_SETTING_DELETE)
                ->post('/delete/{id}', [GeneralSettingController::class, 'destroy'])->name('setting-parameter.general-setting.delete');
        });
    });

    Route::prefix('fpkk')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FPKK_VIEW)->get('/', [FpkkController::class, 'index'])->name('fpkk.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FPKK_CREATE)->get('/create', [FpkkController::class, 'create'])->name('fpkk.create');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FPKK_VIEW)->get('/detail/{id}', [FpkkController::class, 'detail'])->name('fpkk.detail');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FPKK_EDIT)->get('/edit/{id}', [FpkkController::class, 'edit'])->name('fpkk.edit');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FPKK_DELETE)->post('/delete/{id}', [FpkkController::class, 'delete']);

        Route::post('/store', [FpkkController::class, 'store']);
        Route::post('/update', [FpkkController::class, 'update']);
        Route::get('/list', [FpkkController::class, 'list']);
        Route::get("/historylog/{id}", [FpkkController::class, 'getHistoryLogs']);
        Route::get('/download/{id}', [FpkkController::class, 'download']);
        Route::post('/change-pic/{id}', [FpkkController::class, 'editPic']);

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FPKK_APPROVE)->get('/{id}/approval', [FpkkController::class, 'decision'])->name('fpkk.decision');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_FPKK_APPROVE)->post('/{id}/approval', [FpkkController::class, 'approval'])->name('fpkk.approval');
    });

    Route::prefix('surat-pernyataan')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_VIEW)
            ->get('/', [SuratPernyataanController::class, 'index'])->name("surat-pernyataan.index");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_VIEW)
            ->get('/list', [SuratPernyataanController::class, 'list'])->name("surat-pernyataan.list");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_CREATE)
            ->get('/create', [SuratPernyataanController::class, 'create'])->name("surat-pernyataan.create");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_CREATE)
            ->post("/create", [SuratPernyataanController::class, 'store'])->name("surat-pernyataan.store");
        Route::post('/get-proposal', [SuratPernyataanController::class, 'getDataProposal'])->name('surat-pernyataan.get-proposal');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_EDIT)
            ->get('/edit/{id}', [SuratPernyataanController::class, 'edit'])->name("surat-pernyataan.edit");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_VIEW)
            ->get('/detail/{id}', [SuratPernyataanController::class, 'detail'])->name("surat-pernyataan.detail");
        Route::get("historylog/{id}", [SuratPernyataanController::class, 'getHistoryLogs']);
        Route::get('/download/{id}', [SuratPernyataanController::class, 'download']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_EDIT)
            ->post('/update', [SuratPernyataanController::class, 'update'])->name("surat-pernyataan.update");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_DELETE)
            ->post('/delete/{id}', [SuratPernyataanController::class, 'destroy'])->name("surat-pernyataan.delete");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_CHANGE_PIC)
            ->post('edit-pic/{id}', [SuratPernyataanController::class, 'editPic'])->name("surat-pernyataan.edit-pic");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_CHANGE_PIC)
            ->post('/refresh-detail/{id}', [SuratPernyataanController::class, 'refreshDetail'])->name('surat-pernyataan.refresh-detail');
    });

    Route::prefix('pks')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PKS_VIEW)
            ->get('/', [PksController::class, 'index'])->name("pks.index");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PKS_VIEW)
            ->get('/list', [PksController::class, 'list'])->name("pks.list");

        //detail
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PKS_VIEW)
            ->get('/detail/{id}', [PksController::class, 'detail'])->name("pks.detail");
        Route::get("historylog/{id}", [PksController::class, 'getHistoryLogs']);
        Route::get('/download/{id}', [PksController::class, 'download']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PKS_EDIT)
            ->get('/edit/{id}', [PksController::class, 'edit'])->name("pks.edit");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_EDIT)
            ->post('/update', [PksController::class, 'update'])->name("pks.update");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_CHANGE_PIC)
            ->post('edit-pic/{id}', [PksController::class, 'editPic'])->name("pks.edit-pic");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SURAT_PERNYATAAN_CHANGE_PIC)
            ->post('/refresh-detail/{id}', [PksController::class, 'refreshDetail'])->name('pks.refresh-detail');
    });

    Route::prefix('spm-pum')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SPM_PUM_VIEW)
            ->get('/', [SPM_PUMIndexController::class, 'index'])->name('spm_pum.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SPM_PUM_VIEW)
            ->get('/list', [SPM_PUMIndexController::class, 'list'])->name('spm_pum.list');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SPM_PUM_CREATE)
            ->get('/create',     [SPM_PUMIndexController::class, 'create'])->name('spm_pum.create');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SPM_PUM_VIEW)
            ->get('/detail/{id}', [SPM_PUMIndexController::class, 'detail'])->name('spm_pum.detail');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SPM_PUM_EDIT)
            ->get('/edit/{id}', [SPM_PUMIndexController::class, 'edit'])->name('spm_pum.edit');
        Route::get("/historylog/{id}", [SPM_PUMIndexController::class, 'getHistoryLogs']);
        Route::get('/download/{id}', [SPM_PUMIndexController::class, 'download']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SPM_PUM_CREATE)
            ->post("/store", [SPM_PUMIndexController::class, 'store'])->name("spm_pum.store");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SPM_PUM_EDIT)
            ->post("/update", [SPM_PUMIndexController::class, 'update'])->name("spm_pum.update");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SPM_PUM_CHANGE_PIC)
            ->post('/edit-pic/{id}', [SPM_PUMIndexController::class, 'editPic'])->name("spm_pum.edit-pic");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SPM_PUM_DELETE)
            ->post('/delete/{id}', [SPM_PUMIndexController::class, 'delete'])->name("spm_pum.delete");

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SPM_PUM_APPROVE)->get('/{id}/approval', [SPM_PUMIndexController::class, 'decision'])->name('spm_pum.decision');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SPM_PUM_APPROVE)->post('/{id}/approval', [SPM_PUMIndexController::class, 'approval'])->name('spm_pum.approval');
    });

    Route::prefix('bast')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_VIEW)
            ->get('/', [BastController::class, 'index'])->name("bast.index");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_VIEW)
            ->get('/list', [BastController::class, 'list'])->name("bast.list");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_CREATE)
            ->get('/create', [BastController::class, 'create'])->name("bast.create");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_CREATE)
            ->post("/create", [BastController::class, 'store'])->name("bast.store");
        Route::post('/get-proposal', [BastController::class, 'getDataProposal'])->name('bast.get-proposal');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_EDIT)
            ->get('/edit/{id}', [BastController::class, 'edit'])->name("bast.edit");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_VIEW)
            ->get('/detail/{id}', [BastController::class, 'detail'])->name("bast.detail");
        Route::get("historylog/{id}", [BastController::class, 'getHistoryLogs']);
        Route::get('/download/{id}', [BastController::class, 'download']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_EDIT)
            ->post('/update', [BastController::class, 'update'])->name("bast.update");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_DELETE)
            ->post('/delete/{id}', [BastController::class, 'destroy'])->name("bast.delete");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_CHANGE_PIC)
            ->post('edit-pic/{id}', [BastController::class, 'editPic'])->name("bast.edit-pic");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_CHANGE_PIC)
            ->post('/refresh-detail/{id}', [BastController::class, 'refreshDetail'])->name('bast.refresh-detail');

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_APPROVE)->get('/{id}/approval', [BastController::class, 'decision'])->name('bast.decision');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_BAST_APPROVE)->post('/{id}/approval', [BastController::class, 'approval'])->name('bast.approval');
    });

    Route::prefix('legal-review-submissions')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::DAFTAR_PENGAJUAN_LEGAL_REVIEW)->get('/', [LegalReviewSubmissionController::class, 'index'])->name('legal-review-submissions.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TAMBAH_PENGAJUAN_LEGAL_REVIEW)->get('/create', [LegalReviewSubmissionController::class, 'create'])->name('legal-review-submissions.create');
        Route::middleware('permissiontjsl:' . PermissionConstant::DETAIL_PENGAJUAN_LEGAL_REVIEW)->get('/{id}', [LegalReviewSubmissionController::class, 'show'])->name('legal-review-submissions.detail');
        Route::middleware('permissiontjsl:' . PermissionConstant::EDIT_PENGAJUAN_LEGAL_REVIEW)->get('/update/{id}', [LegalReviewSubmissionController::class, 'edit'])->name('legal-review-submissions.edit');
        Route::middleware('permissiontjsl:' . PermissionConstant::DETAIL_PENGAJUAN_LEGAL_REVIEW . '|' . PermissionConstant::DAFTAR_PENGAJUAN_LEGAL_REVIEW)->get('/{id}/approval', [LegalReviewSubmissionController::class, 'decision'])->name('legal-review-submissions.decision');

        Route::middleware('permissiontjsl:' . PermissionConstant::TAMBAH_PENGAJUAN_LEGAL_REVIEW)->post('/create', [LegalReviewSubmissionController::class, 'store'])->name('legal-review-submissions.store');
        Route::middleware('permissiontjsl:' . PermissionConstant::EDIT_PENGAJUAN_LEGAL_REVIEW)->post('/update', [LegalReviewSubmissionController::class, 'update'])->name('legal-review-submissions.update');
        Route::middleware('permissiontjsl:' . PermissionConstant::DETAIL_PENGAJUAN_LEGAL_REVIEW . '|' . PermissionConstant::DAFTAR_PENGAJUAN_LEGAL_REVIEW . '|' . PermissionConstant::KEPUTUSAN_PENGAJUAN_LEGAL_REVIEW)->post('/{id}/approval', [LegalReviewSubmissionController::class, 'approval'])->name('legal-review-submissions.approval');
        Route::middleware('permissiontjsl:' . PermissionConstant::DETAIL_PENGAJUAN_LEGAL_REVIEW . '|' . PermissionConstant::DAFTAR_PENGAJUAN_LEGAL_REVIEW . '|' . PermissionConstant::PENUNJUKKAN_PIC_LEGAL_REVIEW)->post('/{id}/add-pic-dh', [LegalReviewSubmissionController::class, 'addPicDh'])->name('legal-review-submissions.add-pic-dh');
    });

    Route::prefix('legal-reviews')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::DAFTAR_LEGAL_REVIEW)->get('/', [LegalReviewController::class, 'index'])->name('legal-reviews.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TAMBAH_LEGAL_REVIEW)->get('/create', [LegalReviewController::class, 'create'])->name('legal-reviews.create');
        Route::middleware('permissiontjsl:' . PermissionConstant::DETAIL_LEGAL_REVIEW)->get('/{id}', [LegalReviewController::class, 'show'])->name('legal-reviews.detail');
        Route::middleware('permissiontjsl:' . PermissionConstant::EDIT_LEGAL_REVIEW)->get('/update/{id}', [LegalReviewController::class, 'edit'])->name('legal-reviews.edit');
        Route::middleware('permissiontjsl:' . PermissionConstant::DETAIL_LEGAL_REVIEW . '|' . PermissionConstant::DAFTAR_LEGAL_REVIEW . '|' . PermissionConstant::KEPUTUSAN_LEGAL_REVIEW)->get('/{id}/approval', [LegalReviewController::class, 'decision'])->name('legal-reviews.decision');

        Route::middleware('permissiontjsl:' . PermissionConstant::TAMBAH_LEGAL_REVIEW)->post('/create', [LegalReviewController::class, 'store'])->name('legal-reviews.store');
        Route::middleware('permissiontjsl:' . PermissionConstant::EDIT_LEGAL_REVIEW)->post('/update', [LegalReviewController::class, 'update'])->name('legal-reviews.update');
        Route::middleware('permissiontjsl:' . PermissionConstant::DETAIL_LEGAL_REVIEW . '|' . PermissionConstant::DAFTAR_LEGAL_REVIEW . '|' . PermissionConstant::KEPUTUSAN_LEGAL_REVIEW)->post('/{id}/approval', [LegalReviewController::class, 'approval'])->name('legal-reviews.approval');
    });

    Route::prefix('user-management')->group(function () {
        Route::prefix('users')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::DAFTAR_USER)->get('/', [UserManagementController::class, 'index'])->name('users-management.index');
            Route::middleware('permissiontjsl:' . PermissionConstant::TAMBAH_USER)->get('/create', [UserManagementController::class, 'userCreate'])->name('users-management.create');
            Route::middleware('permissiontjsl:' . PermissionConstant::EDIT_USER)->get('/edit/{id}', [UserManagementController::class, 'userEdit'])->name('users-management.edit');
            Route::middleware('permissiontjsl:' . PermissionConstant::DETAIL_USER)->get('/detail/{id}', [UserManagementController::class, 'userDetail'])->name('users-management.detail');

            Route::middleware('permissiontjsl:' . PermissionConstant::TAMBAH_USER)->post('/store', [UserManagementController::class, 'userStore']);
            Route::middleware('permissiontjsl:' . PermissionConstant::EDIT_USER)->post('/update/{id}', [UserManagementController::class, 'userUpdate']);
            Route::middleware('permissiontjsl:' . PermissionConstant::HAPUS_USER)->post('/delete/{id}', [UserManagementController::class, 'userDelete']);
            Route::middleware('permissiontjsl:' . PermissionConstant::DAFTAR_USER)->get('/list', [UserManagementController::class, 'usersList']);
            Route::middleware('permissiontjsl:' . PermissionConstant::DAFTAR_USER)->get('/get-maxflow-users', [UserManagementController::class, 'getMaxflowUser']);
        });

        Route::prefix('roles')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::DAFTAR_ROLE)->get('/', [UserManagementController::class, 'rolesIndex'])->name('users-management.roles.index');
            Route::middleware('permissiontjsl:' . PermissionConstant::TAMBAH_ROLE)->get('/create', [UserManagementController::class, 'rolesCreate'])->name('users-management.roles.create');
            Route::middleware('permissiontjsl:' . PermissionConstant::EDIT_ROLE)->get('/edit/{id}', [UserManagementController::class, 'rolesEdit'])->name('users-management.roles.edit');
            Route::middleware('permissiontjsl:' . PermissionConstant::DETAIL_ROLE)->get('/detail/{id}', [UserManagementController::class, 'rolesDetail'])->name('users-management.roles.detail');

            Route::middleware('permissiontjsl:' . PermissionConstant::DAFTAR_ROLE)->get('/list', [UserManagementController::class, 'rolesList']);
            Route::middleware('permissiontjsl:' . PermissionConstant::TAMBAH_ROLE)->post('/store', [UserManagementController::class, 'rolesStore']);
            Route::middleware('permissiontjsl:' . PermissionConstant::EDIT_ROLE)->post('/update/{id}', [UserManagementController::class, 'rolesUpdate']);
            Route::middleware('permissiontjsl:' . PermissionConstant::HAPUS_ROLE)->post('/delete/{id}', [UserManagementController::class, 'rolesDelete']);
        });
    });

    Route::prefix('anggaran')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_VIEW)->get('/', [AnggaranController::class, 'index'])->name('anggaran.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_CREATE)->get('/create', [AnggaranController::class, 'create'])->name('anggaran.create');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_VIEW)->get('/detail/{id}', [AnggaranController::class, 'detail'])->name('anggaran.detail');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_EDIT)->get('/edit/{id}', [AnggaranController::class, 'edit'])->name('anggaran.edit');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_DELETE)->post('/delete/{id}', [AnggaranController::class, 'delete']);

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_CREATE)->post('/store', [AnggaranController::class, 'store']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_EDIT)->post('/update', [AnggaranController::class, 'update']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_VIEW)->get('/list', [AnggaranController::class, 'list']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_VIEW)->get("/historylog/{id}", [AnggaranController::class, 'getHistoryLogs']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_VIEW)->get('/download/{id}', [AnggaranController::class, 'download']);
    });

    Route::prefix('anggaran-view')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_VIEW_ONLY)->get('/', [AnggaranController::class, 'indexViewOnly'])->name('anggaran-view.index');
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_VIEW_ONLY)->get('/detail/{id}', [AnggaranController::class, 'detailViewOnly'])->name('anggaran-view.detail');

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_ANGGARAN_VIEW_ONLY)->get('/list', [AnggaranController::class, 'listViewOnly']);
    });

    Route::prefix('rekap-penyaluran')->group(function () {
        Route::prefix('lembaga-penerima-bantuan')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_REKAP_PENYALURAN_LEMBAGA_PENERIMA_BANTUAN_VIEW)
                ->get("/", [RekapPenyaluranLembagaPenerimaBantuanController::class, 'index'])->name("rekap-penyaluran.lembaga-penerima-bantuan.index");
        });
        Route::prefix('lembaga-penerima-bantuan')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_REKAP_PENYALURAN_LEMBAGA_PENERIMA_BANTUAN_VIEW)
                ->get("/list-view", [RekapPenyaluranLembagaPenerimaBantuanController::class, 'listView'])->name("rekap-penyaluran.lembaga-penerima-bantuan.list-view");
        });
        Route::prefix('lembaga-penerima-bantuan')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_REKAP_PENYALURAN_LEMBAGA_PENERIMA_BANTUAN_VIEW)
                ->get("/detail/{id}", [RekapPenyaluranLembagaPenerimaBantuanController::class, 'detailView'])->name("rekap-penyaluran.lembaga-penerima-bantuan.detail");
        });
        Route::prefix('lembaga-penerima-bantuan')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_REKAP_PENYALURAN_LEMBAGA_PENERIMA_BANTUAN_VIEW)
                ->post("/get-progress-detail", [RekapPenyaluranLembagaPenerimaBantuanController::class, 'detailProgressView'])->name("rekap-penyaluran.lembaga-penerima-bantuan.get-progress-detail");
        });
        Route::prefix('lembaga-penerima-bantuan')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_REKAP_PENYALURAN_LEMBAGA_PENERIMA_BANTUAN_VIEW)
                ->get("/get-detail-view-proposal/{id}", [RekapPenyaluranLembagaPenerimaBantuanController::class, 'detailListView'])->name("rekap-penyaluran.lembaga-penerima-bantuan.get-detail-view-proposal");
        });
        Route::prefix('lembaga-penerima-bantuan')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_REKAP_PENYALURAN_LEMBAGA_PENERIMA_BANTUAN_VIEW)
                ->get("/get-progress-dokumentasi-penyaluran/{id}", [RekapPenyaluranLembagaPenerimaBantuanController::class, 'getProgressDokumentasiPenyaluran'])->name("rekap-penyaluran.lembaga-penerima-bantuan.get-progress-dokumentasi-penyaluran");
        });

        // Stakeholder
        Route::prefix('stakeholder')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_REKAP_PENYALURAN_STAKEHOLDER_VIEW)
                ->get("/", [StakeholderViewOnly::class, 'index'])->name("rekap-penyaluran.stakeholder.index");
        });

        Route::prefix('stakeholder')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_REKAP_PENYALURAN_STAKEHOLDER_VIEW)
                ->get('/detail/{id}', [StakeholderViewOnly::class, 'detail'])->name("rekap-penyaluran.stakeholder.detail");
        });

        Route::prefix('stakeholder')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_REKAP_PENYALURAN_STAKEHOLDER_VIEW)
                ->get("/detail-view/{id}", [StakeholderViewOnly::class, 'detailView'])->name("rekap-penyaluran.stakeholder.detail-view");
        });

        Route::prefix('stakeholder')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_REKAP_PENYALURAN_STAKEHOLDER_VIEW)
                ->get("/view", [StakeholderViewOnly::class, 'indexView'])->name("rekap-penyaluran.stakeholder.index-view");
        });

        Route::prefix('stakeholder')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_REKAP_PENYALURAN_STAKEHOLDER_VIEW)
                ->get("/list", [StakeholderViewOnly::class, 'list'])->name("rekap-penyaluran.stakeholder.list");
        });

        Route::prefix('memo-payung-view')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PAYUNG_VIEW_ONLY)->get('/', [MemoPayungController::class, 'indexViewOnly'])->name('rekap-penyaluran.memo-payung-view.index');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PAYUNG_VIEW_ONLY)->get('/detail/{id}', [MemoPayungController::class, 'detailViewOnly'])->name('rekap-penyaluran.memo-payung-view.detail');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PAYUNG_VIEW_ONLY)->get('/list', [MemoPayungController::class, 'listViewOnly'])->name('rekap-penyaluran.memo-payung-view.list');
        });

        Route::prefix('memo-penyaluran-view')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PENYALURAN_VIEW_ONLY)->get('/', [MemoPenyaluranController::class, 'indexViewOnly'])->name('rekap-penyaluran.memo-penyaluran-view.index');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PENYALURAN_VIEW_ONLY)->get('/detail/{id}', [MemoPenyaluranController::class, 'detailViewOnly'])->name('rekap-penyaluran.memo-penyaluran-view.detail');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_MEMO_PENYALURAN_VIEW_ONLY)->get('/list', [MemoPenyaluranController::class, 'listViewOnly'])->name('rekap-penyaluran.memo-penyaluran-view.list');
        });

        Route::prefix('proposal-view')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_VIEW_ONLY)->get('/', [Proposal::class, 'indexViewOnly'])->name('rekap-penyaluran.proposal-view.index');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_VIEW_ONLY)->get('/detail/{id}', [Proposal::class, 'detailViewOnly'])->name('rekap-penyaluran.proposal-view.detail');
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_PROPOSAL_VIEW_ONLY)->get('/list', [Proposal::class, 'listViewOnly'])->name('rekap-penyaluran.proposal-view.list');
        });
    });

    Route::prefix('sektor-penyaluran')->group(function () {
        Route::prefix('stakeholder-umum')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SEKTOR_PENYALURAN_UMUM_VIEW)
                ->get("/", [StakeholderUmumController::class, 'index'])->name("rekap-penyaluran.stakeholder-umum.index");

            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SEKTOR_PENYALURAN_UMUM_VIEW)
                ->get("/get-data-detail-wilayah", [StakeholderUmumController::class, 'dataDetailWilayah'])->name("rekap-penyaluran.stakeholder-umum.get-data-detail-wilayah");

            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SEKTOR_PENYALURAN_UMUM_VIEW)
                ->get("/show/{id}", [StakeholderUmumController::class, 'show'])->name("rekap-penyaluran.stakeholder-umum.show");

            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SEKTOR_PENYALURAN_UMUM_VIEW)
                ->get("/get-data-total-bantuan", [StakeholderUmumController::class, 'getDataTotalBantuan'])->name("rekap-penyaluran.stakeholder-umum.get-data-total-bantuan");

            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SEKTOR_PENYALURAN_UMUM_VIEW)
                ->get("/get-anggaran-per-sektor", [StakeholderUmumController::class, 'anggaranPerSektor'])->name("rekap-penyaluran.stakeholder-umum.get-anggaran-per-sektor");

            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SEKTOR_PENYALURAN_UMUM_VIEW)
                ->get("/get-anggaran-per-wilayah", [StakeholderUmumController::class, 'anggaranPenyebaranWilayah'])->name("rekap-penyaluran.stakeholder-umum.get-anggaran-per-wilayah");
        });

        Route::prefix('stakeholder-regulator')->group(function () {
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SEKTOR_PENYALURAN_REGULATOR_VIEW)
                ->get("/", [StakeholderRegulatorController::class, 'index'])->name("rekap-penyaluran.stakeholder-regulator.index");

            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SEKTOR_PENYALURAN_REGULATOR_VIEW)
                ->get("/progress-bar", [StakeholderRegulatorController::class, 'getProgressBar']);

            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SEKTOR_PENYALURAN_REGULATOR_VIEW)->get('/donut-chart', [StakeholderRegulatorController::class, 'getDonutChartData']);

            // Add BarChart endpoint
            Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_SEKTOR_PENYALURAN_REGULATOR_VIEW)
                ->get('/bar-chart', [StakeholderRegulatorController::class, 'getBarChartData']);
        });
    });

    Route::prefix('covenant')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_VIEW)
            ->get("/", [CovenantController::class, 'index'])->name("covenant.index");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_VIEW)
            ->get("/create", [CovenantController::class, 'create'])->name("covenant.create");
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_VIEW)
            ->get("/edit/{id}", [CovenantController::class, 'edit'])->name("covenant.edit");

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_VIEW_ONLY)
            ->get("/list-lembaga/{id}", [CovenantController::class, 'listLembaga']);

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_VIEW)
            ->get("/list", [CovenantController::class, 'list']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_CREATE)
            ->post("/store", [CovenantController::class, 'store']);
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_VIEW)
            ->get("/historylog/{id}", [CovenantController::class, 'getHistoryLogs']);

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_EDIT)
            ->post("/update/{id}", [CovenantController::class, 'update']);

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_DELETE)
            ->post("/delete/{id}", [CovenantController::class, 'deleteCovenant']);

        // Detail page for covenant (Inertia render)
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_VIEW)
            ->get('/detail/{id}', [CovenantController::class, 'detail'])->name('covenant.detail');

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_VIEW_ONLY)
            ->get('/detail-lembaga/{id}', [CovenantController::class, 'detailLembaga']);

        // Reminder list (used by TableReminderCovenantTJSL)
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_VIEW)
            ->get('/reminder-list/{id}', [CovenantController::class, 'reminderList']);

        // Actions for Reminder rows (URL must match frontend calls)
        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_CREATE)
            ->post('/reminder-list/upload/{covenantId}/{detailId}', [CovenantController::class, 'uploadReminderFile']);

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_APPROVE)
            ->post('/reminder-list/approve/{covenantId}/{detailId}', [CovenantController::class, 'approveReminder']);

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_APPROVE)
            ->post('/reminder-list/reject/{covenantId}/{detailId}', [CovenantController::class, 'rejectReminder']);

        Route::middleware('permissiontjsl:' . PermissionConstant::TJSL_COVENANT_DELETE)
            ->post('/reminder-list/delete/{covenantId}/{detailId}', [CovenantController::class, 'deleteReminder']);
    });

    // ===== LPB PORTAL =====
    Route::prefix('lpb-portal')->group(function () {
        Route::middleware('permissiontjsl:' . PermissionConstant::LPB_PORTAL_VIEW)
            ->get('/', [LPBPortalController::class, 'dashboard'])->name('lpb-portal.dashboard');
        Route::middleware('permissiontjsl:' . PermissionConstant::LPB_PORTAL_VIEW)
            ->get('/proposals', [LPBPortalController::class, 'proposalList'])->name('lpb-portal.proposals');
        Route::middleware('permissiontjsl:' . PermissionConstant::LPB_PORTAL_VIEW)
            ->get('/proposal/create', [LPBPortalController::class, 'create'])->name('lpb-portal.proposal.create');
        Route::middleware('permissiontjsl:' . PermissionConstant::LPB_PORTAL_VIEW)
            ->post('/proposal/store', [LPBPortalController::class, 'store'])->name('lpb-portal.proposal.store');
        Route::middleware('permissiontjsl:' . PermissionConstant::LPB_PORTAL_VIEW)
            ->get('/proposal/{id}', [LPBPortalController::class, 'proposalDetail'])->name('lpb-portal.proposal.detail');
    });
});
