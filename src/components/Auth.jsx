import { useState, useEffect } from "react";

export default function Auth({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Создаём администратора, если его нет
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (!users.find(u => u.username === "Admin")) {
      users.push({ username: "Admin", password: "Admin2991", role: "admin" });
      localStorage.setItem("users", JSON.stringify(users));
    }
  }, []);

  function handleSubmit() {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (isLogin) {
      const user = users.find(u => u.username === username && u.password === password);
      if (!user) return alert("Неверный логин или пароль");
      localStorage.setItem("currentUser", JSON.stringify(user));
      setUser(user);
    } else {
      if (users.find(u => u.username === username)) return alert("Пользователь существует");
      const newUser = { username, password, role: "user" };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      setUser(newUser);
      alert("Регистрация успешна!");
    }

    setUsername("");
    setPassword("");
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-800 rounded-xl">
      <h2 className="text-xl font-bold mb-4">{isLogin ? "Вход" : "Регистрация"}</h2>
      <input
        type="text"
        placeholder="Имя пользователя"
        className="w-full p-2 rounded bg-gray-700 mb-3"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Пароль"
        className="w-full p-2 rounded bg-gray-700 mb-3"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        className="w-full bg-green-500 hover:bg-green-600 p-2 rounded mb-2"
      >
        {isLogin ? "Войти" : "Зарегистрироваться"}
      </button>
      <p className="text-center text-gray-400">
        {isLogin ? "Нет аккаунта?" : "Есть аккаунт?"}{" "}
        <span
          className="text-green-400 cursor-pointer"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "Регистрация" : "Вход"}
        </span>
      </p>
    </div>
  );
}
