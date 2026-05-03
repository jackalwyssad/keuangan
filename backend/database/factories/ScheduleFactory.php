<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class ScheduleFactory extends Factory
{
    public function definition(): array
    {
        $type = $this->faker->randomElement(['pemasukan', 'pengeluaran']);
        $category = Category::where('type', $type)->inRandomOrder()->first();

        return [
            'user_id'     => User::factory(),
            'category_id' => $category?->id,
            'title'       => 'Jadwal ' . $this->faker->word(),
            'type'        => $type,
            'amount'      => $this->faker->numberBetween(50000, 2000000),
            'date'        => $this->faker->dateTimeBetween('now', '+2 months')->format('Y-m-d'),
            'time'        => $this->faker->optional()->time('H:i'),
            'repeat'      => $this->faker->randomElement(['none', 'daily', 'weekly', 'monthly']),
            'status'      => $this->faker->randomElement(['Mendatang', 'Selesai', 'Dibatalkan']),
            'notes'       => $this->faker->optional()->sentence(),
        ];
    }
}
