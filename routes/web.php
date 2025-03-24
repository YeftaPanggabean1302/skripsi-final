<?php

use App\Domain\IAM\Constants\PermissionConstant;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ErrorController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::redirect('/', '/landing');


Route::get('/404', [ErrorController::class, 'notFoundError']);
Route::get('/403', [ErrorController::class, 'forbiddenError']);
Route::get('/500', [ErrorController::class, 'serverError']);
Route::get('/login', [LoginController::class, 'showLoginForm'])->name('login');
Route::post('/login', [LoginController::class, 'login']);
Route::get('/force/logout/{username}', [LoginController::class, 'forceLogout']);

Route::middleware('auth')->group(function () {
    Route::get('/', [DashboardController::class, 'landing'])->name('home');
    Route::get('/landing', [DashboardController::class, 'landing'])->name('landing');
    Route::get('/dashboard', [DashboardController::class, 'landing'])->name('dashboard');
    // TJSL dashboard page
    // Route::get('/tjsl', [DashboardController::class, 'index'])->name('tjsl');
    Route::get('/tjsl', [DashboardController::class, 'landing'])->name('landing');
    Route::get('/tjslnew', [DashboardController::class, 'index'])->name('tjsl');
    Route::post('/logout', [LoginController::class, 'logout'])->name('logout');

    Route::group(['prefix' => '/users', 'namespace' => 'App\Http\Controllers\IAM'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_USER)->get('/', 'UserController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_USER)->get('/create', 'UserController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_USER)->get('/{id}', 'UserController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_USER)->get('/update/{id}', 'UserController@edit');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_USER . '|' . PermissionConstant::EDIT_USER)->get('/ldap-find/{search}', 'UserController@ldapFind');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_USER . '|' . PermissionConstant::EDIT_USER)->get('/ldap-get/{username}', 'UserController@ldapGet');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_USER)->post('/create', 'UserController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_USER)->put('/update/{id}', 'UserController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_USER)->delete('/delete/{id}', 'UserController@delete');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_USER . '|' . PermissionConstant::EDIT_USER)->post('/sync-all', 'UserController@syncAll');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_USER . '|' . PermissionConstant::EDIT_USER)->post('/sync-single/{id}', 'UserController@syncSingle');
    });

    Route::group(['prefix' => '/role-permissions', 'namespace' => 'App\Http\Controllers\IAM'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_ROLE)->get('/', 'RolePermissionController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_ROLE)->get('/create', 'RolePermissionController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_ROLE)->get('/{id}', 'RolePermissionController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_ROLE)->get('/update/{id}', 'RolePermissionController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_ROLE)->post('/create', 'RolePermissionController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_ROLE)->put('/update/{id}', 'RolePermissionController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_ROLE)->delete('/delete/{id}', 'RolePermissionController@delete');
    });

    Route::group(['prefix' => '/locations', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_WILAYAH)->get('/', 'LocationController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_WILAYAH)->get('/create', 'LocationController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_WILAYAH)->get('/{id}', 'LocationController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_WILAYAH)->get('/update/{id}', 'LocationController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_WILAYAH)->post('/create', 'LocationController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_WILAYAH)->put('/update/{id}', 'LocationController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_WILAYAH)->delete('/delete/{id}', 'LocationController@delete');
    });

    Route::group(['prefix' => '/sectors', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_SEKTOR)->get('/', 'SectorController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_SEKTOR)->get('/create', 'SectorController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_SEKTOR)->get('/{id}', 'SectorController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_SEKTOR)->get('/update/{id}', 'SectorController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_SEKTOR)->post('/create', 'SectorController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_SEKTOR)->put('/update/{id}', 'SectorController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_SEKTOR)->delete('/delete/{id}', 'SectorController@delete');
    });

    Route::group(['prefix' => '/template-forms', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_TEMPLATE_FORM)->get('/', 'TemplateFormController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_TEMPLATE_FORM)->get('/create', 'TemplateFormController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_TEMPLATE_FORM)->get('/{id}', 'TemplateFormController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_TEMPLATE_FORM)->get('/update/{id}', 'TemplateFormController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_TEMPLATE_FORM)->post('/create', 'TemplateFormController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_TEMPLATE_FORM)->put('/update/{id}', 'TemplateFormController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_TEMPLATE_FORM)->delete('/delete/{id}', 'TemplateFormController@delete');
    });

    Route::group(['prefix' => '/support-documents', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_DOKUMEN_PENDUKUNG)->get('/', 'SupportDocumentController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_DOKUMEN_PENDUKUNG)->get('/create', 'SupportDocumentController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_DOKUMEN_PENDUKUNG)->get('/{id}', 'SupportDocumentController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_DOKUMEN_PENDUKUNG)->get('/update/{id}', 'SupportDocumentController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_DOKUMEN_PENDUKUNG)->post('/create', 'SupportDocumentController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_DOKUMEN_PENDUKUNG)->put('/update/{id}', 'SupportDocumentController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_DOKUMEN_PENDUKUNG)->delete('/delete/{id}', 'SupportDocumentController@delete');
    });

    Route::group(['prefix' => '/beneficiaries', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_PENERIMA_BANTUAN)->get('/', 'BeneficiaryController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_PENERIMA_BANTUAN)->get('/create', 'BeneficiaryController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_PENERIMA_BANTUAN)->get('/{id}', 'BeneficiaryController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_PENERIMA_BANTUAN)->get('/update/{id}', 'BeneficiaryController@edit');
        Route::middleware('permission:' . PermissionConstant::AKSI_TAMBAH_DOKUMEN_PENDUKUNG)->get('/{id}/add_document', 'BeneficiaryController@createDocument');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_PENERIMA_BANTUAN)->post('/create', 'BeneficiaryController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_PENERIMA_BANTUAN)->put('/update/{id}', 'BeneficiaryController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_PENERIMA_BANTUAN)->delete('/delete/{id}', 'BeneficiaryController@delete');
        Route::middleware('permission:' . PermissionConstant::AKSI_TAMBAH_DOKUMEN_PENDUKUNG)->post('/{id}/add_document', 'BeneficiaryController@storeDocument');
        Route::middleware('permission:' . PermissionConstant::AKSI_UPDATE_DOKUMEN_PENDUKUNG)->put('/{id}/edit_document/{document_id}', 'BeneficiaryController@updateDocument');
        Route::middleware('permission:' . PermissionConstant::AKSI_UPDATE_DOKUMEN_PENDUKUNG)->delete('/{id}/detach_document/{document_id}', 'BeneficiaryController@detachDocument');
        Route::middleware('permission:' . PermissionConstant::AKSI_UPDATE_DOKUMEN_PENDUKUNG)->delete('{id}/delete/{id_document}', 'BeneficiaryController@deleteDocument');
    });

    Route::group(['prefix' => '/headcounts', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_HEADCOUNT)->get('/', 'HeadcountController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_HEADCOUNT)->get('/create', 'HeadcountController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_HEADCOUNT)->get('/{id}', 'HeadcountController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_HEADCOUNT)->get('/update/{id}', 'HeadcountController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_HEADCOUNT)->post('/create', 'HeadcountController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_HEADCOUNT)->put('/update/{id}', 'HeadcountController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_HEADCOUNT)->delete('/delete/{id}', 'HeadcountController@delete');
    });

    Route::group(['prefix' => '/proposals', 'namespace' => 'App\Http\Controllers\Proposal'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_PROPOSAL)->get('/', 'ProposalController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_PROPOSAL)->get('/create', 'ProposalController@create');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_PROPOSAL)->get('/create-autosave/{id}', 'ProposalController@autosaveDraftPage');
        Route::middleware('permission:' . PermissionConstant::DETAIL_PROPOSAL)->get('/{id}', 'ProposalController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_PROPOSAL)->get('/update/{id}', 'ProposalController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_PROPOSAL)->post('/create', 'ProposalController@store');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_PROPOSAL)->post('/create-autosave/{id?}', 'ProposalController@autosaveDraft');
        Route::middleware('permission:' . PermissionConstant::EDIT_PROPOSAL_SETELAH_PROPOSAL_SELESAI . '|' . PermissionConstant::EDIT_PROPOSAL)->get('/update/{id}', 'ProposalController@edit');
        Route::middleware('permission:' . PermissionConstant::HAPUS_PROPOSAL)->delete('/delete/{id}', 'ProposalController@delete');
        Route::middleware('permission:' . PermissionConstant::EDIT_PROPOSAL)->post('/toggle-survey/{id}', 'ProposalController@toggleSurvey');

        // FSA
        Route::middleware('permission:' . PermissionConstant::PROSES_FSA)->get('/{proposal_id}/fsa-process', 'FsaController@process')->name('proposals.fsa.process');
        Route::middleware('permission:' . PermissionConstant::PROSES_FSA)->post('/{proposal_id}/fsa-process', 'FsaController@processSubmited');
        Route::middleware('permission:' . PermissionConstant::EDIT_FSA)->get('/{proposal_id}/fsa-update/{id}', 'FsaController@edit')->name('proposals.fsa.edit');
        Route::middleware('permission:' . PermissionConstant::EDIT_FSA)->put('/{proposal_id}/fsa-update/{id}', 'FsaController@update');
        // SURVEY
        Route::middleware('permission:' . PermissionConstant::PROSES_SURVEY_LAPANGAN)->get('/{proposal_id}/survey-process', 'SurveyController@process')->name('proposals.survey.process');
        Route::middleware('permission:' . PermissionConstant::PROSES_SURVEY_LAPANGAN)->post('/{proposal_id}/survey-process', 'SurveyController@processSubmited');
        Route::middleware('permission:' . PermissionConstant::EDIT_SURVEY_LAPANGAN)->get('/{proposal_id}/survey-update/{id}', 'SurveyController@edit')->name('proposals.survey.edit');
        Route::middleware('permission:' . PermissionConstant::EDIT_SURVEY_LAPANGAN)->put('/{proposal_id}/survey-update/{id}', 'SurveyController@update');
        // ASSESSMENT
        Route::middleware('permission:' . PermissionConstant::PROSES_ASSESSMENT)->get('/{proposal_id}/assessment-process', 'AssessmentController@process')->name('proposals.assessment.process');
        Route::middleware('permission:' . PermissionConstant::PROSES_ASSESSMENT)->post('/{proposal_id}/assessment-process', 'AssessmentController@processSubmited');
        Route::middleware('permission:' . PermissionConstant::EDIT_ASSESSMENT)->get('/{proposal_id}/assessment-update/{id}', 'AssessmentController@edit')->name('proposals.assessment.edit');
        Route::middleware('permission:' . PermissionConstant::EDIT_ASSESSMENT)->put('/{proposal_id}/assessment-update/{id}', 'AssessmentController@update');
    });

    Route::group(['prefix' => '/distribution-memos', 'namespace' => 'App\Http\Controllers\Proposal'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_MEMO_PENYALURAN)->get('/', 'DistributionMemoController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_MEMO_PENYALURAN)->get('/autosave/{id}', 'DistributionMemoController@createAutosavePage');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_MEMO_PENYALURAN)->get('/create', 'DistributionMemoController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_MEMO_PENYALURAN)->get('/{id}', 'DistributionMemoController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_MEMO_PENYALURAN)->get('/update/{id}', 'DistributionMemoController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_MEMO_PENYALURAN)->post('/create', 'DistributionMemoController@store');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_MEMO_PENYALURAN)->post('/autosave', 'DistributionMemoController@autosave');
        Route::middleware('permission:' . PermissionConstant::EDIT_MEMO_PENYALURAN)->put('/update/{id}', 'DistributionMemoController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_MEMO_PENYALURAN)->delete('/delete/{id}', 'DistributionMemoController@delete');
    });

    Route::group(['prefix' => '/basts', 'namespace' => 'App\Http\Controllers\Bast'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_BAST)->get('/', 'BastController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_BAST)->get('/autosave/{id}', 'BastController@autosavePage');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_BAST)->get('/create', 'BastController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_BAST)->get('/{id}', 'BastController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_BAST)->get('/update/{id}', 'BastController@edit');
        Route::middleware('permission:' . PermissionConstant::KEPUTUSAN_BAST)->get('/decision/{id}', 'BastController@decision');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_BAST_FINAL)->get('/final/{id}', 'BastController@final');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_BAST)->post('/create', 'BastController@store');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_BAST)->post('/autosave', 'BastController@autosave');
        Route::middleware('permission:' . PermissionConstant::EDIT_BAST)->put('/update/{id}', 'BastController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_BAST)->delete('/delete/{id}', 'BastController@delete');
        Route::middleware('permission:' . PermissionConstant::KEPUTUSAN_BAST)->post('/decision/{id}', 'BastController@approval');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_BAST_FINAL)->post('/final/{id}', 'BastController@finalUpload');
    });

    Route::group(['prefix' => '/stakeholders', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_STAKEHOLDER)->get('/', 'StakeholderController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_STAKEHOLDER)->get('/create', 'StakeholderController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_STAKEHOLDER)->get('/{id}', 'StakeholderController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_STAKEHOLDER)->get('/update/{id}', 'StakeholderController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_STAKEHOLDER)->post('/create', 'StakeholderController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_STAKEHOLDER)->put('/update/{id}', 'StakeholderController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_STAKEHOLDER)->delete('/delete/{id}', 'StakeholderController@delete');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_STAKEHOLDER . '|' . PermissionConstant::EDIT_STAKEHOLDER . '|' . PermissionConstant::HAPUS_STAKEHOLDER)->post('/sync', 'StakeholderController@syncToSherma');
    });

    Route::group(['prefix' => '/draft-pks', 'namespace' => 'App\Http\Controllers\Transaction'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_DRAFT_PKS)->get('/', 'DraftPksController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_DRAFT_PKS)->get('/autosave/{id}', 'DraftPksController@createAutosave');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_DRAFT_PKS)->get('/create', 'DraftPksController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_DRAFT_PKS)->get('/{id}', 'DraftPksController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_DRAFT_PKS)->get('/update/{id}', 'DraftPksController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_DRAFT_PKS)->post('/autosave', 'DraftPksController@autosave');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_DRAFT_PKS)->post('/create', 'DraftPksController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_DRAFT_PKS)->put('/update/{id}', 'DraftPksController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_DRAFT_PKS)->delete('/delete/{id}', 'DraftPksController@delete');

        // Support Document
        Route::middleware('permission:' . PermissionConstant::TAMBAH_DRAFT_PKS)->get('/beneficiaries/{beneficiary_id}/add-document', 'DraftPksController@addDocument');
        Route::middleware('permission:' . PermissionConstant::EDIT_DRAFT_PKS)->get('/beneficiaries/{beneficiary_id}/edit-document/{document_id}', 'DraftPksController@editDocument');
    });

    Route::group(['prefix' => '/legal-review-submissions', 'namespace' => 'App\Http\Controllers\Transaction'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_PENGAJUAN_LEGAL_REVIEW)->get('/', 'LegalReviewSubmissionController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_PENGAJUAN_LEGAL_REVIEW)->get('/autosave/{id}', 'LegalReviewSubmissionController@createAutosavePage');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_PENGAJUAN_LEGAL_REVIEW)->get('/create', 'LegalReviewSubmissionController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_PENGAJUAN_LEGAL_REVIEW)->get('/{id}', 'LegalReviewSubmissionController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_PENGAJUAN_LEGAL_REVIEW)->get('/update/{id}', 'LegalReviewSubmissionController@edit');
        Route::middleware('permission:' . PermissionConstant::EDIT_PENGAJUAN_LEGAL_REVIEW)->get('/revision/{id}', 'LegalReviewSubmissionController@revision');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_PENGAJUAN_LEGAL_REVIEW_FINAL)->get('/final/{id}', 'LegalReviewSubmissionController@final');
        Route::middleware('permission:' . PermissionConstant::DETAIL_PENGAJUAN_LEGAL_REVIEW . '|' . PermissionConstant::DAFTAR_PENGAJUAN_LEGAL_REVIEW)->get('/{id}/approval', 'LegalReviewSubmissionController@decision');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_PENGAJUAN_LEGAL_REVIEW)->post('/create', 'LegalReviewSubmissionController@store');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_PENGAJUAN_LEGAL_REVIEW)->post('/autosave', 'LegalReviewSubmissionController@autosave');
        Route::middleware('permission:' . PermissionConstant::EDIT_PENGAJUAN_LEGAL_REVIEW)->put('/update/{id}', 'LegalReviewSubmissionController@update');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_PENGAJUAN_LEGAL_REVIEW_FINAL)->post('/final/{id}', 'LegalReviewSubmissionController@uploadFinal');
        Route::middleware('permission:' . PermissionConstant::HAPUS_PENGAJUAN_LEGAL_REVIEW)->delete('/delete/{id}', 'LegalReviewSubmissionController@delete');
        Route::middleware('permission:' . PermissionConstant::DETAIL_PENGAJUAN_LEGAL_REVIEW . '|' . PermissionConstant::DAFTAR_PENGAJUAN_LEGAL_REVIEW . '|' . PermissionConstant::KEPUTUSAN_PENGAJUAN_LEGAL_REVIEW)->post('/{id}/approval', 'LegalReviewSubmissionController@approval');
        Route::middleware('permission:' . PermissionConstant::DETAIL_PENGAJUAN_LEGAL_REVIEW . '|' . PermissionConstant::DAFTAR_PENGAJUAN_LEGAL_REVIEW . '|' . PermissionConstant::PENUNJUKKAN_PIC_LEGAL_REVIEW)->post('/{id}/add-pic-dh', 'LegalReviewSubmissionController@addPicDh');
    });

    Route::group(['prefix' => '/fpkks', 'namespace' => 'App\Http\Controllers\Proposal'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_FPKK)->get('/', 'FpkkController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_FPKK)->get('/autosave/{id}', 'FpkkController@createAutosavePage');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_FPKK)->get('/create', 'FpkkController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_FPKK)->get('/{id}', 'FpkkController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_FPKK)->get('/update/{id}', 'FpkkController@edit');
        Route::middleware('permission:' . PermissionConstant::EDIT_FPKK)->get('/revision/{id}', 'FpkkController@revision');
        Route::middleware('permission:' . PermissionConstant::MENAMBAH_BEBAN_HEADCOUNT)->get('/{id}/create-headcount', 'FpkkController@createHeadcount');
        Route::middleware('permission:' . PermissionConstant::KEPUTUSAN_FPKK)->get('/{id}/approval', 'FpkkController@decision');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_FPKK_FINAL)->get('/final/{id}', 'FpkkController@final');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_FPKK)->post('/create', 'FpkkController@store');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_FPKK)->post('/autosave', 'FpkkController@autosave');
        Route::middleware('permission:' . PermissionConstant::EDIT_FPKK)->put('/update/{id}', 'FpkkController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_FPKK)->delete('/delete/{id}', 'FpkkController@delete');
        Route::middleware('permission:' . PermissionConstant::KEPUTUSAN_FPKK)->post('/approval/{id}', 'FpkkController@approval');
        Route::middleware('permission:' . PermissionConstant::MENAMBAH_BEBAN_HEADCOUNT)->post('/{id}/add-headcount', 'FpkkController@addHeadcount');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_FPKK_FINAL)->post('/{id}/upload-final', 'FpkkController@finalUpload');
    });

    Route::group(['prefix' => '/legal-reviews', 'namespace' => 'App\Http\Controllers\Transaction'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_LEGAL_REVIEW)->get('/', 'LegalReviewController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_LEGAL_REVIEW)->get('/autosave/{id}', 'LegalReviewController@createAutosavePage');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_LEGAL_REVIEW)->get('/create', 'LegalReviewController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_LEGAL_REVIEW)->get('/{id}', 'LegalReviewController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_LEGAL_REVIEW)->get('/update/{id}', 'LegalReviewController@edit');
        Route::middleware('permission:' . PermissionConstant::EDIT_LEGAL_REVIEW)->get('/revision/{id}', 'LegalReviewController@revision');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_LEGAL_REVIEW_FINAL)->get('/final/{id}', 'LegalReviewController@final');
        Route::middleware('permission:' . PermissionConstant::DETAIL_LEGAL_REVIEW . '|' . PermissionConstant::DAFTAR_LEGAL_REVIEW . '|' . PermissionConstant::KEPUTUSAN_LEGAL_REVIEW)->get('/{id}/approval', 'LegalReviewController@decision');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_LEGAL_REVIEW)->post('/create', 'LegalReviewController@store');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_LEGAL_REVIEW)->post('/autosave', 'LegalReviewController@autosave');
        Route::middleware('permission:' . PermissionConstant::EDIT_LEGAL_REVIEW)->put('/update/{id}', 'LegalReviewController@update');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_LEGAL_REVIEW_FINAL)->post('/final/{id}', 'LegalReviewController@uploadFinal');
        Route::middleware('permission:' . PermissionConstant::DETAIL_LEGAL_REVIEW . '|' . PermissionConstant::DAFTAR_LEGAL_REVIEW . '|' . PermissionConstant::KEPUTUSAN_LEGAL_REVIEW)->post('/{id}/approval', 'LegalReviewController@approval');
        Route::middleware('permission:' . PermissionConstant::HAPUS_LEGAL_REVIEW)->delete('/delete/{id}', 'LegalReviewController@delete');
    });

    Route::group(['prefix' => '/pks', 'namespace' => 'App\Http\Controllers\Transaction'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_PKS)->get('/', 'PksController@index');
        Route::middleware('permission:' . PermissionConstant::DETAIL_PKS)->get('/{id}', 'PksController@show');
        Route::middleware('permission:' . PermissionConstant::KEPUTUSAN_PKS)->get('/approval/{id}', 'PksController@approvalPage');
        Route::middleware('permission:' . PermissionConstant::EDIT_PKS)->get('/update/{id}', 'PksController@edit');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_PKS_FINAL)->get('/{id}/upload-final', 'PksController@uploadFinal');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_PKS_VERBAL)->get('/{id}/upload-verbal', 'PksController@uploadVerbal');

        Route::middleware('permission:' . PermissionConstant::EDIT_PKS)->put('/update/{id}', 'PksController@update');
        Route::middleware('permission:' . PermissionConstant::DETAIL_PKS . '|' . PermissionConstant::DAFTAR_PKS . '|' . PermissionConstant::KEPUTUSAN_PKS)->post('/{id}/approval', 'PksController@approval');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_PKS_FINAL)->post('/{id}/upload-final', 'PksController@uploadFinalSubmit');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_PKS_VERBAL)->post('/{id}/upload-verbal', 'PksController@uploadVerbalSubmit');

        // Support Document
        Route::middleware('permission:' . PermissionConstant::EDIT_PKS)->get('/beneficiaries/{beneficiary_id}/add-document', 'PksController@addDocument');
        Route::middleware('permission:' . PermissionConstant::EDIT_PKS)->get('/beneficiaries/{beneficiary_id}/edit-document/{document_id}', 'PksController@editDocument');
    });

    Route::group(['prefix' => '/spm', 'namespace' => 'App\Http\Controllers\Transaction'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_SPMPUM)->get('/', 'SpmController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_SPMPUM)->get('/autosave/{id}', 'SpmController@createAutosavePage');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_SPMPUM)->get('/create', 'SpmController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_SPMPUM)->get('/{id}', 'SpmController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_SPMPUM)->get('/update/{id}', 'SpmController@edit');
        Route::middleware('permission:' . PermissionConstant::EDIT_SPMPUM)->get('/revision/{id}', 'SpmController@revision');
        Route::middleware('permission:' . PermissionConstant::KEPUTUSAN_SPMPUM)->get('/decision/{id}', 'SpmController@decision');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_SPMPUM_FINAL)->get('/{id}/upload-final', 'SpmController@final');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_SPMPUM)->post('/autosave', 'SpmController@autosave');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_SPMPUM)->post('/create', 'SpmController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_SPMPUM)->put('/update/{id}', 'SpmController@update');
        Route::middleware('permission:' . PermissionConstant::KEPUTUSAN_SPMPUM)->post('/{id}/spm-approval', 'SpmController@approval');
        Route::middleware('permission:' . PermissionConstant::UPLOAD_SPMPUM_FINAL)->post('/{id}/upload-final', 'SpmController@finalUpload');
        Route::middleware('permission:' . PermissionConstant::HAPUS_SPMPUM)->delete('/{id}/delete', 'SpmController@delete');

        // Support Document
        Route::middleware('permission:' . PermissionConstant::TAMBAH_SPMPUM)->get('/beneficiaries/{beneficiary_id}/add-document', 'SpmController@addDocument');
        Route::middleware('permission:' . PermissionConstant::EDIT_SPMPUM)->get('/beneficiaries/{beneficiary_id}/edit-document/{document_id}', 'SpmController@editDocument');
    });

    Route::group(['prefix' => '/program-monitorings', 'namespace' => 'App\Http\Controllers\Monitoring'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_PEMANTAUAN_PROGRAM)->get('/', 'ProgramMonitoringController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_PEMANTAUAN_PROGRAM)->get('/create', 'ProgramMonitoringController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_PEMANTAUAN_PROGRAM)->get('/{id}', 'ProgramMonitoringController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_PEMANTAUAN_PROGRAM)->get('/update/{id}', 'ProgramMonitoringController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_PEMANTAUAN_PROGRAM)->post('/create', 'ProgramMonitoringController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_PEMANTAUAN_PROGRAM)->put('/update/{id}', 'ProgramMonitoringController@update');
        Route::middleware('permission:' . PermissionConstant::HAPUS_PEMANTAUAN_PROGRAM)->delete('/{id}', 'ProgramMonitoringController@delete');
    });

    Route::group(['prefix' => '/reports', 'namespace' => 'App\Http\Controllers\Report'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_LAPORAN_TAHAPAN_BERDASARKAN_SEKTOR)->get('/sector', 'ReportController@sectorIndex');
        Route::middleware('permission:' . PermissionConstant::DAFTAR_LAPORAN_ALOKASI_KOMITMEN_REALISASI_BERDASARKAN_SEKTOR)->get('/sector/recap', 'ReportController@sectorRecapIndex');
        Route::middleware('permission:' . PermissionConstant::DAFTAR_LAPORAN_ANGGARAN_BERDASARKAN_SEKTOR)->get('/sector/budget', 'ReportController@sectorBudgetIndex');
        Route::middleware('permission:' . PermissionConstant::DAFTAR_LAPORAN_ANGGARAN_BERDASARKAN_STAKEHOLDER)->get('/stakeholders/budget', 'ReportController@stakeholderBudgetIndex');

        Route::middleware('permission:' . PermissionConstant::DAFTAR_LAPORAN_TAHAPAN_BERDASARKAN_SEKTOR . '|' . PermissionConstant::DAFTAR_LAPORAN_ANGGARAN_BERDASARKAN_SEKTOR . '|' . PermissionConstant::DAFTAR_LAPORAN_ALOKASI_KOMITMEN_REALISASI_BERDASARKAN_SEKTOR)->get('/sector/download', 'ReportController@downloadReport');
        Route::middleware('permission:' . PermissionConstant::DAFTAR_LAPORAN_ANGGARAN_BERDASARKAN_STAKEHOLDER)->get('/stakeholders/download', 'ReportController@downloadStakeholder');
    });

    Route::group(['prefix' => '/reminders', 'namespace' => 'App\Http\Controllers\Notification'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_REMINDER)->get('/', 'ReminderController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_REMINDER)->get('/create', 'ReminderController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_REMINDER)->get('/{id}', 'ReminderController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_REMINDER)->get('/update/{id}', 'ReminderController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_REMINDER)->post('/create', 'ReminderController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_REMINDER)->put('/update/{id}', 'ReminderController@update');
    });

    Route::group(['prefix' => '/notification-settings', 'namespace' => 'App\Http\Controllers\Notification'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_TEMPLATE_NOTIFIKASI)->get('/', 'NotificationSettingController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_TEMPLATE_NOTIFIKASI)->get('/create', 'NotificationSettingController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_TEMPLATE_NOTIFIKASI)->get('/{id}', 'NotificationSettingController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_TEMPLATE_NOTIFIKASI)->get('/update/{id}', 'NotificationSettingController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_TEMPLATE_NOTIFIKASI)->post('/create', 'NotificationSettingController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_TEMPLATE_NOTIFIKASI)->put('/update/{id}', 'NotificationSettingController@update');
    });

    Route::group(['prefix' => '/notifications', 'namespace' => 'App\Http\Controllers\Notification'], function () {
        Route::post('/{id}/read', 'NotificationController@markAsRead');
    });

    Route::group(['prefix' => '/whatsapp-templates', 'namespace' => 'App\Http\Controllers\Notification'], function () {
        Route::middleware('permission:' . PermissionConstant::DAFTAR_WHATSAPP_TEMPLATE)->get('/', 'WhatsappTemplateController@index');
        Route::middleware('permission:' . PermissionConstant::TAMBAH_WHATSAPP_TEMPLATE)->get('/create', 'WhatsappTemplateController@create');
        Route::middleware('permission:' . PermissionConstant::DETAIL_WHATSAPP_TEMPLATE)->get('/{id}', 'WhatsappTemplateController@show');
        Route::middleware('permission:' . PermissionConstant::EDIT_WHATSAPP_TEMPLATE)->get('/update/{id}', 'WhatsappTemplateController@edit');

        Route::middleware('permission:' . PermissionConstant::TAMBAH_WHATSAPP_TEMPLATE)->post('/create', 'WhatsappTemplateController@store');
        Route::middleware('permission:' . PermissionConstant::EDIT_WHATSAPP_TEMPLATE)->put('/update/{id}', 'WhatsappTemplateController@update');
    });
});

