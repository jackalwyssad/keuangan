<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class SavingTargetFactory extends Factory
{
    public function definition(): array
    {
        $target = $this->faker->numberBetween(1000000, 20000000);
        $saved = $this->faker->numberBetween(0, $target);

        return [
            'user_id'       => User::factory(),
            'name'          => 'Beli ' . $this->faker->word(),
            'target_amount' => $target,
            'saved_amount'  => $saved,
            'deadline'      => $this->faker->dateTimeBetween('+1 month', '+1 year')->format('Y-m-d'),
            'icon'          => $this->faker->randomElement(['HiOutlineComputerDesktop', 'HiOutlineHome', 'HiOutlinePaperAirplane']),
            'color'         => $this->faker->hexColor(),
            'status'        => $saved >= $target ? 'tercapai' : 'aktif',
            'notes'         => $this->faker->optional()->sentence(),
        ];
    }
}
