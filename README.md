
# MeetingFlow - By sh0cker

![Version](https://img.shields.io/badge/version-1.0.0-8B5CF6)
![NestJS](https://img.shields.io/badge/NestJS-E0234E)
![React](https://img.shields.io/badge/React-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![Docker](https://img.shields.io/badge/Docker-2496ED)


**Live Demo:** https://meeting-flow.onrender.com

> Приложение размещено на бесплатном тарифе Render.
> При первом открытии после периода неактивности запуск может занять около минуты.

## О проекте

MeetingFlow - небольшое веб-приложение для анализа встреч с помощью AI.

Вместо того чтобы вручную перечитывать расшифровку встречи и выписывать договорённости, достаточно вставить текст и запустить анализ.

Приложение сформирует краткое резюме, выделит задачи, ответственных и сроки, если они были указаны в тексте.

## Возможности

- Формирование краткого резюме встречи.
- Извлечение задач, ответственных и дедлайнов.
- Статистика и копирование результатов анализа.
- Демонстрационный пример для быстрого знакомства с приложением.
- Валидация ввода и обработка ошибок с возможностью повторного запроса.
- Адаптивный интерфейс в тёмной цветовой палитре.

## Стек

| Backend | Frontend | Infrastructure |
|---|---|---|
| NestJS | React | Docker |
| TypeScript | TypeScript | Docker Compose |
| OpenAI SDK | Vite | Node.js 24 |
| Groq API | Tailwind CSS | |
| Zod | Lucide React | |

В качестве языковой модели используется GPT-OSS-120B от OpenAI через Groq API.

## Быстрый запуск

Для запуска понадобятся Docker, Docker Compose и API-ключ [Groq](https://console.groq.com/keys).

Скопируйте `backend/.env.example` в `backend/.env` и укажите API-ключ в переменной `LLM_API_KEY`.

Остальные параметры уже настроены.

Из корневой директории проекта выполните:

```bash
docker compose up -d --build
```

Приложение доступно по адресу: http://localhost:3100

Проверка состояния:

```bash
docker compose ps
```

Остановка:

```bash
docker compose down
```

## Локальная разработка

Требуется Node.js 24.

Backend:

```bash
cd backend
npm ci
npm run start:dev
```

Frontend (в отдельном терминале):

```bash
cd frontend
npm ci
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:3100

В development-режиме запросы к backend проксируются через Vite.

## Переменные окружения

| Переменная | Значение |
|---|---|
| `PORT` | `3100` |
| `LLM_API_KEY` | API-ключ Groq |
| `LLM_BASE_URL` | `https://api.groq.com/openai/v1` |
| `LLM_MODEL` | `openai/gpt-oss-120b` |
| `LLM_TIMEOUT_MS` | `30000` |
| `LLM_SYSTEM_PROMPT` | Необязательное переопределение промпта |

## API

### POST /api/meetings/analyze

Пример запроса:

```json
{
  "transcript": "Аня подготовит макет к среде. Борис проверит форму."
}
```

Пример ответа:

```json
{
  "summary": "Запланированы подготовка макета и проверка формы.",
  "tasks": [
    {
      "description": "Подготовить макет",
      "assignee": "Аня",
      "deadline": "к среде"
    },
    {
      "description": "Проверить форму",
      "assignee": "Борис",
      "deadline": null
    }
  ]
}
```

Если ответственный или дедлайн не указан, возвращается `null`. Если задач нет - пустой массив.

### GET /api/health

Проверка доступности приложения.

## Архитектура и технические решения

При разработке я старался сохранить архитектуру простой, не усложняя проект без необходимости.

- Логика анализа встреч и взаимодействия с LLM вынесена в отдельные модули.
- Провайдер и модель настраиваются через переменные окружения.
- Для получения структурированного ответа используется JSON Schema с дополнительной валидацией через Zod.
- Системный промпт содержит правила и примеры извлечения задач без выдумывания отсутствующих данных.
- API-ключ хранится исключительно на сервере.
- Предусмотрены rate limiting, таймауты и ограничение длины входного текста.
- База данных не используется, поскольку хранение истории встреч не требуется.
- В production NestJS раздаёт собранный frontend и REST API через один порт.
- Для сборки используется multi-stage Dockerfile.

**MeetingFlow v1.0.0 - By sh0cker**

Developed by sh0cker © 2026
