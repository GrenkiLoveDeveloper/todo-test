<?php

declare(strict_types=1);

namespace App\Concerns;

use App\Abstracts\Filters\QueryFilter;
use Illuminate\Contracts\Database\Query\Builder;

trait Filterable {
    /**
     * Apply all relevant filters.
     *
     * @param \Illuminate\Contracts\Database\Query\Builder $query
     * @param \App\Abstracts\Filters\QueryFilter $filter
     * @return \Illuminate\Contracts\Database\Query\Builder
     */
    protected function scopeFilter(Builder $query, QueryFilter $filter): Builder {
        return $filter->apply($query);
    }
}
