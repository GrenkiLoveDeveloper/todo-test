<?php

declare(strict_types=1);

namespace App\Abstracts\Filters;

use Illuminate\Contracts\Database\Query\Builder;
use Illuminate\Http\Request;

abstract class QueryFilter {
    /**
     * The builder instance.
     *
     * @var Builder
     */
    protected Builder $builder;

    /**
     * Initialize a new filter instance.
     *
     * @param \Illuminate\Http\Request $request
     */
    public function __construct(
        /**
         * The request instance.
         */
        public Request $request
    ) {}

    /**
     * Apply the filters on the builder.
     *
     * @param \Illuminate\Contracts\Database\Query\Builder $builder
     * @return \Illuminate\Contracts\Database\Query\Builder
     */
    public function apply(Builder $builder): Builder {
        $this->builder = $builder;

        /** @phpstan-ignore-next-line */
        foreach ($this->request->all() as $name => $value) {

            if (method_exists($this, $name)) {
                /**
                 * @var callable $callback
                 */
                $callback = [$this, $name];
                call_user_func_array($callback, array_filter([$value], fn ($value) => $value !== null));
            }
        }

        return $this->builder;
    }
}
