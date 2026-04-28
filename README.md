**# Uptime Checker (Fullstack Vue 3 + Node.js + MySQL)**
Простое приложение для мониторинга доступности сайтов.

Проект демонстрирует работу асинхронности в Node.js, реактивность Vue 3 и контейнеризацию через Docker.



**## Стек технологий**

* \*\*Frontend:\*\* Vue 3 (Composition API), Vite
* \*\*Backend:\*\* Node.js, Express, Axios
* \*\*Database:\*\* MySQL 8
* \*\*Infrastructure:\*\* Docker, Docker Compose



**## Как запустить проект**



**### 1. Подготовка**

Убедитесь, что у вас установлены \*\*Docker\*\* и \*\*Docker Compose\*\*.



**### 2. Настройка переменных окружения**

В корне проекта создайте файл `.env` и добавьте туда настройки для базы данных (или используйте значения по умолчанию в docker-compose):

**```env**

**DB\_HOST=db**

**DB\_USER=user**

**DB\_PASSWORD=password**

**DB\_NAME=uptime\_db**



**### 3. Запуск**

Выполните команду в терминале:

docker-compose up -d --build



После запуска приложения будут доступны по адресам:

* **Frontend: http://localhost:5173**
* **Backend API: http://localhost:3000**



**Функционал**

* Добавление сайтов в список мониторинга.
* Автоматическая фоновая проверка статуса (Online/Offline) каждые 2 секунды.
* Сохранение данных в БД.
* Компонентная архитектура на Vue 3.

