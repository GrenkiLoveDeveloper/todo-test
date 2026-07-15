<?php

declare(strict_types=1);

namespace App\Http\Controllers\Task;

use App\Abstracts\Resources\BasePaginationResourceCollection;
use App\Data\DTO\Task\IndexTaskData;
use App\Http\Controllers\Controller;
use App\Http\Filters\Task\TaskFilter;
use App\Http\Requests\Task\IndexTaskRequest;
use App\Http\Requests\Task\StoreTaskRequest;
use App\Http\Requests\Task\UpdateTaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use App\Models\User;
use App\Repositories\Task\TaskRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Gate;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class TaskController extends Controller {
    /**
     * Constructor.
     *
     * @param \App\Repositories\Task\TaskRepository $repository
     */
    public function __construct(private readonly TaskRepository $repository) {}

    /**
     * Список задач: фильтрация, поиск, сортировка, пагинация.
     * Администратор видит все задачи, пользователь — только свои.
     *
     * @param \App\Http\Requests\Task\IndexTaskRequest $request
     * @return BasePaginationResourceCollection<Task>
     */
    public function index(IndexTaskRequest $request): BasePaginationResourceCollection {
        $taskData = IndexTaskData::createFromArray($request->validated());
        $filter = new TaskFilter($request);

        /** @var User $user */
        $user = $request->user();

        $tasks = $this->repository->getTasks($user, $taskData, $filter);

        return new BasePaginationResourceCollection($tasks, TaskResource::class);
    }

    /**
     * Создание задачи.
     *
     * @param \App\Http\Requests\Task\StoreTaskRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(StoreTaskRequest $request): JsonResponse {
        /** @var User $user */
        $user = $request->user();

        $task = $user->tasks()->create($request->validated());

        return new TaskResource($task)
            ->response()
            ->setStatusCode(HttpResponse::HTTP_CREATED);
    }

    /**
     * Просмотр задачи (владелец или администратор).
     *
     * @param \App\Models\Task $task
     * @return \Illuminate\Http\JsonResponse
     */
    public function show(Task $task): JsonResponse {
        Gate::authorize('view', $task);

        return new TaskResource($task)
            ->response()
            ->setStatusCode(HttpResponse::HTTP_OK);
    }

    /**
     * Редактирование задачи (владелец или администратор).
     *
     * @param \App\Http\Requests\Task\UpdateTaskRequest $request
     * @param \App\Models\Task $task
     * @return \Illuminate\Http\JsonResponse
     */
    public function update(UpdateTaskRequest $request, Task $task): JsonResponse {
        Gate::authorize('update', $task);

        $task->update($request->validated());

        return new TaskResource($task)
            ->response()
            ->setStatusCode(HttpResponse::HTTP_OK);
    }

    /**
     * Удаление задачи (владелец или администратор).
     *
     * @param \App\Models\Task $task
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy(Task $task): JsonResponse {
        Gate::authorize('delete', $task);

        $task->delete();

        return response()->json([], HttpResponse::HTTP_NO_CONTENT);
    }
}
