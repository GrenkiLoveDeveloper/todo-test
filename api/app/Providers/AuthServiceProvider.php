<?php

declare(strict_types=1);

namespace App\Providers;

use Illuminate\Support\Facades\Config;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AuthServiceProvider extends ServiceProvider {
    public function boot(): void {
        $minLength = Config::integer('auth.password_policy.min_length', 8);
        Password::defaults(fn (): Password => Password::min($minLength)
            ->mixedCase()
            ->numbers());
    }
}
