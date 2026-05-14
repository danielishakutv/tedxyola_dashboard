<?php

namespace Database\Seeders;

use App\Support\Rbac;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        // Start from a clean cache so re-seeding always reflects Rbac.php.
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        // 1. Permissions
        foreach (Rbac::permissions() as $name) {
            Permission::firstOrCreate([
                'name' => $name,
                'guard_name' => 'web',
            ]);
        }

        // 2. Super Admin — granted every permission. A Gate::before() hook
        //    (see AppServiceProvider) also short-circuits its checks, so
        //    future permissions are covered without re-seeding.
        $superAdmin = Role::firstOrCreate([
            'name' => Rbac::SUPER_ADMIN,
            'guard_name' => 'web',
        ]);
        $superAdmin->syncPermissions(Permission::all());

        // 3. Every other role gets exactly its matrix slice.
        foreach (Rbac::roleMatrix() as $roleName => $permissions) {
            $role = Role::firstOrCreate([
                'name' => $roleName,
                'guard_name' => 'web',
            ]);
            $role->syncPermissions($permissions);
        }

        app(PermissionRegistrar::class)->forgetCachedPermissions();
    }
}
