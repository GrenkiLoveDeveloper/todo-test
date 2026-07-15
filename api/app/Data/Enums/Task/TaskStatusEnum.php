<?php

declare(strict_types=1);

namespace App\Data\Enums\Task;

enum TaskStatusEnum: string {
    case Pending = 'pending';
    case InProgress = 'in_progress';
    case Completed = 'completed';
}
