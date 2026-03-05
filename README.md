# ALGO.VIZ — Алгоритм Визуалдаштыруучу

Сорттоо алгоритмдерин кадамдап визуалдаштырган Vite + React колдонмосу.

## 🚀 Орнотуу

```bash
# Долбоорду клондоңуз же папканы ачыңыз
cd algo-viz

# Зависимостьтерди орнотуу
npm install

# Иштетүү
npm run dev
```

Браузерде ачыңыз: http://localhost:5173

## 📁 Долбоор структурасы

```
src/
├── context/
│   └── AuthContext.jsx      # Аутентификация стейт + LocalStorage
├── data/
│   └── users.js             # Mock колдонуучулар маалыматтары
├── components/
│   ├── Navbar.jsx           # Навигация (Flowbite стилинде)
│   └── ProtectedRoute.jsx   # Корголгон маршруттар
├── pages/
│   ├── HomePage.jsx         # Башкы бет
│   ├── LoginPage.jsx        # Кирүү формасы
│   ├── RegisterPage.jsx     # Катталуу формасы
│   ├── VisualizerPage.jsx   # Негизги визуалдаштыруу
│   ├── AlgorithmsPage.jsx   # Алгоритмдер справочниги
│   ├── HistoryPage.jsx      # Сессия тарыхы
│   └── ProfilePage.jsx      # Колдонуучу профили
└── utils/
    └── algorithms.js        # 5 алгоритмдин логикасы
```

## 🔐 Demo Аккаунттар

| Колдонуучу | Email | Сырсөз |
|---|---|---|
| Admin | admin@algoviz.kg | Admin123! |
| Айзат | aizat@gmail.com | Aizat2024 |
| Марат | marat@mail.ru | Marat1234 |
| Demo | demo@demo.com | demo1234 |

## 📊 Алгоритмдер

| Алгоритм | Убакыт | Эс тутум |
|---|---|---|
| Кабырчык сорттоо | O(n²) | O(1) |
| Тандоо сорттоо | O(n²) | O(1) |
| Киргизүү сорттоо | O(n²) | O(1) |
| Тез сорттоо | O(n log n) | O(log n) |
| Бириктирүү сорттоо | O(n log n) | O(n) |

## 💾 LocalStorage Ключтары

- `algoviz_auth` — Учурдагы сессия
- `algoviz_users` — Катталган колдонуучулар
- `algoviz_history` — Визуалдаштыруу тарыхы (макс 50)

## 🛠 Технологиялар

- **Vite** + **React 18**
- **React Router v6** — Маршруттар
- **Tailwind CSS** + **Flowbite** — Стилдер
- **LocalStorage** — Маалыматтарды сактоо
- **JetBrains Mono** + **Orbitron** — Шрифттер
