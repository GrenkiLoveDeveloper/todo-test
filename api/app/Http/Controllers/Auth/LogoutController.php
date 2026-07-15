<?php

declare(strict_types=1);

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\Auth\AuthenticateService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class LogoutController extends Controller {
    /**
     * Constructor.
     *
     * @param \App\Services\Auth\AuthenticateService $service
     */
    public function __construct(private readonly AuthenticateService $service) {}

    /**
     * Выход из системы: очистка сессии.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function __invoke(): JsonResponse {
        Auth::guard('web')->logout();

        return $this->service->clearSession(
            response()->json([], HttpResponse::HTTP_NO_CONTENT)
        );
    }

    /**
     * Очистка сессии для разлогиненных пользователей.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function clearSession(): JsonResponse {
        return $this->service->clearSession(
            response()->json([], HttpResponse::HTTP_NO_CONTENT)
        );
    }
}
