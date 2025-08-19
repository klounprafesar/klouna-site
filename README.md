# KLouna — Next.js (SSG) + Sanity Starter

Полный каркас для сайта-визитки на Next.js + Sanity.

## 1) Установка
```bash
npm i
cp .env.example .env.local
# Заполни SANITY_* переменные (Project ID, Dataset, API Version, Secret)
```

## 2) Запуск
```bash
npm run dev
```

## 3) Sanity Studio
Если нет проекта Sanity:
```bash
npx sanity init --env --project <your_project_id> --dataset production
```
Студия доступна на `/studio` (встроенная).

## 4) Деплой на Vercel
1. Залей в GitHub (ветка main).
2. В Vercel → Add New → Project → импортируй репозиторий.
3. В Settings → Environment Variables добавь переменные из `.env.local`.
4. Deploy.

### Вебхук пересборки
Sanity → Project → API → Webhooks:
- URL: `https://<your-domain>/api/revalidate?secret=<SANITY_PREVIEW_SECRET>`
- Method: POST

## 5) Контент в Studio
Создай документы:
- **Settings** (title, description, socials[])
- **Navigation** (items: '/', '/about', '/gallery', '/video', '/contacts')
- **Home** (hero + sections[])
- **About** (portrait, body)
- **GalleryItem** (несколько изображений)
- **VideoItem** (YouTube/Vimeo или файл)
