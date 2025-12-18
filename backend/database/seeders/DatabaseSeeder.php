<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::firstOrCreate(
            ['email' => 'a@a.com'],
            [
                'name' => 'Test User',
                'password' => 'password',
                'email_verified_at' => now(),
                'role' => 'admin',
            ]
        );
        User::firstOrCreate(
            ['email' => 'u@a.com'],
            [
                'name' => 'Normal User',
                'password' => 'password',
                'email_verified_at' => now(),
                'role' => 'client',
            ]
        );
    }
}
