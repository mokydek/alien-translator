# 🛸 Alien Translator

Современный веб-сайт для перевода текста на три инопланетных языка.
Космическая тематика, glassmorphism, анимации, авторизация через Supabase.

---

## 📁 Структура проекта

```
alien-translator/
├── src/
│   ├── app/
│   │   ├── page.tsx                    — Главная страница
│   │   ├── layout.tsx                  — Root layout
│   │   ├── globals.css                 — Глобальные стили
│   │   ├── alphabet/page.tsx           — Таблица символов
│   │   ├── history/page.tsx            — История переводов
│   │   ├── profile/page.tsx            — Профиль пользователя
│   │   └── auth/
│   │       ├── login/page.tsx          — Страница входа
│   │       ├── register/page.tsx       — Регистрация
│   │       ├── forgot-password/page.tsx — Восстановление пароля
│   │       └── callback/route.ts       — OAuth callback
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.tsx          — Навигация
│   │   │   └── StarsBackground.tsx     — Анимированные звезды
│   │   ├── translator/
│   │   │   ├── Translator.tsx          — Основной переводчик
│   │   │   └── RecentTranslations.tsx  — Последние переводы
│   │   └── ui/
│   │       └── AuthForm.tsx            — Форма авторизации
│   └── lib/
│       ├── alphabets.ts                — Таблицы символов + перевод
│       └── supabase.ts                 — Supabase клиент
├── supabase_schema.sql                 — SQL для создания таблиц
├── .env.local.example                  — Шаблон переменных окружения
└── package.json
```

---

## 🚀 Команды установки

```bash
# 1. Клонировать/распаковать проект
cd alien-translator

# 2. Установить зависимости
npm install

# 3. Создать файл с переменными (см. инструкцию Supabase ниже)
cp .env.local.example .env.local
# — заполни NEXT_PUBLIC_SUPABASE_URL и NEXT_PUBLIC_SUPABASE_ANON_KEY

# 4. Запустить локально
npm run dev

# Открыть браузер: http://localhost:3000
```

---

## 🌌 Настройка Supabase — пошаговая инструкция для новичков

### Шаг 1: Зарегистрироваться на Supabase

1. Открой браузер и перейди на **https://supabase.com**
2. Нажми кнопку **"Start your project"** (или **"Sign Up"**)
3. Зарегистрируйся через GitHub (рекомендуется) или по email
4. Подтверди email если нужно

---

### Шаг 2: Создать проект

1. После входа ты попадёшь на **Dashboard** (дашборд)
2. Нажми большую зелёную кнопку **"New project"**
3. Заполни форму:
   - **Organization** — выбери свою организацию (или создай личную)
   - **Project name** — напиши: `alien-translator`
   - **Database Password** — придумай и **запиши** пароль (минимум 8 символов)
   - **Region** — выбери ближайший к тебе (например `West EU (Ireland)`)
4. Нажми **"Create new project"**
5. Подожди 1–2 минуты пока проект создаётся (увидишь индикатор загрузки)

---

### Шаг 3: Получить URL и API Key

После создания проекта:

1. В левом меню найди и нажми **"Settings"** (шестерёнка ⚙️)
2. Затем нажми **"API"** в подменю
3. Ты увидишь:

```
Project URL:    https://XXXXXXXXXX.supabase.co   ← это твой URL
anon public:    eyJhbGciOiJIUzI1NiIsInR...       ← это твой Anon Key
```

4. Скопируй оба значения — они понадобятся для `.env.local`

---

### Шаг 4: Создать таблицы в базе данных

1. В левом меню нажми **"SQL Editor"** (иконка 🗄️ или SQL)
2. Нажми **"New query"** (кнопка в правом верхнем углу или слева)
3. Скопируй весь SQL из файла `supabase_schema.sql` и вставь в редактор
4. Нажми кнопку **"Run"** (или Ctrl+Enter / Cmd+Enter)
5. Ты должен увидеть сообщение `Success. No rows returned.`

---

### Шаг 5: Настроить авторизацию

Supabase Auth уже работает по умолчанию! Нужно только:

1. В левом меню нажми **"Authentication"**
2. Нажми **"Providers"**
3. Убедись, что **"Email"** включён (Enable email provider = ON)
4. Опционально: в **"Email Templates"** можно настроить письма на русском

