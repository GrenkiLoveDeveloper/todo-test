<?php

declare(strict_types=1);

namespace App\Abstracts\Resources;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

/**
 * @template TModel of \Illuminate\Database\Eloquent\Model
 */
class BasePaginationResourceCollection extends ResourceCollection {
    /**
     * Постраничная коллекция с явным указанием ресурса элемента.
     *
     * @param \Illuminate\Contracts\Pagination\LengthAwarePaginator<int, TModel> $paginator
     * @param class-string<JsonResource> $collects
     */
    public function __construct(LengthAwarePaginator $paginator, string $collects) {
        $this->collects = $collects;

        parent::__construct($paginator);
    }
}
