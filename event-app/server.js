const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let users = [];

// ФИКС: админ
const ADMIN = {
  login: "admin",
  password: "1234"
};

// регистрация (1 email = 1 раз)
app.post("/api/register", (req, res) => {
  const { name, email } = req.body;

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({ error: "Этот email уже зарегистрирован" });
  }

  const id = "id-" + Math.random().toString(36).substr(2, 9);

  const user = { id, name, email, checkedIn: false };
  users.push(user);

  res.json(user);
});

// логин админа
app.post("/api/login", (req, res) => {
  const { login, password } = req.body;

  if (login === ADMIN.login && password === ADMIN.password) {
    return res.json({ success: true });
  }

  res.status(401).json({ error: "Неверные данные" });
});

// список
app.get("/api/users", (req, res) => {
  res.json(users);
});

// check-in
app.post("/api/checkin/:id", (req, res) => {
  users = users.map(u =>
    u.id === req.params.id ? { ...u, checkedIn: true } : u
  );
  res.json({ ok: true });
});

// проверка
app.get("/api/user/:id", (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  res.json(user || null);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port", PORT);
});
