<?php

namespace App\Support;

/**
 * Single source of truth for the TEDxYola role/permission matrix.
 *
 * Used by the seeder to populate spatie's tables, and available to
 * controllers/tests that need to reason about the catalog. Edit the
 * matrix here, then re-run `php artisan db:seed --class=RolePermissionSeeder`.
 */
class Rbac
{
    public const SUPER_ADMIN = 'Super Admin';
    public const CURATOR = 'Curator';
    public const EVENT_COORDINATOR = 'Event Coordinator';
    public const MEDIA_TEAM = 'Media Team';
    public const TICKETING_TEAM = 'Ticketing Team';
    public const SPONSOR_RELATIONS = 'Sponsor Relations';
    public const VOLUNTEER = 'Volunteer';

    /**
     * Every permission in the system, grouped by module purely for
     * readability. The flat list is what gets seeded.
     *
     * @return array<string, list<string>>
     */
    public static function permissionGroups(): array
    {
        return [
            'speakers' => [
                'speakers.view', 'speakers.create', 'speakers.update', 'speakers.delete',
            ],
            'events' => [
                'events.view', 'events.create', 'events.update', 'events.delete',
            ],
            'tickets' => [
                'tickets.view', 'tickets.manage', 'tickets.checkin',
            ],
            'attendees' => [
                'attendees.view', 'attendees.manage',
            ],
            'sponsors' => [
                'sponsors.view', 'sponsors.create', 'sponsors.update', 'sponsors.delete',
            ],
            'vendors' => [
                'vendors.view', 'vendors.create', 'vendors.update', 'vendors.delete',
            ],
            'media' => [
                'media.view', 'media.upload', 'media.delete',
            ],
            'users' => [
                'users.view', 'users.invite', 'users.update', 'users.delete',
            ],
            'roles' => [
                'roles.view', 'roles.manage',
            ],
            'reports' => [
                'reports.view', 'reports.export',
            ],
            'settings' => [
                'settings.manage',
            ],
        ];
    }

    /**
     * Flat list of every permission name.
     *
     * @return list<string>
     */
    public static function permissions(): array
    {
        return array_merge(...array_values(self::permissionGroups()));
    }

    /**
     * Role => permissions it is granted.
     *
     * Super Admin is intentionally absent here — it is granted *every*
     * permission by the seeder and additionally short-circuited by a
     * Gate::before() check, so new permissions never need to be wired
     * to it manually.
     *
     * @return array<string, list<string>>
     */
    public static function roleMatrix(): array
    {
        return [
            self::CURATOR => [
                'speakers.view', 'speakers.create', 'speakers.update', 'speakers.delete',
                'events.view',
                'media.view', 'media.upload',
                'reports.view',
            ],
            self::EVENT_COORDINATOR => [
                'events.view', 'events.create', 'events.update', 'events.delete',
                'speakers.view',
                'tickets.view',
                'attendees.view',
                'vendors.view',
                'media.view',
                'reports.view',
            ],
            self::MEDIA_TEAM => [
                'media.view', 'media.upload', 'media.delete',
                'speakers.view',
                'events.view',
            ],
            self::TICKETING_TEAM => [
                'tickets.view', 'tickets.manage', 'tickets.checkin',
                'attendees.view', 'attendees.manage',
                'events.view',
                'reports.view',
            ],
            self::SPONSOR_RELATIONS => [
                'sponsors.view', 'sponsors.create', 'sponsors.update', 'sponsors.delete',
                'vendors.view', 'vendors.create', 'vendors.update',
                'events.view',
                'reports.view',
            ],
            self::VOLUNTEER => [
                'events.view',
                'speakers.view',
                'attendees.view',
            ],
        ];
    }

    /**
     * All role names, Super Admin first.
     *
     * @return list<string>
     */
    public static function roles(): array
    {
        return array_merge([self::SUPER_ADMIN], array_keys(self::roleMatrix()));
    }

    /**
     * Short human description of each role, surfaced in the admin UI.
     *
     * @return array<string, string>
     */
    public static function roleDescriptions(): array
    {
        return [
            self::SUPER_ADMIN => 'Full access to every module and setting.',
            self::CURATOR => 'Owns the speaker archive and talk records.',
            self::EVENT_COORDINATOR => 'Runs event logistics, venues, and schedules.',
            self::MEDIA_TEAM => 'Manages the media library and visual assets.',
            self::TICKETING_TEAM => 'Sells tickets and runs venue check-in.',
            self::SPONSOR_RELATIONS => 'Manages sponsors, vendors, and partnerships.',
            self::VOLUNTEER => 'Read-only access to events, speakers, and attendees.',
        ];
    }
}
