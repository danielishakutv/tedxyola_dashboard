<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdatePasswordRequest;
use App\Http\Requests\UpdateProfileRequest;
use App\Http\Resources\UserResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class ProfileController extends Controller
{
    /**
     * The authenticated user's own profile.
     */
    public function show(Request $request): UserResource
    {
        return new UserResource(
            $request->user()->load('roles', 'permissions')
        );
    }

    /**
     * Update the authenticated user's own profile fields. Role and
     * status changes are deliberately not allowed here — those go
     * through the admin user-management endpoints.
     */
    public function update(UpdateProfileRequest $request): UserResource
    {
        $user = $request->user();
        $user->fill($request->validated())->save();

        return new UserResource($user->load('roles', 'permissions'));
    }

    /**
     * Change the authenticated user's password.
     */
    public function updatePassword(UpdatePasswordRequest $request): JsonResponse
    {
        $request->user()->forceFill([
            'password' => Hash::make($request->validated('password')),
        ])->save();

        return response()->json(['message' => 'Password updated.']);
    }
}
