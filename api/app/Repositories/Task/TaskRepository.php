<?php

declare(strict_types=1);

namespace App\Repositories\Task;

use App\Data\DTO\Task\IndexTaskData;
use App\Http\Filters\Task\TaskFilter;
use App\Models\Task;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;

class TaskRepository {
    private const int DEFAULT_PER_PAGE = 10;

    private const array FIELDS = [
        'id', 'user_id', 'title', 'description',
        'due_date', 'status', 'created_at', 'updated_at',
    ];

    /**
     * Постраничный список задач: администратор видит все (с владельцем), пользователь — только свои.
     * Вторичная сортировка по `id` — для стабильной пагинации при равных значениях сортируемой колонки.
     *
     * @param \App\Models\User $user
     * @param \App\Data\DTO\Task\IndexTaskData $dto
     * @param \App\Http\Filters\Task\TaskFilter $filter
     * @return \Illuminate\Contracts\Pagination\LengthAwarePaginator<int, \App\Models\Task>
     */
    public function getTasks(User $user, IndexTaskData $dto, TaskFilter $filter): LengthAwarePaginator {
        return Task::query()
            ->filter($filter)
            ->when(
                $user->isAdmin(),
                fn (Builder $query) => $query->with('user:id,name'),
                fn (Builder $query) => $query->where('user_id', $user->id),
            )
            ->unless($dto->sortBy, fn (Builder $query) => $query->orderByDesc('created_at'))
            ->orderBy('id')
            ->paginate(
                $dto->perPage ?? self::DEFAULT_PER_PAGE,
                self::FIELDS,
                'page',
                $dto->page
            );
    }
}
