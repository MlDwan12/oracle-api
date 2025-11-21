# Oracle API

## Project setup

```bash
npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Структура проекта

```bash
src/modules/user
│
├── application // Слой use-cases
│ ├── dto
│ │ ├── create-user.dto.ts
│ │ └── update-user.dto.ts
│ ├── ports
│ │ └── user.repository.ts
│ └── services
│ └── user.service.ts
│
├── domain // Бизнес-логика
│ └── user.entity.ts
│
├── infrastructure // База данных + провайдеры
│ ├── entities
│ │ └── user.typeorm.ts
│ ├── repositories
│ │ ├── user.typeorm.repository.ts <- domain repo (полная сущность)
│ │ └── user.queries.repository.ts <- query repo (частичные выборки)
│ └── user.module.ts
│
└── presentation // Контроллеры/валидаторы
└── user.controller.ts
```

## Cоздание директории "user" заменить на нужное

```bash
BASE="src/modules/user"

# Directories
mkdir -p $BASE/application/dto
mkdir -p $BASE/application/ports
mkdir -p $BASE/application/services
mkdir -p $BASE/domain
mkdir -p $BASE/infrastructure/entities
mkdir -p $BASE/infrastructure/repositories
mkdir -p $BASE/presentation

# Files
touch $BASE/application/dto/create-user.dto.ts
touch $BASE/application/dto/update-user.dto.ts
touch $BASE/application/ports/user.repository.ts
touch $BASE/application/services/user.service.ts
touch $BASE/domain/user.entity.ts
touch $BASE/infrastructure/entities/user.typeorm.ts
touch $BASE/infrastructure/repositories/user.typeorm.repository.ts
touch $BASE/infrastructure/repositories/user.queries.repository.ts
touch $BASE/infrastructure/user.module.ts
touch $BASE/presentation/user.controller.ts
echo "User module structure created."
```
