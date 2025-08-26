<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('salons', function (Blueprint $table) {
            if (Schema::hasColumn('salons', 'background_image')) {
                $table->longText('background_image')->nullable()->change();
            }
        });
    }

    public function down(): void
    {
        Schema::table('salons', function (Blueprint $table) {
            if (Schema::hasColumn('salons', 'background_image')) {
                $table->text('background_image')->nullable()->change();
            }
        });
    }
};


