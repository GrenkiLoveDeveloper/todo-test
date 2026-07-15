<?php

declare(strict_types=1);

use Rector\CodeQuality\Rector\If_\ExplicitBoolCompareRector;
use Rector\CodingStyle\Rector\ClassMethod\MakeInheritedMethodVisibilitySameAsParentRector;
use Rector\Config\RectorConfig;
use Rector\DeadCode\Rector\ClassMethod\RemoveDuplicatedReturnSelfDocblockRector;
use Rector\DeadCode\Rector\ClassMethod\RemoveUselessParamTagRector;
use Rector\DeadCode\Rector\ClassMethod\RemoveUselessReturnTagRector;
use Rector\DeadCode\Rector\Property\RemoveUselessVarTagRector;
use Rector\Php81\Rector\Array_\ArrayToFirstClassCallableRector;
use Rector\Php84\Rector\MethodCall\NewMethodCallWithoutParenthesesRector;
use Rector\Php84\Rector\Param\ExplicitNullableParamTypeRector;
use Rector\Set\ValueObject\LevelSetList;
use Rector\Set\ValueObject\SetList;
use Rector\TypeDeclaration\Rector\ArrowFunction\AddArrowFunctionReturnTypeRector;
use RectorLaravel\Rector\StaticCall\CarbonToDateFacadeRector;
use RectorLaravel\Rector\StaticCall\EloquentMagicMethodToQueryBuilderRector;
use RectorLaravel\Set\LaravelLevelSetList;
use RectorLaravel\Set\LaravelSetList;

return static function (RectorConfig $rectorConfig): void {
    $rectorConfig->paths([
        __DIR__ . '/app',
        __DIR__ . '/config',
        __DIR__ . '/database',
        __DIR__ . '/routes',
    ]);

    $rectorConfig->skip([
        __DIR__ . '/vendor',
        __DIR__ . '/storage',
        __DIR__ . '/tests',
        __DIR__ . '/app/Providers/TelescopeServiceProvider.php',
        __DIR__ . '/config/ide-helper.php',
        __DIR__ . '/config/firewall.php',
        __DIR__ . '/database/migrations/2019_07_15_000000_create_firewall_logs_table.php',
        __DIR__ . '/database/migrations/2019_07_15_000000_create_firewall_ips_table.php',

        ExplicitBoolCompareRector::class,
        ArrayToFirstClassCallableRector::class,
        RemoveUselessVarTagRector::class,
        RemoveUselessParamTagRector::class,
        RemoveUselessReturnTagRector::class,
        AddArrowFunctionReturnTypeRector::class,
        EloquentMagicMethodToQueryBuilderRector::class,
        CarbonToDateFacadeRector::class,
        RemoveDuplicatedReturnSelfDocblockRector::class,
    ]);

    $rectorConfig->sets([
        SetList::PHP_84,
        SetList::CODE_QUALITY,
        SetList::DEAD_CODE,
        SetList::TYPE_DECLARATION,
        LevelSetList::UP_TO_PHP_84,
        LaravelSetList::LARAVEL_CODE_QUALITY,
        LaravelSetList::LARAVEL_COLLECTION,
        LaravelLevelSetList::UP_TO_LARAVEL_130,
        LaravelSetList::LARAVEL_IF_HELPERS,
        LaravelSetList::LARAVEL_ELOQUENT_MAGIC_METHOD_TO_QUERY_BUILDER,
    ]);

    $rectorConfig->rules([
        ExplicitNullableParamTypeRector::class,
        MakeInheritedMethodVisibilitySameAsParentRector::class,
        NewMethodCallWithoutParenthesesRector::class,
    ]);
};
