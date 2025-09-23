<?php

use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Guest\AuthController;
use App\Http\Controllers\User\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::group(['as' => 'guest.', 'middleware' => ['guest', 'web']], function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
});

Route::group(['as' => 'auth.', 'middleware' => ['auth:sanctum']], function () {
    Route::group(['prefix' => 'admin', 'as' => 'admin.', 'middleware' => 'role:admin'], function () {
        // Admin routes will be here
        Route::apiResource('tasks', AdminController::class);
        Route::post('/logout', [AdminController::class, 'logout'])->name('logout');
    });

    Route::group(['prefix' => 'user', 'as' => 'user.', 'middleware' => 'role:user'], function () {
        Route::get('/index', [UserController::class, 'task'])->name('tasks');
        Route::get('/task/{id}', [UserController::class, 'getTaskListByTaskId'])->name('get.task');
        Route::apiResource('/tasklist', UserController::class);
        Route::post('/logout', [UserController::class, 'logout'])->name('logout');
    });
});

Route::get('/user', function (Request $request) {
    return $request->user()->role;
})->middleware('auth:sanctum');

Route::get('/', function () {
    return response()->json(['message' => 'API is working']);
});
