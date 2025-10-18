# 🛍️ Shop Monorepo

Монорепозиторий включающий Frontend (React + TypeScript) и Backend (Express + TypeScript) с общими типами и утилитами.

## 🚀 Быстрый старт

```bash
npm run setup
npm run dev
```

## 📋 Структура проекта

```
shop-monorepo/
├── shop-frontend/     # React приложение (Frontend)
├── shop-backend/      # Express API (Backend)
├── shared/           # Общие типы и утилиты
└── scripts/          # Скрипты для настройки
```

### Предварительные требования

- **Node.js** версии 18.0.0 или выше
- **npm** версии 9.0.0 или выше

### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd shop-monorepo
```

### 2. Автоматическая настройка

Запустите скрипт автоматической настройки:

```bash
npm run setup
```

Этот скрипт:

- Проверит версии Node.js и npm
- Установит все зависимости
- Проверит конфигурацию TypeScript
- Соберет backend для проверки

### 3. Ручная настройка (альтернатива)

Если автоматическая настройка не работает:

```bash
# Установка всех зависимостей
npm run install:all

# Сборка backend
npm run build:backend

# Сборка frontend
npm run build:frontend
```

## 🏃‍♂️ Запуск приложения

### Режим разработки

Запуск frontend и backend одновременно:

```bash
npm run dev
```

Или запуск по отдельности:

```bash
# Только frontend
npm run dev:frontend

# Только backend
npm run dev:backend
```

После запуска:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

### Продакшен

```bash
# Сборка всех компонентов
npm run build

# Запуск backend (frontend нужно развернуть отдельно)
npm run start
```

## 📦 Доступные команды

### Основные команды

| Команда         | Описание                         |
| --------------- | -------------------------------- |
| `npm run setup` | Автоматическая настройка проекта |
| `npm run dev`   | Запуск в режиме разработки       |
| `npm run build` | Сборка для продакшена            |
| `npm run start` | Запуск backend в продакшене      |

### Команды для разработки

| Команда                  | Описание               |
| ------------------------ | ---------------------- |
| `npm run dev:frontend`   | Запуск только frontend |
| `npm run dev:backend`    | Запуск только backend  |
| `npm run build:frontend` | Сборка только frontend |
| `npm run build:backend`  | Сборка только backend  |

### Команды для качества кода

| Команда                | Описание                                  |
| ---------------------- | ----------------------------------------- |
| `npm run lint`         | Проверка кода линтером                    |
| `npm run lint:fix`     | Автоматическое исправление ошибок линтера |
| `npm run format`       | Форматирование кода с помощью Prettier    |
| `npm run format:check` | Проверка форматирования кода              |
| `npm run type-check`   | Проверка типов TypeScript                 |

### Утилиты

| Команда                 | Описание                               |
| ----------------------- | -------------------------------------- |
| `npm run clean`         | Очистка всех node_modules и dist папок |
| `npm run clean:install` | Очистка и переустановка зависимостей   |

## 🛠️ Технологический стек

### Frontend (shop-frontend)

- **React 19** - UI библиотека
- **TypeScript** - типизация
- **Vite** - сборщик и dev-сервер
- **Redux Toolkit** - управление состоянием
- **ESLint** - линтинг кода

### Backend (shop-backend)

- **Express.js** - веб-фреймворк
- **TypeScript** - типизация
- **CORS** - настройка CORS
- **Helmet** - безопасность
- **Morgan** - логирование запросов
- **Express Rate Limit** - ограничение запросов

### Shared (shared)

- **TypeScript** - общие типы
- **Утилиты валидации** - общие функции

## 🔧 Конфигурация

### Переменные окружения

Создайте файл `.env` в папке `shop-backend` на основе `env.example`:

```bash
cp shop-backend/env.example shop-backend/.env
```

Основные настройки:

- `PORT` - порт для backend (по умолчанию 3001)
- `FRONTEND_URL` - URL frontend для CORS (по умолчанию http://localhost:5173)
- `NODE_ENV` - окружение (development/production)

### API Endpoints

Backend предоставляет следующие API endpoints:

- `GET /api/products` - получение списка товаров
- `POST /api/products` - создание товара
- `PUT /api/products/:id` - обновление товара
- `DELETE /api/products/:id` - удаление товара
- `GET /api/categories` - получение категорий

## 🐛 Решение проблем

### Проблемы с зависимостями

```bash
# Очистка и переустановка
npm run clean:install
```

### Проблемы с TypeScript

```bash
# Проверка типов
npm run type-check
```

### Проблемы с портами

Если порты 3001 или 5173 заняты:

1. Измените `PORT` в `shop-backend/.env`
2. Измените `FRONTEND_URL` соответственно
3. Перезапустите приложение

### Проблемы с CORS

Убедитесь, что `FRONTEND_URL` в `.env` файле соответствует URL frontend приложения.

## 📁 Структура компонентов

### Frontend компоненты

- `ProductCard` - карточка товара
- `ProductForm` - форма создания/редактирования товара
- `ProductsList` - список товаров
- `Modal` - модальное окно
- `ProductModal` - модальное окно для товара

### Backend структура

- `controllers/` - контроллеры API
- `models/` - модели данных
- `routes/` - маршруты API
- `utils/` - утилиты (база данных, логирование)
- `types/` - типы TypeScript