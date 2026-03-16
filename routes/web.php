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
    // Route::get('/tjsl-v1', [DashboardController::class, 'index'])->name('tjsl');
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
});
