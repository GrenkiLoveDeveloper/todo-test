<?php

declare(strict_types=1);

namespace App\Services\Auth;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Session;

class AuthenticateService {
    /**
     * Инвалидировать сессию и удалить auth-куки.
     *
     * @param \Illuminate\Http\JsonResponse $response
     * @return \Illuminate\Http\JsonResponse
     */
    public function clearSession(JsonResponse $response): JsonResponse {
        Session::invalidate();
        Session::regenerateToken();

        return $response
            ->withoutCookie('XSRF-TOKEN')
            ->withoutCookie(Config::string('session.cookie'));
    }
}
