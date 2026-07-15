<?php

declare(strict_types=1);

namespace App\Http\Filters\Task;

use App\Abstracts\Filters\QueryFilter;
use Illuminate\Contracts\Database\Query\Builder;

final class TaskFilter extends QueryFilter {
    /**
     * Поиск по заголовку и описанию.
     */
    public function search(?string $searchTerm): void {
        if (in_array($searchTerm, [null, '', '0'], true)) {
            return;
        }

        $words = array_filter(explode(' ', trim($searchTerm)));

        if (empty($words)) {
            return;
        }

        $this->builder->where(function (Builder $query) use ($words): void {
            foreach ($words as $word) {
                $query->where(function (Builder $q) use ($word): void {
                    $q->whereLike('title', "%{$word}%")
                        ->orWhereLike('description', "%{$word}%");
                });
            }
        });
    }

    /**
     * Фильтр по статусу задачи.
     */
    public function status(?string $value): void {
        if ($value === null) {
            return;
        }

        $this->builder->where('status', $value);
    }

    /**
     * Сортировка, направление — из `sortDirection` (asc|desc, по умолчанию desc).
     */
    public function sortBy(string $field): void {
        $direction = $this->request->input('sortDirection', 'desc');

        $this->builder->orderBy($field, $direction === 'asc' ? 'asc' : 'desc');
    }
}
