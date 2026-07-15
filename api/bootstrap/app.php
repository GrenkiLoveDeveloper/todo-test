<?php

declare(strict_types=1);

use App\Console\CronSchedule as ScheduleHandler;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Request as SymfonyRequest;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        api: __DIR__ . '/../routes/api.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
        then: function (): void {
            Route::middleware('api')
                ->prefix('api/auth')
                ->group(__DIR__ . '/../routes/auth.php');
        },
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->trustProxies(
            at: '*',
            headers: SymfonyRequest::HEADER_X_FORWARDED_FOR
                | SymfonyRequest::HEADER_X_FORWARDED_PROTO
                | SymfonyRequest::HEADER_X_FORWARDED_PORT
        );
        $middleware->throttleWithRedis();
        $middleware->statefulApi();
        $middleware->throttleApi();
    })
    ->withSchedule(new ScheduleHandler)
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request, Throwable $e): bool => $request->is('api/*') || $request->expectsJson(),
        );

        $exceptions->render(function (AuthenticationException $_, Request $request): ?JsonResponse {
            return $request->is('api/*')
                ? response()->json(['message' => __('messages.unauthenticated')], Response::HTTP_UNAUTHORIZED)
                : null;
        });

        $exceptions->render(function (AccessDeniedHttpException $_, Request $request): ?JsonResponse {
            return $request->is('api/*')
                ? response()->json(['message' => __('auth.access_denied')], Response::HTTP_FORBIDDEN)
                : null;
        });

        $exceptions->render(function (NotFoundHttpException $e, Request $request): ?JsonResponse {
            $previous = $e->getPrevious();

            if ($request->is('api/*') && $previous instanceof ModelNotFoundException) {
                $model = Str::afterLast($previous->getModel(), '\\');

                return response()->json([
                    'message' => __('messages.model_not_found', ['attribute' => $model]),
                ], Response::HTTP_NOT_FOUND);
            }

            return null;
        });
    })->create();
