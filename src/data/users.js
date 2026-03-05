// Mock user database — src/data/users.js
// Бул файл реалдуу серверди симуляциялайт

export const MOCK_USERS = [
  {
    id: 1,
    username: "admin",
    email: "admin@algoviz.kg",
    password: "Admin123!",
    name: "Администратор",
    role: "admin",
    avatar: "A",
    createdAt: "2024-01-01",
    stats: { solved: 42, sessions: 128 },
  },
  {
    id: 2,
    username: "aizat",
    email: "aizat@gmail.com",
    password: "Aizat2024",
    name: "Айзат Бекова",
    role: "user",
    avatar: "А",
    createdAt: "2024-02-15",
    stats: { solved: 18, sessions: 47 },
  },
  {
    id: 3,
    username: "marat",
    email: "marat@mail.ru",
    password: "Marat1234",
    name: "Марат Сейтов",
    role: "user",
    avatar: "М",
    createdAt: "2024-03-10",
    stats: { solved: 31, sessions: 89 },
  },
  {
    id: 4,
    username: "demo",
    email: "demo@demo.com",
    password: "demo1234",
    name: "Demo User",
    role: "user",
    avatar: "D",
    createdAt: "2024-04-01",
    stats: { solved: 5, sessions: 12 },
  },
];

/**
 * Колдонуучуну email же username жана паролу менен табуу
 */
export function findUser(identifier, password) {
  return MOCK_USERS.find(
    (u) =>
      (u.email === identifier || u.username === identifier) &&
      u.password === password
  ) || null;
}

/**
 * Жаңы колдонуучуну катталууга текшерүү
 */
export function validateRegistration({ username, email, password, name }) {
  const errors = {};

  if (!name || name.trim().length < 2) {
    errors.name = "Аты-жөнү 2 символдон кем болбосун";
  }

  if (!username || username.trim().length < 3) {
    errors.username = "Колдонуучу аты 3 символдон кем болбосун";
  } else if (MOCK_USERS.find((u) => u.username === username)) {
    errors.username = "Бул колдонуучу аты ээленип калган";
  }

  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    errors.email = "Туура email киргизиңиз";
  } else if (MOCK_USERS.find((u) => u.email === email)) {
    errors.email = "Бул email катталып калган";
  }

  if (!password || password.length < 6) {
    errors.password = "Сырсөз 6 символдон кем болбосун";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Жаңы колдонуучу түзүү (mock — localStorage'ка сакталат)
 */
export function createUser({ username, email, password, name }) {
  const newUser = {
    id: Date.now(),
    username,
    email,
    password,
    name,
    role: "user",
    avatar: name.charAt(0).toUpperCase(),
    createdAt: new Date().toISOString().split("T")[0],
    stats: { solved: 0, sessions: 0 },
  };
  return newUser;
}
