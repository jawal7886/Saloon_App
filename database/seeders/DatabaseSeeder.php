<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        // Seed fixed enum categories
        $categories = [
            'haircut', 'beard', 'shave', 'facial', 'massage', 'hair_color', 'kids', 'package', 'waxing', 'threading',
        ];
        foreach ($categories as $name) {
            DB::table('categories')->updateOrInsert(['name' => $name], [
                'is_active' => true,
                'updated_at' => now(),
                'created_at' => now(),
            ]);
        }

        // Call other seeders
        $this->call([
            AdminUserSeeder::class,
            ServiceSeeder::class,
        ]);
    }
}
