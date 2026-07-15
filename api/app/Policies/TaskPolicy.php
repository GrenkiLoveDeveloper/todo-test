<?php

declare(strict_types=1);

namespace App\Policies;

use App\Models\Task;
use App\Models\User;

class TaskPolicy {
    /**
     * Просмотр задачи: владелец или администратор.
     */
    public function view(User $user, Task $task): bool {
        return $this->ownerOrAdmin($user, $task);
    }

    /**
     * Создать задачу может любой авторизованный пользователь.
     */
    public function create(User $user): bool {
        return true;
    }

    /**
     * Редактирование задачи: владелец или администратор.
     */
    public function update(User $user, Task $task): bool {
        return $this->ownerOrAdmin($user, $task);
    }

    /**
     * Удаление задачи: владелец или администратор.
     */
    public function delete(User $user, Task $task): bool {
        return $this->ownerOrAdmin($user, $task);
    }

    /**
     * Является ли пользователь владельцем задачи или администратором.
     */
    private function ownerOrAdmin(User $user, Task $task): bool {
        return $user->id === $task->user_id || $user->isAdmin();
    }
}
