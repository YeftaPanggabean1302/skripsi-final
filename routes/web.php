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

Route::redirect('/', '/dashboard');
Route::get('/404', [ErrorController::class, 'notFoundError']);
Route::get('/403', [ErrorController::class, 'forbiddenError']);
Route::get('/500', [ErrorController::class, 'serverError']);

Route::get('/login', [LoginController::class, 'showLoginForm'])->name('login');
Route::post('/login', [LoginController::class, 'login']);

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::post('/logout', [LoginController::class, 'logout'])->name('logout');

    Route::group(['prefix' => '/users', 'namespace' => 'App\Http\Controllers\IAM'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_USER)->get('/', 'UserController@index');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_USER)->get('/create', 'UserController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_USER)->get('/{id}', 'UserController@show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_USER)->get('/update/{id}', 'UserController@edit');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_USER)->get('/ldap-find/{search}', 'UserController@ldapFind');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_USER)->get('/ldap-get/{username}', 'UserController@ldapGet');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_USER)->post('/create', 'UserController@store');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_USER)->put('/update/{id}', 'UserController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_USER)->delete('/delete/{id}', 'UserController@delete');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_USER)->post('/sync-all', 'UserController@syncAll');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_USER)->post('/sync-single/{id}', 'UserController@syncSingle');
    });

    Route::group(['prefix' => '/role-permissions', 'namespace' => 'App\Http\Controllers\IAM'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_ROLE_PERMISSION)->get('/', 'RolePermissionController@index');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_ROLE_PERMISSION)->get('/create', 'RolePermissionController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_ROLE_PERMISSION)->get('/{id}', 'RolePermissionController@show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_ROLE_PERMISSION)->get('/update/{id}', 'RolePermissionController@edit');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_ROLE_PERMISSION)->post('/create', 'RolePermissionController@store');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_ROLE_PERMISSION)->put('/update/{id}', 'RolePermissionController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_ROLE_PERMISSION)->delete('/delete/{id}', 'RolePermissionController@delete');
    });

    Route::group(['prefix' => '/locations', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_LOCATION)->get('/', 'LocationController@index');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_LOCATION)->get('/create', 'LocationController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_LOCATION)->get('/{id}', 'LocationController@show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_LOCATION)->get('/update/{id}', 'LocationController@edit');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_LOCATION)->post('/create', 'LocationController@store');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_LOCATION)->put('/update/{id}', 'LocationController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_LOCATION)->delete('/delete/{id}', 'LocationController@delete');
    });

    Route::group(['prefix' => '/sectors', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_SECTOR)->get('/', 'SectorController@index');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_SECTOR)->get('/create', 'SectorController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_SECTOR)->get('/{id}', 'SectorController@show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_SECTOR)->get('/update/{id}', 'SectorController@edit');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_SECTOR)->post('/create', 'SectorController@store');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_SECTOR)->put('/update/{id}', 'SectorController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_SECTOR)->delete('/delete/{id}', 'SectorController@delete');
    });

    Route::group(['prefix' => '/template-forms', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_TEMPLATE_FORM)->get('/', 'TemplateFormController@index');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_TEMPLATE_FORM)->get('/create', 'TemplateFormController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_TEMPLATE_FORM)->get('/{id}', 'TemplateFormController@show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_TEMPLATE_FORM)->get('/update/{id}', 'TemplateFormController@edit');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_TEMPLATE_FORM)->post('/create', 'TemplateFormController@store');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_TEMPLATE_FORM)->put('/update/{id}', 'TemplateFormController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_TEMPLATE_FORM)->delete('/delete/{id}', 'TemplateFormController@delete');
    });

    Route::group(['prefix' => '/support-documents', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_SUPPORT_DOCUMENT)->get('/', 'SupportDocumentController@index');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_SUPPORT_DOCUMENT)->get('/create', 'SupportDocumentController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_SUPPORT_DOCUMENT)->get('/{id}', 'SupportDocumentController@show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_SUPPORT_DOCUMENT)->get('/update/{id}', 'SupportDocumentController@edit');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_SUPPORT_DOCUMENT)->post('/create', 'SupportDocumentController@store');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_SUPPORT_DOCUMENT)->put('/update/{id}', 'SupportDocumentController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_SUPPORT_DOCUMENT)->delete('/delete/{id}', 'SupportDocumentController@delete');
    });

    Route::group(['prefix' => '/beneficiaries', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_BENEFICIARY)->get('/', 'BeneficiaryController@index');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_BENEFICIARY)->get('/create', 'BeneficiaryController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_BENEFICIARY)->get('/{id}', 'BeneficiaryController@show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_BENEFICIARY)->get('/update/{id}', 'BeneficiaryController@edit');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_BENEFICIARY_DOCUMENT)->get('/{id}/add_document', 'BeneficiaryController@createDocument');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_BENEFICIARY)->post('/create', 'BeneficiaryController@store');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_BENEFICIARY)->put('/update/{id}', 'BeneficiaryController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_BENEFICIARY)->delete('/delete/{id}', 'BeneficiaryController@delete');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_BENEFICIARY_DOCUMENT)->post('/{id}/add_document', 'BeneficiaryController@storeDocument');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_BENEFICIARY_DOCUMENT)->delete('{id}/delete/{id_document}', 'BeneficiaryDocumentController@delete');
    });

    Route::group(['prefix' => '/beneficiary_documents', 'namespace' => 'App\Http\Controllers\MasterData'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_BENEFICIARY_DOCUMENT)->get('/', 'BeneficiaryDocumentController@index');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_BENEFICIARY_DOCUMENT)->get('/{id}', 'BeneficiaryDocumentController@show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_BENEFICIARY_DOCUMENT)->get('/update/{id}', 'BeneficiaryDocumentController@edit');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_BENEFICIARY_DOCUMENT)->put('/update/{id}', 'BeneficiaryDocumentController@update');
    });

    Route::group(['prefix' => '/proposals', 'namespace' => 'App\Http\Controllers\Proposal'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_PROPOSAL)->get('/', 'ProposalController@index');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_PROPOSAL)->get('/create', 'ProposalController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_PROPOSAL)->get('/{id}', 'ProposalController@show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_PROPOSAL)->get('/update/{id}', 'ProposalController@edit');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_PROPOSAL)->post('/create', 'ProposalController@store');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_PROPOSAL)->put('/update/{id}', 'ProposalController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_PROPOSAL)->delete('/delete/{id}', 'ProposalController@delete');

        // FSA
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_FSA_PROCESS)->get('/{proposal_id}/fsa-process', 'FsaController@process')->name('proposals.fsa.process');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_FSA_PROCESS)->post('/{proposal_id}/fsa-process', 'FsaController@processSubmited');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_FSA_FINAL_UPLOAD)->post('/{proposal_id}/fsa-final-upload/{id}', 'FsaController@finalUpload');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_FSA_UPDATE)->get('/{proposal_id}/fsa-update/{id}', 'FsaController@edit')->name('proposals.fsa.edit');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_FSA_UPDATE)->put('/{proposal_id}/fsa-update/{id}', 'FsaController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_FSA_DETAIL)->get('/{proposal_id}/fsa-detail/{id}', 'FsaController@show')->name('proposals.fsa.show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_FSA_APPROVAL . '|' . PermissionConstant::BACKOFFICE_FSA_DETAIL)->post('/{proposal_id}/fsa-approval/{id}', 'FsaController@approval');
        // SURVEY
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SURVEY_PROCESS)->get('/{proposal_id}/survey-process', 'SurveyController@process')->name('proposals.survey.process');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SURVEY_PROCESS)->post('/{proposal_id}/survey-process', 'SurveyController@processSubmited');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SURVEY_FINAL_UPLOAD)->post('/{proposal_id}/survey-final-upload/{id}', 'SurveyController@finalUpload');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SURVEY_UPDATE)->get('/{proposal_id}/survey-update/{id}', 'SurveyController@edit')->name('proposals.survey.edit');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SURVEY_UPDATE)->put('/{proposal_id}/survey-update/{id}', 'SurveyController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SURVEY_DETAIL)->get('/{proposal_id}/survey-detail/{id}', 'SurveyController@show')->name('proposals.survey.show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SURVEY_APPROVAL . '|' . PermissionConstant::BACKOFFICE_SURVEY_DETAIL)->post('/{proposal_id}/survey-approval/{id}', 'SurveyController@approval');
        // ASSESSMENT
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_ASSESSMENT_PROCESS)->get('/{proposal_id}/assessment-process', 'AssessmentController@process')->name('proposals.assessment.process');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_ASSESSMENT_PROCESS)->post('/{proposal_id}/assessment-process', 'AssessmentController@processSubmited');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_ASSESSMENT_FINAL_UPLOAD)->post('/{proposal_id}/assessment-final-upload/{id}', 'AssessmentController@finalUpload');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_ASSESSMENT_UPDATE)->get('/{proposal_id}/assessment-update/{id}', 'AssessmentController@edit')->name('proposals.assessment.edit');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_ASSESSMENT_UPDATE)->put('/{proposal_id}/assessment-update/{id}', 'AssessmentController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_ASSESSMENT_DETAIL)->get('/{proposal_id}/assessment-detail/{id}', 'AssessmentController@show')->name('proposals.assessment.show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_ASSESSMENT_APPROVAL . '|' . PermissionConstant::BACKOFFICE_ASSESSMENT_DETAIL)->post('/{proposal_id}/assessment-approval/{id}', 'AssessmentController@approval');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_ASSESSMENT_FEEDBACK)->get('/{proposal_id}/assessment-feedback/{id}', 'AssessmentController@feedback');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_ASSESSMENT_FEEDBACK)->post('/{proposal_id}/assessment-feedback/{id}', 'AssessmentController@processFeedback');
    });

    Route::group(['prefix' => '/distribution-memos', 'namespace' => 'App\Http\Controllers\Proposal'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_DISTRIBUTION_MEMO)->get('/', 'DistributionMemoController@index');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_DISTRIBUTION_MEMO)->get('/create', 'DistributionMemoController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_DISTRIBUTION_MEMO)->get('/{id}', 'DistributionMemoController@show');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_DISTRIBUTION_MEMO)->get('/update/{id}', 'DistributionMemoController@edit');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_APPROVAL_DISTRIBUTION_MEMO)->get('/{id}/approval', 'DistributionMemoController@decision');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_DISTRIBUTION_MEMO)->post('/create', 'DistributionMemoController@store');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_DISTRIBUTION_MEMO)->put('/update/{id}', 'DistributionMemoController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_DISTRIBUTION_MEMO)->delete('/delete/{id}', 'DistributionMemoController@delete');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_APPROVAL_DISTRIBUTION_MEMO)->post('/{id}/approval', 'DistributionMemoController@approval');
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
    });
});
