<?php

declare(strict_types=1);

namespace App\Data\DTO\Task;

use App\Abstracts\DTO\BaseDTO;

final readonly class IndexTaskData extends BaseDTO {
    /**
     * Constructor.
     */
    public function __construct(
        public ?int $page = null,
        public ?int $perPage = null,
        public ?string $sortBy = null,
    ) {}
}