**Важно:** По умолчанию Supabase требует подтверждения email при регистрации.
Для разработки можно отключить это:
- Иди в Authentication → Settings
- Найди **"Confirm email"** и выключи (для тестирования)

---

### Шаг 6: Настроить .env.local

Открой файл `.env.local` и замени значения:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://XXXXXXXXXX.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR...
```

❌ Не добавляй кавычки  
❌ Не добавляй пробелы вокруг `=`  
✅ Просто скопируй значения напрямую

---

### Шаг 7: Запустить проект

```bash
npm run dev
```

Открой в браузере: **http://localhost:3000**

---

## ✅ Проверка что всё работает

### Проверка 1: Главная страница
- Открой http://localhost:3000
- Напечатай текст в поле ввода
- Текст должен автоматически переводиться справа

### Проверка 2: Регистрация
- Перейди на http://localhost:3000/auth/register
- Зарегистрируйся с реальным email
- Если стоит подтверждение — проверь почту

### Проверка 3: Сохранение переводов
- Войди в аккаунт
- Переведи любой текст
- Нажми кнопку "Save"
- Перейди на http://localhost:3000/history — перевод должен появиться

### Проверка 4: База данных через Supabase
- Открой Supabase Dashboard
- Иди в **Table Editor** → **translations**
- После сохранения перевода здесь должна появиться строка

---

## 🐛 Возможные ошибки и решения

### Ошибка: "TypeError: supabaseUrl is required"
**Причина:** `.env.local` не создан или неверный URL  
**Решение:** Проверь файл `.env.local` — он должен быть в корне проекта, не в `src/`

---

### Ошибка: "Invalid API key"
**Причина:** Скопирован неверный ключ (например `service_role` вместо `anon`)  
**Решение:** Иди в Supabase Settings → API → скопируй именно `anon public` ключ

---

### Ошибка: "relation 'translations' does not exist"
**Причина:** SQL не был выполнен  
**Решение:** Открой SQL Editor в Supabase, вставь содержимое `supabase_schema.sql`, нажми Run

---

### Ошибка: "new row violates row-level security policy"
**Причина:** RLS включён но пользователь не аутентифицирован  
**Решение:** Войди в аккаунт перед сохранением переводов

---

### Ошибка: "Email not confirmed"
**Причина:** Supabase требует подтверждения email  
**Решение:** Либо подтверди email из письма, либо в Supabase Authentication → Settings выключи "Confirm email"

---

### Страница не обновляется после входа
**Решение:** Добавь `router.refresh()` после `router.push()` — это уже реализовано в коде

---

## 🛸 Инопланетные языки

| Язык | Описание | Символы |
|------|----------|---------|
| **Galactic Alpha** | Универсальный язык Галактического Совета | ⍜ ⌬ ⋔ ⍙ ⌖ ⍾ ⊛ |
| **Nebula Script** | Руны Блуждающих в Туманности | ᚨ ᛒ ᚲ ᛞ ᛖ ᚠ ᚷ |
| **Ancient Xor** | Запретный язык цивилизации Ксор | △▽ ◁▷ ⬡⬢ ◆◇ |

---

## 📦 Использованные технологии

- **Next.js 14** — App Router, Server/Client components
- **TypeScript** — строгая типизация
- **Tailwind CSS** — утилитарные стили
- **Supabase** — база данных PostgreSQL + Auth
- **Lucide React** — иконки

---

## 🌐 Деплой на Vercel (бесплатно)

```bash
# 1. Установи Vercel CLI
npm install -g vercel

# 2. Задеплой
vercel

# 3. Добавь переменные окружения в Vercel Dashboard:
# Settings → Environment Variables → добавь обе переменные из .env.local
```

---

## 📄 Страницы сайта

| Страница | URL | Описание |
|----------|-----|---------|
| Главная | `/` | Переводчик + последние переводы |
| Алфавит | `/alphabet` | Таблица всех символов |
| История | `/history` | Все сохранённые переводы |
| Профиль | `/profile` | Статистика пользователя |
| Вход | `/auth/login` | Авторизация |
| Регистрация | `/auth/register` | Создание аккаунта |
| Сброс пароля | `/auth/forgot-password` | Восстановление доступа |
