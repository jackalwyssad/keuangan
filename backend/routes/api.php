<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\SavingTargetController;
use App\Http\Controllers\ScheduleController;
use App\Http\Controllers\TransactionController;
use Illuminate\Support\Facades\Route;

// ─── AUTHENTICATION (PUBLIC) ──────────────────────────────────────────
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// ─── PROTECTED ROUTES ─────────────────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/profile', [AuthController::class, 'profile']);
    Route::post('/profile', [AuthController::class, 'updateProfile']);

    // Categories
    Route::get('/categories', [CategoryController::class, 'index']);

    // Transactions
    Route::get('/transactions/summary', [TransactionController::class, 'summary']);
    Route::get('/transactions/analysis', [TransactionController::class, 'analysis']);
    Route::post('/transactions/{transaction}', [TransactionController::class, 'update']);
    Route::apiResource('transactions', TransactionController::class)->except(['update']);

    // Saving Targets
    Route::apiResource('saving-targets', SavingTargetController::class);

    // Schedules
    Route::apiResource('schedules', ScheduleController::class);
});