Route::middleware('auth')->group(function () {
    Route::group(['prefix' => '/commons', 'namespace' => 'App\Http\Controllers\Common'], function () {
        Route::post('/attachment/store', 'AttachmentController@store');
        Route::get('/attachment/show/{module}/{filename}', 'AttachmentController@show')->name('common.attachment.show');
        Route::delete('/attachment/delete/{module}/{filename}', 'AttachmentController@delete');
    });

    Route::group(['prefix' => '/components', 'namespace' => 'App\Http\Controllers\Component'], function () {
        Route::post('/select-options/sectors', 'SelectOptionController@sectors');
        Route::post('/select-options/locations', 'SelectOptionController@locations');
        Route::post('/select-options/beneficiaries', 'SelectOptionController@beneficiaries');
        Route::post('/select-options/stakeholders', 'SelectOptionController@stakeholders');
        Route::post('/select-options/stakeholder-proposers', 'SelectOptionController@stakeholderProposers');
        Route::post('/select-options/proposals', 'SelectOptionController@proposals');
        Route::post('/select-options/proposals-beneficiary-document', 'SelectOptionController@proposalsHasBeneficiaryDocument');
        Route::post('/select-options/users', 'SelectOptionController@users');
        Route::post('/select-options/pks-from-submission', 'SelectOptionController@pksFromSubmission');
        Route::post('/select-options/proposals-spm-approved', 'SelectOptionController@proposalsSpmApproved');
        Route::post('/select-options/proposals-fpkk-approved', 'SelectOptionController@proposalsFpkkApproved');
        Route::post('/select-options/tos-by-module', 'SelectOptionController@tosByModule');
        Route::post('/select-options/triggers-by-module', 'SelectOptionController@triggersByModule');
        Route::post('/select-options/tos-by-reminder-name', 'SelectOptionController@tosByReminderName');
        Route::post('/select-options/fpkk-get-proposals', 'SelectOptionController@fpkkGetProposals');

        Route::post('/auto-field/detail-pks', 'AutoFieldController@detailPks');
        Route::post('/auto-field/detail-proposal-pks', 'AutoFieldController@detailProposalPks');
        Route::post('/auto-field/detail-proposal-program-monitoring', 'AutoFieldController@detailProposalProgramMonitoring');
        Route::post('/auto-field/detail-proposal-spm', 'AutoFieldController@detailProposalSpm');
        Route::post('/auto-field/detail-proposal-monitoring-program', 'AutoFieldController@detailProposalMonitoringProgram');
        Route::post('/auto-field/get-region-by-location', 'AutoFieldController@getRegionByLocation');
    });
});
