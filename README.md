# To-Do List

Мини-приложение «Список задач»: авторизация, CRUD задач, фильтрация/поиск/сортировка/пагинация, роли user/admin.

## Стек

- **Backend** (`api/`): Laravel 13, PHP 8.4, Eloquent, migrations/factories/seeders, Form Request-валидация, PostgreSQL, Redis (cache/queue/session), OpenAPI-документация ([dedoc/scramble](https://github.com/dedoc/scramble)).
- **Frontend** (`client/`): Vue 3 (Composition API) + TypeScript, Vite, Pinia, vue-router, Quasar, axios.
- **Инфраструктура** (`.docker/`): docker-compose (postgres, redis, php-fpm, nginx, client, cron scheduler).

## Требования

- git
- Docker + Docker Compose v2
- make

## Установка и запуск

### 1. Клонирование репозитория

```sh
git clone <repository-url> todo-list
cd todo-list
```

### 2. Переменные окружения

```sh
cp api/.env.example api/.env
cp client/.env.example client/.env
```

Docker-стек читает все переменные из `api/.env` — отдельного env-файла у compose нет. Значения по умолчанию готовы к запуску, менять ничего не нужно.

### 3. Запуск Docker

если не собирается возможно... стоит выключить впн или например скачать какие-то образы напрямую через docker pull
на macOs возможно потребуются правки
все зависит от ошибки пишите крч в Телегу @GrenkiLove

```sh
cd .docker
make build
make up
make down  # остановить
make help  # другие команды
```

или полный путь без make

```sh
cd .docker
docker compose --env-file ../api/.env -f ./docker-compose.yml build
docker compose --env-file ../api/.env -f ./docker-compose.yml up -d
docker compose --env-file ../api/.env -f ./docker-compose.yml down --remove-orphans
```

При старте php-контейнер автоматически выполняет `composer install` и `php artisan migrate` — запускать миграции вручную не нужно.

### 4. Ключ приложения и сиды

После старта зайти в контейнер или (из любой директории):

```sh
docker exec -u sammy php-todo-list php artisan key:generate
docker exec -u sammy php-todo-list php artisan db:seed
```

- `key:generate` выполняется после старта, потому что `vendor/` устанавливается внутри контейнера;
- `db:seed` создаёт тестовых пользователей и по 12 задач каждому (сиды на старте не выполняются).

### 5. Адреса

| Сервис               | URL                            |
| -------------------- | ------------------------------ |
| Клиент               | http://localhost:3100          |
| API                  | http://localhost:8000          |
| OpenAPI-документация | http://localhost:8000/docs/api |

Порты настраиваются через `NGINX_PORT` и `CLIENT_PORT` в `api/.env`.

## Тестовые пользователи

| Email               | Пароль     | Роль                            |
| ------------------- | ---------- | ------------------------------- |
| `admin@example.com` | `password` | admin — видит все задачи        |
| `test@example.com`  | `password` | user — видит только свои задачи |

## Авторизация

**Laravel Sanctum, SPA cookie-сессия** (не Bearer-токены):

1. Клиент запрашивает `GET /sanctum/csrf-cookie`;
2. `POST /api/auth/login` — устанавливается сессионная кука (сессии в Redis);
3. Дальнейшие запросы аутентифицируются кукой + XSRF-заголовком (axios настроен с `withCredentials` и `withXSRFToken`).

Домены клиента перечислены в `SANCTUM_STATEFUL_DOMAINS` и `ACCESS_DOMAINS` (CORS) в `api/.env`. При 401/419 клиент сбрасывает состояние авторизации и редиректит на страницу входа.

## API

Полная документация — [OpenAPI (Scramble)](http://localhost:8000/docs/api). Кратко:

| Метод     | Endpoint           | Назначение                           | Доступ      |
| --------- | ------------------ | ------------------------------------ | ----------- |
| POST      | `/api/auth/login`  | Авторизация, установка cookie-сессии | public      |
| POST      | `/api/auth/logout` | Завершение сессии                    | auth        |
| GET       | `/api/user`        | Текущий пользователь                 | auth        |
| GET       | `/api/tasks`       | Список задач                         | auth        |
| POST      | `/api/tasks`       | Создание задачи                      | auth        |
| GET       | `/api/tasks/{id}`  | Одна задача                          | owner/admin |
| PUT/PATCH | `/api/tasks/{id}`  | Редактирование задачи                | owner/admin |
| DELETE    | `/api/tasks/{id}`  | Удаление задачи                      | owner/admin |

Query-параметры `GET /api/tasks`:

- `status` — фильтр по статусу: `pending` | `in_progress` | `completed`;
- `search` — поиск по заголовку и описанию;
- `sortBy` — `due_date` | `status` | `created_at` (по умолчанию `created_at`);
- `sortDirection` — `asc` | `desc` (по умолчанию `desc`);
- `page`, `perPage` — пагинация (по умолчанию 10 на страницу, максимум 50).

Ошибки возвращаются в JSON: 401 — не авторизован, 403 — нет доступа, 404 — сущность не найдена, 422 — ошибки валидации, 500 — непредвиденная ошибка.

## Роли

- **user** — видит и управляет только своими задачами;
- **admin** — видит все задачи с указанием владельца, может редактировать и удалять любую.
