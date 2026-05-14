<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        apiPrefix: 'api',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // The API runs behind Apache, which terminates TLS and forwards
        // plain HTTP plus X-Forwarded-* headers. Trust them so Laravel
        // builds https:// URLs and sees the real client IP. Apache is the
        // only thing that can reach the container, so trusting all is safe.
        $middleware->trustProxies(at: '*');

        // Sanctum SPA cookie auth: the API group must run the stateful
        // middleware so first-party requests are authenticated via the
        // session cookie + CSRF token rather than a bearer token.
        $middleware->statefulApi();

        // spatie/laravel-permission route-middleware aliases.
        $middleware->alias([
            'role'               => \Spatie\Permission\Middleware\RoleMiddleware::class,
            'permission'         => \Spatie\Permission\Middleware\PermissionMiddleware::class,
            'role_or_permission' => \Spatie\Permission\Middleware\RoleOrPermissionMiddleware::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // This backend serves an API only — there is no web login page, so
        // every error response must be JSON. Without this, an unauthenticated
        // request lands on a redirect to the non-existent `login` route.
        $exceptions->shouldRenderJsonWhen(fn () => true);

        $exceptions->render(function (AuthenticationException $e, Request $request) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        });

        $exceptions->render(function (AuthorizationException $e, Request $request) {
            return response()->json([
                'message' => $e->getMessage() ?: 'This action is unauthorized.',
            ], 403);
        });
    })->create();
