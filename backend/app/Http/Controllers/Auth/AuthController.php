<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Sanctum SPA login. Authenticates against the `web` (session) guard
     * and regenerates the session — no bearer token is issued.
     */
    public function login(LoginRequest $request): JsonResponse
    {
        $credentials = $request->only('email', 'password');

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            throw ValidationException::withMessages([
                'email' => __('auth.failed'),
            ]);
        }

        /** @var User $user */
        $user = Auth::user();

        // Suspended accounts authenticate but are not allowed in.
        if ($user->isSuspended()) {
            Auth::logout();

            throw ValidationException::withMessages([
                'email' => 'This account has been suspended.',
            ]);
        }

        $request->session()->regenerate();

        $user->forceFill(['last_login_at' => now()])->save();

        return response()->json([
            'user' => new UserResource($user->load('roles', 'permissions')),
        ]);
    }

    /**
     * Log the current user out and invalidate the session.
     */
    public function logout(Request $request): JsonResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Logged out.']);
    }

    /**
     * The authenticated user, with roles and permissions for the
     * frontend to drive permission-gated UI.
     */
    public function me(Request $request): UserResource
    {
        return new UserResource(
            $request->user()->load('roles', 'permissions')
        );
    }
}
