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
        // Drop old columns only if they exist
        if (Schema::hasColumn('contact_messages', 'service_type')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->dropColumn('service_type');
            });
        }
        if (Schema::hasColumn('contact_messages', 'appointment_date')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->dropColumn('appointment_date');
            });
        }
        if (Schema::hasColumn('contact_messages', 'appointment_time')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->dropColumn('appointment_time');
            });
        }
        if (Schema::hasColumn('contact_messages', 'special_requests')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->dropColumn('special_requests');
            });
        }

        // Add the new columns if missing
        if (!Schema::hasColumn('contact_messages', 'urgency')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->enum('urgency', ['low', 'medium', 'high'])->default('medium')->after('subject');
            });
        }
        if (!Schema::hasColumn('contact_messages', 'appointment_type')) {
            Schema::table('contact_messages', function (Blueprint $table) {
                $table->enum('appointment_type', ['walk_in', 'scheduled', 'consultation', 'other'])->default('other')->after('urgency');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('contact_messages', function (Blueprint $table) {
            // Drop the new columns
            $table->dropColumn(['urgency', 'appointment_type']);
            
            // Add back the old columns
            $table->string('service_type')->nullable()->after('email');
            $table->date('appointment_date')->nullable()->after('service_type');
            $table->time('appointment_time')->nullable()->after('appointment_date');
            $table->text('special_requests')->nullable()->after('appointment_time');
        });
    }
};
