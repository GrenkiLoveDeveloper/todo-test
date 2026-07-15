<?php

declare(strict_types=1);

use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Task\TaskController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function (): void {
    Route::get('user', [LoginController::class, 'me'])->name('user.me');
    Route::apiResource('tasks', TaskController::class);
});
