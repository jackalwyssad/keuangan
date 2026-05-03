<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Panggil seeder kategori
        $this->call(CategorySeeder::class);

        // Buat user dummy
        User::firstOrCreate(
            ['email' => 'admin@spendly.com'],
            [
                'name' => 'Admin Spendly',
                'password' => Hash::make('password'), // password: password
                'currency' => 'IDR',
                'email_verified_at' => now(),
            ]
        );
    }
}
