<?php

namespace App\Providers;

use App\Support\Rbac;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Super Admin passes every authorization check, so new permissions
        // never need to be re-granted to it. Returning null (not false) for
        // everyone else lets the normal permission resolution proceed.
        Gate::before(function ($user, $ability) {
            return $user->hasRole(Rbac::SUPER_ADMIN) ? true : null;
        });

        // Password-reset emails must link into the Next.js SPA, not a
        // Laravel-rendered page. The frontend reads token + email from
        // the query string and POSTs them to /api/reset-password.
        ResetPassword::createUrlUsing(function ($notifiable, string $token) {
            $base = rtrim(config('app.frontend_url'), '/');
            $email = urlencode($notifiable->getEmailForPasswordReset());

            return "{$base}/reset-password?token={$token}&email={$email}";
        });
    }
}
