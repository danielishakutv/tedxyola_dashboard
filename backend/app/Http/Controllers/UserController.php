<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;

class UserController extends Controller
{
    /**
     * Paginated list of team accounts. Supports ?search= and ?role=.
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $users = User::query()
            ->with('roles', 'permissions')
            ->when($request->string('search')->trim()->value(), function ($query, $term) {
                $query->where(function ($q) use ($term) {
                    $q->where('name', 'ilike', "%{$term}%")
                        ->orWhere('email', 'ilike', "%{$term}%");
                });
            })
            ->when($request->string('role')->trim()->value(), function ($query, $role) {
                $query->role($role);
            })
            ->orderBy('name')
            ->paginate($request->integer('per_page', 20));

        return UserResource::collection($users);
    }

    /**
     * Invite a new team member: creates the account in `invited` status
     * with a random password and emails them a link to set their own.
     */
    public function store(StoreUserRequest $request): JsonResponse
    {
        $data = $request->validated();

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'phone' => $data['phone'] ?? null,
            'title' => $data['title'] ?? null,
            'password' => Hash::make(Str::random(40)),
            'status' => User::STATUS_INVITED,
            'invited_by' => $request->user()->id,
            'invited_at' => now(),
        ]);

        $user->syncRoles($data['roles']);

        // The "set your password" link doubles as the invite acceptance.
        Password::sendResetLink(['email' => $user->email]);

        return response()->json([
            'message' => 'Invitation sent.',
            'user' => new UserResource($user->load('roles', 'permissions')),
        ], 201);
    }

    public function show(User $user): UserResource
    {
        return new UserResource($user->load('roles', 'permissions'));
    }

    public function update(UpdateUserRequest $request, User $user): UserResource
    {
        $data = $request->validated();

        $user->fill(collect($data)->except('roles')->all())->save();

        if (array_key_exists('roles', $data)) {
            $user->syncRoles($data['roles']);
        }

        return new UserResource($user->load('roles', 'permissions'));
    }

    public function destroy(Request $request, User $user): JsonResponse
    {
        if ($request->user()->is($user)) {
            return response()->json([
                'message' => 'You cannot delete your own account.',
            ], 422);
        }

        $user->delete();

        return response()->json(['message' => 'User deleted.']);
    }
}
