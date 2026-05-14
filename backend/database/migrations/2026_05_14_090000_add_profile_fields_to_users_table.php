<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('phone')->nullable()->after('email');
            $table->string('title')->nullable()->after('phone');
            $table->text('bio')->nullable()->after('title');
            $table->string('avatar_path')->nullable()->after('bio');

            // Lifecycle of an account: invited (created, not yet activated),
            // active (using the platform), suspended (access revoked).
            $table->string('status')->default('active')->after('avatar_path');

            $table->timestamp('last_login_at')->nullable()->after('status');

            // Who invited this user, for the admin invite flow.
            $table->foreignId('invited_by')->nullable()->after('last_login_at')
                ->constrained('users')->nullOnDelete();
            $table->timestamp('invited_at')->nullable()->after('invited_by');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropConstrainedForeignId('invited_by');
            $table->dropColumn([
                'phone', 'title', 'bio', 'avatar_path',
                'status', 'last_login_at', 'invited_at',
            ]);
        });
    }
};
