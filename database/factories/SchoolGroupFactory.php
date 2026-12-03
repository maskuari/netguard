<?php

namespace Database\Factories;

use App\Models\SchoolGroup;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SchoolGroup>
 */
class SchoolGroupFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->company(),
            'token' => fake()->unique()->bothify('SEKOLAH-####-????'),
        ];
    }
}
