<?php

use App\Domain\IAM\Constants\PermissionConstant;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Dashboard\DashboardController;
use App\Http\Controllers\Main\MainController;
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

Route::get('/', [MainController::class, 'index'])->name('main');
Route::get('/404', [MainController::class, 'notFoundError'])->name('error.404');
Route::get('/403', [MainController::class, 'forbiddenError'])->name('error.403');
Route::get('/500', [MainController::class, 'serverError'])->name('error.500');

Route::get('/login', [AuthController::class, 'loginPage'])->name('login');
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth')->group(function () {

    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    Route::get('/main', [MainController::class, 'index'])->name('main.index');

    Route::group(['prefix' => '/users', 'namespace' => 'App\Http\Controllers\IAM'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_USER)->get('/', 'UserController@indexPage');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_USER)->get('/create', 'UserController@createPage');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_USER)->get('/ldap-find/{search}', 'UserController@ldapFind');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_USER)->get('/ldap-get/{username}', 'UserController@ldapGet');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_USER)->get('/{id}', 'UserController@detailPage');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_USER)->get('/update/{id}', 'UserController@editPage');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_USER)->post('/sync-all', 'UserController@syncAll');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_USER)->post('/sync-single/{id}', 'UserController@syncSingle');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_USER)->post('/create', 'UserController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_USER)->post('/update/{id}', 'UserController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_USER)->post('/delete/{id}', 'UserController@delete');
    });

    Route::group(['prefix' => '/roles', 'namespace' => 'App\Http\Controllers\IAM'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_ROLE)->get('/', 'RoleController@indexPage');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_ROLE)->get('/create', 'RoleController@createPage');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_ROLE)->get('/{id}', 'RoleController@detailPage');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_ROLE)->get('/update/{id}', 'RoleController@editPage');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_ROLE)->post('/create', 'RoleController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_ROLE)->post('/update/{id}', 'RoleController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_ROLE)->post('/delete/{id}', 'RoleController@delete');
    });

    Route::group(['prefix' => '/permissions', 'namespace' => 'App\Http\Controllers\IAM'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_PERMISSION)->get('/', 'PermissionController@indexPage');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_PERMISSION)->get('/{id}', 'PermissionController@detailPage');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_PERMISSION)->get('/update/{id}', 'PermissionController@editPage');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_PERMISSION)->post('/update/{id}', 'PermissionController@update');
    });

    Route::group(['prefix' => '/role-permissions', 'namespace' => 'App\Http\Controllers\IAM'], function () {
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_SHOW_ROLE_PERMISSION)->get('/', 'RolePermissionController@indexPage');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_ROLE_PERMISSION)->get('/create', 'RolePermissionController@createPage');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DETAIL_ROLE_PERMISSION)->get('/{id}', 'RolePermissionController@detailPage');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_ROLE_PERMISSION)->get('/update/{id}', 'RolePermissionController@editPage');

        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_CREATE_ROLE_PERMISSION)->post('/create', 'RolePermissionController@create');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_UPDATE_ROLE_PERMISSION)->post('/update', 'RolePermissionController@update');
        Route::middleware('permission:' . PermissionConstant::BACKOFFICE_DELETE_ROLE_PERMISSION)->post('/delete/{id}', 'RolePermissionController@delete');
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
});
