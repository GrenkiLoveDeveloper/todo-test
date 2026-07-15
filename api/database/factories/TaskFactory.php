<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Data\Enums\Task\TaskStatusEnum;
use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Task>
 */
class TaskFactory extends Factory {
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array {
        return [
            'user_id' => User::factory(),
            'title' => fake()->sentence(4),
            'description' => fake()->optional()->paragraph(),
            'due_date' => fake()->optional(0.8)->dateTimeBetween('-1 week', '+1 month'),
            'status' => fake()->randomElement(TaskStatusEnum::cases()),
        ];
    }

    /**
     * Задача в статусе «Ожидает».
     */
    public function pending(): static {
        return $this->state(fn (array $attributes): array => [
            'status' => TaskStatusEnum::Pending,
        ]);
    }

    /**
     * Задача в статусе «В работе».
     */
    public function inProgress(): static {
        return $this->state(fn (array $attributes): array => [
            'status' => TaskStatusEnum::InProgress,
        ]);
    }

    /**
     * Задача в статусе «Завершена».
     */
    public function completed(): static {
        return $this->state(fn (array $attributes): array => [
            'status' => TaskStatusEnum::Completed,
        ]);
    }
}
