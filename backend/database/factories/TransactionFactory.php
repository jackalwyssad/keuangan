<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class TransactionFactory extends Factory
{
    public function definition(): array
    {
        $type = $this->faker->randomElement(['pemasukan', 'pengeluaran']);
        $category = Category::where('type', $type)->inRandomOrder()->first();

        return [
            'user_id'     => User::factory(),
            'category_id' => $category?->id,
            'type'        => $type,
            'amount'      => $this->faker->numberBetween(10000, 5000000),
            'date'        => $this->faker->dateTimeBetween('-3 months', 'now')->format('Y-m-d'),
            'description' => $this->faker->sentence(3),
            'notes'       => $this->faker->optional()->paragraph(),
        ];
    }
}
