<?php

declare(strict_types=1);

namespace App\Data\Enums\User;

enum UserRoleEnum: int {
    case USER = 1;
    case ADMIN = 2;
}
