<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class BasePaginationResourceCollection extends ResourceCollection {
    /**
     * Class BasePaginationResourceCollection.
     *
     * @param mixed $resource The data resource for the collection
     * @param string|null $collects Specifies the resource class to collect (optional)
     */
    public function __construct(mixed $resource, ?string $collects = null) {
        $this->collects = $collects ?: '';
        parent::__construct($resource);
    }

    /**
     * Transform the resource collection into an array.
     *
     * @param Request $request
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array {
        /** @var array<string, mixed> */
        return parent::toArray($request);
    }

    /**
     * Настройка информации о постраничной навигации для ресурса.
     *
     * @param Request $request
     * @param array<string, mixed> $paginated
     * @param array{meta: array{current_page: int, per_page: int, total: int}} $default
     * @return array<string, mixed>
     */
    public function paginationInformation(Request $request, array $paginated, array $default): array {
        return [
            'meta' => [
                'current_page' => $default['meta']['current_page'] ?? 1,
                'per_page' => $default['meta']['per_page'] ?? 15,
                'total' => $default['meta']['total'] ?? 0,
            ],
        ];
    }
}
