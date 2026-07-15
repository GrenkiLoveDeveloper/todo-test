ENV_FILE ?= ../api/.env
COMPOSE_FILE ?= ./docker-compose.yml
DC = docker compose --env-file $(ENV_FILE) -f $(COMPOSE_FILE)

.PHONY: help clear-build up-build build up logup down restart ps logs rebuild clean images

help:
	@echo ""
	@echo "  clear-build  (build --no-cache)"
	@echo "  up-build (up -d --build)"
	@echo "  build (build)"
	@echo "  up (up -d)"
	@echo "  logup (up)"
	@echo "  down (down --remove-orphans)"
	@echo "  restart (restart)"
	@echo "  ps"
	@echo "  logs"
	@echo "  rebuild"
	@echo "  clean"
	@echo "  images"
	@echo ""

php:
	$(DC) build php

clear-build:
	$(DC) build --no-cache

up-build:
	$(DC) up -d --build

build:
	$(DC) build

up:
	$(DC) up -d

logup:
	$(DC) up

down:
	$(DC) down --remove-orphans

restart:
	$(DC) restart

ps:
	$(DC) ps

logs:
	$(DC) Logs

rebuild:
	@echo "Down (with volumes), build (no-cache), up"
	$(DC) down -v --remove-orphans
	$(DC) build --no-cache
	$(DC) up -d

clean:
	@echo "Чистим-чистим"
	docker builder prune -f
	docker image prune -af

images:
	$(DC) images