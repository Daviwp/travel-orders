<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class TravelOrderFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'requester_name' => fake()->name(),
            'destination' => fake()->city(),
            'departure_date' => fake()->dateTimeBetween('+1 week', '+2 weeks'),
            'return_date' => fake()->dateTimeBetween('+3 weeks', '+4 weeks'),
            'status' => 'solicitado',
        ];
    }
}
