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
});
