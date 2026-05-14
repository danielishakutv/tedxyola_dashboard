<?php

namespace App\Http\Controllers;

use App\Http\Resources\RoleResource;
use App\Support\Rbac;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    /**
     * All roles with their permissions, descriptions, and user counts.
     */
    public function index(): AnonymousResourceCollection
    {
        $roles = Role::query()
            ->with('permissions')
            ->orderBy('id')
            ->get();

        return RoleResource::collection($roles);
    }

    /**
     * The full permission catalog, grouped by module — for building
     * the role editor / permission matrix UI on the frontend.
     */
    public function permissions(): JsonResponse
    {
        return response()->json([
            'groups' => Rbac::permissionGroups(),
        ]);
    }
}
