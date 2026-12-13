# SUON — Premium Functional Artesian Water

Статический многостраничный сайт премиального бренда функциональной артезианской воды **SUON** (`index.html`, `catalog.html`, `about.html`), готовый к публикации на любом статическом хостинге без бэкенда и сборщиков.

Static multi-page website for **SUON**, a premium functional artesian water brand (`index.html`, `catalog.html`, `about.html`), ready for zero-build static hosting.

---

## Возможности / Features

- **3 страницы / 3 Pages**:
  - `index.html` — главная страница: видео-герой с постером, история происхождения, преимущества, анимированные счётчики, витрина линеек, научная сертификация, экологичность, отзывы, финальный CTA.
  - `catalog.html` — интерактивный каталог: динамический рендеринг из `assets/js/data.js`, живой поиск, сортировка (`#sortSelect`), модалка карточки товара (`#productModal`) с выбором количества, закрытый клуб (`#clubModal`, поддержка `#club` в URL и `?product=...`).
  - `about.html` — страница о бренде: философия, история источника и экологическая программа.
- **Корзина и оформление заказа / Persistent Cart & Checkout**:
  - `localStorage` (`suon_cart`), выпадающая корзина с изменением количества и удалением, модалка оформления заказа (`#checkoutModal`) с валидацией полей и генерацией номера заказа.
- **Мультиязычность / i18n (`RU` / `EN` / `UA`)**:
  - Переключение языка без перезагрузки страницы (`assets/js/i18n.js` + `assets/js/data.js`), сохранение выбора в `localStorage` (`suon_lang`), обновление текста, HTML-блоков, плейсхолдеров, `aria-label`, `alt` и `<title>`.
- **Адаптивность и анимации / Responsive & Motion**:
  - Единая система брейкпоинтов (`1024px`, `768px`, `480px`), мобильное меню-шторка (drawer), плавные переходы `@view-transition`, scroll-reveal через `IntersectionObserver`, поддержка `prefers-reduced-motion`.

## Стек и структура / Stack & Structure

- **HTML5**, **CSS3** (CSS variables, modular per-page stylesheets), **Vanilla ES5+ JavaScript** (zero runtime dependencies, no bundler required).
- **Медиа-активы / Optimized Media**:
  - `assets/img/` — 44 файла (~380.5 KB): изображения в WebP (включая постеры для видео) + оптимизированные SVG-иконки и логотипы.
  - `assets/video/` — 3 файла (~4.72 MB): `hero-water.webm`, `hero-water.mp4` (`preload="metadata"` + WebP-постер), `try-water.mp4`.
  - `assets/css/` — 4 файла (~87.7 KB): `common.css`, `home.css`, `catalog.css`, `about.css`.
  - `assets/js/` — 6 файлов (~120.1 KB): `data.js`, `i18n.js`, `cart.js`, `common.js`, `home.js`, `catalog.js`.

## Локальный просмотр / Local Preview

```bash
python -m http.server 8000
```

Затем откройте `http://localhost:8000/index.html` (или `npx serve .`).

## Деплой / Static Hosting

- **GitHub Pages**: загрузите корень репозитория (с `index.html`, `catalog.html`, `about.html` и `assets/`) в ветку `main` и включите Pages → `Deploy from a branch`. Все пути относительные (`./assets/...`).
- **Cloudflare Pages / Netlify**: подключите репозиторий без команды сборки (Build command: пусто, Output directory: `/`).
