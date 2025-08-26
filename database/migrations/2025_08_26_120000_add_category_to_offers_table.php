<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up()
    {
        Schema::table('offers', function (Blueprint $table) {
            if (!Schema::hasColumn('offers', 'category')) {
                $table->enum('category', [
                    'haircut', 'beard', 'shave', 'facial', 'massage', 'hair_color', 'kids', 'package', 'waxing', 'threading',
                ])->default('haircut')->after('title');
            }
        });
    }

    public function down()
    {
        Schema::table('offers', function (Blueprint $table) {
            if (Schema::hasColumn('offers', 'category')) {
                $table->dropColumn('category');
            }
        });
    }
};


