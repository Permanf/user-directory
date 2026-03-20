# Каталог пользователей (DummyJSON)

SPA на **React**, **TypeScript** и **Tailwind CSS**: список пользователей с [DummyJSON Users API](https://dummyjson.com/docs/users), поиск по имени (debounce), серверная пагинация (`limit` / `skip`).

## Запуск

```bash
npm install
npm run dev
```

Откройте в браузере адрес, который выведет Vite (обычно `http://localhost:5173`).

## Сборка

```bash
npm run build
npm run preview
```

## Возможности

- Карточки: имя, email, аватар (с запасным вариантом по инициалам), username, должность и город при наличии
- Поиск: `GET /users/search?q=…` с тем же `limit`/`skip`, что и у полного списка
- Пагинация по полям `total`, `skip`, `limit` из ответа API
