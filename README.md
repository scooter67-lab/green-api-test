# GREEN-API — тестовая HTML-страница

Тестовое задание: веб-страница для вызова методов [GREEN-API](https://green-api.com/).

## Макет

Двухколоночная страница по wireframe задания:

- **Слева (~40%):** `idInstance`, `ApiTokenInstance`, кнопки методов, поля для `sendMessage` и `sendFileByUrl`
- **Справа (~60%):** поле **«Ответ:»** (только чтение) с JSON-ответом API
- **Внизу справа:** `GREEN API © 2025`

Номер телефона вводится без `@c.us` (например `77771234567`) — в запросе формируется `chatId`.

## Методы

| Кнопка | HTTP | Описание |
|--------|------|----------|
| `getSettings` | GET | Настройки инстанса |
| `getStateInstance` | GET | Статус авторизации |
| `sendMessage` | POST | Отправка текста |
| `sendFileByUrl` | POST | Отправка файла по URL |

## Локальный запуск

Статические файлы можно открыть через любой HTTP-сервер (для корректной работы `fetch` удобнее не открывать `file://` напрямую):

```bash
npx --yes serve .
```

Откройте в браузере адрес, который выведет команда (обычно `http://localhost:3000`).

## Публикация на GitHub Pages

1. Создайте репозиторий на GitHub (например, `green-api-test`).
2. В корне репозитория должны лежать `index.html`, `app.js`, `styles.css`.
3. **Settings → Pages → Build and deployment → Source:** `Deploy from a branch`.
4. **Branch:** `main`, папка `/ (root)`.
5. После деплоя страница будет доступна по адресу:

   `https://<ваш-username>.github.io/green-api-test/`

## Проверка по заданию

1. Создайте инстанс в [личном кабинете](https://console.green-api.com/) (бесплатный аккаунт разработчика).
2. Отсканируйте QR-код и привяжите номер телефона.
3. Откройте опубликованную страницу, введите **idInstance** и **ApiTokenInstance** из кабинета.
4. Укажите номер получателя (например `77771234567`) и текст `Hello World!`.
5. Нажмите **getSettings**, затем **sendMessage** — JSON-ответ появится справа в поле **«Ответ:»**.

## Видео для HR

Короткая запись экрана (1–3 мин): ввод credentials → `getSettings` → `getStateInstance` → `sendMessage` → ответ в textarea и сообщение в WhatsApp.

## Ссылки

- [Документация API](https://green-api.com/en/docs/api/)
- [Личный кабинет](https://console.green-api.com/)
