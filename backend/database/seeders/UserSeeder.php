<?php

namespace Database\Seeders;

use App\Models\User;
use App\Support\Rbac;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * One account per role, so every permission path can be exercised
     * during development. Password for all of them: `password`.
     */
    public function run(): void
    {
        $accounts = [
            [
                'name' => 'Daniel Ishaku',
                'email' => 'admin@tedxyola.com',
                'title' => 'Platform Administrator',
                'role' => Rbac::SUPER_ADMIN,
            ],
            [
                'name' => 'Amina Curator',
                'email' => 'curator@tedxyola.com',
                'title' => 'Speaker Curator',
                'role' => Rbac::CURATOR,
            ],
            [
                'name' => 'Tunde Coordinator',
                'email' => 'events@tedxyola.com',
                'title' => 'Event Coordinator',
                'role' => Rbac::EVENT_COORDINATOR,
            ],
            [
                'name' => 'Zara Media',
                'email' => 'media@tedxyola.com',
                'title' => 'Media Lead',
                'role' => Rbac::MEDIA_TEAM,
            ],
            [
                'name' => 'Kelechi Tickets',
                'email' => 'tickets@tedxyola.com',
                'title' => 'Ticketing Lead',
                'role' => Rbac::TICKETING_TEAM,
            ],
            [
                'name' => 'Fatima Sponsors',
                'email' => 'sponsors@tedxyola.com',
                'title' => 'Sponsor Relations Lead',
                'role' => Rbac::SPONSOR_RELATIONS,
            ],
            [
                'name' => 'Sani Volunteer',
                'email' => 'volunteer@tedxyola.com',
                'title' => 'Event Volunteer',
                'role' => Rbac::VOLUNTEER,
            ],
        ];

        foreach ($accounts as $account) {
            $user = User::updateOrCreate(
                ['email' => $account['email']],
                [
                    'name' => $account['name'],
                    'title' => $account['title'],
                    'password' => Hash::make('password'),
                    'status' => User::STATUS_ACTIVE,
                    'email_verified_at' => now(),
                ],
            );

            $user->syncRoles([$account['role']]);
        }
    }
}
