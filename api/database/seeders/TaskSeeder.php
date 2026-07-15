<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TaskSeeder extends Seeder {
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void {
        User::query()->whereDoesntHave('tasks')->each(function (User $user): void {
            Task::factory()->count(4)->pending()->for($user)->create();
            Task::factory()->count(4)->inProgress()->for($user)->create();
            Task::factory()->count(4)->completed()->for($user)->create();
        });
    }
}
