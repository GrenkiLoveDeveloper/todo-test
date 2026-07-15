<?php

declare(strict_types=1);

namespace App\Providers;

use Closure;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Override;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class RouteServiceProvider extends ServiceProvider {
    /**
     * Define your route model bindings, pattern filters, and other route configuration.
     */
    #[Override]
    public function boot(): void {
        $this->configureRateLimiting();
    }

    /**
     * Ограничение количества запросов в минуту.
     */
    protected function configureRateLimiting(): void {
        RateLimiter::for('auth', function (Request $request): array {
            $email = $request->input('email');
            $identifierKey = is_string($email)
                ? Str::lower($email)
                : $request->ip();

            return [
                Limit::perMinute(10)
                    ->by($request->ip())
                    ->response($this->throttleResponse('auth.throttle')),

                Limit::perMinute(7)
                    ->by($identifierKey)
                    ->response($this->throttleResponse('auth.throttle_account')),
            ];
        });

        RateLimiter::for('api', fn (Request $request): Limit => Limit::perMinute(70)
            ->by($request->user()?->id ?: $request->ip())
            ->response($this->throttleResponse('auth.too_many_requests')));

        RateLimiter::for('web', fn (Request $request): Limit => Limit::perMinute(60)->by($request->ip()));
    }

    /**
     * JSON-ответ при превышении лимита запросов.
     *
     * @return Closure(Request, array<string, mixed>): JsonResponse
     */
    private function throttleResponse(string $translationKey): Closure {
        return fn (Request $_, array $headers): JsonResponse => response()->json(
            ['message' => __($translationKey, ['seconds' => $headers['Retry-After']])],
            HttpResponse::HTTP_TOO_MANY_REQUESTS,
            $headers
        );
    }
}
