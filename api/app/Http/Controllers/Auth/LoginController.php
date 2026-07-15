<?php

declare(strict_types=1);

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Resources\UserResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class LoginController extends Controller {
    /**
     * Авторизация.
     *
     * @param \App\Http\Requests\Auth\LoginRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function __invoke(LoginRequest $request): JsonResponse {
        $credentials = $request->safe()->only(['email', 'password']);

        if (! Auth::attempt($credentials, $request->remember())) {
            return response()->json([
                'message' => __('auth.failed'),
            ], HttpResponse::HTTP_UNAUTHORIZED);
        }

        Session::regenerate();

        return response()->json([
            'user' => new UserResource(Auth::user()),
            'message' => __('auth.success'),
        ], HttpResponse::HTTP_OK);
    }

    /**
     * Текущий авторизованный пользователь.
     *
     * @return \App\Http\Resources\UserResource
     */
    public function me(): UserResource {
        return new UserResource(Auth::user());
    }
}
