<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Add columns to contact_messages only if they don't already exist
        if (!Schema::hasColumn('contact_messages', 'name')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->string('name')->after('id');
            });
        }

        if (!Schema::hasColumn('contact_messages', 'phone')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->string('phone')->after('name');
            });
        }

        if (!Schema::hasColumn('contact_messages', 'email')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->string('email')->after('phone');
            });
        }

        if (!Schema::hasColumn('contact_messages', 'preferred_service')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->string('preferred_service')->nullable()->after('email');
            });
        }

        if (!Schema::hasColumn('contact_messages', 'preferred_datetime')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->datetime('preferred_datetime')->nullable()->after('preferred_service');
            });
        }

        if (!Schema::hasColumn('contact_messages', 'message')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->text('message')->after('preferred_datetime');
            });
        }

        if (!Schema::hasColumn('contact_messages', 'status')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->enum('status', ['unread', 'read', 'replied'])->default('unread')->after('message');
            });
        }

        // Create contact_information table only if it doesn't exist
        if (!Schema::hasTable('contact_information')) {
            Schema::create('contact_information', function (Blueprint $table) {
                $table->id();
                $table->string('business_name');
                $table->text('address');
                $table->string('phone');
                $table->string('email');
                $table->string('website')->nullable();
                $table->json('business_hours');
                $table->text('additional_info')->nullable();
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('contact_messages', function (Blueprint $table) {
            $table->dropColumn(['name', 'phone', 'email', 'preferred_service', 'preferred_datetime', 'message', 'status']);
        });

        Schema::dropIfExists('contact_information');
    }
};
